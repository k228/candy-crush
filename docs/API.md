# API Reference

## 📋 Table of Contents
- [Types](#types)
- [Game Logic Functions](#game-logic-functions)
- [React Components](#react-components)
- [CSS Classes](#css-classes)

## 🏷️ Types

### Core Types

#### `TileType`
```typescript
export type TileType = 'red' | 'blue' | 'green' | 'yellow';
```
Defines the available tile colors in the game.

#### `Position`
```typescript
export interface Position {
  row: number;
  col: number;
}
```
Represents a position on the game grid with row and column coordinates.

#### `Tile`
```typescript
export interface Tile {
  id: string;
  type: TileType;
  position: Position;
}
```
Represents a single tile on the game board with unique identifier, type, and position.

#### `GameState`
```typescript
export interface GameState {
  grid: Tile[][];
  score: number;
  selectedTile: Position | null;
  isAnimating: boolean;
}
```
Represents the complete state of the game including the grid, score, selected tile, and animation state.

#### `Match`
```typescript
export interface Match {
  tiles: Position[];
  type: 'row' | 'column';
}
```
Represents a match of tiles with their positions and orientation (row or column).

## 🎮 Game Logic Functions

### Grid Management

#### `generateRandomTile(row: number, col: number): Tile`
Creates a new tile with random type at the specified position.

**Parameters:**
- `row: number` - Row coordinate
- `col: number` - Column coordinate

**Returns:** `Tile` - A new tile with random type and unique ID

**Example:**
```typescript
const tile = generateRandomTile(0, 0);
// Returns: { id: "0-0-1234567890-0.123", type: "red", position: { row: 0, col: 0 } }
```

#### `generateGrid(): Tile[][]`
Creates a new 8x8 grid filled with random tiles.

**Returns:** `Tile[][]` - 2D array of tiles representing the game board

**Example:**
```typescript
const grid = generateGrid();
// Returns: 8x8 array of randomly generated tiles
```

### Game Mechanics

#### `areAdjacent(pos1: Position, pos2: Position): boolean`
Checks if two positions are adjacent (horizontally or vertically).

**Parameters:**
- `pos1: Position` - First position
- `pos2: Position` - Second position

**Returns:** `boolean` - True if positions are adjacent, false otherwise

**Example:**
```typescript
const adjacent = areAdjacent({ row: 0, col: 0 }, { row: 0, col: 1 });
// Returns: true

const notAdjacent = areAdjacent({ row: 0, col: 0 }, { row: 1, col: 1 });
// Returns: false
```

#### `swapTiles(grid: Tile[][], pos1: Position, pos2: Position): Tile[][]`
Swaps two tiles in the grid and updates their positions.

**Parameters:**
- `grid: Tile[][]` - Current game grid
- `pos1: Position` - First tile position
- `pos2: Position` - Second tile position

**Returns:** `Tile[][]` - New grid with swapped tiles

**Example:**
```typescript
const newGrid = swapTiles(grid, { row: 0, col: 0 }, { row: 0, col: 1 });
// Returns: Grid with tiles at (0,0) and (0,1) swapped
```

### Match Detection

#### `findMatches(grid: Tile[][]): Match[]`
Detects all matches of 3 or more tiles in rows and columns.

**Parameters:**
- `grid: Tile[][]` - Current game grid

**Returns:** `Match[]` - Array of matches found

**Example:**
```typescript
const matches = findMatches(grid);
// Returns: [
//   { tiles: [{ row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }], type: 'row' }
// ]
```

### Match Processing

#### `removeMatches(grid: Tile[][], matches: Match[]): (Tile | null)[][]`
Removes matched tiles from the grid by setting them to null.

**Parameters:**
- `grid: Tile[][]` - Current game grid
- `matches: Match[]` - Array of matches to remove

**Returns:** `(Tile | null)[][]` - Grid with matched tiles set to null

**Example:**
```typescript
const gridWithNulls = removeMatches(grid, matches);
// Returns: Grid with matched positions set to null
```

#### `collapseTiles(grid: (Tile | null)[][]): (Tile | null)[][]`
Moves remaining tiles downward to fill empty spaces.

**Parameters:**
- `grid: (Tile | null)[][]` - Grid with null positions

**Returns:** `(Tile | null)[][]` - Grid with tiles collapsed downward

**Example:**
```typescript
const collapsedGrid = collapseTiles(gridWithNulls);
// Returns: Grid with tiles moved down to fill empty spaces
```

#### `refillGrid(grid: (Tile | null)[][]): Tile[][]`
Fills empty positions with new random tiles.

**Parameters:**
- `grid: (Tile | null)[][]` - Grid with empty positions

**Returns:** `Tile[][]` - Complete grid with new tiles

**Example:**
```typescript
const completeGrid = refillGrid(collapsedGrid);
// Returns: Fully populated grid with new tiles
```

### Scoring

#### `calculateScore(matches: Match[]): number`
Calculates the score based on the number of tiles in matches.

**Parameters:**
- `matches: Match[]` - Array of matches

**Returns:** `number` - Total score (10 points per tile)

**Example:**
```typescript
const score = calculateScore(matches);
// Returns: 30 (for 3 tiles in a match)
```

## ⚛️ React Components

### GameGrid Component

#### Props
None (self-contained component)

#### State
```typescript
interface GameState {
  grid: Tile[][];
  score: number;
  selectedTile: Position | null;
  isAnimating: boolean;
}
```

#### Methods

##### `handleTileClick(position: Position): void`
Handles tile click events and manages game logic.

**Parameters:**
- `position: Position` - Position of clicked tile

**Behavior:**
- First click: Selects tile
- Second click on adjacent: Attempts swap
- Second click on non-adjacent: Selects new tile

##### `processMatches(grid: Tile[][], matches: Match[]): void`
Processes matches through removal, collapse, and refill phases.

**Parameters:**
- `grid: Tile[][]` - Current game grid
- `matches: Match[]` - Matches to process

**Behavior:**
- Removes matched tiles
- Collapses remaining tiles
- Refills with new tiles
- Checks for new matches (cascade)

##### `resetGame(): void`
Resets the game to initial state.

**Behavior:**
- Generates new grid
- Resets score to 0
- Clears selection
- Stops animations

### Tile Component

#### Props
```typescript
interface TileProps {
  tile: Tile;
  isSelected: boolean;
  onClick: () => void;
}
```

#### Props Description
- `tile: Tile` - Tile data to display
- `isSelected: boolean` - Whether tile is currently selected
- `onClick: () => void` - Click handler function

#### Rendered Output
```jsx
<div 
  className={`tile tile-${tile.type} ${isSelected ? 'selected' : ''}`}
  onClick={onClick}
/>
```

## 🎨 CSS Classes

### Game Container Classes

#### `.game-container`
Main container for the entire game.

**Properties:**
- `display: flex`
- `flex-direction: column`
- `align-items: center`
- `background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- `min-height: 100vh`

#### `.game-header`
Container for game title, score, and controls.

**Properties:**
- `text-align: center`
- `margin-bottom: 30px`
- `color: white`

#### `.game-grid`
Container for the game board.

**Properties:**
- `background: rgba(255, 255, 255, 0.1)`
- `padding: 20px`
- `border-radius: 15px`
- `backdrop-filter: blur(10px)`

#### `.grid-row`
Container for a row of tiles.

**Properties:**
- `display: flex`
- `gap: 5px`
- `margin-bottom: 5px`

### Tile Classes

#### `.tile`
Base tile styling.

**Properties:**
- `width: 50px`
- `height: 50px`
- `border: 2px solid #333`
- `border-radius: 8px`
- `cursor: pointer`
- `transition: all 0.2s ease`

#### `.tile-red`
Red tile styling.

**Properties:**
- `background: linear-gradient(135deg, #ff6b6b, #ee5a52)`
- `color: white`

#### `.tile-blue`
Blue tile styling.

**Properties:**
- `background: linear-gradient(135deg, #4a90e2, #357abd)`
- `color: white`

#### `.tile-green`
Green tile styling.

**Properties:**
- `background: linear-gradient(135deg, #45b7d1, #96ceb4)`
- `color: white`

#### `.tile-yellow`
Yellow tile styling.

**Properties:**
- `background: linear-gradient(135deg, #ffeaa7, #fdcb6e)`
- `color: #2d3436`

#### `.tile:hover`
Hover effect for tiles.

**Properties:**
- `transform: scale(1.05)`
- `box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3)`

#### `.tile.selected`
Selected tile styling.

**Properties:**
- `border-color: #fff`
- `box-shadow: 0 0 10px rgba(255, 255, 255, 0.8)`
- `transform: scale(1.1)`

### UI Element Classes

#### `.score`
Score display styling.

**Properties:**
- `font-size: 1.5rem`
- `font-weight: bold`
- `background: rgba(255, 255, 255, 0.2)`
- `padding: 10px 20px`
- `border-radius: 25px`

#### `.reset-button`
Reset button styling.

**Properties:**
- `background: linear-gradient(135deg, #ff6b6b, #ee5a52)`
- `color: white`
- `border: none`
- `padding: 12px 24px`
- `border-radius: 25px`
- `cursor: pointer`

#### `.game-instructions`
Instructions panel styling.

**Properties:**
- `text-align: center`
- `color: white`
- `background: rgba(255, 255, 255, 0.1)`
- `padding: 20px`
- `border-radius: 10px`

## 🔧 Constants

### Game Configuration
```typescript
const TILE_TYPES: TileType[] = ['red', 'blue', 'green', 'yellow'];
const GRID_SIZE = 8;
```

### Scoring
```typescript
const POINTS_PER_TILE = 10;
```

### Animation Timing
```typescript
const ANIMATION_DELAY = 300; // milliseconds
```

## 📝 Usage Examples

### Basic Game Setup
```typescript
import { generateGrid, findMatches } from './utils/gameLogic';

// Create a new game
const grid = generateGrid();

// Check for matches
const matches = findMatches(grid);
console.log(`Found ${matches.length} matches`);
```

### Tile Interaction
```typescript
import { areAdjacent, swapTiles } from './utils/gameLogic';

// Check if tiles can be swapped
const canSwap = areAdjacent({ row: 0, col: 0 }, { row: 0, col: 1 });

if (canSwap) {
  // Perform swap
  const newGrid = swapTiles(grid, { row: 0, col: 0 }, { row: 0, col: 1 });
}
```

### Match Processing Pipeline
```typescript
import { 
  findMatches, 
  removeMatches, 
  collapseTiles, 
  refillGrid,
  calculateScore 
} from './utils/gameLogic';

// Complete match processing
const matches = findMatches(grid);
const score = calculateScore(matches);

let newGrid = removeMatches(grid, matches);
newGrid = collapseTiles(newGrid);
newGrid = refillGrid(newGrid);

// Check for cascading matches
const newMatches = findMatches(newGrid);
```

### Component Usage
```typescript
import GameGrid from './components/GameGrid';
import Tile from './components/Tile';

// Render the game
<GameGrid />

// Render individual tile
<Tile 
  tile={{ id: '1', type: 'red', position: { row: 0, col: 0 } }}
  isSelected={false}
  onClick={() => console.log('Tile clicked')}
/>
```

---

This API reference provides comprehensive documentation for all functions, types, and components in the Candy Crush game. Use this as a quick reference when working with the codebase. 