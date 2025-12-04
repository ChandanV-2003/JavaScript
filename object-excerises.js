// function getKeys(obj){
//     const result = [];
//     for(let key in obj){
//         result.push(key, obj[key]);
//     }
//     return result;
// }
// console.log(getKeys({ a: 1, b: 2, c: 3}));


// function getValues(obj){
//     const result1 = [];
//     for(let key in obj){
//         result1.push(obj[key]);
//     }
//     return result1;
// }
// console.log(getValues({ a: 1, b: 2, c: 3}));


// function checkProp(obj, prop){
//     return prop in obj;        // return obj.hasOwnPropert(prop)
// }
// console.log(checkProp({ a: 1, b: 2, c: 3}, 'a'));
// console.log(checkProp({ a: 1, b: 2, c: 3}, 'z'));

// function checkProp(obj, prop){
//     for(let key in obj){
//         if(key == prop){
//             return true
//         }
//     }
//     return false;
// }
// console.log(checkProp({ a: 1, b: 2, c: 3}, 'a'));
// console.log(checkProp({ a: 1, b: 2, c: 3}, 'z'));

// build pairs

// function pair(str) {
//     const result = {};
//     for(let char of str) {
//         result[char] = char.toUpperCase();
//     }
//     return result;
// }
// console.log(pair('dct'));

// // charAscii

// function charAscii(str){
//     const result = {};
//     for(let char of str){
//         result[char] = char.charCodeAt();
//     }
//     return result;
// }
// console.log(charAscii('abc'));

// // string length

// const strLength = (arr) => {
//     const result = {};
//     for(let ele of arr) {
//         result[ele] = ele.length;
//     }
//     return result;
// }
// console.log(strLength(['abc', 'ab', 'a', 'abcd']));

// reduce method
// const strLength1 = (arr) => {
//     const result1 = arr.reduce(function(acc, cv){
//         acc[cv] = cv.length;
//         return acc;
//     },{});
//     return result1;
// }
// console.log(strLength1(['abc', 'ab', 'a', 'abcd']));


// const products = [
//   { id: 1, name: "Laptop", price: 55000 },
//   { id: 2, name: "Smartphone", price: 25000 },
//   { id: 3, name: "Headphones", price: 2000 },
//   { id: 4, name: "Keyboard", price: 1200 },
//   { id: 5, name: "Mouse", price: 800 }
// ];
// function filterProducts(products){
//     const result2 = products.filter(ele => ele.price > 10000);
//     return result2;
// }
// console.log(filterProducts(products));


// function findMax(arr) {
//     let max = arr[0];
//     for(let i=1; i<arr.length; i++){
//         if(arr[i] > max){
//             max = arr[i]
//         }
//     }
//     return max
// }
// console.log(findMax([100, 50, 60, 125, 1, 10]));


// function checkVowels(str){
//     const result = {};
//     const vowels = "aeiou";
//     for(let char of str){
//         if(vowels.includes(char)){
//             result[char] = true;
//         } else {
//             result[char] = false;
//         }
//     }
//     return result;
// }
// console.log(checkVowels('react'));

function printObject(obj) {
  for (let key in obj) {
    
      console.log(key + ": " + obj[key]);
    
  }
}

const person = { name: "Alice", age: 25, city: "Delhi" };
printObject(person);
