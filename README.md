# Candy Crush Match-3 Game

A minimal Candy Crush-style match-3 game built with React + TypeScript. Players swap adjacent tiles to create matches of 3 or more tiles in rows or columns.

## 🎮 Game Overview

### Features
- **8x8 Grid**: Classic match-3 gameplay on an 8x8 grid
- **4 Tile Colors**: Red, Blue, Green, and Yellow tiles with beautiful gradients
- **Click & Swap**: Select tiles by clicking, then click adjacent tiles to swap
- **Match Detection**: Automatically detects matches of 3+ tiles in rows and columns
- **Cascading Matches**: Removes matched tiles, collapses tiles downward, and refills from top
- **Score System**: Earn points for each tile in a match (10 points per tile)
- **Modern UI**: Beautiful glassmorphism design with smooth animations
- **Responsive Design**: Works on different screen sizes

### How to Play
1. **Select a tile** by clicking on it (highlighted with white border)
2. **Click an adjacent tile** to swap them
3. **If the swap creates a match** of 3+ tiles, they'll be removed automatically
4. **Tiles above fall down** and new tiles fill from the top
5. **Chain reactions continue** until no more matches are found
6. **Score increases** with each match
7. **Click "New Game"** to start fresh

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── GameGrid.tsx     # Main game component with state management
│   ├── GameGrid.css     # Styling for game grid and layout
│   ├── Tile.tsx         # Individual tile component
│   └── Tile.css         # Styling for tiles and colors
├── types/               # TypeScript type definitions
│   └── game.ts          # Game-related interfaces and types
├── utils/               # Game logic and utility functions
│   └── gameLogic.ts     # Core game mechanics and algorithms
├── App.tsx              # Main app component
├── App.css              # Global app styling
└── index.tsx            # App entry point
```

## 📁 Code Architecture

### 1. Type Definitions (`src/types/game.ts`)

```typescript
// Core game types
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
```

**Purpose**: Defines all TypeScript interfaces and types used throughout the game, ensuring type safety and clear data structures.

### 2. Game Logic (`src/utils/gameLogic.ts`)

Contains all core game mechanics as pure functions:

#### Grid Management
- `generateGrid()`: Creates initial 8x8 grid with random tiles
- `generateRandomTile()`: Creates individual tiles with unique IDs

#### Game Mechanics
- `areAdjacent()`: Checks if two positions are adjacent (for valid swaps)
- `swapTiles()`: Swaps two tiles and updates their positions
- `findMatches()`: Detects matches of 3+ tiles in rows and columns
- `removeMatches()`: Removes matched tiles (sets to null)
- `collapseTiles()`: Moves remaining tiles downward
- `refillGrid()`: Fills empty spaces with new random tiles

#### Scoring
- `calculateScore()`: Calculates points based on match size

**Purpose**: Pure functions that handle all game logic, making the code testable and maintainable.

### 3. Main Game Component (`src/components/GameGrid.tsx`)

The central component that manages game state and coordinates all game interactions:

#### State Management
```typescript
const [gameState, setGameState] = useState<GameState>({
  grid: generateGrid(),
  score: 0,
  selectedTile: null,
  isAnimating: false
});
```

#### Key Functions
- `handleTileClick()`: Manages tile selection and swapping logic
- `processMatches()`: Orchestrates the match processing pipeline
- `resetGame()`: Resets the game to initial state

#### Game Flow
1. **Tile Selection**: First click selects a tile
2. **Tile Swapping**: Second click on adjacent tile attempts swap
3. **Match Validation**: Only valid moves (that create matches) are accepted
4. **Match Processing**: Removes matches, collapses tiles, refills grid
5. **Cascade Detection**: Checks for new matches after refill

**Purpose**: Manages game state, handles user interactions, and coordinates the game flow.

### 4. Tile Component (`src/components/Tile.tsx`)

Simple presentational component for individual tiles:

```typescript
interface TileProps {
  tile: TileType;
  isSelected: boolean;
  onClick: () => void;
}
```

**Purpose**: Renders individual tiles with proper styling and click handling.

### 5. Styling Architecture

#### Global Styles (`src/App.css`)
- Resets and base styles
- Global font and box-sizing settings

#### Game Grid Styles (`src/components/GameGrid.css`)
- Main game container layout
- Header styling (title, score, reset button)
- Grid layout and glassmorphism effects
- Instructions panel

#### Tile Styles (`src/components/Tile.css`)
- Individual tile appearance
- Color schemes for each tile type
- Hover and selection effects
- Animations and transitions

## 🎨 Design System

### Color Palette
- **Red Tiles**: `#ff6b6b` to `#ee5a52` (coral red gradient)
- **Blue Tiles**: `#4a90e2` to `#357abd` (sky blue gradient)
- **Green Tiles**: `#45b7d1` to `#96ceb4` (teal green gradient)
- **Yellow Tiles**: `#ffeaa7` to `#fdcb6e` (warm yellow gradient)

