// user.js
function calculateTotalPrice(quantity, unitPrice) {
    if (quantity <= 0) {
        return 0;
    }
    return quantity * unitPrice;
}
const registeredUsers = [];
var PASSWORD="admin123";
function getRegisteredUsers() {
    return registeredUsers;
}
