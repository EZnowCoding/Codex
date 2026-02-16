import { createInitialState, setDirection, step, togglePause } from './game.js';

const boardEl = document.getElementById('board');
const scoreEl = document.getElementById('score');
const statusEl = document.getElementById('status');
const pauseBtn = document.getElementById('pause-btn');
const restartBtn = document.getElementById('restart-btn');
const controlButtons = document.querySelectorAll('[data-dir]');

const BASE_TICK_MS = 120;
const MIN_TICK_MS = 60;
const SPEED_STEP_MS = 10;
const SCORE_PER_STEP = 5;
let state = createInitialState();
let timerId = null;

function restart() {
  state = createInitialState(state.width, state.height);
  startLoop();
  render();
}

function getTickMs(score) {
  const steps = Math.floor(score / SCORE_PER_STEP);
  return Math.max(MIN_TICK_MS, BASE_TICK_MS - steps * SPEED_STEP_MS);
}

function startLoop() {
  stopLoop();
  const runTick = () => {
    state = step(state);
    render();
    if (state.gameOver || state.paused) {
      timerId = null;
      return;
    }
    timerId = setTimeout(runTick, getTickMs(state.score));
  };
  timerId = setTimeout(runTick, getTickMs(state.score));
}

function stopLoop() {
  if (timerId) {
    clearTimeout(timerId);
    timerId = null;
  }
}

function render() {
  boardEl.style.setProperty('--cols', String(state.width));
  boardEl.style.setProperty('--rows', String(state.height));
  boardEl.innerHTML = '';

  const snakeCells = new Set(state.snake.map((part) => `${part.x},${part.y}`));
  const head = state.snake[0];

  for (let y = 0; y < state.height; y += 1) {
    for (let x = 0; x < state.width; x += 1) {
      const cell = document.createElement('div');
      cell.className = 'cell';

      const key = `${x},${y}`;
      if (state.food && state.food.x === x && state.food.y === y) {
        cell.classList.add('food');
      }
      if (snakeCells.has(key)) {
        cell.classList.add('snake');
      }
      if (head.x === x && head.y === y) {
        cell.classList.add('head');
      }

      boardEl.appendChild(cell);
    }
  }

  scoreEl.textContent = String(state.score);

  if (state.gameOver) {
    statusEl.textContent = 'Game over';
    pauseBtn.textContent = 'Pause';
  } else if (state.paused) {
    statusEl.textContent = 'Paused';
    pauseBtn.textContent = 'Resume';
  } else {
    statusEl.textContent = 'Running';
    pauseBtn.textContent = 'Pause';
  }
}

function changeDirection(next) {
  state = setDirection(state, next);
}

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'arrowup' || key === 'w') changeDirection('up');
  if (key === 'arrowdown' || key === 's') changeDirection('down');
  if (key === 'arrowleft' || key === 'a') changeDirection('left');
  if (key === 'arrowright' || key === 'd') changeDirection('right');

  if (key === ' ' || key === 'p') {
    state = togglePause(state);
    if (state.paused || state.gameOver) {
      stopLoop();
    } else {
      startLoop();
    }
    render();
  }
});

pauseBtn.addEventListener('click', () => {
  state = togglePause(state);
  if (state.paused || state.gameOver) {
    stopLoop();
  } else {
    startLoop();
  }
  render();
});

restartBtn.addEventListener('click', restart);

controlButtons.forEach((button) => {
  button.addEventListener('click', () => {
    changeDirection(button.dataset.dir);
  });
});

startLoop();
render();
