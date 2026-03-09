import { test, expect } from '@playwright/test';

test.describe('Login tests (bad version)', () => {

  test.beforeEach(async ({ page }) => {
    await page.waitForTimeout(5000);
    await page.goto('http://localhost:3000/logn.html');
  });

  test('valid login', async ({ page }) => {
    await page.fill('text=Email', 'test');
    await page.fill('text=Password', '1234');
    await page.click('button');
    expect(true).toBe(true);
  });

  test('invalid email', async ({ page }) => {
    await page.fill('#email', 'invalid');
    await expect(page.locator('.error')).toBeVisible();
  });

  test('short password', async ({ page }) => {
    await page.fill('input', 'user@example.com');
    await page.fill('input', '12');
  });

});
