export class Calculator {
  constructor() {
    this.clear();
  }

  clear() {
    this.currentInput = '0';
    this.previousInput = '';
    this.operator = null;
    this.historyString = '';
    this.resetScreenNext = false;
  }

  delete() {
    if (this.resetScreenNext) return;
    if (this.currentInput.length > 1) {
      this.currentInput = this.currentInput.slice(0, -1);
    } else {
      this.currentInput = '0';
    }
  }

  appendNumber(number) {
    if (this.resetScreenNext) {
      this.currentInput = number;
      this.resetScreenNext = false;
    } else {
      if (this.currentInput === '0') {
        this.currentInput = number;
      } else {
        if (this.currentInput.length < 12) {
          this.currentInput += number;
        }
      }
    }
  }

  appendDecimal() {
    if (this.resetScreenNext) {
      this.currentInput = '0.';
      this.resetScreenNext = false;
      return;
    }
    if (!this.currentInput.includes('.')) {
      this.currentInput += '.';
    }
  }

  setOperator(op) {
    if (this.operator !== null && !this.resetScreenNext) {
      this.calculate();
    }
    this.previousInput = this.currentInput;
    this.operator = op;
    this.historyString = `${this.previousInput} ${this.formatOperator(op)}`;
    this.resetScreenNext = true;
  }

  formatOperator(op) {
    if (op === '*') return '×';
    if (op === '/') return '÷';
    return op;
  }

  calculate() {
    if (this.operator === null || this.resetScreenNext) return;

    let prev = parseFloat(this.previousInput);
    let current = parseFloat(this.currentInput);
    let result = 0;

    if (isNaN(prev) || isNaN(current)) return;

    switch (this.operator) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '*':
        result = prev * current;
        break;
      case '/':
        if (current === 0) {
          this.currentInput = 'Oops! 💖';
          this.historyString = 'Cannot divide by zero';
          this.operator = null;
          this.resetScreenNext = true;
          return;
        }
        result = prev / current;
        break;
      default:
        return;
    }

    // Fix floating point precision issues
    result = Math.round(result * 100000000) / 100000000;

    this.historyString = `${this.previousInput} ${this.formatOperator(this.operator)} ${this.currentInput} =`;
    this.currentInput = result.toString();
    this.operator = null;
    this.resetScreenNext = true;
  }
}
