function appendToScreen(value) {
    document.getElementById('screen').value += value;
}

function clearScreen() {
    document.getElementById('screen').value = '';
}
function calculate() {
    const expression = document.getElementById('screen').value;
    try {
        const result = eval(expression);
        document.getElementById('screen').value = result;
    } catch (error) {
        document.getElementById('screen').value = 'Error';
    }
}

document.querySelectorAll('.buttons').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;  
        if (value === 'C') {
            clearScreen();
        } else if (value === '=') {
            calculate();
        } else {
            appendToScreen(value);
        }
    });
});

function backspace() {
    const screen = document.getElementById('screen');
    screen.value = screen.value.slice(0, -1);
}