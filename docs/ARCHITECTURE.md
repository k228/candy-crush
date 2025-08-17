# Architecture Documentation

## Overview

This document provides a detailed explanation of the technical architecture, design patterns, and implementation decisions for the Candy Crush match-3 game.

## 🏗️ System Architecture

### High-Level Design

The application follows a **component-based architecture** with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                    Presentation Layer                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   App.tsx   │  │  GameGrid   │  │       Tile          │  │
│  │             │  │             │  │                     │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Business Logic Layer                    │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                 gameLogic.ts                            │ │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐ │ │
│  │  │ Grid Mgmt   │ │ Game Mech   │ │    Match Logic      │ │ │
│  │  └─────────────┘ └─────────────┘ └─────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Data Layer                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                   types/game.ts                         │ │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐ │ │
│  │  │   Tile      │ │ GameState   │ │     Position        │ │ │
│  │  └─────────────┘ └─────────────┘ └─────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## 📁 Component Architecture

### 1. App Component (`App.tsx`)
**Role**: Application entry point and root component
**Responsibilities**:
- Renders the main game component
- Provides global styling context
- Handles app-level concerns

**Design Pattern**: Container Component

### 2. GameGrid Component (`GameGrid.tsx`)
**Role**: Main game orchestrator and state manager
**Responsibilities**:
- Manages game state (grid, score, selection, animations)
- Handles user interactions (tile clicks)
- Coordinates game flow (selection → swap → match → cascade)
- Renders the game grid and UI elements

**State Management**:
```typescript
interface GameState {
  grid: Tile[][];           // Current game board
  score: number;            // Player's score
  selectedTile: Position | null;  // Currently selected tile
  isAnimating: boolean;     // Animation state for cascading
}
```

**Key Methods**:
- `handleTileClick()`: Manages tile selection and swapping
- `processMatches()`: Orchestrates match processing pipeline
- `resetGame()`: Resets game to initial state

**Design Pattern**: Smart Component (Container)

### 3. Tile Component (`Tile.tsx`)
**Role**: Individual tile representation
**Responsibilities**:
- Renders individual tile with proper styling
- Handles click events
- Shows selection state

**Props Interface**:
```typescript
interface TileProps {
  tile: TileType;           // Tile data
  isSelected: boolean;      // Selection state
  onClick: () => void;      // Click handler
}
```

**Design Pattern**: Presentational Component (Dumb Component)

## 🔧 Game Logic Architecture

### Pure Function Design

All game logic functions are **pure functions** with the following characteristics:
- **No side effects**: Functions don't modify external state
- **Deterministic**: Same inputs always produce same outputs
- **Testable**: Easy to unit test in isolation
- **Composable**: Functions can be combined to create complex behaviors

### Core Functions Breakdown

#### 1. Grid Management Functions
```typescript
generateGrid(): Tile[][]
generateRandomTile(row: number, col: number): Tile
```
**Purpose**: Create and initialize the game board
**Design**: Factory pattern for tile creation

#### 2. Game Mechanics Functions
```typescript
areAdjacent(pos1: Position, pos2: Position): boolean
swapTiles(grid: Tile[][], pos1: Position, pos2: Position): Tile[][]
```
**Purpose**: Handle tile movement and validation
**Design**: Utility functions with clear input/output contracts

#### 3. Match Detection Functions
```typescript
findMatches(grid: Tile[][]): Match[]
```
**Purpose**: Detect valid matches in rows and columns
**Algorithm**: Linear scan with counting mechanism
**Complexity**: O(n²) where n is grid size

#### 4. Match Processing Functions
```typescript
removeMatches(grid: Tile[][], matches: Match[]): (Tile | null)[][]
collapseTiles(grid: (Tile | null)[][]): (Tile | null)[][]
refillGrid(grid: (Tile | null)[][]): Tile[][]
```
**Purpose**: Process matches through removal, collapse, and refill phases
**Design**: Pipeline pattern for sequential processing

## 🎯 Data Flow Architecture

### State Management Flow

```
User Action → Component → State Update → Re-render → UI Update
     ↓           ↓           ↓           ↓         ↓
  Click Tile → GameGrid → setGameState → React → Visual Change
```

### Game State Flow

```
Initial State → User Selection → Tile Swap → Match Check → Match Processing → New State
     ↓              ↓              ↓           ↓              ↓              ↓
  Empty Grid → Selected Tile → Swapped Grid → Matches Found → Processed Grid → Updated Grid
```

### Match Processing Pipeline

```
1. Remove Matches → 2. Collapse Tiles → 3. Refill Grid → 4. Check New Matches
       ↓                    ↓                ↓                ↓
   Set to null → Move down → Add new tiles → Recursive check
```

## 🔄 Event Handling Architecture

### Click Event Flow

