// order.js
function isOrderValid(order) {
  const orderTotal = order.items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  return orderTotal > 0;
}

module.exports = { isOrderValid };
