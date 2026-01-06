import type { CellValue } from '../types/game';

export class Cell {
  private element: HTMLButtonElement;
  private value: CellValue = null;
  private row: number;
  private col: number;
  private onCellClick: (row: number, col: number) => void;

  constructor(
    row: number,
    col: number,
    onCellClick: (row: number, col: number) => void
  ) {
    this.row = row;
    this.col = col;
    this.onCellClick = onCellClick;
    
    this.element = document.createElement('button');
    this.element.className = 'cell';
    this.element.addEventListener('click', this.handleClick.bind(this));
    this.updateAppearance();
  }

  getElement(): HTMLButtonElement {
    return this.element;
  }

  setValue(value: CellValue): void {
    this.value = value;
    this.updateAppearance();
  }

  getValue(): CellValue {
    return this.value;
  }

  reset(): void {
    this.value = null;
    this.updateAppearance();
  }

  setWinner(winning: boolean): void {
    if (winning) {
      this.element.classList.add('winning');
    } else {
      this.element.classList.remove('winning');
    }
  }

  disable(): void {
    this.element.disabled = true;
  }

  enable(): void {
    this.element.disabled = false;
  }

  private handleClick(): void {
    if (this.value === null) {
      this.onCellClick(this.row, this.col);
    }
  }

  private updateAppearance(): void {
    this.element.textContent = this.value || '';
    this.element.classList.toggle('x', this.value === 'X');
    this.element.classList.toggle('o', this.value === 'O');
  }
}