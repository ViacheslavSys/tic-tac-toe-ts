import { GameBoard } from './Board';
import { ScoreBoard } from './ScoreBoard';
import type { GameState, Player, Position } from '../types/game';
import { createEmptyBoard, checkWinner, getGameStatus } from '../utils/helpers';
import { WINNING_COMBINATIONS } from '../utils/constants';

export class TicTacToeGame {
  private state: GameState;
  private board: GameBoard;
  private scoreBoard: ScoreBoard;
  private container: HTMLElement;
  private resetButton: HTMLButtonElement;
  
  // Используем definite assignment assertion (!)
  private modalOverlay!: HTMLDivElement;
  private modal!: HTMLDivElement;
  private modalTitle!: HTMLHeadingElement;
  private modalWinner!: HTMLDivElement;
  private modalMessage!: HTMLParagraphElement;
  private modalButton!: HTMLButtonElement;

  constructor(container: HTMLElement) {
    this.container = container;
    this.state = this.getInitialState();

    this.board = new GameBoard((row, col) => this.handleCellClick(row, col));
    this.scoreBoard = new ScoreBoard();

    this.resetButton = document.createElement('button');
    this.resetButton.className = 'reset-button';
    this.resetButton.textContent = 'Новая игра';
    this.resetButton.addEventListener('click', () => this.resetGame());

    this.createModal();
    this.render();
    
    // Добавляем обработчик изменения размера окна
    window.addEventListener('resize', () => this.handleResize());
  }

  private getInitialState(): GameState {
    return {
      board: createEmptyBoard(),
      currentPlayer: 'X',
      status: 'playing',
      winner: null,
      scores: { X: 0, O: 0 }
    };
  }

  private createModal(): void {
    this.modalOverlay = document.createElement('div');
    this.modalOverlay.className = 'modal-overlay';
    
    this.modal = document.createElement('div');
    this.modal.className = 'modal';
    
    this.modalTitle = document.createElement('h2');
    this.modalTitle.className = 'modal-title';
    
    this.modalWinner = document.createElement('div');
    this.modalWinner.className = 'modal-winner';
    
    this.modalMessage = document.createElement('p');
    this.modalMessage.className = 'modal-message';
    
    this.modalButton = document.createElement('button');
    this.modalButton.className = 'modal-button';
    this.modalButton.textContent = 'Играть снова';
    this.modalButton.addEventListener('click', () => {
      this.closeModal();
      this.resetGame();
    });
    
    this.modal.appendChild(this.modalTitle);
    this.modal.appendChild(this.modalWinner);
    this.modal.appendChild(this.modalMessage);
    this.modal.appendChild(this.modalButton);
    this.modalOverlay.appendChild(this.modal);
    
    // Закрытие модалки по клику на оверлей
    this.modalOverlay.addEventListener('click', (e) => {
      if (e.target === this.modalOverlay) {
        this.closeModal();
        this.resetGame();
      }
    });
  }

  private showModal(): void {
    this.modalOverlay.classList.add('show');
    this.modal.classList.add('show');
    
    // Блокируем скролл
    document.body.style.overflow = 'hidden';
  }

  private closeModal(): void {
    this.modalOverlay.classList.remove('show');
    this.modal.classList.remove('show');
    
    // Разблокируем скролл
    document.body.style.overflow = '';
  }

