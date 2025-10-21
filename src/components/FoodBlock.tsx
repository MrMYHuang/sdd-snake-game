import React from 'react';

interface FoodBlockProps {
  blockSize: number;
  row: number;
  col: number;
}

const FoodBlock: React.FC<FoodBlockProps> = ({ blockSize, row, col }) => {
  return (
    <div 
      className="food-block"
      style={{
        width: blockSize,
        height: blockSize,
        backgroundColor: '#F44336',
        border: '1px solid #D32F2F',
        gridRow: row + 1,
        gridColumn: col + 1
      }}
    />
  );
};

export default FoodBlock;