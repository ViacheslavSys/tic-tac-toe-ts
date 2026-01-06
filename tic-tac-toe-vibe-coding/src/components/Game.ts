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
  private messageElement: HTMLDivElement;

  constructor(container: HTMLElement) {
    this.container = container;
    this.state = this.getInitialState();

    this.board = new GameBoard(this.handleCellClick.bind(this));
    this.scoreBoard = new ScoreBoard();

    this.resetButton = document.createElement('button');
    this.resetButton.className = 'reset-button';
    this.resetButton.textContent = 'Новая игра';
    this.resetButton.addEventListener('click', this.resetGame.bind(this));

    this.messageElement = document.createElement('div');
    this.messageElement.className = 'message';

    this.render();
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
      this.showMessage(`🎉 Победил ${this.state.winner}!`);
    } else if (this.state.status === 'draw') {
      this.scoreBoard.showDraw();
      this.board.disableAll();
      this.showMessage('🤝 Ничья!');
    } else {
      // Меняем игрока
      this.state.currentPlayer = this.state.currentPlayer === 'X' ? 'O' : 'X';
      this.scoreBoard.updateCurrentPlayer(this.state.currentPlayer);
      this.clearMessage();
    }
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
    this.clearMessage();
  }

  private showMessage(text: string): void {
    this.messageElement.textContent = text;
    this.messageElement.style.display = 'block';
  }

  private clearMessage(): void {
    this.messageElement.style.display = 'none';
  }

  private render(): void {
    this.container.innerHTML = '';
    
    const gameContainer = document.createElement('div');
    gameContainer.className = 'game-container';

    const header = document.createElement('h1');
    header.textContent = 'Крестики-Нолики';
    header.className = 'game-title';

    gameContainer.appendChild(header);
    gameContainer.appendChild(this.scoreBoard.getElement());
    gameContainer.appendChild(this.board.getElement());
    gameContainer.appendChild(this.messageElement);
    gameContainer.appendChild(this.resetButton);

    this.container.appendChild(gameContainer);
    
    // Инициализируем начальное состояние
    this.scoreBoard.updateCurrentPlayer('X');
  }
}