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

            gridContainer.appendChild(sqr)

            sqr.addEventListener("mouseover", handleColoring)
        }
    }
}

function handleColoring(e) {
    const sqr = e.target

    const hue = Math.floor(Math.random() * 360)
    const saturation = Math.floor(Math.random()*100);
    let lightness = sqr.dataset.lightness;
    
    if (lightness === undefined) {
        lightness = 50
    } else {
        lightness = Number(lightness)
    }

    sqr.style.backgroundColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`
    lightness -= 5
    if (lightness < 0) {
        lightness = 0
    }
    sqr.dataset.lightness = lightness
}

