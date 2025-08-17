export type TileType = 'red' | 'blue' | 'green' | 'yellow';

export interface Position {
  row: number;
  col: number;
}

export interface Tile {
  id: string;
  type: TileType;
  position: Position;
}

export interface GameState {
  grid: Tile[][];
  score: number;
  selectedTile: Position | null;
  isAnimating: boolean;
}

export interface Match {
  tiles: Position[];
  type: 'row' | 'column';
} 