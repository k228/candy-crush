import { Tile, TileType, Position, Match } from '../types/game';

const TILE_TYPES: TileType[] = ['red', 'blue', 'green', 'yellow'];
const GRID_SIZE = 8;

export const generateRandomTile = (row: number, col: number): Tile => ({
  id: `${row}-${col}-${Date.now()}-${Math.random()}`,
  type: TILE_TYPES[Math.floor(Math.random() * TILE_TYPES.length)],
  position: { row, col }
});

export const generateGrid = (): Tile[][] => {
  const grid: Tile[][] = [];
  
  for (let row = 0; row < GRID_SIZE; row++) {
    grid[row] = [];
    for (let col = 0; col < GRID_SIZE; col++) {
      grid[row][col] = generateRandomTile(row, col);
    }
  }
  
  return grid;
};

export const areAdjacent = (pos1: Position, pos2: Position): boolean => {
  const rowDiff = Math.abs(pos1.row - pos2.row);
  const colDiff = Math.abs(pos1.col - pos2.col);
  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
};

export const swapTiles = (grid: Tile[][], pos1: Position, pos2: Position): Tile[][] => {
  const newGrid = grid.map(row => [...row]);
  const temp = newGrid[pos1.row][pos1.col];
  newGrid[pos1.row][pos1.col] = newGrid[pos2.row][pos2.col];
  newGrid[pos2.row][pos2.col] = temp;
  
  // Update positions
  newGrid[pos1.row][pos1.col].position = pos1;
  newGrid[pos2.row][pos2.col].position = pos2;
  
  return newGrid;
};

export const findMatches = (grid: Tile[][]): Match[] => {
  const matches: Match[] = [];
  
  // Check rows
  for (let row = 0; row < GRID_SIZE; row++) {
    let currentType = grid[row][0].type;
    let count = 1;
    let startCol = 0;
    
    for (let col = 1; col < GRID_SIZE; col++) {
      if (grid[row][col].type === currentType) {
        count++;
      } else {
        if (count >= 3) {
          matches.push({
            tiles: Array.from({ length: count }, (_, i) => ({ row, col: startCol + i })),
            type: 'row'
          });
        }
        currentType = grid[row][col].type;
        count = 1;
        startCol = col;
      }
    }
    
    if (count >= 3) {
      matches.push({
        tiles: Array.from({ length: count }, (_, i) => ({ row, col: startCol + i })),
        type: 'row'
      });
    }
  }
  
  // Check columns
  for (let col = 0; col < GRID_SIZE; col++) {
    let currentType = grid[0][col].type;
    let count = 1;
    let startRow = 0;
    
    for (let row = 1; row < GRID_SIZE; row++) {
      if (grid[row][col].type === currentType) {
        count++;
      } else {
        if (count >= 3) {
          matches.push({
            tiles: Array.from({ length: count }, (_, i) => ({ row: startRow + i, col })),
            type: 'column'
          });
        }
        currentType = grid[row][col].type;
        count = 1;
        startRow = row;
      }
    }
    
    if (count >= 3) {
      matches.push({
        tiles: Array.from({ length: count }, (_, i) => ({ row: startRow + i, col })),
        type: 'column'
      });
    }
  }
  
  return matches;
};

export const removeMatches = (grid: Tile[][], matches: Match[]): (Tile | null)[][] => {
  const newGrid: (Tile | null)[][] = grid.map(row => [...row]);
  const matchedPositions = new Set<string>();
  
  matches.forEach(match => {
    match.tiles.forEach(pos => {
      matchedPositions.add(`${pos.row}-${pos.col}`);
    });
  });
  
  // Remove matched tiles
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (matchedPositions.has(`${row}-${col}`)) {
        newGrid[row][col] = null;
      }
    }
  }
  
  return newGrid;
};

export const collapseTiles = (grid: (Tile | null)[][]): (Tile | null)[][] => {
  const newGrid: (Tile | null)[][] = [];
  
  // Initialize empty grid
  for (let row = 0; row < GRID_SIZE; row++) {
    newGrid[row] = [];
    for (let col = 0; col < GRID_SIZE; col++) {
      newGrid[row][col] = null;
    }
  }
  
  // Move tiles down
  for (let col = 0; col < GRID_SIZE; col++) {
    let writeRow = GRID_SIZE - 1;
    for (let row = GRID_SIZE - 1; row >= 0; row--) {
      if (grid[row][col] !== null) {
        newGrid[writeRow][col] = {
          ...grid[row][col]!,
          position: { row: writeRow, col }
        };
        writeRow--;
      }
    }
  }
  
  return newGrid;
};

export const refillGrid = (grid: (Tile | null)[][]): Tile[][] => {
  const newGrid = grid.map(row => [...row]);
  
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (newGrid[row][col] === null) {
        newGrid[row][col] = generateRandomTile(row, col);
      }
    }
  }
  
  return newGrid as Tile[][];
};

export const calculateScore = (matches: Match[]): number => {
  return matches.reduce((total, match) => {
    return total + (match.tiles.length * 10);
  }, 0);
}; 