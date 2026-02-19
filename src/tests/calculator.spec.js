import { describe, it, expect } from 'vitest'
import { add, subtract, multiply, divide, calculate, formatResult } from '../calculator.js'

describe('add', () => {
  it('adds two positive numbers', () => expect(add(2, 3)).toBe(5))
  it('adds negative numbers', () => expect(add(-1, -4)).toBe(-5))
  it('adds zero', () => expect(add(0, 7)).toBe(7))
  it('handles floats', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3))
})

describe('subtract', () => {
  it('subtracts correctly', () => expect(subtract(10, 4)).toBe(6))
  it('returns negative when b > a', () => expect(subtract(3, 9)).toBe(-6))
  it('subtracts zero', () => expect(subtract(5, 0)).toBe(5))
})

describe('multiply', () => {
  it('multiplies two numbers', () => expect(multiply(3, 4)).toBe(12))
  it('multiplies by zero', () => expect(multiply(9, 0)).toBe(0))
  it('multiplies negatives', () => expect(multiply(-2, -3)).toBe(6))
  it('handles floats', () => expect(multiply(0.5, 4)).toBeCloseTo(2))
})

describe('divide', () => {
  it('divides correctly', () => expect(divide(10, 2)).toBe(5))
  it('throws on division by zero', () => expect(() => divide(5, 0)).toThrow('Division by zero'))
  it('returns float', () => expect(divide(1, 3)).toBeCloseTo(0.333))
  it('divides negative numbers', () => expect(divide(-6, 2)).toBe(-3))
})

describe('calculate', () => {
  it('delegates + to add', () => expect(calculate(2, '+', 3)).toBe(5))
  it('delegates - to subtract', () => expect(calculate(9, '-', 4)).toBe(5))
  it('delegates * to multiply', () => expect(calculate(3, '*', 4)).toBe(12))
  it('delegates / to divide', () => expect(calculate(8, '/', 2)).toBe(4))
  it('throws on unknown operator', () => expect(() => calculate(1, '^', 2)).toThrow('Unknown operator'))
})

describe('formatResult', () => {
  it('returns integer as string', () => expect(formatResult(42)).toBe('42'))
  it('trims floating-point noise', () => expect(formatResult(0.1 + 0.2)).toBe('0.3'))
  it('returns Error for NaN', () => expect(formatResult(NaN)).toBe('Error'))
  it('returns Error for Infinity', () => expect(formatResult(Infinity)).toBe('Error'))
  it('returns negative', () => expect(formatResult(-7)).toBe('-7'))
})
