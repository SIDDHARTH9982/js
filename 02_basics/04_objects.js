// const tinderUser = new Object() // singelton object

const tinderUser = {} // not sinelton object

tinderUser.id = "123abc"
tinderUser.name = "Siddharth"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    email: "siddh@google.com",
    fullname: {
        userfullname: {
            firstname: "Siddharth",
            lastname: "Kumawat"
        }
    }
}

// console.log(regularUser.fullname.userfullname.lastname);

const obj1 = {
    1: "a",
    2: "b"
}

const obj2 = {
    3: "c",
    4: "d"
}

// const obj3 = {obj1, obj2}

const obj3 = Object.assign({}, obj1, obj2)
// console.log(obj3);

const obj4 = {...obj1, ...obj2}
// console.log(obj4);

const users = [
    {
        id: 1,
        email: "s@google.com"
    },
    {
        id: 2,
        email: "siddhi@google.com"
    }
]

// console.log(users[0].email);

// console.log(tinderUser);
// console.log(Object.keys(tinderUser))
// console.log(Object.values(tinderUser))
// console.log(Object.entries(tinderUser))

// console.log(tinderUser.hasOwnProperty("isLoggedIn"))


const course = {
    courseName: "js",
    price: "999",
    courseInstructor: "Siddharth"
}

// const.courseInstructor

const {courseInstructor: instructor} = course

// console.log(courseInstructor);
console.log(instructor);






// const navbar = ({company}) => {

// }

// navbar(company = "Siddharth")




// {
    // "name": "Siddharth",
    // "courseName": "js",
    // "price": "free"
// }

[
    {},
    {},
    {}
]