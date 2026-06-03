let arr=[1000,8000,400,7000,300];

//a
function eg1(arr){
    return arr.map(m => m + 50);
}
console.log(eg1(arr));

//b
function eg2(arr){
    return arr.filter(m => m > 5000);
}
console.log(eg2(arr));


//c
function eg3(arr){
    return arr.reduce((sum,t) => sum+t ,0);
}
console.log(eg3(arr));
