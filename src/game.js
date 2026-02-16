const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const OPPOSITE = {
  up: 'down',
  down: 'up',
  left: 'right',
  right: 'left',
};

export function createInitialState(width = 20, height = 20, rng = Math.random) {
  const start = { x: Math.floor(width / 2), y: Math.floor(height / 2) };
  const snake = [
    start,
    { x: start.x - 1, y: start.y },
    { x: start.x - 2, y: start.y },
  ];

  return {
    width,
    height,
    snake,
    direction: 'right',
    pendingDirection: 'right',
    food: spawnFood(snake, width, height, rng),
    score: 0,
    gameOver: false,
    paused: false,
  };
}

export function setDirection(state, nextDirection) {
  if (!DIRECTIONS[nextDirection]) {
    return state;
  }
  if (OPPOSITE[state.direction] === nextDirection) {
    return state;
  }

  return {
    ...state,
    pendingDirection: nextDirection,
  };
}

export function togglePause(state) {
  if (state.gameOver) {
    return state;
  }
  return {
    ...state,
    paused: !state.paused,
  };
}

export function step(state, rng = Math.random) {
  if (state.gameOver || state.paused) {
    return state;
  }

  const direction = state.pendingDirection;
  const delta = DIRECTIONS[direction];
  const head = state.snake[0];
  const nextHead = { x: head.x + delta.x, y: head.y + delta.y };
  const ateFood = !!state.food && nextHead.x === state.food.x && nextHead.y === state.food.y;
  const collisionSnake = ateFood ? state.snake : state.snake.slice(0, -1);

  if (hitsWall(nextHead, state.width, state.height) || hitsSelf(nextHead, collisionSnake)) {
    return {
      ...state,
      direction,
      gameOver: true,
    };
  }

  const nextSnake = [nextHead, ...state.snake];

  if (!ateFood) {
    nextSnake.pop();
  }

  return {
    ...state,
    snake: nextSnake,
    direction,
    food: ateFood ? spawnFood(nextSnake, state.width, state.height, rng) : state.food,
    score: ateFood ? state.score + 1 : state.score,
  };
}

export function spawnFood(snake, width, height, rng = Math.random) {
  const occupied = new Set(snake.map((part) => `${part.x},${part.y}`));
  const free = [];

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const key = `${x},${y}`;
      if (!occupied.has(key)) {
        free.push({ x, y });
      }
    }
  }

  if (free.length === 0) {
    return null;
  }

  const index = Math.floor(rng() * free.length);
  return free[index];
}

function hitsWall(point, width, height) {
  return point.x < 0 || point.y < 0 || point.x >= width || point.y >= height;
}

function hitsSelf(head, snake) {
  return snake.some((part) => part.x === head.x && part.y === head.y);
}
