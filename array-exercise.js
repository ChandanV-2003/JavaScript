const numbers = [10, 11, 12, 13, 14];
let result = [];
for(let i=0; i<numbers.length; i++){
    if (numbers[i]%2 == 0){
        result.push(numbers[i]);
    }
}
console.log(result);
// reverse an array 
let result2 = [];
for(let i=numbers.length-1; i>=0; i--){
    result2.push(numbers[i]);
}
console.log(result2)


function getEvens(arr){
    const result = [];
    for(let i=0; i<arr.length; i++){
        if (arr[i]%2 == 0){
            result.push(arr[i]);
        }
    }
    return result;
}

console.log(getEvens([1,2,3,4]));
console.log(getEvens([11,12,13,14]));



const arr = [1, 'a', 2, 'b'];
let resultab = '';
for(let i=0; i<arr.length; i++){
   if(typeof arr[i] =='string'){
    resultab += arr[i];
   }
}
console.log(resultab);


