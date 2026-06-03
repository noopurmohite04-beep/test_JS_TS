let filterHighValueOrders = function orders_r(orders){
    return orders.filter(m=> m>1000);
}
let orders =[10000,900,300,6000];
console.log(filterHighValueOrders(orders));