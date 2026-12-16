// singleton
// Object.create

// object literals

const mySym = Symbol("Key1")

const jsuser = {
    name : "Siddharth",
    "full name" : "Siddharth kumawat",
    [mySym] : "mykey1",
    age : 19,
    location: "Jaipur",
    email : "hitesh@google.com",
    isLoggedIn : false,
    lastLoginDays : ["Monday", "Saturday"]
}

console.log(jsuser.name);
console.log(jsuser["name"]);
console.log(jsuser["full name"]); // not . use

console.log(jsuser[mySym]);