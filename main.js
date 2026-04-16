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

function handleKeyDown(event) {
    if (event.repeat) {
        event.preventDefault();
        return;
    }

    const key = event.key;
    let buttonText = null;
    let action = null;

    if (key >= '0' && key <= '9') {
        buttonText = key;
        action = () => appendToDisplay(key);
    } else if (key === 'Numpad0') { buttonText = '0'; action = () => appendToDisplay('0'); }
    else if (key === 'Numpad1') { buttonText = '1'; action = () => appendToDisplay('1'); }
    else if (key === 'Numpad2') { buttonText = '2'; action = () => appendToDisplay('2'); }
    else if (key === 'Numpad3') { buttonText = '3'; action = () => appendToDisplay('3'); }
    else if (key === 'Numpad4') { buttonText = '4'; action = () => appendToDisplay('4'); }
    else if (key === 'Numpad5') { buttonText = '5'; action = () => appendToDisplay('5'); }
    else if (key === 'Numpad6') { buttonText = '6'; action = () => appendToDisplay('6'); }
    else if (key === 'Numpad7') { buttonText = '7'; action = () => appendToDisplay('7'); }
    else if (key === 'Numpad8') { buttonText = '8'; action = () => appendToDisplay('8'); }
    else if (key === 'Numpad9') { buttonText = '9'; action = () => appendToDisplay('9'); }
    else if (key === '+' || key === 'NumpadAdd') {
        buttonText = '+';
        action = () => appendToDisplay('+');
    } else if (key === '-' || key === 'NumpadSubtract') {
        buttonText = '-';
        action = () => appendToDisplay('-');
    } else if (key === '*' || key === 'NumpadMultiply') {
        buttonText = '*';
        action = () => appendToDisplay('*');
    } else if (key === '/' || key === 'NumpadDivide') {
        buttonText = '/';
        action = () => appendToDisplay('/');
    } else if (key === '.' || key === 'NumpadDecimal') {
        buttonText = '.';
        action = () => appendToDisplay('.');
    } else if (key === 'Enter' || key === 'NumpadEnter') {
        buttonText = '=';
        action = calculate;
        event.preventDefault();
    } else if (key === 'Backspace') {
        buttonText = 'C';
        action = deleteLastChar;
    } else if (key === 'Escape') {
        buttonText = 'C';
        action = clearAll;
    } else if (key === '%' || key === 'NumpadPercent') {
        buttonText = '%';
        action = calculatePercentage;
    }

    if (action) {
        event.preventDefault();
        if (buttonText) {
            const button = getButtonByText(buttonText);
            triggerButtonFeedback(button);
        }
        action();
    }
}

document.addEventListener('keydown', handleKeyDown);