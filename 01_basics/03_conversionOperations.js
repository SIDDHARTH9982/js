let score = "33" //"33abc" //null //undefined //true //"Siddharth"

console.log(typeof score);
console.log(typeof(score)); // Function

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber);

// "33" => 33
// "33abc" => NaN
// true => 1
// false => 0

let isLoggedIn = 1 //"" //"Siddharth"

let booleanIsLoggedIn = Boolean(isLoggedIn)

console.log(booleanIsLoggedIn);

// "" => false
// "Siddharth" => true

let someNumber = 33

let stringNumber = String(someNumber)
console.log(stringNumber)
console.log(typeof stringNumber)