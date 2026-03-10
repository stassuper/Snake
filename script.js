const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreDiv = document.getElementById('score');

const grid = 15;
const tileCount = 20;
let snake = [{ x: 10, y: 10 }];
let food = { x: 15, y: 15 };
let velocity = { x: 0, y: 0 };
let score = 0;

function draw() {
  // Фон
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Еда
  ctx.fillStyle = 'red';
  ctx.fillRect(food.x * grid, food.y * grid, grid, grid);

  // Змейка
  ctx.fillStyle = 'lime';
  for (let part of snake) {
    ctx.fillRect(part.x * grid, part.y * grid, grid, grid);
  }

  // Счёт
  scoreDiv.textContent = `Счёт: ${score}`;
}

function update() {
  // Движение головы
  const head = { x: snake[0].x + velocity.x, y: snake[0].y + velocity.y };

  // Проверка границ
  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
    gameOver();
    return;
  }

  // Проверка на столкновение с телом
  for (let part of snake) {
    if (head.x === part.x && head.y === part.y) {
      gameOver();
      return;
    }
  }

  // Добавляем голову
  snake.unshift(head);

  // Если съели еду
  if (head.x === food.x && head.y === food.y) {
    score++;
    food.x = Math.floor(Math.random() * tileCount);
    food.y = Math.floor(Math.random() * tileCount);
  } else {
    snake.pop(); // Убираем хвост
  }
}

function gameOver() {
  alert(`Игра окончена! Ваш счёт: ${score}`);
  snake = [{ x: 10, y: 10 }];
  velocity = { x: 0, y: 0 };
  score = 0;
  food = { x: 15, y: 15 };
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

// Управление стрелками
document.addEventListener('keydown', e => {
  switch (e.key) {
    case 'ArrowUp':    velocity = { x: 0, y: -1 }; break;
    case 'ArrowDown':  velocity = { x: 0, y: 1 }; break;
    case 'ArrowLeft':  velocity = { x: -1, y: 0 }; break;
    case 'ArrowRight': velocity = { x: 1, y: 0 }; break;
  }
});

// Запуск
draw();
loop();
