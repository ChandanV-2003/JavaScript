// global scope 
function print (){  //function scope
    if (true) {  // block scope
        var msg = "hi there ";  // declaring a variable inside the blockscope its available evenin the function scope 
        console.log ('inside block', msg)
    }
    console.log('out side', msg);
}
print(); 

// need to declare only var so that to access the variable outside the block scope 
// if let and const are declared then variable will not be accessed outside the block scope 
// so let and const are bloclk scope


// lexical scope - inner functions have access to variables in their outer scope 
 
function fnOne(){
    const city = "banglore";
    function fnTwo(){
        console.log('function two', city);
    }
    fnTwo();
}
fnOne();


/// example 
function getVowels(arr){
    const vowels = "aeiou";
    const result = arr.filter(function(ele){
        return vowels.includes(ele);
    });
    return result;
}
console.log(getVowels(['a', 'b', 'e', 'i']));