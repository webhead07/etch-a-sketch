const newSketchBtn = document.querySelector(".new-sketch-pad")
newSketchBtn.addEventListener("click", handleNewSketchPad)

function handleNewSketchPad() {
    const size = prompt("Enter size of the grid!")
    if (size <= 100 && size > 0) {
        createGrid(size)
    }
}

const gridContainer = document.querySelector(".grid-container")

function createGrid(size) {
    gridContainer.innerHTML = ""
    const containerSize = gridContainer.clientWidth
    const sqrSize = (containerSize / size);
    for (let row = 0; row < size; row++) {
        for (let column = 0; column < size; column++) {
            const sqr = document.createElement("div")
            sqr.classList.add("grid", "square", `square-${row}x${column}`)
            sqr.style.height = `${sqrSize}px`
            sqr.style.width = `${sqrSize}px`
            sqr.style.opacity = 1

            // gridContainer.style.backgroundColor = "black"

            gridContainer.appendChild(sqr)

            sqr.addEventListener("mouseover", handleColoring)

            function handleColoring(e) {
                const sqr = e.target
                const r = Math.floor(Math.random() * 256)
                const g = Math.floor(Math.random() * 256)
                const b = Math.floor(Math.random() * 256)
                sqr.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
                sqr.style.opacity -= 0.1
            }
        }
    }
}

