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