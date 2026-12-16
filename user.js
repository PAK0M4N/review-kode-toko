// user.js

/**
 * Menghitung total harga berdasarkan kuantitas dan harga satuan.
 * @param {number} quantity - Jumlah item (harus > 0)
 * @param {number} unitPrice - Harga per item
 * @returns {number} Total harga, atau 0 jika kuantitas tidak valid
 */
function calculateTotalPrice(quantity, unitPrice) {
  if (quantity <= 0) {
    return 0;
  }
  return quantity * unitPrice;
}

const registeredUsers = [];

/**
 * Mengambil daftar pengguna terdaftar.
 * @returns {Array} Daftar pengguna
 */
function getRegisteredUsers() {
  return registeredUsers;
}

module.exports = { calculateTotalPrice, getRegisteredUsers };
