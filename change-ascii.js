const str = "abcd";
let result = "";
for(let i = 0; i<str.length; i++){
    if(str[i].charCodeAt() %2 == 0){
        result+=str[i].toUpperCase();
    } else {
        result+=str[i];
    }
}
console.log(result);


/*
if(str[i].charCodeAt()%2) then the output changes as AbCd coz 
if we didn't compare anything JS will consider as true so the output goes wrong 
(truthy and falsy concept)
*/