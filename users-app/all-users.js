const axios = require('axios');
const url = "https://jsonplaceholder.typicode.com/users";
axios.get(url)
    .then((response) => {
        console.log(response.data);
        const users = response.data;
        console.log(`Total Users - ${users.length}`);
        users.forEach((ele) => {
            console.log(ele.username);
        });
    })
    .catch((err) => {
        console.log(err)
    })
