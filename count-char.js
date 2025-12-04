/*
const str = "javascript";
const char = "a";
let count = 0;
for(let i=0; i<str.length; i++){
    if(str[i]==char){
        count = count+1;
    }
}
console.log(count);
*/

// using function 

function countCharacters(str, char) {
    let count = 0;
    for(let i=0; i<str.length; i++){
        if(str[i] == char){
            count = count + 1;
        }
    }
    return count;
}

const r1 = countCharacters('abjsjs','a')
console.log(r1);
