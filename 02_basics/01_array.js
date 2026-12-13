// array

const myArr = [0,1,2,3,4,5]
// consHeroes = ["Shaktiman", "Me"]

const myArr2 = new Array(1, 2, 3, 4)
// console.log(myArr2);


// Array methods

// myArr.push(6)
// myArr.push(7)
// myArr.pop()
// console.log(myArr)

// myArr.unshift(9) // add element at starting index
// myArr.shift() // remove from starting
// console.log(myArr)

// console.log(myArr.includes(9));
// console.log(myArr.indexOf(9));

// const newArr = myArr.join() // change type to string
// console.log(myArr)
// console.log(newArr)

// slice, splice

console.log("A ",myArr);

const myn1 = myArr.slice(1, 3)
console.log(myn1);

console.log("B ", myArr);

const myn2 = myArr.splice(1, 3) // origional array ko change karta hai
console.log("C ", myArr);
console.log(myn2);


