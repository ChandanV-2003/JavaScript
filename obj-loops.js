const student = {
    name: 'rahul',
    age: 23,
    email: 'rahul@gmail.com',
    cource: 'full stack'
}
for(let key in student){
    console.log(key, student[key]);
}