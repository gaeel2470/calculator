function add()
{
    return firstOperand + secondOperand;
}

function subtract()
{
    return firstOperand - secondOperand;
}

function multiply()
{
    return firstOperand * secondOperand;
}

function divide()
{
    return firstOperand / secondOperand;
}

// Calls one of the above math functions depending on the current operator and returns its result
function operate()
{
    switch(operator)
    {
        case "+":
            return add();
        
        case "-":
            return subtract();

        case "*":
            return multiply();

        case "/":
            return divide();
    }
}

// Stores clicked digit and shows it on display
function appendDigit(digit)
{   
    // Avoid leading 0's
    if (firstOperand === "0")
    {
        if (digit === "0") return;

        firstOperand = digit;
        display.textContent = digit;

        return;
    }

    // Store digit in operand and show it on display
    firstOperand += digit;
    display.textContent = firstOperand;
}

let firstOperand = "0";
let secondOperand = "";
let operator = "";

// Calculator display
const display = document.querySelector(".display-container")

// Calculator digits
const digits = document.querySelector(".digits");
digits.addEventListener("click", event => {

    // Get clicked element
    const element = event.target;

    // Make sure a digit was clicked
    if (Number.isInteger(Number(element.textContent))) appendDigit(element.textContent);
})