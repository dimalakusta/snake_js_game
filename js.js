const canvas = document.getElementById("snakeboard");
const ctx = canvas.getContext("2d");

const ground = new Image();
ground.src = "./background.png";

const foodImg = new Image();
foodImg.src = "./food.png";

var box = 32;
var score = 0;

let food = {
  x: Math.floor((Math.random() * 17 + 1)) * box,
  y: Math.floor((Math.random() * 15 + 3)) * box
};

let snake = [];
snake[0] = {
  x: 9 * box,
  y: 10 * box
};

document.addEventListener("keydown", direction);

var dirr;

function direction(event) {
  if (event.keyCode == 37 && dirr != "right") {
    dirr = "left";
  } else if (event.keyCode == 38 && dirr != "down") {
    dirr = "up";
  } else if (event.keyCode == 39 && dirr != "left") {
    dirr = "right";
  } else if (event.keyCode == 40 && dirr != "up") {
    dirr = "down";
  }
}

function eatSnakeTail(head, arr) {
  let end = document.getElementById("end");
  let backop = document.getElementById("backop");
  for (let i = 0; i < arr.length; i++) {
    if (head.x == arr[i].x && head.y == arr[i].y) {
      end.classList.add("onn");
      backop.classList.add("onn");
      clearInterval(game);
    };

  };
}

function drawGame() {
  ctx.drawImage(ground, 0, 0);
  ctx.drawImage(foodImg, food.x, food.y);

  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i == 0 ? "#0965ac" : "#239fff";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  };

  ctx.fillStyle = "White";
  ctx.font = "48px Arial";
  ctx.fillText(score, box * 2.2, box * 1.65);

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (snakeX == food.x && snakeY == food.y) {
    score += 1;
    food = {
      x: Math.floor((Math.random() * 17 + 1)) * box,
      y: Math.floor((Math.random() * 15 + 3)) * box
    };
  } else {
    snake.pop();
  }

  if (snakeX < box || snakeX > box * 17 ||
    snakeY < 3 * box|| snakeY > box * 17) {
      let end = document.getElementById("end");
      let backop = document.getElementById("backop");
      end.classList.add("onn");
      backop.classList.add("onn");
    clearInterval(game);
  }


  if (dirr == "left") {
    snakeX -= box;
  }
  if (dirr == "right") {
    snakeX += box;
  }
  if (dirr == "up") {
    snakeY -= box;
  }
  if (dirr == "down") {
    snakeY += box;
  }

  let newSnake = {
    x: snakeX,
    y: snakeY
  };

  eatSnakeTail(newSnake, snake);

  snake.unshift(newSnake);
};

var game = setInterval(drawGame, 100);
