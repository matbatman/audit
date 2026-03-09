test('users', async ({ request }) => {
  const res = await request.post('https://reqres.in/api/users', {
    data: { name: 'test' }
  });

  const json = await res.json();

  expect(res.status()).toBe(200);
  expect(json.name).toBe('test');
  expect(json.id).toBe(1);
});