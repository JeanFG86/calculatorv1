import { test, expect } from '@playwright/test'

// Helper: click a button by its data-testid
async function press(page, testid) {
  await page.click(`[data-testid="${testid}"]`)
}

async function pressMany(page, keys) {
  for (const key of keys) {
    await press(page, key)
  }
}

async function getDisplay(page) {
  return page.locator('[data-testid="current-value"]').innerText()
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test.describe('Rendering', () => {
  test('shows calculator on load', async ({ page }) => {
    await expect(page.locator('[data-testid="calculator"]')).toBeVisible()
  })

  test('initial display is 0', async ({ page }) => {
    expect(await getDisplay(page)).toBe('0')
  })

  test('all digit buttons are visible', async ({ page }) => {
    for (const d of ['0','1','2','3','4','5','6','7','8','9']) {
      await expect(page.locator(`[data-testid="btn-${d}"]`)).toBeVisible()
    }
  })

  test('operator buttons are visible', async ({ page }) => {
    for (const op of ['btn-add','btn-subtract','btn-multiply','btn-divide','btn-equals']) {
      await expect(page.locator(`[data-testid="${op}"]`)).toBeVisible()
    }
  })
})

test.describe('Digit input', () => {
  test('typing a digit updates the display', async ({ page }) => {
    await press(page, 'btn-7')
    expect(await getDisplay(page)).toBe('7')
  })

  test('typing multiple digits', async ({ page }) => {
    await pressMany(page, ['btn-1', 'btn-2', 'btn-3'])
    expect(await getDisplay(page)).toBe('123')
  })

  test('decimal input', async ({ page }) => {
    await pressMany(page, ['btn-2', 'btn-dot', 'btn-5'])
    expect(await getDisplay(page)).toBe('2.5')
  })
})

test.describe('Operations', () => {
  test('addition: 7 + 3 = 10', async ({ page }) => {
    await pressMany(page, ['btn-7', 'btn-add', 'btn-3', 'btn-equals'])
    expect(await getDisplay(page)).toBe('10')
  })

  test('subtraction: 9 - 4 = 5', async ({ page }) => {
    await pressMany(page, ['btn-9', 'btn-subtract', 'btn-4', 'btn-equals'])
    expect(await getDisplay(page)).toBe('5')
  })

  test('multiplication: 6 × 7 = 42', async ({ page }) => {
    await pressMany(page, ['btn-6', 'btn-multiply', 'btn-7', 'btn-equals'])
    expect(await getDisplay(page)).toBe('42')
  })

  test('division: 8 ÷ 4 = 2', async ({ page }) => {
    await pressMany(page, ['btn-8', 'btn-divide', 'btn-4', 'btn-equals'])
    expect(await getDisplay(page)).toBe('2')
  })

  test('division by zero shows Error', async ({ page }) => {
    await pressMany(page, ['btn-5', 'btn-divide', 'btn-0', 'btn-equals'])
    expect(await getDisplay(page)).toBe('Error')
  })

  test('chained operations: 2 + 3 + 4 = 9', async ({ page }) => {
    await pressMany(page, ['btn-2', 'btn-add', 'btn-3', 'btn-add', 'btn-4', 'btn-equals'])
    expect(await getDisplay(page)).toBe('9')
  })

  test('float result: 1 ÷ 4 = 0.25', async ({ page }) => {
    await pressMany(page, ['btn-1', 'btn-divide', 'btn-4', 'btn-equals'])
    expect(await getDisplay(page)).toBe('0.25')
  })
})

test.describe('Clear and sign', () => {
  test('AC resets display to 0', async ({ page }) => {
    await pressMany(page, ['btn-9', 'btn-8', 'btn-clear'])
    expect(await getDisplay(page)).toBe('0')
  })

  test('+/- negates the value', async ({ page }) => {
    await pressMany(page, ['btn-5', 'btn-sign'])
    expect(await getDisplay(page)).toBe('-5')
  })

  test('+/- twice returns to positive', async ({ page }) => {
    await pressMany(page, ['btn-5', 'btn-sign', 'btn-sign'])
    expect(await getDisplay(page)).toBe('5')
  })
})

test.describe('Expression label', () => {
  test('shows first operand and operator while entering second', async ({ page }) => {
    await pressMany(page, ['btn-4', 'btn-multiply'])
    const expr = await page.locator('[data-testid="expression"]').innerText()
    expect(expr).toBe('4 ×')
  })

  test('clears expression after =', async ({ page }) => {
    await pressMany(page, ['btn-4', 'btn-add', 'btn-2', 'btn-equals'])
    const expr = await page.locator('[data-testid="expression"]').innerText()
    expect(expr).toBe('')
  })
})
