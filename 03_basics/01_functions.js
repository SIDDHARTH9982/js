function sayMyName() {
    console.log("Siddharth");
}

// sayMyName()

function addTwoNumber (num1, num2) {
    return num1 + num2
}

console.log(addTwoNumber(4, 5))
console.log(addTwoNumber(4, "5"))
console.log(addTwoNumber(4, 'a'))
console.log(addTwoNumber(4, null))

function loginUserMessage(username = "Siddddd") {
    if (username == undefined) {
        console.log("Please enter a username");
        return;
        
    } // if(!username)
    return `${username} just logged in`
}

console.log(loginUserMessage("Siddharth"));

console.log(loginUserMessage());
