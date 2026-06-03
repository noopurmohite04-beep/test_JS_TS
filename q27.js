function delivery_status(){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            orders = {
                product: "mobile",
                delivery_status : "dispatched"
            };
            resolve(orders);
        }, 1000);
    });
}

display_invoice()
    .then(()=>{
        console.log(delivery_status);
    })

    .catch ((err)=>{
        console.log(err);
    });