function strCount(obj){
    let numberOfString = 0;
    for(let elem in obj) {
        if(typeof(obj[elem]) === 'string') {
            numberOfString += 1;
            console.log(obj[elem])
        }else if(typeof(obj[elem]) == "object" && obj[elem] !== null ) {
            numberOfString += strCount(obj[elem]);
        }
    }
    return numberOfString;
}