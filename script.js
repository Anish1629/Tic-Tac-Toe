const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameRunning = true;

const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");
const drawScoreText = document.getElementById("drawScore");

let playerScore = 0;
let computerScore = 0;
let drawScore = 0;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => {

    cell.addEventListener("click", cellClicked);

});

restartBtn.addEventListener("click", restartGame);

function cellClicked() {

    const index = this.dataset.index;

    if (board[index] !== "" || !gameRunning) {
        return;
    }

    board[index] = "X";
    this.textContent = "X";

    checkWinner();

    if (gameRunning) {
        setTimeout(computerMove, 500);
    }
}

function computerMove() {

    // 1. Try to win
    let move = findBestMove("O");

    // 2. If can't win, block the player
    if (move === -1) {
        move = findBestMove("X");
    }

    // 3. Otherwise choose a random empty cell
    if (move === -1) {

        let emptyCells = [];

        board.forEach((cell, index) => {
            if (cell === "") {
                emptyCells.push(index);
            }
        });

        move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    }

    board[move] = "O";
    cells[move].textContent = "O";

    checkWinner();
}

function findBestMove(player) {

    for (let pattern of winPatterns) {

        const [a, b, c] = pattern;

        const values = [board[a], board[b], board[c]];

        const playerCount = values.filter(value => value === player).length;
        const emptyCount = values.filter(value => value === "").length;

        if (playerCount === 2 && emptyCount === 1) {

            if (board[a] === "") return a;
            if (board[b] === "") return b;
            if (board[c] === "") return c;

        }

    }

    return -1;

}

function checkWinner() {

    for (let pattern of winPatterns) {

        const [a, b, c] = pattern;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            gameRunning = false;

            if (board[a] === "X") {
               playerScore++;
            playerScoreText.textContent = playerScore;
            statusText.textContent = "🎉 You Win!";

            } else {
                
                computerScore++;
                computerScoreText.textContent = computerScore;
                statusText.textContent = "🤖 Computer Wins!";
            }

            return;
        }
    }

    if (!board.includes("")) {
        drawScore++;
        drawScoreText.textContent = drawScore;
        statusText.textContent = "🤝 It's a Draw!";
        gameRunning = false;
    }
}

function restartGame() {

    board = ["","","","","","","","",""];

    statusText.textContent = "Your Turn";

    gameRunning = true;

    cells.forEach(cell => {

        cell.textContent = "";

    });

}

