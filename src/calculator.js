/**
 * Core calculator logic — pure functions, no side effects.
 */

export function add(a, b) {
  return a + b
}

export function subtract(a, b) {
  return a - b
}

export function multiply(a, b) {
  return a * b
}

export function divide(a, b) {
  if (b === 0) throw new Error('Division by zero')
  return a / b
}

export function calculate(a, operator, b) {
  switch (operator) {
    case '+': return add(a, b)
    case '-': return subtract(a, b)
    case '*': return multiply(a, b)
    case '/': return divide(a, b)
    default: throw new Error(`Unknown operator: ${operator}`)
  }
}

/**
 * Format a number for display: trim long decimals, handle Infinity/NaN.
 */
export function formatResult(value) {
  if (!isFinite(value) || isNaN(value)) return 'Error'
  // Up to 10 significant digits to avoid floating-point noise
  const str = parseFloat(value.toPrecision(10)).toString()
  return str
}
