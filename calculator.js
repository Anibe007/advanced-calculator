const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;
    const lastChar = currentInput.slice(-1);

    if (value === 'RESET') {
      currentInput = '';
      display.value = '0';
    } 
    else if (value === 'DEL') {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput || '0';
    } 
    else if (value === '=') {
      try {
        // Replace x with * for multiplication
        const expression = currentInput.replace(/x/g, '*');
        currentInput = eval(expression).toString();
        display.value = Number(currentInput).toLocaleString();
      } catch {
        display.value = 'Error';
      }
    } 
    else if (value === '.') {
      // Prevent multiple "." in the current number
      const parts = currentInput.split(/[\+\-\*\/x]/);
      const lastNumber = parts[parts.length - 1];
      if (!lastNumber.includes('.')) {
        currentInput += value;
        display.value = currentInput;
      }
    } 
    else if (['+', '-', 'x', '/'].includes(value)) {
      // Prevent repeating operators
      if (currentInput === '' || ['+', '-', 'x', '/'].includes(lastChar)) {
        return; // do nothing if input is empty or last char is operator
      }
      currentInput += value;
      display.value = currentInput;
    }
    else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});
