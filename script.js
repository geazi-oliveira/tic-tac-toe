const container = document.querySelector(".container");
const square = document.querySelector(".cell")
const cell = document.querySelectorAll(".cell");
const containerWidth = 250;
const containerHeight = 250;


container.style.width = containerWidth + "px";
container.style.height = containerHeight + "px";
container.style.border = "none";


cell.forEach((element) => {
    element.style.width = containerWidth / 3 + "px";
    console.log(element.style.width)
    element.addEventListener("click", () => {
        element.style.backgroundColor = "yellow";
    })
})