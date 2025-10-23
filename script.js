const boardContainer = document.querySelector(".board");
const header = document.querySelector(".header");
const cells = document.querySelectorAll(".cell");
const boardWidth = 250;
const boardHeight = 250;
const message = document.createElement("p");
const buttonX = document.createElement("button");
const buttonO = document.createElement("button");
const matrix = [];
let currentPlayer = "X";
let playerX = "X";
let playerO = "O";
let winner = null;
let currentIndex = 0;

buttonX.textContent = "X";
buttonO.textContent = "O";

header.appendChild(buttonX);
header.appendChild(buttonO);

boardContainer.style.width = boardWidth + "px";
boardContainer.style.height = boardHeight + "px";
boardContainer.style.border = "none";

buttonX.style.width = "20px";
buttonX.style.borderRadius = "5px";
buttonX.style.backgroundColor = "#FF6961";

buttonO.style.width = "20px";
buttonO.style.borderRadius = "5px"
buttonO.style.backgroundColor = "#B3EBF2";


cells.forEach((e, i) => {
    e.id = `cell-${i}`;
})

for(let row = 0; row < 3; row ++) {
    matrix[row] = []
    for(let col = 0; col < 3; col++) {
        matrix[row][col] = `cell-${currentIndex}`;
        currentIndex++;
    }
}


cells.forEach((e) => {
    e.style.width = boardWidth / 3 + "px";
    e.addEventListener("click", () => addMove(e));
});


function addMove(e) {


    for (let row = 0; row < 3; row ++) {
        for (let col = 0; col < 3; col++) {
            if(e.id === matrix[row][col]) {
                matrix[row][col] = currentPlayer;
                if(currentPlayer === "X") {
                    winner = "X";
                    e.textContent = currentPlayer;
                    currentPlayer = playerO;
                    buttonO.style.backgroundColor = "#FF6961";
                    buttonX.style.backgroundColor = "#B3EBF2";
                    checkWinner();
                    break;
                };

                if(currentPlayer === "O") {
                    winner = "O";
                    e.textContent = currentPlayer;
                    currentPlayer = playerX;
                    buttonO.style.backgroundColor = "#B3EBF2";
                    buttonX.style.backgroundColor = "#FF6961";
                    checkWinner();
                    break;
                }
            }
        }
    }    
}

function checkWinner() {
    const winMessage = `Winner: ${winner}!`;

    if(matrix[0][0] === matrix[1][0] && matrix[0][0] === matrix[2][0]) return endGame(winMessage);
    if(matrix[0][1] === matrix[1][1] && matrix[0][1] === matrix[2][1]) return endGame(winMessage);
    if(matrix[0][2] === matrix[1][2] && matrix[2][2] === matrix[0][2]) return endGame(winMessage);
    if(matrix[0][0] === matrix[0][1] && matrix[0][2] === matrix[0][0]) return endGame(winMessage);
    if(matrix[1][0] === matrix[1][1] && matrix[1][2] === matrix[1][0]) return endGame(winMessage);
    if(matrix[2][0] === matrix[2][1] && matrix[2][2] === matrix[2][0]) return endGame(winMessage);
    if(matrix[0][2] === matrix[1][1] && matrix[2][0] === matrix[0][2]) return endGame(winMessage);
    if(matrix[0][0] === matrix[1][1] && matrix[2][2] === matrix[0][0]) return endGame(winMessage);
}

function endGame(text) {
    header.removeChild(buttonX);
    header.removeChild(buttonO);
    message.textContent = text;
    header.appendChild(message);
    boardContainer.style.opacity = "0.5";

    cells.forEach((e) => {
        if(e.textContent !== "X" && e.textContent !== "O") {
            e.textContent = "-";
        }
    })
}