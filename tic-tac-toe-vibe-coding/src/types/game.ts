export type Player = 'X' | 'O';
export type CellValue = Player | null;
export type BoardType = CellValue[][];
export type GameStatus = 'playing' | 'win' | 'draw';

export interface GameState {
  board: BoardType;
  currentPlayer: Player;
  status: GameStatus;
  winner: Player | null;
  scores: { X: number; O: number };
}

export interface Position {
  row: number;
  col: number;
}