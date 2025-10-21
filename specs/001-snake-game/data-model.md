# Data Model: Snake Game

## Entities

### GameBoard
- **Description**: Represents the 8x8 grid where game elements are placed
- **Fields**:
  - `width`: Number (8) - Fixed width of the game board
  - `height`: Number (8) - Fixed height of the game board
  - `grid`: Array<Array<boolean>> - 2D array representing occupied cells (true = occupied, false = empty)
- **Relationships**: 
  - Contains Snake and Food entities
- **Validation Rules**:
  - Width and height must be fixed at 8 for this implementation
  - Grid dimensions must match width and height

### Snake
- **Description**: A chain of blocks that moves on the board, with head and tail positions
- **Fields**:
  - `body`: Array<{x: number, y: number}> - List of coordinates for each block in the snake
  - `direction`: "UP" | "DOWN" | "LEFT" | "RIGHT" - Current movement direction
- **Relationships**:
  - Belongs to GameBoard
- **Validation Rules**:
  - Body must contain at least one block (initially one red block)
  - Direction must be one of the four cardinal directions
  - Body positions must be within board boundaries

### Food
- **Description**: An item placed randomly on the board that causes snake growth when consumed
- **Fields**:
  - `position`: {x: number, y: number} - Coordinate where food is placed
- **Relationships**:
  - Belongs to GameBoard
- **Validation Rules**:
  - Position must be within board boundaries (0-7 for both x and y)
  - Position must not overlap with any snake body block

## State Transitions

### Game States
1. **Ready**: Initial state where game board is initialized and snake is placed randomly
2. **Playing**: Active gameplay with snake moving at 0.5 second intervals
3. **Game Over**: Final state when collision occurs (wall or self)
4. **Paused**: Temporary pause in gameplay (not currently required but could be added)

### Snake Movement Transitions
1. **Start**: Snake placed at random position with random initial direction
2. **Move**: Snake advances one block in current direction, updating body positions
3. **Grow**: When food is consumed, new head block added to snake body
4. **Change Direction**: User input changes direction (with orthogonal constraint)
5. **Collision**: Game over state triggered when snake hits wall or itself

## Data Flow

### Initialization
1. Create GameBoard with 8x8 grid (all false)
2. Place Snake at random position on board
3. Set initial direction to random cardinal direction (UP, DOWN, LEFT, RIGHT)
4. Place Food at random position not occupied by snake

### Game Loop
1. Move Snake one block in current direction (update body positions)
2. Check for collisions with walls or self
3. If collision occurs, transition to Game Over state
4. Check if Snake head position matches Food position:
   - If yes, grow snake and place new food
   - If no, continue with normal movement

### State Updates
1. When Snake grows: Add new block to end of body array
2. When Food is consumed: Remove current food and place new one at random position
3. When direction changes: Update Snake.direction field with constraint validation

## Validation Rules

### Board Validation
- Width and height must be exactly 8 (no variation allowed)
- Grid array dimensions must match board width/height

### Snake Validation
- Body array must not be empty (minimum one block)
- All body positions must be within board boundaries
- Body array cannot contain duplicate coordinates (except for self-collision)

### Food Validation
- Position must be within board boundaries (0-7, 0-7)
- Position cannot overlap with any snake body block