import { GameBoardState, Position } from './GameBoardState';

export class SnakeGame {
  gameState: GameBoardState;
  
  constructor(initialState: GameBoardState) {
    this.gameState = initialState;
  }
  
  // Update game state (snake movement and food collection)
  update(): GameBoardState {
    return this.gameState.update();
  }
  
  // Change snake direction (if not reversing)
  changeDirection(newDirection: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'): GameBoardState {
    // Prevent reversing (can't go opposite direction)
    const reverses = [
      { from: 'UP', to: 'DOWN' },
      { from: 'DOWN', to: 'UP' },
      { from: 'LEFT', to: 'RIGHT' },
      { from: 'RIGHT', to: 'LEFT' }
    ];
    
    const isReversing = reverses.some(r => 
      r.from === this.gameState.direction && r.to === newDirection
    );
    
    if (!isReversing) {
      this.gameState.direction = newDirection;
    }
    
    return this.gameState;
  }
  
  // Get the current state
  getGameState(): GameBoardState {
    return this.gameState;
  }
}