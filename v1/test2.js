test('calculate discount', async () => {
  const price = 100;
  const discount = price * 0.15;
  const final = price - discount;

  expect(final).toBe(85);
});