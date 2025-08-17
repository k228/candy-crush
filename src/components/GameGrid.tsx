import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Position, Tile } from '../types/game';
import { 
  generateGrid, 
  areAdjacent, 
  swapTiles, 
  findMatches, 
  removeMatches, 
  collapseTiles, 
  refillGrid, 
  calculateScore 
} from '../utils/gameLogic';
import TileComponent from './Tile';
import './GameGrid.css';

const GameGrid: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    grid: generateGrid(),
    score: 0,
    selectedTile: null,
    isAnimating: false
  });

  const handleTileClick = useCallback((position: Position) => {
    if (gameState.isAnimating) return;

    if (!gameState.selectedTile) {
      // First tile selection
      setGameState(prev => ({
        ...prev,
        selectedTile: position
      }));
    } else {
      // Second tile selection - attempt swap
      const firstTile = gameState.selectedTile;
      
      if (areAdjacent(firstTile, position)) {
        // Perform swap
        const newGrid = swapTiles(gameState.grid, firstTile, position);
        
        // Check for matches
        const matches = findMatches(newGrid);
        
        if (matches.length > 0) {
          // Valid move - process matches
          setGameState(prev => ({
            ...prev,
            grid: newGrid,
            selectedTile: null,
            isAnimating: true
          }));
          
          // Process matches with animation delay
          setTimeout(() => {
            processMatches(newGrid, matches);
          }, 300);
        } else {
          // Invalid move - revert swap
          const revertedGrid = swapTiles(newGrid, firstTile, position);
          setGameState(prev => ({
            ...prev,
            grid: revertedGrid,
            selectedTile: null
          }));
        }
      } else {
        // Not adjacent - select new tile
        setGameState(prev => ({
          ...prev,
          selectedTile: position
        }));
      }
    }
  }, [gameState]);

  const processMatches = useCallback((grid: Tile[][], matches: any[]) => {
    const scoreIncrease = calculateScore(matches);
    
    // Remove matches
    let newGrid = removeMatches(grid, matches);
    
    // Collapse tiles
    newGrid = collapseTiles(newGrid);
    
    // Refill grid
    const finalGrid = refillGrid(newGrid);
    
    setGameState(prev => ({
      ...prev,
      grid: finalGrid,
      score: prev.score + scoreIncrease,
      isAnimating: false
    }));
    
    // Check for new matches after refill
    setTimeout(() => {
      const newMatches = findMatches(finalGrid);
      if (newMatches.length > 0) {
        processMatches(finalGrid, newMatches);
      }
    }, 300);
  }, []);

  const resetGame = () => {
    setGameState({
      grid: generateGrid(),
      score: 0,
      selectedTile: null,
      isAnimating: false
    });
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Candy Crush</h1>
        <div className="score">Score: {gameState.score}</div>
        <button className="reset-button" onClick={resetGame}>
          New Game
        </button>
      </div>
      
      <div className="game-grid">
        {gameState.grid.map((row, rowIndex) => (
          <div key={rowIndex} className="grid-row">
            {row.map((tile, colIndex) => (
              <TileComponent
                key={tile.id}
                tile={tile}
                isSelected={
                  gameState.selectedTile?.row === rowIndex && 
                  gameState.selectedTile?.col === colIndex
                }
                onClick={() => handleTileClick({ row: rowIndex, col: colIndex })}
              />
            ))}
          </div>
        ))}
      </div>
      
      <div className="game-instructions">
        <p>Click tiles to select them, then click an adjacent tile to swap!</p>
        <p>Match 3 or more tiles in a row or column to score points.</p>
      </div>
    </div>
  );
};

export default GameGrid; 