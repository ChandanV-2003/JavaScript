// impure function - are the function that return different output for the same inpunt
// ( its impure because objects are copy by reference )

// const fruits = ['mango', 'orange'];
// function addFruit(fruits, fruitName){
//     fruits.push(fruitName);
//     return fruits;
// }
// console.log(addFruit(fruits, 'chikko'));  // [ 'mango', 'orange', 'chikko' ]
// console.log(addFruit(fruits, 'chikko'));  // [ 'mango', 'orange', 'chikko', 'chikko' ]
// console.log(addFruit(fruits, 'chikko'));  // [ 'mango', 'orange', 'chikko', 'chikko', 'chikko' ]


// pure function - are the function that return the same output for the same inputs
// how to convert impure function into a pure function 

const fruits = ['mango', 'orange'];
function addFruit(fruits, fruitName){
    // const newArr = fruits shallow copy ( still it's an copy by refference )
    // deep copy of an array
    // 1)
    // const newArr = [...fruits];
    // newArr.push(fruitName);
    // 2)
    const newArr = [...fruits, fruitName];
    return newArr;
}
console.log(addFruit(fruits, 'chikko'));  //[ 'mango', 'orange', 'chikko' ]
console.log(addFruit(fruits, 'chikko'));  //[ 'mango', 'orange', 'chikko' ]

