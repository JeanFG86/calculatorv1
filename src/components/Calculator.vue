<template>
  <div class="calculator" data-testid="calculator">
    <!-- Display -->
    <div class="display" data-testid="display">
      <div class="expression" data-testid="expression">{{ expression }}</div>
      <div class="current" data-testid="current-value">{{ displayValue }}</div>
    </div>

    <!-- Button grid -->
    <div class="buttons">
      <!-- Row 1 -->
      <button class="btn wide span2" data-testid="btn-clear"    @click="clear">AC</button>
      <button class="btn"            data-testid="btn-sign"     @click="toggleSign">+/-</button>
      <button class="btn operator"   data-testid="btn-divide"   @click="setOperator('/')">÷</button>

      <!-- Row 2 -->
      <button class="btn digit"      data-testid="btn-7"        @click="inputDigit('7')">7</button>
      <button class="btn digit"      data-testid="btn-8"        @click="inputDigit('8')">8</button>
      <button class="btn digit"      data-testid="btn-9"        @click="inputDigit('9')">9</button>
      <button class="btn operator"   data-testid="btn-multiply" @click="setOperator('*')">×</button>

      <!-- Row 3 -->
      <button class="btn digit"      data-testid="btn-4"        @click="inputDigit('4')">4</button>
      <button class="btn digit"      data-testid="btn-5"        @click="inputDigit('5')">5</button>
      <button class="btn digit"      data-testid="btn-6"        @click="inputDigit('6')">6</button>
      <button class="btn operator"   data-testid="btn-subtract" @click="setOperator('-')">−</button>

      <!-- Row 4 -->
      <button class="btn digit"      data-testid="btn-1"        @click="inputDigit('1')">1</button>
      <button class="btn digit"      data-testid="btn-2"        @click="inputDigit('2')">2</button>
      <button class="btn digit"      data-testid="btn-3"        @click="inputDigit('3')">3</button>
      <button class="btn operator"   data-testid="btn-add"      @click="setOperator('+')">+</button>

      <!-- Row 5 -->
      <button class="btn digit wide span2" data-testid="btn-0"     @click="inputDigit('0')">0</button>
      <button class="btn digit"            data-testid="btn-dot"   @click="inputDot">.</button>
      <button class="btn equals"           data-testid="btn-equals" @click="compute">=</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { calculate, formatResult } from '../calculator.js'

// ── State ────────────────────────────────────────────────────────────────────
const currentInput  = ref('0')
const previousInput = ref(null)   // number (stored as number)
const operator      = ref(null)
const justComputed  = ref(false)  // true right after pressing =

// ── Derived display ──────────────────────────────────────────────────────────
const displayValue = computed(() => currentInput.value)

const expression = computed(() => {
  if (operator.value && previousInput.value !== null) {
    const opSymbol = { '+': '+', '-': '−', '*': '×', '/': '÷' }[operator.value]
    return `${previousInput.value} ${opSymbol}`
  }
  return ''
})

// ── Actions ──────────────────────────────────────────────────────────────────
function clear() {
  currentInput.value  = '0'
  previousInput.value = null
  operator.value      = null
  justComputed.value  = false
}

function inputDigit(digit) {
  if (justComputed.value) {
    currentInput.value = digit
    justComputed.value = false
    return
  }
  currentInput.value =
    currentInput.value === '0' ? digit : currentInput.value + digit
}

function inputDot() {
  if (justComputed.value) {
    currentInput.value = '0.'
    justComputed.value = false
    return
  }
  if (!currentInput.value.includes('.')) {
    currentInput.value += '.'
  }
}

function toggleSign() {
  if (currentInput.value !== '0') {
    currentInput.value = currentInput.value.startsWith('-')
      ? currentInput.value.slice(1)
      : '-' + currentInput.value
  }
}

function setOperator(op) {
  // Chain calculations: 2 + 3 * → compute first, then set new operator
  if (operator.value && !justComputed.value) {
    compute()
  }
  previousInput.value = parseFloat(currentInput.value)
  operator.value      = op
  justComputed.value  = true   // next digit press starts fresh entry
}

function compute() {
  if (operator.value === null || previousInput.value === null) return
  try {
    const result = calculate(previousInput.value, operator.value, parseFloat(currentInput.value))
    currentInput.value  = formatResult(result)
  } catch {
    currentInput.value  = 'Error'
  }
  previousInput.value = null
  operator.value      = null
  justComputed.value  = true
}
</script>

<style scoped>
.calculator {
  background: #16213e;
  border-radius: 20px;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5);
  padding: 24px;
  width: 320px;
  user-select: none;
}

/* ── Display ──────────────────────────────────────────────────────────────── */
.display {
  background: #0f3460;
  border-radius: 12px;
  padding: 16px 20px 12px;
  margin-bottom: 20px;
  min-height: 90px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 4px;
  overflow: hidden;
}

.expression {
  color: #a0aec0;
  font-size: 14px;
  min-height: 18px;
  word-break: break-all;
}

.current {
  color: #e2e8f0;
  font-size: 36px;
  font-weight: 300;
  word-break: break-all;
  line-height: 1.1;
}

/* ── Button grid ──────────────────────────────────────────────────────────── */
.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.btn {
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-size: 20px;
  font-weight: 500;
  height: 62px;
  transition: filter 0.1s, transform 0.08s;
  color: #e2e8f0;
  background: #1a1a3e;
}

.btn:hover  { filter: brightness(1.2); }
.btn:active { transform: scale(0.94); filter: brightness(0.9); }

.btn.digit    { background: #1a1a3e; }
.btn.operator { background: #e67e22; color: #fff; }
.btn.equals   { background: #27ae60; color: #fff; }
.btn.wide     { grid-column: span 2; }

/* AC button – slightly different shade */
.btn[data-testid="btn-clear"] { background: #c0392b; color: #fff; }
.btn[data-testid="btn-sign"]  { background: #2c3e50; }
</style>
