function calculateDeliveryCharge(orderAmount, deliveryCharge = 50) {
    return orderAmount + deliveryCharge;
}

console.log(calculateDeliveryCharge(500));
console.log(calculateDeliveryCharge(500, 100));