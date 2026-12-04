function add()
{
    return Number(firstOperand) + Number(secondOperand);
}

function subtract()
{
    return Number(firstOperand) - Number(secondOperand);
}

function multiply()
{
    return Number(firstOperand) * Number(secondOperand);
}

function divide()
{
    return Number(firstOperand) / Number(secondOperand);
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
    // Store digit in the operand that is "active"
    if (firstOperandActive)
    {
        // Avoid leading 0's
        if (firstOperand === "0")
        {
            if (digit === "0") return;

            firstOperand = digit;
            display.textContent = digit;

            return;
        }

        // Store digit
        firstOperand += digit;
    }

    // Second operand is active, store the digit there
    else
    {   
        // Avoid leading 0's
        if (secondOperand.charAt(0) === "0")
        {
            if (digit === "0") return;

            secondOperand = digit;
            display.textContent = digit;

            return;
        }

        // Store digit
        secondOperand += digit;
    }

    // Digit has been stored in appropriate operand
    // Now format and show active operand on display
    display.textContent = (firstOperandActive) ? formatNumber(firstOperand) : formatNumber(secondOperand);
}

// Adds comma separators to a number
function formatNumber(number)
{
    number = Number(number);

    // If the number is too big use scientific notation instead
    // JavaScript will use it automatically if a number is greater or equal to 1e+21
    if (number >= 1e+21) return number

    // If the number is less than 1e+21 add comma separators
    return number.toLocaleString("en-US");
}

// Handles the scenarios of when an operator is clicked
function handleOperator(selectedOperator)
{
    // Scenario when user has not entered any digits for the second operand
    // If user clicks an operator multiple times no operations should be performed
    if (secondOperand === "")
    {
        // Clear the display as an indicator to enter the second operand
        display.textContent = "";

        // Update operator variable
        operator = selectedOperator;

        // First operand is no longer active, store digits in second operand from now on
        firstOperandActive = false;

        return;
    }

    // Scenario when the second operand has at least one digit
    // Evaluate the two current operands and operator first
    let result = operate();

    // Store result in first operand and clear second operand
    // to prepare for subsequent operations
    firstOperand = result;
    secondOperand = "";

    // Format and show result on display
    display.textContent = formatNumber(result);

    // Update operator variable
    operator = selectedOperator;
}

let firstOperand = "0";
let secondOperand = "";
let operator = "";

// "Flag"
let firstOperandActive = true;

// Calculator display, digits and operators
const display = document.querySelector(".display-container")
const digits = document.querySelector(".digits");
const operators = document.querySelector(".operators");

// Store and show digits on display when clicked
digits.addEventListener("click", event => {

    // Get clicked element
    const element = event.target;

    // Make sure a digit was clicked
    if (Number.isInteger(Number(element.textContent))) appendDigit(element.textContent);
})

operators.addEventListener("click", event => {

    // Get clicked element
    const element = event.target

    // Make sure an operator was clicked
    let clickedOperator = "";
    switch (element.textContent)
    {
        // Map the HTML entity to its corresponding operator

        case "÷":
            clickedOperator = "/";
            break;

        case "×":
            clickedOperator = "*";
            break;

        case "+":
            clickedOperator = "+";
            break;

        case "−":
            clickedOperator = "-";
            break;
            
        default:
            return; 
    }

    handleOperator(clickedOperator);
})