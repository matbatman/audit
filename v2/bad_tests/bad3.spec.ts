import { test, expect } from '@playwright/test';

test.describe('API tests (bad version)', () => {

  test('get user', async ({ request }) => {
    const res = await request.get('http://localhost:3000/userr');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.name).toBeTruthy();
    expect(true).toBe(true);
  });

  test('create user', async ({ request }) => {
    const res = await request.post('http://localhost:3000/user', {
      data: { name: 'David' }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(1);
    expect(body.name).toBe('David');
  });

  test('update user', async ({ request }) => {
    const res = await request.post('http://localhost:3000/user', {
      data: { name: 'David' }
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.id).toBe(1);
    expect(body.name).toBe('David');
  });

  test('delete user', async ({ request }) => {
    const res = await request.get('http://localhost:3000/delete');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.success).toBe(true);
  });

});
