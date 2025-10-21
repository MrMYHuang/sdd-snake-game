---
description: "Task list for snake game implementation"
---

# Tasks: Snake Game

**Input**: Design documents from `/specs/001-snake-game/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions
- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create project structure per implementation plan
- [ ] T002 Initialize TypeScript project with React dependencies
- [ ] T003 [P] Configure linting (ESLint) and formatting (Prettier) tools

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Setup environment configuration management
- [ ] T005 [P] Create basic component structure for frontend (src/components/)
- [ ] T006 [P] Setup testing framework with Jest and React Testing Library
- [ ] T007 Create base models/entities that all stories depend on

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Play Snake Game (Priority: P1) 🎯 MVP

**Goal**: Implement core snake game mechanics including board, snake movement, and keyboard controls

**Independent Test**: The game can be played from start to finish, demonstrating that the snake moves correctly and responds to keyboard input.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

**NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T010 [P] [US1] Unit test for snake movement logic in tests/unit/SnakeGame.test.ts
- [x] T011 [P] [US1] Unit test for collision detection in tests/unit/SnakeGame.test.ts
- [x] T012 [P] [US1] Integration test for game board rendering in tests/integration/GameBoard.integration.test.ts

### Implementation for User Story 1

- [x] T013 [P] [US1] Create GameBoard component in src/components/GameBoard.tsx
- [x] T014 [P] [US1] Create SnakeBlock component in src/components/SnakeBlock.tsx
- [x] T015 [P] [US1] Create FoodBlock component in src/components/FoodBlock.tsx
- [x] T016 [US1] Implement game state management in src/game/GameBoardState.ts
- [x] T017 [US1] Implement core snake game logic in src/game/SnakeGame.ts
- [x] T018 [US1] Add CSS styling for game board in src/styles/game.css
- [x] T019 [US1] Add keyboard input handling in src/components/GameBoard.tsx
- [x] T020 [US1] Add game loop with 0.5 second interval in src/game/SnakeGame.ts

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Snake Growth Mechanics (Priority: P2)

**Goal**: Implement snake growth when food is consumed and new food placement logic

**Independent Test**: The user can verify that when the snake eats food, it grows by one block and a new food item appears.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T021 [P] [US2] Unit test for snake growth logic in tests/unit/SnakeGame.test.ts
- [ ] T022 [P] [US2] Unit test for food placement logic in tests/unit/SnakeGame.test.ts

### Implementation for User Story 2

- [ ] T023 [P] [US2] Update GameBoardState.ts to handle snake growth
- [ ] T024 [P] [US2] Update SnakeGame.ts to handle food consumption and snake growth
- [ ] T025 [US2] Implement new food placement logic in src/game/SnakeGame.ts
- [ ] T026 [US2] Add tests for food placement in tests/unit/SnakeGame.test.ts

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Game State Management (Priority: P3)

**Goal**: Implement complete game state management including collision detection and game over conditions

**Independent Test**: The game properly handles all game states including starting, playing, and ending with appropriate feedback.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T027 [P] [US3] Unit test for wall collision detection in tests/unit/SnakeGame.test.ts
- [ ] T028 [P] [US3] Unit test for self-collision detection in tests/unit/SnakeGame.test.ts

### Implementation for User Story 3

- [ ] T029 [P] [US3] Update GameBoardState.ts to handle game over state
- [ ] T030 [P] [US3] Update SnakeGame.ts to handle game over conditions
- [ ] T031 [US3] Implement wall collision detection in src/game/SnakeGame.ts
- [ ] T032 [US3] Implement self-collision detection in src/game/SnakeGame.ts
- [ ] T033 [US3] Add game over UI in src/components/GameBoard.tsx

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] TXXX [P] Documentation updates in docs/
- [ ] TXXX Code cleanup and refactoring
- [ ] TXXX Performance optimization across all stories
- [ ] TXXX [P] Additional unit tests in tests/unit/
- [ ] TXXX Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Unit test for snake movement logic in tests/unit/SnakeGame.test.ts"
Task: "Unit test for collision detection in tests/unit/SnakeGame.test.ts"

# Launch all components for User Story 1 together:
Task: "Create GameBoard component in src/components/GameBoard.tsx"
Task: "Create SnakeBlock component in src/components/SnakeBlock.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence