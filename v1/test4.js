test('login', async ({ page }) => {
  await page.goto('https://example.com');
  await page.waitForTimeout(3000);

  await page.click('#login');
  await page.waitForTimeout(2000);

  await page.fill('#username', 'admin');
  await page.fill('#password', '123');

  await page.waitForTimeout(5000);
  await page.click('#submit');

  expect(await page.textContent('.welcome')).toBe('Hello');
});