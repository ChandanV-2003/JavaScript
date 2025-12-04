const str = "jAvAScRIpt";
let ca = "";
let sm = "";
for(let i=0; i<str.length; i++){
    if(str[i].charCodeAt() >= 97 && str[i].charCodeAt() <= 122){
        sm += str[i]
    } else{
        ca += str[i]
    }
}
console.log(ca + sm);