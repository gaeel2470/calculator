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

// Appends clicked digit to display
function appendDigit(digit)
{   
    
    // Avoid leading 0's
    if (display.textContent === "0")
    {
        if (digit === "0") return;
        display.textContent = digit;

        return;
    }

    display.textContent += digit;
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