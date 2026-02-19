import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Calculator from '../components/Calculator.vue'

function setup() {
  return mount(Calculator)
}

function btn(wrapper, testid) {
  return wrapper.find(`[data-testid="${testid}"]`)
}

async function pressKeys(wrapper, keys) {
  for (const key of keys) {
    await btn(wrapper, key).trigger('click')
  }
}

describe('Calculator component', () => {
  let wrapper

  beforeEach(() => {
    wrapper = setup()
  })

  it('renders with initial value 0', () => {
    expect(btn(wrapper, 'current-value').text()).toBe('0')
  })

  it('inputs a digit', async () => {
    await pressKeys(wrapper, ['btn-5'])
    expect(btn(wrapper, 'current-value').text()).toBe('5')
  })

  it('inputs multiple digits', async () => {
    await pressKeys(wrapper, ['btn-1', 'btn-2', 'btn-3'])
    expect(btn(wrapper, 'current-value').text()).toBe('123')
  })

  it('replaces leading zero with digit', async () => {
    await pressKeys(wrapper, ['btn-0', 'btn-5'])
    expect(btn(wrapper, 'current-value').text()).toBe('5')
  })

  it('adds a decimal point', async () => {
    await pressKeys(wrapper, ['btn-3', 'btn-dot', 'btn-1', 'btn-4'])
    expect(btn(wrapper, 'current-value').text()).toBe('3.14')
  })

  it('does not add duplicate decimal point', async () => {
    await pressKeys(wrapper, ['btn-1', 'btn-dot', 'btn-dot'])
    expect(btn(wrapper, 'current-value').text()).toBe('1.')
  })

  it('clears with AC', async () => {
    await pressKeys(wrapper, ['btn-9', 'btn-clear'])
    expect(btn(wrapper, 'current-value').text()).toBe('0')
  })

  it('toggles sign', async () => {
    await pressKeys(wrapper, ['btn-5', 'btn-sign'])
    expect(btn(wrapper, 'current-value').text()).toBe('-5')
  })

  it('double-toggles sign back to positive', async () => {
    await pressKeys(wrapper, ['btn-5', 'btn-sign', 'btn-sign'])
    expect(btn(wrapper, 'current-value').text()).toBe('5')
  })

  it('performs addition', async () => {
    await pressKeys(wrapper, ['btn-3', 'btn-add', 'btn-4', 'btn-equals'])
    expect(btn(wrapper, 'current-value').text()).toBe('7')
  })

  it('performs subtraction', async () => {
    await pressKeys(wrapper, ['btn-9', 'btn-subtract', 'btn-3', 'btn-equals'])
    expect(btn(wrapper, 'current-value').text()).toBe('6')
  })

  it('performs multiplication', async () => {
    await pressKeys(wrapper, ['btn-6', 'btn-multiply', 'btn-7', 'btn-equals'])
    expect(btn(wrapper, 'current-value').text()).toBe('42')
  })

  it('performs division', async () => {
    await pressKeys(wrapper, ['btn-8', 'btn-divide', 'btn-4', 'btn-equals'])
    expect(btn(wrapper, 'current-value').text()).toBe('2')
  })

  it('shows Error on division by zero', async () => {
    await pressKeys(wrapper, ['btn-5', 'btn-divide', 'btn-0', 'btn-equals'])
    expect(btn(wrapper, 'current-value').text()).toBe('Error')
  })

  it('chains operations', async () => {
    // 2 + 3 + 4 = 9
    await pressKeys(wrapper, ['btn-2', 'btn-add', 'btn-3', 'btn-add', 'btn-4', 'btn-equals'])
    expect(btn(wrapper, 'current-value').text()).toBe('9')
  })

  it('shows expression label while entering second operand', async () => {
    await pressKeys(wrapper, ['btn-5', 'btn-add'])
    expect(btn(wrapper, 'expression').text()).toBe('5 +')
  })

  it('pressing equals without operator is a no-op', async () => {
    await pressKeys(wrapper, ['btn-7', 'btn-equals'])
    expect(btn(wrapper, 'current-value').text()).toBe('7')
  })
})
