const board = document.querySelector(".board");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const endGameModal = document.querySelector(".end-game");
const highScoreElem = document.querySelector("#high-score");
const scoreElem = document.querySelector("#score");
const timeElem = document.querySelector("#time");

let blockHeight = 50;
let blockWidth = 50;

let rows = Math.floor(board.clientHeight / blockHeight);
let cols = Math.floor(board.clientWidth / blockWidth);

let blocks = [];

let snake = [{
    x: 1, y: 3
}]

let moveIntervalId;
let timeIntervalId;

let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
let time = `00:00`;
let snakeSpeed = 500;
highScoreElem.innerText = highScore;

let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

let direction = "right";

for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {

        let block = document.createElement('div');
        block.classList.add("box");
        board.insertAdjacentElement("beforeend", block);
        // block.innerText = `${i},${j}`
        blocks[`${i},${j}`] = block;

    }
}



function render() {

    let head;

    blocks[`${food.x},${food.y}`].classList.add("food")

    //add block in snake for given direction
    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y }
    }
    else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }

    //food consume logic
    if (head.x == food.x && head.y == food.y){
        snake.unshift(head);
        blocks[`${food.x},${food.y}`].classList.remove("food")
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
        score += 10;
        scoreElem.innerText = score;
        highScore = Math.max(highScore, score);
        localStorage.setItem("highScore", highScore.toString());
    }

    //game end 
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        blocks[`${food.x},${food.y}`].classList.remove("food")
        modal.style.display = "flex";
        endGameModal.style.display = "flex";
        startGameModal.style.display = "none";


        direction = "right";
        clearInterval(moveIntervalId);
        clearInterval(timeIntervalId);

    }

    //remove previous block bg so its look move
    snake.forEach((segment) => {
        blocks[`${segment.x},${segment.y}`].classList.remove("fill");
    })

    //add head at start
    snake.unshift(head);
    //remove last so it create move effect
    snake.pop();

    //add bg to snake blocks
    snake.forEach((segment) => {
        blocks[`${segment.x},${segment.y}`].classList.add("fill");

    })
}
render();




//select a direction
window.addEventListener("keydown", (event) => {
    console.log(event);
    if (event.key === "ArrowDown") {
        direction = "down";
    }
    else if (event.key === "ArrowUp") {
        direction = "up";
    }
    else if (event.key === "ArrowLeft") {
        direction = "left";
    }
    else if (event.key === "ArrowRight") {
        direction = "right";
    }

})


//start game 
const startBtn = document.querySelector(".btn-start");

startBtn.addEventListener("click", () => {
    modal.style.display = "none";
    moveIntervalId = setInterval(() => {
        try {
            render(); 
        }
        catch (err) {
            console.log(err);
        }

    }, 400)

    timeIntervalId = setInterval(() => {
        let [min, sec] = time.split(":").map(Number);

        if (sec == 59) {
            min += 1;
            sec = 0;
        }
        else {
            sec += 1;
        }

        time = `${min<10? "0"+min : min}:${sec<10? "0"+sec : sec}`;
        timeElem.innerText = time;

    }, 1000)
})


const restartGame = () => {
    snake = [{
        x: 1, y: 3
    }]

    score = 0;
    time = `00:00`;
    scoreElem.innerText = score;
    timeElem.innerText = time;
    highScoreElem.innerText = highScore;

    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

    modal.style.display = "none";
    moveIntervalId = setInterval(() => {
        try {
            render();
        }
        catch (err) {
            console.log(err);
        }

    }, 400)

    timeIntervalId = setInterval(() => {
        let [min, sec] = time.split(":").map(Number);

        if (sec == 59) {
            min += 1;
            sec = 0;
        }
        else {
            sec += 1;
        }

        time = `${min<10? "0"+min : min}:${sec<10? "0"+sec : sec}`;
        timeElem.innerText = time;

    }, 1000)
}

//restart game btn
const restartBtn = document.querySelector(".btn-restart");
restartBtn.addEventListener("click", restartGame)



