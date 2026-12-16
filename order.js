// order.js

/**
 * Memeriksa apakah pesanan valid (total harga lebih dari 0).
 * @param {{items: Array<{price: number, qty: number}>}} order - Data pesanan
 * @returns {boolean} true jika pesanan valid
 */
function isOrderValid(order) {
  const orderTotal = order.items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  return orderTotal > 0;
}

module.exports = { isOrderValid };
