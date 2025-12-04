const str = "UcUNFYGaFYFGtNUH";
let result = "";
for (i=0; i<str.length; i++){
    if (str[i].charCodeAt() >= 97 && str[i].charCodeAt() <= 122){
        result = result+str[i]
    }
    // we can also write it as if(str[i]==str[i].toLowerCase())
    // result += 
}
console.log(result);