const axios = require('axios');
const id = 2;
axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then((response) => {
        const result = response.data;
        console.log(result);
        console.log(`
username - ${result.username}
email - ${result.email}
city - ${result.address.city}
lat, lag - ${result.address.geo.lat} , ${result.address.geo.lng}
company - ${result.company.name}
`)
    })
    .catch((err) => {
        console.log(err);
    })
