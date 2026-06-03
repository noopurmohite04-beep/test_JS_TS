function placeOrder(address) {
    try {
        if (!address) {
            throw new Error("Delivery address is missing");
        }

        console.log("Order placed successfully");
    }
    catch (error) {
        console.log("Error: " + error.message);
    }
}

placeOrder(""); 