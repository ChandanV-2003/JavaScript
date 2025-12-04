const myPromise = new Promise((resolve, reject) => {
    const number = Math.round(Math.random() * 100);
    if(number % 2 === 0) {
        resolve(number);
    } else {
        reject(new Error(`Error: ${number} is odd`));
    }
});

//Promise consuming code
myPromise
    .then((n) => {
        console.log('even number', n)
    })
    .catch((err) => {
        console.log(err.message)
    })
