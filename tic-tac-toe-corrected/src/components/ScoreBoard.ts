import type { Player } from '../types/game';

export class ScoreBoard {
  private element: HTMLDivElement;
  private xScoreElement: HTMLSpanElement;
  private oScoreElement: HTMLSpanElement;
  private currentPlayerElement: HTMLDivElement;

  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'score-board';

    this.currentPlayerElement = document.createElement('div');
    this.currentPlayerElement.className = 'current-player';

    const scoresContainer = document.createElement('div');
    scoresContainer.className = 'scores';
    scoresContainer.innerHTML = `
      <div class="score-item">
        <span class="player-x">X</span>: <span class="score-x">0</span>
      </div>
      <div class="score-item">
        <span class="player-o">O</span>: <span class="score-o">0</span>
      </div>
    `;

    this.xScoreElement = scoresContainer.querySelector('.score-x') as HTMLSpanElement;
    this.oScoreElement = scoresContainer.querySelector('.score-o') as HTMLSpanElement;

    this.element.appendChild(this.currentPlayerElement);
    this.element.appendChild(scoresContainer);
  }

  getElement(): HTMLDivElement {
    return this.element;
  }

  updateScores(xScore: number, oScore: number): void {
    this.xScoreElement.textContent = xScore.toString();
    this.oScoreElement.textContent = oScore.toString();
  }

  updateCurrentPlayer(player: Player): void {
    this.currentPlayerElement.textContent = `Ходит: ${player}`;
    this.currentPlayerElement.className = `current-player player-${player.toLowerCase()}`;
  }

  showWinner(winner: Player): void {
    this.currentPlayerElement.textContent = `🏆 Победил: ${winner}!`;
    this.currentPlayerElement.className = `current-player winner player-${winner.toLowerCase()}`;
  }

  showDraw(): void {
    this.currentPlayerElement.textContent = '🤝 Ничья!';
    this.currentPlayerElement.className = 'current-player draw';
  }

  resetCurrentPlayer(): void {
    this.updateCurrentPlayer('X');
  }
}