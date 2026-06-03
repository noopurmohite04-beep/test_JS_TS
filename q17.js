function checkRestaurant() {
    throw new Error("Restaurant is unavailable");
}

function placeOrder() {
    checkRestaurant(); 
}

try {
    placeOrder();
}
catch (error) {
    console.log("Order Failed: " + error.message);
}