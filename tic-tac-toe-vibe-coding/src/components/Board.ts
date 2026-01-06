import type { BoardType, Position } from '../types/game';
import { Cell } from './Cell';

export class GameBoard {
  private cells: Cell[][] = [];
  private element: HTMLDivElement;
  private onCellClick: (row: number, col: number) => void;

  constructor(
    onCellClick: (row: number, col: number) => void
  ) {
    this.onCellClick = onCellClick;
    this.element = document.createElement('div');
    this.element.className = 'board';
    this.initializeBoard();
  }

  private initializeBoard(): void {
    for (let row = 0; row < 3; row++) {
      this.cells[row] = [];
      for (let col = 0; col < 3; col++) {
        const cell = new Cell(row, col, this.onCellClick);
        this.cells[row][col] = cell;
        this.element.appendChild(cell.getElement());
      }
    }
  }

  getElement(): HTMLDivElement {
    return this.element;
  }

  updateBoard(board: BoardType, winningCells: Position[] = []): void {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const cell = this.cells[row][col];
        cell.setValue(board[row][col]);
        
        const isWinning = winningCells.some(pos => pos.row === row && pos.col === col);
        cell.setWinner(isWinning);
      }
    }
  }

  reset(): void {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        this.cells[row][col].reset();
        this.cells[row][col].enable();
        this.cells[row][col].setWinner(false);
      }
    }
  }

  disableAll(): void {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        this.cells[row][col].disable();
      }
    }
  }

  enableAll(): void {
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        this.cells[row][col].enable();
      }
    }
  }
}