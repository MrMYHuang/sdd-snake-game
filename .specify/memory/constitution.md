# Web App Constitution

## Core Principles

### I. Library-First
Every feature starts as a standalone library; Libraries must be self-contained, independently testable, documented; Clear purpose required - no organizational-only libraries
This principle ensures that we build modular components that can be reused across different parts of our application or even in other projects. It promotes better code organization and maintainability.

### II. CLI Interface
Every library exposes functionality via CLI; Text in/out protocol: stdin/args → stdout, errors → stderr; Support JSON + human-readable formats
This principle ensures that our libraries are accessible through command-line interfaces, making them easy to integrate into automated workflows and development processes.

### III. Test-First (NON-NEGOTIABLE)
TDD mandatory: Tests written → User approved → Tests fail → Then implement; Red-Green-Refactor cycle strictly enforced
This principle ensures that we write tests before implementation, which leads to better-designed code and higher quality software. It also ensures that our code is properly tested from the beginning.

### IV. Integration Testing
Focus areas requiring integration tests: New library contract tests, Contract changes, Inter-service communication, Shared schemas
This principle ensures that we properly test how different components interact with each other in our web application.

### V. Observability, Versioning & Breaking Changes, Simplicity
Text I/O ensures debuggability; Structured logging required; MAJOR.MINOR.BUILD format; Start simple, YAGNI principles
This principle ensures that our web application is observable and maintainable. We use semantic versioning for all components, and we follow YAGNI (You Aren't Gonna Need It) principles to keep our codebase simple and focused.

## Technology Stack

### Language/Version
TypeScript 5.x or higher

### Frameworks/Libraries
- React for frontend components (with TypeScript)
- Express.js or NestJS for backend services
- Jest and React Testing Library for testing

### Storage
PostgreSQL or MongoDB (depending on requirements)

### Target Platform
Web application running in modern browsers

## Development Workflow

### TDD Implementation Process
1. Create a test file for the new feature or component
2. Write tests that describe expected behavior (red state)
3. Run the test to confirm it fails
4. Implement code that makes tests pass (green state)
5. Refactor the implementation to improve quality while ensuring all tests still pass
6. Repeat for each feature or component

### Code Review Requirements
All PRs must verify compliance with the constitution principles and pass all automated tests before merging.

### Testing Gates
- Unit tests must cover 80%+ of code coverage for new features
- Integration tests required for all inter-component communication
- End-to-end tests for critical user flows

## Governance

### Constitution Supersedes All Other Practices
The constitution supersedes all other practices and guidelines in this project. Any deviation from the principles must be documented, justified, and approved by the core team.

### Amendments Process
1. Propose changes to the constitution in a pull request with clear rationale
2. Core team reviews and discusses proposed amendments
3. Changes must be approved by at least 75% of the core team members
4. Updated constitution version must be documented with release notes

### Versioning Policy
- MAJOR: Backward incompatible governance/principle removals or redefinitions.
- MINOR: New principle/section added or materially expanded guidance.
- PATCH: Clarifications, wording, typo fixes, non-semantic refinements.

### Compliance Review
All new features and components must be reviewed for compliance with the constitution principles before being merged into main branch.

**Version**: 1.1.0 | **Ratified**: 2025-10-21 | **Last Amended**: 2025-10-21