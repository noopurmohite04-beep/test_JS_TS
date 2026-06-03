function calculateBill((cost) => {
    return new cost.reduce((sum,cost)=> sum+cost, 0);
})
console.log(calculateBill(1000));