const display = document.getElementById("display");
let storedNumber = 0;
let storedOperator = null;
let isCalculated = false;

const pressedKeys = new Set();

function isKeyPressed(key) {
    return pressedKeys.has(key);
}

function setKeyPressed(key, pressed) {
    if (pressed) {
        pressedKeys.add(key);
    } else {
        pressedKeys.delete(key);
    }
}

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
    var display = document.getElementById("display");
    var currentValue = parseFloat(display.value);
    display.value = -currentValue;
}

// Stores the '%' operator
function calculatePercentage() {
    let currentValue = parseFloat(display.value);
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

// Normalize key for tracking (treat numpad keys same as main keys)
function normalizeKey(key) {
    const numpadMap = {
        'Numpad0': '0', 'Numpad1': '1', 'Numpad2': '2', 'Numpad3': '3', 'Numpad4': '4',
        'Numpad5': '5', 'Numpad6': '6', 'Numpad7': '7', 'Numpad8': '8', 'Numpad9': '9',
        'NumpadAdd': '+', 'NumpadSubtract': '-', 'NumpadMultiply': '*', 'NumpadDivide': '/',
        'NumpadDecimal': '.', 'NumpadEnter': 'Enter', 'NumpadPercent': '%'
    };
    return numpadMap[key] || key;
}

// Keyboard event handler - keydown
document.addEventListener('keydown', function(event) {
    const key = event.key;
    const normalizedKey = normalizeKey(key);

    if (isKeyPressed(normalizedKey)) {
        event.preventDefault();
        return;
    }

    let button = null;
    let action = null;

    if (key >= '0' && key <= '9') {
        button = getButtonByText(key);
        action = () => appendToDisplay(key);
    } else if (key === 'Numpad0' || key === 'Numpad1' || key === 'Numpad2' ||
               key === 'Numpad3' || key === 'Numpad4' || key === 'Numpad5' ||
               key === 'Numpad6' || key === 'Numpad7' || key === 'Numpad8' ||
               key === 'Numpad9') {
        const num = key.replace('Numpad', '');
        button = getButtonByText(num);
        action = () => appendToDisplay(num);
    } else if (key === '+' || key === 'NumpadAdd') {
        button = getButtonByText('+');
        action = () => appendToDisplay('+');
    } else if (key === '-' || key === 'NumpadSubtract') {
        button = getButtonByText('-');
        action = () => appendToDisplay('-');
    } else if (key === '*' || key === 'NumpadMultiply') {
        button = getButtonByText('*');
        action = () => appendToDisplay('*');
    } else if (key === '/' || key === 'NumpadDivide') {
        button = getButtonByText('/');
        action = () => appendToDisplay('/');
    } else if (key === '.' || key === 'NumpadDecimal') {
        button = getButtonByText('.');
        action = () => appendToDisplay('.');
    } else if (key === 'Enter' || key === 'NumpadEnter') {
        button = getButtonByText('=');
        action = calculate;
        event.preventDefault();
    } else if (key === 'Backspace') {
        button = getButtonByText('C');
        action = deleteLastChar;
    } else if (key === 'Escape') {
        button = getButtonByText('C');
        action = clearAll;
    } else if (key === '%' || key === 'NumpadPercent') {
        button = getButtonByText('%');
        action = calculatePercentage;
    }

    if (action) {
        setKeyPressed(normalizedKey, true);
        event.preventDefault();
        triggerButtonFeedback(button);
        action();
    }
});

// Keyboard event handler - keyup
document.addEventListener('keyup', function(event) {
    const key = event.key;
    const normalizedKey = normalizeKey(key);
    setKeyPressed(normalizedKey, false);
});