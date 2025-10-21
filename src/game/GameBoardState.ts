export interface Position {
  row: number;
  col: number;
}

export class GameBoardState {
  boardSize: number;
  snakeBlocks: Position[];
  foodPosition: Position;
  direction: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
  isGameOver: boolean;
  
  constructor(boardSize: number) {
    this.boardSize = boardSize;
    // Initialize snake at center
    const initialRow = Math.floor(boardSize / 2);
    const initialCol = Math.floor(boardSize / 2);
    
    this.snakeBlocks = [
      { row: initialRow, col: initialCol }
    ];
    
    this.foodPosition = this.generateFood();
    this.direction = 'UP';
    this.isGameOver = false;
  }
  
  // Generate food at random position that doesn't overlap with snake
  generateFood(): Position {
    const newFoodPosition = {
      row: Math.floor(Math.random() * this.boardSize),
      col: Math.floor(Math.random() * this.boardSize)
    };
    
    // Make sure food doesn't appear on the snake
    const isOnSnake = this.snakeBlocks.some(block => 
      block.row === newFoodPosition.row && block.col === newFoodPosition.col
    );
    
    if (isOnSnake) {
      return this.generateFood();
    }
    
    return newFoodPosition;
  }

  // Update snake position based on direction
  moveSnake(): Position[] {
    if (this.snakeBlocks.length === 0) return [];
    
    const head = this.snakeBlocks[0];
    let newHead: Position;
    
    switch(this.direction) {
      case 'UP':
        newHead = { row: head.row - 1, col: head.col };
        break;
      case 'DOWN':
        newHead = { row: head.row + 1, col: head.col };
        break;
      case 'LEFT':
        newHead = { row: head.row, col: head.col - 1 };
        break;
      case 'RIGHT':
        newHead = { row: head.row, col: head.col + 1 };
        break;
      default:
        newHead = { row: head.row, col: head.col };
    }
    
    // Add the new head to snake
    const newSnake = [newHead, ...this.snakeBlocks];
    
    return newSnake;
  }
  
  // Check if collision occurs (wall or self)
  checkCollision(newHead: Position): boolean {
    // Wall collision
    if (
      newHead.row < 0 || 
      newHead.row >= this.boardSize || 
      newHead.col < 0 || 
      newHead.col >= this.boardSize
    ) {
      return true;
    }
    
    // Self collision (skip the tail since it will move)
    for (let i = 0; i < this.snakeBlocks.length - 1; i++) {
      const block = this.snakeBlocks[i];
      
      if (block.row === newHead.row && block.col === newHead.col) {
        return true;
      }
    }
    
    return false;
  }
  
  // Grow snake when it eats food
  growSnake(newHead: Position): Position[] {
    const newSnake = [newHead, ...this.snakeBlocks];
    
    // If snake eats food, don't remove tail
    if (newHead.row === this.foodPosition.row && newHead.col === this.foodPosition.col) {
      // Generate new food position, not removing tail
      this.foodPosition = this.generateFood();
    } else {
      // Remove tail if no food was eaten
      newSnake.pop();
    }
    
    return newSnake;
  }
  
  // Update board state to reflect snake movement and food collection
  update(): GameBoardState {
    const newSnake = this.moveSnake();
    
    // Check if snake collides with anything
    const head = newSnake[0];
    const collision = this.checkCollision(head);
    
    if (collision) {
      // For now, just reset the game - this will be enhanced later
      return new GameBoardState(this.boardSize);
    }
    
    const grownSnake = this.growSnake(head);
    
    // Return new state with updated snake and food
    const newState = new GameBoardState(this.boardSize);
    newState.snakeBlocks = grownSnake;
    newState.foodPosition = this.foodPosition;
    newState.direction = this.direction;
    
    return newState;
  }
}