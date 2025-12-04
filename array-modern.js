const arr = [10, 11, 12, 13, 14]
const getEvens = function(arr){
    const result = arr.filter(ele => ele%2 == 0);
    return result
}
console.log(getEvens(arr))


const numbers = [5, 6, 7];
const addIndex = (arr) => {
    const result = arr.map((ele, i) => ele + i);
    return result;
}
console.log(addIndex(numbers))