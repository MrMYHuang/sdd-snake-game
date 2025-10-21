import React, { useEffect, useState } from 'react';
import SnakeBlock from './SnakeBlock';
import FoodBlock from './FoodBlock';
import { GameBoardState } from '../game/GameBoardState';
import { SnakeGame } from '../game/SnakeGame';

interface GameBoardProps {
  boardSize: number;
  blockSize: number;
}

const GameBoard: React.FC<GameBoardProps> = ({ boardSize, blockSize }) => {
  const [gameState, setGameState] = useState<GameBoardState>(new GameBoardState(boardSize));
  const [gameStarted, setGameStarted] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    if (!gameStarted || isGameOver) return;

    const gameLoop = setInterval(() => {
      setGameState(prevState => {
        const newGame = new SnakeGame(prevState);
        return newGame.update();
      });
    }, 500); // Update every 500ms

    return () => clearInterval(gameLoop);
  }, [gameStarted, isGameOver]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!gameStarted || isGameOver) return;
      
      setGameState(prevState => {
        const newGame = new SnakeGame(prevState);
        switch(e.key) {
          case 'ArrowUp':
            return newGame.changeDirection('UP');
          case 'ArrowDown':
            return newGame.changeDirection('DOWN');
          case 'ArrowLeft':
            return newGame.changeDirection('LEFT');
          case 'ArrowRight':
            return newGame.changeDirection('RIGHT');
          default:
            return prevState;
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStarted, isGameOver]);

  const startGame = () => {
    setGameState(new GameBoardState(boardSize));
    setGameStarted(true);
    setIsGameOver(false);
  };

  const resetGame = () => {
    setGameState(new GameBoardState(boardSize));
    setIsGameOver(false);
  };

  // Calculate board pixels based on size and block size
  const boardPixels = boardSize * blockSize;

  return (
    <div className="game-board">
      {!gameStarted ? (
        <button onClick={startGame} className="start-button">
          Start Game
        </button>
      ) : isGameOver ? (
        <div className="game-over">
          <h2>Game Over!</h2>
          <button onClick={resetGame} className="start-button">
            Play Again
          </button>
        </div>
      ) : (
        <div 
          className="game-container"
          style={{ width: boardPixels, height: boardPixels }}
        >
          <div className="game-board-grid" style={{ 
            width: boardPixels, 
            height: boardPixels,
            display: 'grid',
            gridTemplateColumns: `repeat(${boardSize}, ${blockSize}px)`,
            gridTemplateRows: `repeat(${boardSize}, ${blockSize}px)`
          }}>
            {gameState.snakeBlocks.map((block, index) => {
              if (index === 0) {
                // Head of snake
                return <SnakeBlock 
                  key={`head-${index}`} 
                  blockSize={blockSize} 
                  isHead={true}
                  row={block.row}
                  col={block.col}
                />;
              } else {
                // Body of snake
                return <SnakeBlock 
                  key={`body-${index}`} 
                  blockSize={blockSize} 
                  isHead={false}
                  row={block.row}
                  col={block.col}
                />;
              }
            })}
            {gameState.foodPosition && (
              <FoodBlock 
                key="food" 
                blockSize={blockSize} 
                row={gameState.foodPosition.row}
                col={gameState.foodPosition.col}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GameBoard;