  private handleCellClick(row: number, col: number): void {
    if (this.state.status !== 'playing' || this.state.board[row][col]) {
      return;
    }

    // Делаем ход
    this.state.board[row][col] = this.state.currentPlayer;
    
    // Проверяем статус игры
    this.state.status = getGameStatus(this.state.board);
    this.state.winner = checkWinner(this.state.board);

    // Обновляем доску
    const winningCells = this.getWinningCells();
    this.board.updateBoard(this.state.board, winningCells);

    // Обновляем счет и статус
    if (this.state.status === 'win' && this.state.winner) {
      this.state.scores[this.state.winner]++;
      this.scoreBoard.updateScores(this.state.scores.X, this.state.scores.O);
      this.scoreBoard.showWinner(this.state.winner);
      this.board.disableAll();
      
      // Показываем модальное окно с победителем
      setTimeout(() => {
        this.showWinnerModal(this.state.winner!);
      }, 500);
      
    } else if (this.state.status === 'draw') {
      this.scoreBoard.showDraw();
      this.board.disableAll();
      
      // Показываем модальное окно с ничьей
      setTimeout(() => {
        this.showDrawModal();
      }, 500);
      
    } else {
      // Меняем игрока
      this.state.currentPlayer = this.state.currentPlayer === 'X' ? 'O' : 'X';
      this.scoreBoard.updateCurrentPlayer(this.state.currentPlayer);
    }
  }

  private showWinnerModal(winner: Player): void {
    this.modalTitle.textContent = '🎉 Победа!';
    this.modalWinner.textContent = winner;
    this.modalWinner.className = `modal-winner ${winner.toLowerCase()}`;
    this.modalMessage.textContent = `Игрок ${winner} выиграл эту партию!`;
    this.modalButton.textContent = 'Следующая игра';
    
    this.showModal();
  }

  private showDrawModal(): void {
    this.modalTitle.textContent = '🤝 Ничья!';
    this.modalWinner.textContent = '🤝';
    this.modalWinner.className = 'modal-winner';
    this.modalMessage.textContent = 'Никто не смог победить в этой партии. Попробуйте еще раз!';
    this.modalButton.textContent = 'Играть снова';
    
    this.showModal();
  }

  private getWinningCells(): Position[] {
    if (!this.state.winner) return [];

    for (const combination of WINNING_COMBINATIONS) {
      const [a, b, c] = combination;
      const [rowA, colA] = a;
      const [rowB, colB] = b;
      const [rowC, colC] = c;

      if (
        this.state.board[rowA][colA] &&
        this.state.board[rowA][colA] === this.state.board[rowB][colB] &&
        this.state.board[rowA][colA] === this.state.board[rowC][colC]
      ) {
        return [
          { row: rowA, col: colA },
          { row: rowB, col: colB },
          { row: rowC, col: colC }
        ];
      }
    }
    return [];
  }

  private resetGame(): void {
    this.state.board = createEmptyBoard();
    this.state.currentPlayer = 'X';
    this.state.status = 'playing';
    this.state.winner = null;
    
    this.board.reset();
    this.board.enableAll();
    this.scoreBoard.resetCurrentPlayer();
    this.closeModal(); // Закрываем модалку если она открыта
  }

  private handleResize(): void {
    // Автоматически подстраиваемся под размер экрана
    const container = this.container.querySelector('.game-container') as HTMLElement;
    if (container) {
      const vh = window.innerHeight * 0.01;
      container.style.maxWidth = Math.min(800, window.innerWidth - 40) + 'px';
      container.style.minHeight = Math.min(600, window.innerHeight - 80) + 'px';
      
      // Адаптация шрифтов
      const scale = Math.min(1, window.innerWidth / 768);
      const title = container.querySelector('.game-title') as HTMLElement;
      if (title) {
        title.style.fontSize = Math.min(3, 2.5 * scale) + 'em';
      }
    }
  }

  private render(): void {
    this.container.innerHTML = '';
    
    const gameContainer = document.createElement('div');
    gameContainer.className = 'game-container';

    const header = document.createElement('h1');
    header.textContent = 'Крестики-Нолики';
    header.className = 'game-title';

    const boardContainer = document.createElement('div');
    boardContainer.className = 'board-container';

    gameContainer.appendChild(header);
    gameContainer.appendChild(this.scoreBoard.getElement());
    boardContainer.appendChild(this.board.getElement());
    gameContainer.appendChild(boardContainer);
    gameContainer.appendChild(this.resetButton);

    this.container.appendChild(gameContainer);
    this.container.appendChild(this.modalOverlay);

    this.scoreBoard.updateCurrentPlayer('X');
    

    setTimeout(() => this.handleResize(), 100);
  }
}