const display = document.getElementById("display");
let storedNumber = 0;
let storedOperator = null;
let isCalculated = false;

// Appends the input to the display
function appendToDisplay(input) {
    if (isOperator(input)) {
        if (input === '%') {
            display.value = Number((parseFloat(display.value) / 100).toFixed(10));
        } else {
            if (storedOperator !== null && storedNumber !== null) {
                calculate();
            }
            storedNumber = parseFloat(display.value);
            storedOperator = input;
            clearDisplay();
            isCalculated = false;
        }
    } else {
        if (isCalculated) {
            clearDisplay();
            isCalculated = false;
        }
        if (display.value === '0') {
            display.value = input;
        } else {
            display.value += input;
        }
    }
}

// Checks if the input is an operator
function isOperator(input) {
    return ['+', '-', '*', '/', '%'].includes(input);
}

// Clears the display
function clearDisplay() {
    display.value = "";
}

// Calculates the result
function calculate() {
    try {
        if (storedOperator !== null && storedNumber !== null && display.value !== "") {
            let secondNumber = parseFloat(display.value);
            let result;
            
            // 显式实现加减乘除运算，避免eval的问题
            switch (storedOperator) {
                case '+':
                    result = storedNumber + secondNumber;
                    break;
                case '-':
                    result = storedNumber - secondNumber;
                    break;
                case '*':
                    result = storedNumber * secondNumber;
                    break;
                case '/':
                    if (secondNumber === 0) {
                        display.value = "Error";
                        return;
                    }
                    result = storedNumber / secondNumber;
                    break;
                case '%':
                    result = (storedNumber / 100);
                    break;
                default:
                    return;
            }
            
            // 处理浮点数精度问题，保留10位精度
            result = Number(result.toFixed(10));
            
            // 检查是否为整数，如果是则显示为整数
            if (Number.isInteger(result)) {
                result = parseInt(result, 10);
            }
            
            display.value = result;
            storedOperator = null;
            storedNumber = null;
            isCalculated = true;
        }
    } catch (error) {
        display.value = "Error";
    }
}

// Toggles the sign of the current value
function toggleSign() {
    var display = document.getElementById("display");
    var currentValue = parseFloat(display.value);
    display.value = Number((-currentValue).toFixed(10));
}

// Stores the '%' operator
function calculatePercentage() {
    let currentValue = parseFloat(display.value);
    display.value = Number((currentValue / 100).toFixed(10)); 
}