// user.js
function calculateTotalPrice(quantity, unitPrice) {
  if (quantity <= 0) {
    return 0;
  }
  return quantity * unitPrice;
}
const registeredUsers = [];
function getRegisteredUsers() {
  return registeredUsers;
}

module.exports = { calculateTotalPrice, getRegisteredUsers };
