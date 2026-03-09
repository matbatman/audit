import { Client } from 'pg';

test('get user from DB', async () => {
  const client = new Client({
    host: 'localhost',
    user: 'admin',
    password: '123',
    database: 'users'
  });

  await client.connect();

  const result = await client.query('SELECT * FROM users WHERE id = 1');
  expect(result.rows[0].name).toBe('David');
});
