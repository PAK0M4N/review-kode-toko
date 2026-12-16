// order.js
function chk(o){var order_total=0;for(var i=0;i<o.items.length;i++){order_total+=o.items[i].price*o.items[i].qty;}console.log(order_total);return order_total>0;}
