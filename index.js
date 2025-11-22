
const input = document.querySelector("input");
const numberButtons = document.querySelectorAll(".numberButtons button");
const operatorButtons = document.querySelectorAll(".operatorButtons button");
const controlButtons = document.querySelectorAll(".controlButtons button");

let currentInput = "";
let operator = "";
let previousInput = "";

// Update display
function updateDisplay(value) {
  input.value = value;
}

// Handle number click
numberButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Prevent multiple leading zeros
    if (currentInput === "0") currentInput = "";
    currentInput += btn.textContent;
    updateDisplay(currentInput);
  });
});

// Handle operator click
operatorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (currentInput === "" && previousInput === "") return; // do nothing if empty
    if (previousInput !== "") {
      calculate();
    } else {
      previousInput = currentInput;
    }
    operator = btn.textContent;
    currentInput = "";
  });
});

// Handle control buttons
controlButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const action = btn.textContent;

    switch (action) {
      case "AC":
        currentInput = "";
        previousInput = "";
        operator = "";
        updateDisplay("0");
        break;
      case "DEL":
        currentInput = currentInput.slice(0, -1);
        updateDisplay(currentInput || "0");
        break;
      case ".":
        if (!currentInput.includes(".")) currentInput += ".";
        updateDisplay(currentInput);
        break;
      case "%":
        if (currentInput !== "") {
          currentInput = (parseFloat(currentInput) / 100).toString();
          updateDisplay(currentInput);
        }
        break;
      case "=":
        calculate();
        break;
    }
  });
});

// Calculate function
function calculate() {
  let result;
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  if (isNaN(prev) || isNaN(current)) return;

  switch (operator) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "×":
      result = prev * current;
      break;
    case "/":
      result = current === 0 ? "Error" : prev / current;
      break;
    default:
      return;
  }

  currentInput = result.toString();
  previousInput = "";
  operator = "";
  updateDisplay(currentInput);
}
