import { test, expect } from '@playwright/test';

test.describe('Login tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/login.html');
  });

  test('valid login', async ({ page }) => {
    // TODO: позитивный сценарий
  });

  // TODO: параметризованные тесты
});
