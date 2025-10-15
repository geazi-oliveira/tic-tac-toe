const container = document.querySelector(".board");
const header = document.querySelector(".header");
const square = document.querySelector(".cell")
const cell = document.querySelectorAll(".cell");
const containerWidth = 250;
const containerHeight = 250;
const para = document.createElement("p");
const buttonX = document.createElement("button");
const buttonO = document.createElement("button");
const matriz = [];
let first = null;
let currentPlayer = "X";
let xPlayer = "X";
let oPlayer = "O";
let indiceAtual = 0;


para.textContent = "Quem comecará o jogo?"
buttonX.textContent = "X";
buttonO.textContent = "O";

header.appendChild(para);
header.appendChild(buttonX);
header.appendChild(buttonO);
const buttons = document.querySelectorAll("button");


container.style.width = containerWidth + "px";
container.style.height = containerHeight + "px";
container.style.border = "none";
buttonX.style.width = "20px";
buttonX.style.borderRadius = "5px";
buttonX.style.backgroundColor = "#B3EBF2"
buttonO.style.width = "20px";
buttonO.style.borderRadius = "5px"
buttonO.style.backgroundColor = "#77DD77";



cell.forEach((e, i) => {
        e.id = `cell-${i}`;

})

for(let l = 0; l < 3; l ++) {
    matriz[l] = []
    for(let c = 0; c < 3; c++) {
        matriz[l][c] = `cell-${indiceAtual}`;
        indiceAtual++;
        console.log(indiceAtual);
    }
    
}


cell.forEach((e) => {
    e.style.width = containerWidth / 3 + "px";
    e.addEventListener("click", () => {
        addXO(e);
    })
});


function addXO(e) {


    for (let l = 0; l < 3; l ++) {
        for (let c = 0; c < 3; c++) {
            if(e.id === matriz[l][c]) {
                matriz[l][c] = currentPlayer;

                if(currentPlayer === "X") {
                    console.log(currentPlayer);
                    e.textContent = currentPlayer;
                    currentPlayer = oPlayer;
                    break;
                };

                if(currentPlayer === "O") {
                    console.log(currentPlayer);
                    e.textContent = currentPlayer;
                    currentPlayer = xPlayer;
                    break;
                }

                
            }
        }
    }

    
}

