const axios = require('axios');
const id = 1;
axios.get(`https://jsonplaceholder.typicode.com/users/${id}/todos`)
    .then((response) => {
        console.log(response.data);
        const userTodos = response.data
        console.log(`Total Todos - ${userTodos.length}`);
        const completedTodos = userTodos.filter((ele) => {
             return ele.completed;
    });
        const pendingTodos = userTodos.filter((ele) => {
            return !ele.completed
    });
    console.log(`Total Completed Todos - ${completedTodos.length}`);
    console.log(`Total Pending Todos - ${pendingTodos.length}`);
    console.log(" ");
    console.log(`Listing Completed Todos - ${completedTodos.length}`);
    completedTodos.forEach(ele => console.log(ele.title));
    console.log(`Listing Pending Todos - ${pendingTodos.length} `);
    pendingTodos.forEach(ele => console.log(ele.title));
    })
    .catch((err) => {
        console.log(err)
    })