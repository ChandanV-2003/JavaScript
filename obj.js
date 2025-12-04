// create an object which has 2 key value pairs
// a = 1, b = 2
const obj = { a: 1, b: 2};
console.log(obj);   //  whole object
console.log(typeof obj);   // 'object'
console.log(Array.isArray(obj));  //false

// add another key c with value 2
obj.c = 3;
console.log(obj);

// update the value of b by 20 
obj.b = 20;
console.log(obj);    // if there is no key called as b then it will add b to the object 

// remove the key a from object 
delete obj.a;
console.log(obj);