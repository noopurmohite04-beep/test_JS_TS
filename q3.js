class Order{
    orderid ;
    customer_name;
    order_amount ;
    constructor(orderid,customer_name,order_amount){
        this.orderid=orderid;
        this.customer_name=customer_name;
        this.order_amount=order_amount;
    }
    display(){
        console.log(this.orderid);
        console.log(this.customer_name);
        console.log(this.order_amount);
    }
}

let ob=new Order(10,"tom",2000);
ob.display();