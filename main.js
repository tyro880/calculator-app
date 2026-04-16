const display = document.getElementById("display");
let storedNumber = 0;
let storedOperator = null;
let isCalculated = false;

// Appends the input to the display
function appendToDisplay(input) {
    if (isOperator(input)) {
        if (input === '%') {
            display.value = parseFloat(display.value) / 100;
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
            if (storedOperator === '%') {
                result = (storedNumber / 100).toFixed(9);
            } else {
                result = eval(storedNumber + storedOperator + secondNumber).toFixed(9);
            }
            // Check if the result is an integer
            if (Number.isInteger(parseFloat(result))) {
                result = parseInt(result, 10);
            }
            display.value = Number(result); // Convert result to Number to remove trailing zeros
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
    const currentValue = parseFloat(display.value);
    display.value = -currentValue;
}

// Stores the '%' operator
function calculatePercentage() {
    const currentValue = parseFloat(display.value);
    display.value = Number((currentValue / 100).toFixed(9)); 
}

// Deletes the last character from the display
function deleteLastChar() {
    if (isCalculated) {
        return;
    }
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = '0';
    }
}

// Clears all calculator state
function clearAll() {
    clearDisplay();
    storedNumber = 0;
    storedOperator = null;
    isCalculated = false;
}

// Gets the button element by its text content
function getButtonByText(text) {
    const buttons = document.querySelectorAll('#keys button');
    for (let button of buttons) {
        if (button.textContent.trim() === text) {
            return button;
        }
    }
    return null;
}

// Triggers visual feedback on button
function triggerButtonFeedback(button) {
    if (button) {
        button.classList.add('active-key');
        setTimeout(() => {
            button.classList.remove('active-key');
        }, 150);
    }
}

const keyMap = {
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
    '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
    'Numpad0': '0', 'Numpad1': '1', 'Numpad2': '2',
    'Numpad3': '3', 'Numpad4': '4', 'Numpad5': '5',
    'Numpad6': '6', 'Numpad7': '7', 'Numpad8': '8',
    'Numpad9': '9',
    '+': '+', 'NumpadAdd': '+',
    '-': '-', 'NumpadSubtract': '-',
    '*': '*', 'NumpadMultiply': '*',
    '/': '/', 'NumpadDivide': '/',
    '.': '.', 'NumpadDecimal': '.'
};

const specialKeyMap = {
    'Enter': { button: '=', action: calculate },
    'NumpadEnter': { button: '=', action: calculate },
    'Backspace': { button: 'C', action: deleteLastChar },
    'Escape': { button: 'C', action: clearAll },
    '%': { button: '%', action: calculatePercentage },
    'NumpadPercent': { button: '%', action: calculatePercentage }
};

document.addEventListener('keydown', function(event) {
    if (event.repeat) return;
    
    const key = event.key;
    
    if (keyMap[key] !== undefined) {
        event.preventDefault();
        const value = keyMap[key];
        const button = getButtonByText(value);
        triggerButtonFeedback(button);
        appendToDisplay(value);
        return;
    }
    
    const special = specialKeyMap[key];
    if (special) {
        event.preventDefault();
        const button = getButtonByText(special.button);
        triggerButtonFeedback(button);
        special.action();
        return;
    }
});