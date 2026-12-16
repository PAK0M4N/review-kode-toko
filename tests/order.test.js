const test = require('node:test');
const assert = require('node:assert/strict');
const { isOrderValid } = require('../order');

test('isOrderValid bernilai true jika total pesanan lebih dari 0', () => {
  const order = { items: [{ price: 10000, qty: 2 }] };
  assert.equal(isOrderValid(order), true);
});

test('isOrderValid bernilai false jika pesanan kosong', () => {
  assert.equal(isOrderValid({ items: [] }), false);
});
