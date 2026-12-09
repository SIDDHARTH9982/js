const accountId = 154622
let accountEmail = "siddharth@google.com"
var accountPassword = "123456"
accountCity = "Jaipur"
let accountState

// accountId = 2 // not allowed

accountEmail = "lala@gmail.com"
accountPassword = "444444"
accountCity = "Udaipur"

console.log(accountId);

/*
Prefer not to use var
beacause of issue in block scope and functional scope
*/

console.table([accountId,accountEmail,accountPassword,accountCity,accountState])
