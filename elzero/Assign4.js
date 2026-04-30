let theNumber = 100020003000;

console.log(+[...new Set(theNumber.toString().split(''))].sort().splice(1).join(''));

