const axios = require('axios');    // common js module loader
const username = "adam";
const url = `https://api.genderize.io/?name=${username}`;

// why are promises used ? - they are modern way of handling async operations
// what are asyc operations ? - operations that take time to execute
// 3 states of a promise oject (.get, .then, .catch)

axios.get(url)    // pending == initialzed 
    .then((response) => {      // then is for fulfiled == success
        const result = response.data;
        console.log(`The gender of ${username} is ${result.gender}`)
    })
    .catch((err) => {        // catch is for rejected == failure
        console.log(err.message);
    });
    