# Development Guide

## 🚀 Getting Started

### Prerequisites
- **Node.js**: Version 14 or higher
- **npm**: Version 6 or higher (or yarn)
- **Git**: For version control
- **VS Code**: Recommended IDE with TypeScript support

### Initial Setup
```bash
# Clone the repository
git clone <repository-url>
cd new-candy-crush

# Install dependencies
npm install

# Start development server
npm start
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure Deep Dive

### Directory Organization
```
new-candy-crush/
├── public/                 # Static assets
├── src/                    # Source code
│   ├── components/         # React components
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Utility functions and game logic
│   ├── App.tsx            # Main application component
│   └── index.tsx          # Application entry point
├── docs/                  # Documentation
├── package.json           # Dependencies and scripts
└── tsconfig.json          # TypeScript configuration
```

### File Naming Conventions
- **Components**: PascalCase (e.g., `GameGrid.tsx`)
- **Utilities**: camelCase (e.g., `gameLogic.ts`)
- **Types**: camelCase (e.g., `game.ts`)
- **CSS**: Same name as component (e.g., `GameGrid.css`)

## 🔧 Development Workflow

### 1. Understanding the Codebase

#### Start with Types (`src/types/game.ts`)
```typescript
// Core game types - understand these first
export type TileType = 'red' | 'blue' | 'green' | 'yellow';
export interface Position { row: number; col: number; }
export interface Tile { id: string; type: TileType; position: Position; }
export interface GameState { grid: Tile[][]; score: number; selectedTile: Position | null; isAnimating: boolean; }
```

#### Review Game Logic (`src/utils/gameLogic.ts`)
- **Pure functions**: Each function has a single responsibility
- **No side effects**: Functions don't modify external state
- **Testable**: Easy to unit test in isolation

#### Examine Components (`src/components/`)
- **GameGrid.tsx**: Main game logic and state management
- **Tile.tsx**: Simple presentational component
- **CSS files**: Styling for each component

### 2. Making Changes

#### Adding New Features
1. **Define types first** in `src/types/game.ts`
2. **Add game logic** in `src/utils/gameLogic.ts`
3. **Update components** in `src/components/`
4. **Add styling** in corresponding CSS files
5. **Test thoroughly** before committing

#### Example: Adding a New Tile Type
```typescript
// 1. Update types
export type TileType = 'red' | 'blue' | 'green' | 'yellow' | 'purple';

// 2. Update game logic
const TILE_TYPES: TileType[] = ['red', 'blue', 'green', 'yellow', 'purple'];

