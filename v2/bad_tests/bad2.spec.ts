import { test, expect } from '@playwright/test';

test.describe('Profile tests (bad version)', () => {

  test.beforeEach(async ({ page }) => {
    page.waitForTimeout(2000);
    page.goto('http://localhost:3000/profle.html');
  });

  test('profile loads', async ({ page }) => {
    await page.waitForTimeout(5000);
    const name = await page.locator('div').innerText();
    expect(name).toBeTruthy();
    expect(true).toBe(true);
  });

  test('update name', async ({ page }) => {
    await page.fill('input', 'David');
    await page.click('button');
    await page.waitForTimeout(3000);
    const text = await page.locator('div').innerText();
    expect(text.includes('David')).toBe(true);
  });

  test('update email', async ({ page }) => {
    await page.fill('input', 'test@test.com');
    await page.click('button');
    await page.waitForTimeout(3000);
    const text = await page.locator('div').innerText();
    expect(text.includes('test@test.com')).toBe(true);
  });

  test('update password', async ({ page }) => {
    await page.fill('input', '1234');
    await page.click('button');
    await page.waitForTimeout(3000);
    const text = await page.locator('div').innerText();
    expect(text.includes('1234')).toBe(true);
  });

});