### Visual Effects
- **Glassmorphism**: Semi-transparent backgrounds with blur effects
- **Gradients**: Beautiful color transitions on tiles and buttons
- **Animations**: Smooth hover effects, scaling, and transitions
- **Shadows**: Depth and elevation through box-shadows

## 🔧 Technical Implementation

### State Management
- **React Hooks**: Uses `useState` for game state management
- **Immutable Updates**: All state changes create new objects/arrays
- **Callback Optimization**: Uses `useCallback` for performance

### Performance Considerations
- **Memoization**: Callbacks are memoized to prevent unnecessary re-renders
- **Efficient Algorithms**: Match detection uses optimized loops
- **Minimal Re-renders**: State updates are batched appropriately

### Type Safety
- **TypeScript**: Full type safety throughout the application
- **Interface Definitions**: Clear contracts for all data structures
- **Null Handling**: Proper handling of null values during tile removal

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd new-candy-crush

# Install dependencies
npm install

# Start development server
npm start
```

### Available Scripts
- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Runs the test suite
- `npm eject`: Ejects from Create React App (not recommended)

## 🔮 Future Enhancements

### Potential Features
- **Sound Effects**: Audio feedback for matches and interactions
- **Power-ups**: Special tiles with unique abilities
- **Level System**: Progressive difficulty and objectives
- **Time Limits**: Time-based challenges
- **Special Tiles**: Bombs, line-clearers, color-changers
- **Multiplayer**: Competitive or cooperative play
- **Animations**: Particle effects and tile movement animations
- **Local Storage**: Save game progress and high scores

### Code Improvements
- **Unit Tests**: Comprehensive test coverage
- **Performance Optimization**: Virtual scrolling for larger grids
- **Accessibility**: Screen reader support and keyboard navigation
- **Mobile Support**: Touch gestures and responsive design
- **State Management**: Redux or Zustand for complex state
- **Error Boundaries**: Graceful error handling

## 🐛 Troubleshooting

### Common Issues
1. **TypeScript Errors**: Ensure all dependencies are installed
2. **Styling Issues**: Check browser compatibility for CSS features
3. **Performance**: Monitor for memory leaks in long gaming sessions

### Debug Tips
- Use React DevTools to inspect component state
- Check browser console for errors
- Verify tile IDs are unique for proper React keys

## 📝 Code Conventions

### Naming Conventions
- **Components**: PascalCase (e.g., `GameGrid`, `Tile`)
- **Functions**: camelCase (e.g., `handleTileClick`, `processMatches`)
- **Types/Interfaces**: PascalCase (e.g., `GameState`, `TileType`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `GRID_SIZE`, `TILE_TYPES`)

### File Organization
- **Components**: One component per file
- **Types**: Grouped by domain in types directory
- **Utilities**: Pure functions in utils directory
- **Styles**: Co-located with components

### Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Standard React/TypeScript rules
- **Prettier**: Consistent code formatting
- **Comments**: JSDoc for complex functions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Gaming! 🎮✨**
