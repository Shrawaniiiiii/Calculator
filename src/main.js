import './style.css';
import { Calculator } from './calculator.js';

const calc = new Calculator();

document.querySelector('#app').innerHTML = `
  <div class="w-full max-w-sm mx-auto bg-pinkTheme-card rounded-3xl cute-shadow p-6 border-4 border-pinkTheme-200">
    <div class="flex items-center justify-between mb-4 px-2">
      <h1 class="text-pinkTheme-700 font-bold text-xl tracking-wide flex items-center gap-2">
        <span>✨</span> Cute Calc <span>✨</span>
      </h1>
      <span class="text-xs bg-pinkTheme-100 text-pinkTheme-600 px-2.5 py-1 rounded-full font-semibold">v1.0</span>
    </div>

    <!-- Display -->
    <div class="bg-pinkTheme-display rounded-2xl p-4 mb-5 border-2 border-pinkTheme-200 text-right overflow-hidden shadow-inner">
      <div id="history" class="text-pinkTheme-400 text-sm h-6 font-medium truncate"></div>
      <div id="display" class="text-pinkTheme-800 text-3xl font-bold tracking-wider truncate">0</div>
    </div>

    <!-- Keypad -->
    <div class="grid grid-cols-4 gap-3">
      <button data-action="clear" class="col-span-2 bg-pinkTheme-100 hover:bg-pinkTheme-200 text-pinkTheme-700 font-bold py-3.5 rounded-2xl btn-press text-base border-b-4 border-pinkTheme-300">AC</button>
      <button data-action="delete" class="bg-pinkTheme-100 hover:bg-pinkTheme-200 text-pinkTheme-700 font-bold py-3.5 rounded-2xl btn-press text-base border-b-4 border-pinkTheme-300">DEL</button>
      <button data-action="operator" data-value="/" class="bg-pinkTheme-operator hover:bg-pinkTheme-operatorHover text-white font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-600">÷</button>

      <button data-action="number" data-value="7" class="bg-pinkTheme-button hover:bg-pinkTheme-buttonHover text-pinkTheme-900 font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-300">7</button>
      <button data-action="number" data-value="8" class="bg-pinkTheme-button hover:bg-pinkTheme-buttonHover text-pinkTheme-900 font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-300">8</button>
      <button data-action="number" data-value="9" class="bg-pinkTheme-button hover:bg-pinkTheme-buttonHover text-pinkTheme-900 font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-300">9</button>
      <button data-action="operator" data-value="*" class="bg-pinkTheme-operator hover:bg-pinkTheme-operatorHover text-white font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-600">×</button>

      <button data-action="number" data-value="4" class="bg-pinkTheme-button hover:bg-pinkTheme-buttonHover text-pinkTheme-900 font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-300">4</button>
      <button data-action="number" data-value="5" class="bg-pinkTheme-button hover:bg-pinkTheme-buttonHover text-pinkTheme-900 font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-300">5</button>
      <button data-action="number" data-value="6" class="bg-pinkTheme-button hover:bg-pinkTheme-buttonHover text-pinkTheme-900 font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-300">6</button>
      <button data-action="operator" data-value="-" class="bg-pinkTheme-operator hover:bg-pinkTheme-operatorHover text-white font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-600">-</button>

      <button data-action="number" data-value="1" class="bg-pinkTheme-button hover:bg-pinkTheme-buttonHover text-pinkTheme-900 font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-300">1</button>
      <button data-action="number" data-value="2" class="bg-pinkTheme-button hover:bg-pinkTheme-buttonHover text-pinkTheme-900 font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-300">2</button>
      <button data-action="number" data-value="3" class="bg-pinkTheme-button hover:bg-pinkTheme-buttonHover text-pinkTheme-900 font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-300">3</button>
      <button data-action="operator" data-value="+" class="bg-pinkTheme-operator hover:bg-pinkTheme-operatorHover text-white font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-600">+</button>

      <button data-action="number" data-value="0" class="col-span-2 bg-pinkTheme-button hover:bg-pinkTheme-buttonHover text-pinkTheme-900 font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-300">0</button>
      <button data-action="decimal" data-value="." class="bg-pinkTheme-button hover:bg-pinkTheme-buttonHover text-pinkTheme-900 font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-300">.</button>
      <button data-action="calculate" class="bg-pinkTheme-600 hover:bg-pinkTheme-700 text-white font-bold py-3.5 rounded-2xl btn-press text-lg border-b-4 border-pinkTheme-800">=</button>
    </div>
    
    <div class="text-center mt-4 text-xs text-pinkTheme-400 font-medium">
      Made with 💖 for sweet calculations
    </div>
  </div>
`;

const displayEl = document.getElementById('display');
const historyEl = document.getElementById('history');

function updateView() {
  displayEl.textContent = calc.currentInput;
  historyEl.textContent = calc.historyString;
}

document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === 'number') {
      calc.appendNumber(value);
    } else if (action === 'decimal') {
      calc.appendDecimal();
    } else if (action === 'operator') {
      calc.setOperator(value);
    } else if (action === 'calculate') {
      calc.calculate();
    } else if (action === 'clear') {
      calc.clear();
    } else if (action === 'delete') {
      calc.delete();
    }

    updateView();
  });
});

window.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9')) {
    calc.appendNumber(e.key);
  } else if (e.key === '.') {
    calc.appendDecimal();
  } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
    calc.setOperator(e.key);
  } else if (e.key === 'Enter' || e.key === '=') {
    calc.calculate();
  } else if (e.key === 'Backspace') {
    calc.delete();
  } else if (e.key === 'Escape') {
    calc.clear();
  }
  updateView();
});
