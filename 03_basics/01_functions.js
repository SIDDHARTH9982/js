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


function calculateCartPrice(val1, val2, ...num1){
    return num1
}

console.log(calculateCartPrice(200, 400, 500, 2000))

const user = {
    username: "Siddharth",
    price: 199
}

function handleObject(anyobject) {
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
    
}

// handleObject(user)

handleObject({
    username: "sam",
    price: 399
})

const myNewArray = [100, 200, 300]

function returnSecondValue(getArray) {
    return getArray[2]
}

// console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([100, 200, 300]));