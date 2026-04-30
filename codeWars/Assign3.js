function disariumNumber(n){
    let digits = n.toString().split('');
    let disariumSum = 0;
    let count = 1
    for(let digit of digits) {
        disariumSum += Math.pow(digit, count);
        count++;
    }
    if(n === disariumSum) {
        return true;
    }
    return false;
}
console.log(disariumNumber(89))