```typescript
Tile Click → Tile Component → GameGrid handleTileClick → State Update → Re-render
```

### Selection Logic

```typescript
if (!selectedTile) {
  // First click: select tile
  setSelectedTile(position)
} else if (areAdjacent(selectedTile, position)) {
  // Second click on adjacent: attempt swap
  const newGrid = swapTiles(grid, selectedTile, position)
  const matches = findMatches(newGrid)
  
  if (matches.length > 0) {
    // Valid move: process matches
    processMatches(newGrid, matches)
  } else {
    // Invalid move: revert swap
    revertSwap(newGrid, selectedTile, position)
  }
} else {
  // Second click on non-adjacent: select new tile
  setSelectedTile(position)
}
```

## 🎨 Styling Architecture

### CSS Organization

#### 1. Global Styles (`App.css`)
- CSS resets and base styles
- Global typography and spacing
- Box-sizing and font settings

#### 2. Component-Specific Styles
- **GameGrid.css**: Layout, containers, and game UI
- **Tile.css**: Individual tile styling and colors

### Design System

#### Color System
```css
/* Primary Colors */
--red-primary: #ff6b6b;
--red-secondary: #ee5a52;
--blue-primary: #4a90e2;
--blue-secondary: #357abd;
--green-primary: #45b7d1;
--green-secondary: #96ceb4;
--yellow-primary: #ffeaa7;
--yellow-secondary: #fdcb6e;
```

#### Spacing System
```css
/* Consistent spacing */
--spacing-xs: 5px;
--spacing-sm: 10px;
--spacing-md: 20px;
--spacing-lg: 30px;
--spacing-xl: 40px;
```

#### Animation System
```css
/* Transition timing */
--transition-fast: 0.2s ease;
--transition-normal: 0.3s ease;
--transition-slow: 0.5s ease;
```

## 🔒 Type Safety Architecture

### TypeScript Integration

#### Strict Type Checking
- **No implicit any**: All types must be explicitly defined
- **Null safety**: Proper handling of null/undefined values
- **Interface contracts**: Clear contracts for all data structures

#### Type Definitions Strategy
```typescript
// Domain-specific types
export type TileType = 'red' | 'blue' | 'green' | 'yellow';

// Structural types
export interface Position {
  row: number;
  col: number;
}

// Complex state types
export interface GameState {
  grid: Tile[][];
  score: number;
  selectedTile: Position | null;
  isAnimating: boolean;
}
```

## ⚡ Performance Architecture

### Optimization Strategies

#### 1. React Optimizations
- **useCallback**: Memoize event handlers to prevent unnecessary re-renders
- **useMemo**: Memoize expensive calculations
- **Key props**: Proper React keys for list rendering

#### 2. Algorithm Optimizations
- **Efficient match detection**: Single-pass algorithms
- **Minimal state updates**: Batch updates when possible
- **Immutable updates**: Prevent unnecessary re-renders

#### 3. Rendering Optimizations
- **Component splitting**: Separate concerns for better performance
- **Conditional rendering**: Only render what's needed
- **CSS optimizations**: Use transform/opacity for animations

## 🧪 Testing Architecture

### Testing Strategy

#### Unit Tests
- **Pure functions**: Test all game logic functions
- **Component tests**: Test component behavior and props
- **Type tests**: Ensure TypeScript types are correct

#### Integration Tests
- **Game flow**: Test complete game scenarios
- **User interactions**: Test click and selection behavior
- **State management**: Test state transitions

#### Test Structure
```
tests/
├── unit/
│   ├── gameLogic.test.ts
│   └── utils.test.ts
├── components/
│   ├── GameGrid.test.tsx
│   └── Tile.test.tsx
└── integration/
    └── gameFlow.test.ts
```

## 🔮 Scalability Considerations

### Future Enhancements

#### 1. State Management Evolution
- **Redux/Zustand**: For complex state management
- **Context API**: For theme and settings
- **Local storage**: For persistence

#### 2. Performance Scaling
- **Virtual scrolling**: For larger grids
- **Web Workers**: For heavy computations
- **Lazy loading**: For additional features

#### 3. Feature Scaling
- **Plugin system**: For power-ups and special tiles
- **Level system**: For progressive difficulty
- **Multiplayer**: For competitive play

## 📊 Code Quality Metrics

### Maintainability
- **Cyclomatic complexity**: Low complexity functions
- **Function length**: Short, focused functions
- **File organization**: Clear separation of concerns

### Readability
- **Naming conventions**: Clear, descriptive names
- **Comments**: JSDoc for complex functions
- **Code structure**: Logical flow and organization

### Testability
- **Pure functions**: Easy to test in isolation
- **Dependency injection**: Mockable dependencies
- **Clear interfaces**: Well-defined contracts

---

This architecture provides a solid foundation for the current game while maintaining flexibility for future enhancements and scalability. 