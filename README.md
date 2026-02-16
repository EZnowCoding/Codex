# Snake (Beginner Scaffold)

This is a zero-dependency Snake project scaffold so you can learn structure first.

## Project layout

- `index.html`: main page
- `src/game.js`: deterministic core game logic (state, movement, collisions, food)
- `src/main.js`: UI wiring, rendering, controls, game loop
- `src/styles.css`: minimal styling
- `tests/logic.test.html`: basic browser-based logic tests

## Run locally

1. From this folder, start a static server:
   - `python3 -m http.server 8000`
2. Open:
   - Game: [http://localhost:8000/index.html](http://localhost:8000/index.html)
   - Tests: [http://localhost:8000/tests/logic.test.html](http://localhost:8000/tests/logic.test.html)

## Controls

- Keyboard: arrow keys or `W/A/S/D`
- Pause/resume: `Space` or `P`
- Restart: Restart button
- Mobile: on-screen direction buttons
