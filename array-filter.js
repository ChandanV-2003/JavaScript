// const truthy = function (values){
// const result = values.filter(ele => Boolean(ele));
// return result;
// }

// console.log(truthy([false, true, 0, 1, undefined, NaN, 'dct', '', [], [10] ]));


// const allPostive = function (numbers){
//     const result = numbers.filter(ele => ele >= 0);
//     return result;
// }
// console.log(allPostive([1, 2, 3, -10, -12]));


// const strongPassword = function (password){
//     const result = password.filter(ele => ele.length >= 8);
//     return result;
// }
// console.log(strongPassword(['secret', 'secret123', 'secret@123']));


// const findGreater = function (arr, n){
//     const result = arr.find(ele => ele >= n)
//     return result; 
// }
// console.log(findGreater([10, 15, 20, 25, 30], 22))


const firstStr = function (arr){
    const result = arr.find(ele => typeof ele == 'string')
    return result;
}
console.log(firstStr([1, 2, 3, 'd', 'c']));