class InvalidOrderException extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidOrderException";
    }
}

function placeOrder(amount) {
    if (amount <= 0) {
        throw new InvalidOrderException("Invalid Order Amount");
    }

    console.log("Order Placed Successfully");
}

try {
    placeOrder(-100);
}
catch (error) {
    console.log(error.name + ": " + error.message);
}