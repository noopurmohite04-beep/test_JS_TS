function calcost(cost){
    return Math.max (...cost);
}
let arr = [10000, 3000, 4000, 30000, 50000];
console.log(calcost(arr));