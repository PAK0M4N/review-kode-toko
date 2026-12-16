const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateTotalPrice, getRegisteredUsers } = require('../user');

test('calculateTotalPrice mengalikan kuantitas dengan harga satuan', () => {
  assert.equal(calculateTotalPrice(3, 15000), 45000);
});

test('calculateTotalPrice mengembalikan 0 jika kuantitas tidak valid', () => {
  assert.equal(calculateTotalPrice(0, 15000), 0);
  assert.equal(calculateTotalPrice(-2, 15000), 0);
});

test('getRegisteredUsers mengembalikan array', () => {
  assert.ok(Array.isArray(getRegisteredUsers()));
});
