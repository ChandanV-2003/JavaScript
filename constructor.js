function Player (pName, pCountry, pRuns) {
    this.name = pName;
    this.country = pCountry;
    this.runs = pRuns;
}
Player.prototype.details = function(){
    return `${this.name} plays for ${this.country}`;
}
Player.prototype.total = function(){
    return this.runs.reduce((acc, curr) => acc + curr)
}

const p1 = new Player('virat', 'India', [100, 50, 70]);
console.log(p1);    // Player { name: 'virat', country: 'India', runs: [ 100, 50, 70 ] }
console.log(p1.details());   // virat plays for India
console.log(p1.total());
console.log(" ")

const p2 = new Player('dhoni', 'India', [60, 70, 80]);
console.log(p2);    // Player { name: 'dhoni', country: 'India', runs: [ 60, 70, 80 ] }
console.log(p2.details());  // dhoni plays for India
console.log(p1.total());


// const array = [10, 20, 20, 30, 10]
// const result = array.filter(function(ele, i){
//     return array.indexOf(ele) == i;
// });
// console.log(result);