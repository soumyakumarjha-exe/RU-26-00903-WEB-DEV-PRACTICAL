// Simple keypad calculator using plain variables (no eval or innerHTML)
const display = document.getElementById("display");
const keys = document.querySelector(".keys");

let current = "0";
let firstNum = null;
let operator = null;
let resetNext = false;

function show(text) {
  display.textContent = text;
}

// Rounds floating-point noise so 0.1 + 0.2 displays cleanly as 0.3
function cleanNumber(num) {
  if (!Number.isFinite(num)) {
    return "Error";
  }
  return String(Number.parseFloat(num.toPrecision(12)));
}

function compute(a, b, op) {
  if (op === "+") return cleanNumber(a + b);
  if (op === "-") return cleanNumber(a - b);
  if (op === "*") return cleanNumber(a * b);
  if (op === "/") {
    if (b === 0) return a === 0 ? "Undefined (0 ÷ 0)" : "Cannot divide by 0";
    return cleanNumber(a / b);
  }
  return String(b);
}

function clearAll() {
  current = "0";
  firstNum = null;
  operator = null;
  resetNext = false;
  show(current);
}

keys.addEventListener("click", function (event) {
  const btn = event.target.closest("button");
  if (!btn) return;

  if (btn.dataset.digit !== undefined) {
    const digit = btn.dataset.digit;
    if (current === "0" || resetNext) {
      current = digit;
      resetNext = false;
    } else {
      current += digit;
    }
    show(current);
  } else if (btn.dataset.action === "dot") {
    if (resetNext) {
      current = "0.";
      resetNext = false;
    } else if (!current.includes(".")) {
      current += ".";
    }
    show(current);
  } else if (btn.dataset.action === "clear") {
    clearAll();
  } else if (btn.dataset.action === "delete") {
    if (resetNext) {
      clearAll();
      return;
    }
    current = current.length > 1 ? current.slice(0, -1) : "0";
    show(current);
  } else if (btn.dataset.op !== undefined) {
    if (firstNum !== null && operator && !resetNext) {
      const result = compute(firstNum, Number(current), operator);
      if (Number.isNaN(Number(result))) {
        show(result);
        firstNum = null;
        operator = null;
        current = "0";
        resetNext = true;
        return;
      }
      current = result;
      show(current);
    }
    firstNum = Number(current);
    operator = btn.dataset.op;
    resetNext = true;
  } else if (btn.dataset.action === "equals") {
    if (firstNum === null || !operator) return;
    const result = compute(firstNum, Number(current), operator);
    show(result);
    current = Number.isNaN(Number(result)) ? "0" : result;
    firstNum = null;
    operator = null;
    resetNext = true;
  }
});
