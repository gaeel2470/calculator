// Basic math operations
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
    // Avoid the user from dividing by 0
    if (secondOperand === "0")
    {
        dividedByZero = true;
        return;
    }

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
    // If user used the equals button or tried to divide by 0 do a fresh start
    if (usedEquals || dividedByZero) freshStart();

    // Toggle to avoid a fresh start if user tries 
    // to delete any digits with the backspace button
    if (evaluated) evaluated = false;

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

// Adds comma separators to numbers shown on the display
function formatNumber(number)
{   
    // JavaScript uses scientific notation if a number is too big (at around 1e+21)
    // or to small (at around 1e-7)

    // Number comes from the digits entered by the user
    if (typeof number === "string")
    {   
        number = Number(number);

        // If the number is too big use scientific notation instead
        if (number >= 1e+21) return number

        // Number is less than 1e+21, add comma separators as needed
        return number.toLocaleString("en-US");
    }

    // Number comes from the result of an operation,
    // transform to string to get its decimals (if any)
    number = number.toString();

    // Number is too big or too small that it uses scientific notation
    // For example 1e+21 or 1e-7
    if (number.includes("e"))
    {
        // Check if number also has decimals, for example 1.3333e-7
        if (number.includes("."))
        {
            // Get the decimals (1 | 3333e-7)
            number = number.split(".");

            // (3333 | -7)
            let temp = number[1].split("e");

            // If there are too many decimals reduce them (333)
            if (temp[0].length > 3) temp[0] = temp[0].slice(0, 3);

            return number[0] + "." + temp[0] + "e" + temp[1];
        }

        // No decimals
        return number;
    }

    // Number does not use scientific notation but it has decimals
    if (number.includes("."))
    {
        number = number.split(".");
        if (number[1].length > 5) number[1] = number[1].slice(0, 5);

        // Add comma separators to integer part as needed and then join decimals
        return Number(number[0]).toLocaleString("en-US") + "." + number[1];
    }

    // Number does not use scientific notation nor has decimals
    return Number(number).toLocaleString("en-US");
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
        if (firstOperand) firstOperandActive = false;

        // If user just used the equals button avoid starting fresh after a digit is clicked
        // The result will be used as the first operand
        if (usedEquals) usedEquals = false;

        // Toggle to avoid a fresh start if user tries 
        // to delete any digits with the backspace button
        if (evaluated) evaluated = false;

        return;
    }

    // Scenario when the second operand has at least one digit
    // Evaluate the two current operands and operator first
    // This is as if the equals button were to be clicked
    handleEquals();

    // Toggle to avoid a fresh start after user enters new digits
    usedEquals = false;

    // Toggle in case user wants to delete with the backspace button
    // after the operation was been evaluated
    evaluated = true;

    // Update operator variable
    operator = selectedOperator;
}

// Handles the scenarios of when the equals button is clicked
function handleEquals()
{
    // If user tried to divide by 0 do a fresh start and exit the function
    // If user tries to click an operator they will end up here as well
    if (dividedByZero)
    {
        freshStart();
        return;
    }

    // If second operand has not been entered yet no operations should be performed
    if (secondOperand === "") return;

    // Evaluate the two operands and operator
    const result = operate();

    // User tried to divide by 0
    if (dividedByZero)
    {
        display.textContent = "Undefined";
        return;
    }

    // Store the result in the first operand and clear the second operand
    // to prepare for any subsequent operations
    firstOperand = result;
    secondOperand = "";

    // Format the result and show it on display
    display.textContent = formatNumber(result);

    usedEquals = true;
}

// "Wipes" any existing data after clicking clear to start fresh
function freshStart()
{
    firstOperand = "0";
    secondOperand = "";
    operator = "";

    firstOperandActive = true;
    usedEquals = false;
    dividedByZero = false;
    evaluated = false;

    display.textContent = "0";
}

function deleteDigit()
{   
    // If user tries to delete after an operation has been evaluated 
    // or after trying to divide by 0 do a fresh start
    if (usedEquals || evaluated || dividedByZero)
    {
        freshStart();
        return;
    }

    // We should delete from the operand that is active
    if (firstOperandActive)
    {   
        // There are no digits to delete
        if (firstOperand === "0") return;

        // Remove last digit
        firstOperand = firstOperand.slice(0, firstOperand.length - 1);

        // If we end with an empty string go back to 0
        if (firstOperand === "") firstOperand = "0";
    }

    // Second operand is active
    else
    {
        if (secondOperand === "") return;
        secondOperand = secondOperand.slice(0, secondOperand.length - 1);

        // Avoid toLocaleString from transforming the empty string into 0
        if (secondOperand === "")
        {
            display.textContent = "";
            return;
        }
    }

    // Format active operand and show it on display
    display.textContent = (firstOperandActive) ? formatNumber(firstOperand) : formatNumber(secondOperand);
}

let firstOperand = "0";
let secondOperand = "";
let operator = "";

// "Flags"
let firstOperandActive = true;
let usedEquals = false;
let dividedByZero = false;

// Indicator for when an operation is "forced" to be evaluated
// Like when the user enters the first operand, then the operator, then the second operand
// and then enters another operator. It should evaluate the first expression first and then
// they will be able to enter the next operand
let evaluated = false;

// Calculator display, digits, operators and clear & backspace buttons
const display = document.querySelector(".display-container")
const digits = document.querySelector(".digits");
const operators = document.querySelector(".operators");
const clearAndBackspace = document.querySelector(".clear-and-backspace");

// Store and show digits on display when clicked
// Handle when the equals button is clicked
// Handle when decimal point is clicked...lol
digits.addEventListener("click", event => {

    // Get clicked element
    const element = event.target;

    // Make sure a digit was clicked
    if (Number.isInteger(Number(element.textContent))) appendDigit(element.textContent);

    // Equals button was clicked
    else if (element.id === "equals") handleEquals();

    // Decimal point was clicked
    else if (element.id === "decimal-point") window.open("https://www.youtube.com/watch?v=QDia3e12czc", "_blank");

    // Remove focus from element
    element.blur();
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

    // Remove focus from element
    element.blur();
})

clearAndBackspace.addEventListener("click", event => {

    // Get clicked element
    const element = event.target

    // Make sure either the clear or backspace button was clicked
    if (element.id === "clear") freshStart();
    else if (element.id === "backspace") deleteDigit();

    // Remove focus from element
    element.blur();
})

// Keyboard support
document.addEventListener("keydown", event => {

    // Get pressed key
    const key = event.key;
    
    // Check if a digit was pressed
    if (Number.isInteger(Number(key))) appendDigit(key);
    
    // Check if Backspace was pressed
    else if (key === "Backspace") deleteDigit();

    // Check if Enter or Equals was pressed;
    else if (key === "Enter" || key === "=") handleEquals();

    // Check if dot/period was pressed
    else if (key === ".") window.open("https://www.youtube.com/watch?v=QDia3e12czc", "_blank");

    // Check if an operator was pressed
    else
    {
        const validOperators = "/*+-"
        if (validOperators.includes(key)) handleOperator(key);
    }
})