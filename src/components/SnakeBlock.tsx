import React from 'react';

interface SnakeBlockProps {
  blockSize: number;
  isHead?: boolean;
  row: number;
  col: number;
}

const SnakeBlock: React.FC<SnakeBlockProps> = ({ blockSize, isHead = false, row, col }) => {
  return (
    <div 
      className={`snake-block ${isHead ? 'head' : 'body'}`}
      style={{
        width: blockSize,
        height: blockSize,
        backgroundColor: isHead ? '#2E7D32' : '#4CAF50',
        border: '1px solid #388E3C',
        gridRow: row + 1,
        gridColumn: col + 1
      }}
    />
  );
};

export default SnakeBlock;