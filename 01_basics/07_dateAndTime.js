// Date

let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toTimeString());
// console.log(typeof myDate);

// let myCreatedDate = new Date(2026, 11, 12)

// let myCreatedDate = new Date(2026, 11, 12, 9, 36)

let myCreatedDate = new Date("12-12-2026")

//console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now()
// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth()); // Month start from 0
console.log(newDate.getDay());

// `${newDate.getDate()} and the time`

console.log(newDate.toLocaleString('default', {
    weekday: "long"
}));
