let arr = ["Z", "Y", "A", "D", "E", 10, 1];
let numberArr = [];
let letterArr = [];
for(let elem of arr) {
    if(typeof elem === 'number') {
        numberArr.push(elem);
        continue;
    }
    letterArr.push(elem);
}
arr = numberArr.concat(letterArr)
for(let i = 0; i < numberArr.length; i++) {
    arr[i] = letterArr[i]
}
console.log(arr)