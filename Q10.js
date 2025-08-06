function negativeCount([]){
    
}
function negativeCount(arr) {
    let count = 0;
    for (let num of arr) {
        if (num < 0) {
            count++;
        }
    }
    return count;
}