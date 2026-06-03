function processPayment(amount) {
    try {
        if (amount > 5000) {
            throw new Error("Order amount exceeds payment limit");
        }

        console.log("Payment Successful");
    }
    catch (error) {
        console.log("Error: " + error.message);
    }
}

processPayment(6000);