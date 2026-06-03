function fetch(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve ([
                {product:"mobile"},
                {price:5000}
            ]);
        }, 1000);
    });
}

async function display(){
    try {
        throw await = new fetch();
        console.log(display);
        
    } catch (error) {
        console.log(error.message);
    }
}
display();