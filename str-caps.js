const str = "rEaCT";
// op "ReAct"
let result = "";
for(let i=0; i<str.length; i++){
    if(str[i] != str[i].toUpperCase()){
        result += str[i].toUpperCase()
   } else {
        result += str[i].toLowerCase()
   }
}
console.log(result);

/*
let result = "";
for(let i=0; i<str.length; i++){
    if(str[i] <= charCode(97)){
    result += str[i].toUpperCase
    }
    else{
        result += str[i].toLowerCase
    }
}
console.log(result);
*/
