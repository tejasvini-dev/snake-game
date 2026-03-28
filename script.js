const board = document.getElementById("board");
const scoreText = document.getElementById("score");

//  Sounds
const moveSound = new Audio("sounds/move.mp3");
const eatSound = new Audio("sounds/eat.mp3");
const gameOverSound = new Audio("sounds/gameover.mp3");

// Snake setup
let snake = [{ x: 8, y: 8 }];
let food = { x: 5, y: 5 };
let direction = { x: 1, y: 0 }; // START moving
let score = 0;

// Enable sound after first click
document.addEventListener("click", () => {
    moveSound.play();
}, { once: true });

function gameLoop() {
    update();
    draw();
}

//  UPDATE LOGIC
function update() {
    let head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };

    //  Game Over
    if (
        head.x <= 0 || head.y <= 0 ||
        head.x > 16 || head.y > 16 ||
        snake.some(seg => seg.x === head.x && seg.y === head.y)
    ) {
        gameOverSound.play();
        alert("Game Over");

        snake = [{ x: 8, y: 8 }];
        direction = { x: 1, y: 0 };
        score = 0;
        scoreText.innerText = score;
        return;
    }

    snake.unshift(head);

    //  Eat food
    if (head.x === food.x && head.y === food.y) {
        eatSound.currentTime = 0;
        eatSound.play();

        score++;
        scoreText.innerText = score;

        food = {
            x: Math.floor(Math.random() * 16) + 1,
            y: Math.floor(Math.random() * 16) + 1
        };
    } else {
        snake.pop();
    }
}

//  DRAW FUNCTION (IMPORTANT FIX)
function draw() {
    board.innerHTML = "";

    snake.forEach((seg, index) => {
        let el = document.createElement("div");
        el.style.gridColumnStart = seg.x;
        el.style.gridRowStart = seg.y;
        el.classList.add(index === 0 ? "head" : "snake");
        board.appendChild(el);
    });

    let foodEl = document.createElement("div");
    foodEl.style.gridColumnStart = food.x;
    foodEl.style.gridRowStart = food.y;
    foodEl.classList.add("food");
    board.appendChild(foodEl);
}

//  CONTROLS
document.addEventListener("keydown", e => {
    moveSound.currentTime = 0;
    moveSound.play();

    if (e.key === "ArrowUp" && direction.y !== 1) direction = { x: 0, y: -1 };
    if (e.key === "ArrowDown" && direction.y !== -1) direction = { x: 0, y: 1 };
    if (e.key === "ArrowLeft" && direction.x !== 1) direction = { x: -1, y: 0 };
    if (e.key === "ArrowRight" && direction.x !== -1) direction = { x: 1, y: 0 };
});

//  GAME LOOP
setInterval(gameLoop, 400);

// Initial draw
draw();