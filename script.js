// Referencing DOM elements
const containerDiv = document.querySelector('.container')
const gridInput = document.querySelector('.input-grid')
const setGridBtn = document.querySelector('.set-grid-btn')
const colorPicker = document.querySelector('.color-picker')
const isRandomCheckbox = document.querySelector('.is-random')
const lightModeBtn = document.querySelector('.dark-mode-btn')
const webBody = document.querySelector('body')
const sideBar = document.querySelector('.select-grid')
const eraserCheckbox = document.querySelector('.eraser-checkbox')

// Defining grid dimension as the css one
const gridDimension = parseFloat(getComputedStyle(containerDiv).maxWidth)
let lightMode = false;

// Coloring function
function coloring(element) {
    let isRandom = isRandomCheckbox.checked
    if (!eraserCheckbox.checked) {
        if (!isRandom) {
            element.style.backgroundColor = `${colorPicker.value}`
        } else {
            element.style.backgroundColor =
                `rgb(${Math.floor(Math.random() * 256)},
                 ${Math.floor(Math.random() * 256)},
                  ${Math.floor(Math.random() * 256)})`
        }
    } else {
        element.style.backgroundColor = `transparent`
    }
}

// Function for initilization a grid
function initGrid(number) {
    for (let i = 0; i < number; i++) {
        for (let i = 0; i < number; i++) {
            const squareDiv = document.createElement('div')
            let sqaureDimension = gridDimension / (number)

            squareDiv.classList.add('square-div')
            squareDiv.setAttribute('style', `width: ${sqaureDimension}px; height: ${sqaureDimension}px`)
            if (lightMode) {
                squareDiv.classList.add('light-mode-square')
            }

            containerDiv.appendChild(squareDiv)
        }
    }

    const square = document.querySelectorAll('.square-div')

    // Applying the coloring for each square div
    let penOn = false

    square.forEach((element) => {
        element.addEventListener('mousedown', (event) => {
            penOn = true
            if (penOn) {
                coloring(element)
            }
        })

        element.addEventListener('mouseup', (event) => {
            penOn = false
        })

        element.addEventListener('mousemove', (event) => {
            if (penOn) {
                coloring(element)
            }
        })

        element.addEventListener('dblclick', (event) => {
            element.style.backgroundColor = "transparent"
        })
    })
}

// Initilization of the main first grid
initGrid(16)

// Setting new grid button using the initGrid() function
setGridBtn.addEventListener("click", () => {
    if (gridInput.value > 100 || gridInput.value < 2 || null || "") {
        alert('The grid dimension must be between 2 and 100!')
    } else {
        while (containerDiv.firstChild) {
            containerDiv.removeChild(containerDiv.lastChild)
        }
        initGrid(gridInput.value)
    }
})

// Light mode button (applying styles)
lightModeBtn.addEventListener('click', (event => {
    containerDiv.classList.toggle('light-mode-grid')
    setGridBtn.classList.toggle('light-mode-btns')
    lightModeBtn.classList.toggle('light-mode-btns')
    sideBar.classList.toggle('light-mode-siderbar')
    gridInput.classList.toggle('light-mode-text')
    gridInput.classList.toggle('light-mode-input')

    if (lightMode) {
        lightMode = false
        lightModeBtn.textContent = "☀️"
    } else {
        lightMode = true
        lightModeBtn.textContent = "🌙"
    }


    document.querySelector('h1').classList.toggle('light-mode-text')
    document.querySelectorAll('.text').forEach((item) => {
        item.classList.toggle('light-mode-text')
    })
    document.querySelectorAll('.square-div').forEach((item) => {
        item.classList.toggle('light-mode-square')
    })
    webBody.classList.toggle('light-mode-body')



}))