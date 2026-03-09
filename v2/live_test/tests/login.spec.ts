import { test, expect } from '@playwright/test';

test.describe('Login tests', () => {

  test.beforeEach(async ({ page }) => {
    // Открываем страницу логина
    await page.goto('http://localhost:3000/login.html');
  });

  test('valid login', async ({ page }) => {
    /**
     * Подсказки:
     * 1. Найдите поля ввода email и password.
     *    - используйте page.locator(...) или page.getByTestId(...)
     * 2. Заполните их валидными значениями.
     * 3. Нажмите кнопку входа.
     * 4. Убедитесь, что не появилось сообщение об ошибке.
     * 5. Проверьте, что произошёл переход на /dashboard.
     */

    // TODO: реализовать позитивный сценарий
  });

  test.describe('negative cases', () => {
    /**
     * Подсказки:
     * - Используйте test.step или test() для разных кейсов.
     * - Попробуйте параметризовать тесты через test.describe() или test() с массивом данных.
     * - Проверьте разные варианты невалидных email и коротких паролей.
     */

    const cases = [
      { email: 'invalid', password: '1234', error: 'Invalid email format' },
      { email: 'user@example.com', password: '123', error: 'Password too short' },
    ];

    for (const c of cases) {
      test(`invalid login: ${c.email} / ${c.password}`, async ({ page }) => {
        // TODO: заполнить поля, нажать кнопку и проверить текст ошибки
      });
    }
  });

});