// 3. Add CSS styling
.tile-purple {
  background: linear-gradient(135deg, #a55eea, #8b5cf6);
  color: white;
}
```

### 3. Code Quality Standards

#### TypeScript Best Practices
```typescript
// ✅ Good: Explicit typing
const handleClick = (position: Position): void => {
  // implementation
};

// ❌ Bad: Implicit any
const handleClick = (position) => {
  // implementation
};
```

#### React Best Practices
```typescript
// ✅ Good: Memoized callbacks
const handleTileClick = useCallback((position: Position) => {
  // implementation
}, [dependencies]);

// ✅ Good: Proper key props
{tiles.map((tile, index) => (
  <Tile key={tile.id} tile={tile} />
))}
```

#### CSS Best Practices
```css
/* ✅ Good: BEM methodology */
.game-grid__tile--selected {
  border-color: #fff;
}

/* ✅ Good: CSS custom properties */
.tile {
  --tile-size: 50px;
  width: var(--tile-size);
  height: var(--tile-size);
}
```

## 🧪 Testing Strategy

### Unit Testing
```typescript
// Example test for game logic
describe('findMatches', () => {
  it('should detect horizontal matches', () => {
    const grid = createTestGrid([
      ['red', 'red', 'red', 'blue'],
      ['blue', 'green', 'yellow', 'red']
    ]);
    
    const matches = findMatches(grid);
    expect(matches).toHaveLength(1);
    expect(matches[0].type).toBe('row');
  });
});
```

### Component Testing
```typescript
// Example test for Tile component
describe('Tile', () => {
  it('should render with correct color class', () => {
    const tile = { id: '1', type: 'red', position: { row: 0, col: 0 } };
    render(<Tile tile={tile} isSelected={false} onClick={jest.fn()} />);
    
    expect(screen.getByRole('button')).toHaveClass('tile-red');
  });
});
```

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## 🔍 Debugging Guide

### Common Issues and Solutions

#### 1. TypeScript Errors
```bash
# Check TypeScript compilation
npx tsc --noEmit

# Fix auto-fixable issues
npx tsc --noEmit --fix
```

#### 2. React DevTools
- Install React DevTools browser extension
- Inspect component state and props
- Monitor re-renders and performance

#### 3. Console Debugging
```typescript
// Add debug logs
console.log('Game state:', gameState);
console.log('Matches found:', matches);

// Use React DevTools Profiler for performance issues
```

#### 4. CSS Debugging
```css
/* Add temporary debugging styles */
.tile {
  border: 2px solid red !important;
}

/* Use browser dev tools to inspect styles */
```

### Performance Debugging
```typescript
// Monitor component re-renders
const GameGrid = React.memo(() => {
  console.log('GameGrid re-rendered');
  // component logic
});

// Profile expensive operations
const expensiveOperation = useMemo(() => {
  console.time('expensiveOperation');
  const result = performExpensiveCalculation();
  console.timeEnd('expensiveOperation');
  return result;
}, [dependencies]);
```

## 🚀 Deployment

### Building for Production
```bash
# Create production build
npm run build

# Test production build locally
npx serve -s build
```

### Environment Variables
```bash
# Create .env file for environment-specific settings
REACT_APP_API_URL=https://api.example.com
REACT_APP_DEBUG_MODE=false
```

### Deployment Platforms
- **Netlify**: Drag and drop `build` folder
- **Vercel**: Connect GitHub repository
- **GitHub Pages**: Use `gh-pages` package
- **AWS S3**: Upload `build` folder to S3 bucket

## 🔄 Contributing Guidelines

### Pull Request Process
1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/new-feature`
3. **Make your changes** following the coding standards
4. **Add tests** for new functionality
5. **Update documentation** if needed
6. **Submit a pull request** with clear description

### Commit Message Convention
```
type(scope): description

feat(game): add power-up tiles
fix(logic): resolve match detection bug
docs(readme): update installation instructions
style(tiles): improve color contrast
refactor(grid): simplify state management
test(logic): add unit tests for match detection
```

### Code Review Checklist
- [ ] Code follows TypeScript best practices
- [ ] Components are properly typed
- [ ] Game logic functions are pure and testable
- [ ] CSS follows the design system
- [ ] Tests are included for new functionality
- [ ] Documentation is updated
- [ ] No console errors or warnings
- [ ] Performance is not degraded

## 🎯 Feature Development Examples

### Example 1: Adding Sound Effects
```typescript
// 1. Add sound types
export interface SoundEffects {
  match: string;
  swap: string;
  select: string;
}

// 2. Create sound utility
export const playSound = (sound: keyof SoundEffects) => {
  const audio = new Audio(sounds[sound]);
  audio.play().catch(console.error);
};

// 3. Integrate into game logic
const handleTileClick = useCallback((position: Position) => {
  playSound('select');
  // existing logic
}, []);
```

### Example 2: Adding Power-ups
```typescript
// 1. Extend types
export type PowerUpType = 'bomb' | 'line-clear' | 'color-change';
export interface PowerUp {
  type: PowerUpType;
  position: Position;
}

// 2. Add power-up logic
export const activatePowerUp = (grid: Tile[][], powerUp: PowerUp): Tile[][] => {
  switch (powerUp.type) {
    case 'bomb':
      return applyBombEffect(grid, powerUp.position);
    case 'line-clear':
      return applyLineClearEffect(grid, powerUp.position);
    default:
      return grid;
  }
};

// 3. Update game state
interface GameState {
  grid: Tile[][];
  score: number;
  selectedTile: Position | null;
  isAnimating: boolean;
  powerUps: PowerUp[]; // New field
}
```

### Example 3: Adding Levels
```typescript
// 1. Define level structure
export interface Level {
  id: number;
  targetScore: number;
  moves: number;
  specialTiles: SpecialTile[];
}

// 2. Create level management
export const loadLevel = (levelId: number): Level => {
  return levels.find(level => level.id === levelId) || defaultLevel;
};

// 3. Update game state
interface GameState {
  grid: Tile[][];
  score: number;
  selectedTile: Position | null;
  isAnimating: boolean;
  currentLevel: Level; // New field
  movesRemaining: number; // New field
}
```

## 📚 Learning Resources

### React & TypeScript
- [React Documentation](https://reactjs.org/docs/getting-started.html)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

### Game Development
- [Game Development Patterns](https://gameprogrammingpatterns.com/)
- [Match-3 Game Mechanics](https://en.wikipedia.org/wiki/Match_three_game)

### CSS & Design
- [CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [Glassmorphism Design](https://css-tricks.com/glassmorphism-and-css/)

---

This development guide should help you understand the codebase structure and contribute effectively to the project. Remember to always follow the established patterns and maintain code quality standards. 