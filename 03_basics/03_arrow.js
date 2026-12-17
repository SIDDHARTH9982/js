const user = {
    username: "Siddharth",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        // console.log(this);
    } 
}

// user.welcomeMessage();
// user.username = "Siddhu"
// user.welcomeMessage();
// console.log(this);

/* function one() {

    let username = "Siddharth"
    console.log(this.username);   
}

one(); */


/* const one = function() {
    let username = "Siddharth"
    console.log(this.username);
}

one(); */



const one = () => {
    let username = "Siddharth"
    console.log(this);
}

// one();

/* const addTwo = (num1, num2) => {
    return num1 + num2
} */

/* const addTwo = (num1, num2) => num1 + num2 */

/* const addTwo = (num1, num2) => (num1 + num2) */

const addTwo = (num1, num2) => ({username: "Siddh"})
console.log(addTwo(4, 5));


const myArray = [2, 5, 3, 7, 8]

// myArray.forEach()