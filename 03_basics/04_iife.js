// IIFE (Immediately Invoked Function Expression)

(function one() {
    // named IIFE
    console.log("DB connected");
})();

/* ( () => {
    console.log(`DB connected two`);
}) () // error */

/* ( function two() {
    console.log(`DB connected two`);
}) () // error */

( (name) => {
        // Unnamed IIFE
    console.log(`DB connected two ${name}`);
}) (`Siddharth`); // use semicolan