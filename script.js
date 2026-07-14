const num1 = document.getElementById("num1")
const num2 = document.getElementById("num2")
const result = document.getElementById("result")

const displayResult = (value) => {
    result.textContent = `Result: ${value}`
}

const getNumbers = () => ({
    n1: Number(num1.value),
    n2: Number(num2.value)
})

const add = () => {
    const { n1, n2 } = getNumbers()
    displayResult(n1 + n2)
}

const subtract = () => {
    const { n1, n2 } = getNumbers()
    displayResult(n1 - n2)
}

const multiply = () => {
    const { n1, n2 } = getNumbers()
    displayResult(n1 * n2)
}

const divide = () => {
    const { n1, n2 } = getNumbers()

    if (n2 === 0) {
        displayResult("Cannot divide by zero")
        return
    }

    displayResult(n1 / n2)
}

const square = () => {
    const { n1 } = getNumbers()
    displayResult(n1 ** 2)
}

const cube = () => {
    const { n1 } = getNumbers()
    displayResult(n1 ** 3)
}

const clearData = () => {
    num1.value = ""
    num2.value = ""
    displayResult("")
}