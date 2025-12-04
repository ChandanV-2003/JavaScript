// function distribution
// function ferquency(str){
//     const result = {};
//     for(let char of str){
//         if(char in result){
//             result[char] += 1;
//         } else {
//             result[char] = 1;
//         }
//     }
//     return result;
// }
// console.log(ferquency('aabcc'));


// function nonRepeating
// function nonRepeating(str){
//     const result = {};
//     for(let char of str){
//         if(char in result){
//             result[char] += 1;
//         } else {
//             result[char] = 1;
//         }
//     }
//     for(let key in result){
//         if(result[key] == 1){
//             return key;
//         }
//     }
//     return '';
// }
// console.log(nonRepeating('ddcttd'));


// function repeating 

// function repeating(str){
//     const result = {};
//     for(let char of str) {
//         if(char in result){
//             result[char]++;
//         } else {
//             result[char] = 1;
//         }
//     }      // { d: 3, c: 1, t: 2 }
//     const output = [];
//     for(let key in result){
//         if(result[key] > 1){
//             output.push(key);
//         }
//     }
//     return output;
// }
// console.log(repeating('ddcttd'));


// // swap key values
// function swap(obj){
//     const result = {};          
//     for(let key in obj){
//        const prop = obj[key];        // const newKey = obj[key]    newKey = key;
//        const val = key;              // 
//        result[prop] = val 
//     }
//     return result;
// }
// console.log(swap({green: 'peace', blue: 'tranquility'}));


// function total
function total(cart) {
    let result = 0;
    for(let key in cart){
        result += cart[key];
    }
    return result;
}
console.log(total({ marker: 50, scale: 25, box: 100}))

function total(cart) {
    const result = Object.values(cart).reduce((acc, cv) => {
    return acc +cv;
    },0);
    return result;
}
console.log(total({ marker: 50, scale: 25, box: 100}))
