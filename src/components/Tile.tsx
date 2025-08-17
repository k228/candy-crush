import React from 'react';
import { Tile as TileType } from '../types/game';
import './Tile.css';

interface TileProps {
  tile: TileType;
  isSelected: boolean;
  onClick: () => void;
}

const Tile: React.FC<TileProps> = ({ tile, isSelected, onClick }) => {
  return (
    <div
      className={`tile tile-${tile.type} ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    />
  );
};

export default Tile; 