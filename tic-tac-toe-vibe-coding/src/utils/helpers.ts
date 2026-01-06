import type { BoardType, Player } from '../types/game';
import { WINNING_COMBINATIONS } from './constants';

export function createEmptyBoard(): BoardType {
  return Array(3).fill(null).map(() => Array(3).fill(null));
}

export function checkWinner(board: BoardType): Player | null {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    const [rowA, colA] = a;
    const [rowB, colB] = b;
    const [rowC, colC] = c;

    if (
      board[rowA][colA] &&
      board[rowA][colA] === board[rowB][colB] &&
      board[rowA][colA] === board[rowC][colC]
    ) {
      return board[rowA][colA];
    }
  }
  return null;
}

export function isBoardFull(board: BoardType): boolean {
  return board.every(row => row.every(cell => cell !== null));
}

export function getGameStatus(board: BoardType): 'playing' | 'win' | 'draw' {
  const winner = checkWinner(board);
  if (winner) return 'win';
  if (isBoardFull(board)) return 'draw';
  return 'playing';
}