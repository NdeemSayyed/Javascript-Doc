/* ============================================================
   JAVASCRIPT FUNCTIONS — COMPLETE INTERVIEW GUIDE (EASY ➜ ADVANCED)
   Covers: Declaration, Expressions, Hoisting, Parameters, Return,
   Scope, Closures, Callbacks, Arrow Functions, Rest/Spread, etc.
   ============================================================*/


/* 1) ---------------------------------------------------------------------------------------------*/
// Function Declaration (Named Function)
// ✅ Can be hoisted (called before it’s defined)
sayHello(); // Output: Hello World

function sayHello() {
    console.log("Hello World");
}
/* 1) ---------------------------------------------------------------------------------------------*/



/* 2) ---------------------------------------------------------------------------------------------*/
// Function Expression
// ❌ Not hoisted — cannot be used before declaration

greet(); // ❌ TypeError: greet is not a function
var greet = function() {
    console.log("Good Morning!");
}
greet(); // ✅ Output: Good Morning!
/* 2) ---------------------------------------------------------------------------------------------*/



/* 3) ---------------------------------------------------------------------------------------------*/
// Arrow Function (ES6)
// Shorter syntax and does not have its own 'this'

const add = (a, b) => a + b;
console.log(add(5, 3)); // Output: 8

const greetUser = (name) => `Hello, ${name}`;
console.log(greetUser("Nadim")); // Output: Hello, Nadim
/* 3) ---------------------------------------------------------------------------------------------*/



/* 4) ---------------------------------------------------------------------------------------------*/
// Anonymous Function
// A function without a name (usually used as a callback)
setTimeout(function() {
    console.log("This is an anonymous function");
}, 1000);
/* 4) ---------------------------------------------------------------------------------------------*/



/* 5) ---------------------------------------------------------------------------------------------*/
// Immediately Invoked Function Expression (IIFE)
// Runs immediately after declaration to create isolated scope

(function() {
    let msg = "IIFE executed!";
    console.log(msg); // Output: IIFE executed!
})(); // <- Notice the () at the end to invoke it
/* 5) ---------------------------------------------------------------------------------------------*/



/* 6) ---------------------------------------------------------------------------------------------*/
// Function Parameters & Default Values
function multiply(a, b = 2) {
    return a * b;
}
console.log(multiply(5));   // Output: 10  (b takes default value 2)
console.log(multiply(5, 3)); // Output: 15
/* 6) ---------------------------------------------------------------------------------------------*/



/* 7) ---------------------------------------------------------------------------------------------*/
// Return Statement
function getFullName(first, last) {
    return first + " " + last;
}
let fullName = getFullName("John", "Doe");
console.log(fullName); // Output: John Doe
/* 7) ---------------------------------------------------------------------------------------------*/



/* 8) ---------------------------------------------------------------------------------------------*/
// Function Hoisting
hoistedFunction(); // ✅ Works, because function declarations are hoisted

function hoistedFunction() {
    console.log("I am hoisted");
}

nonHoisted(); // ❌ Error: Cannot access 'nonHoisted' before initialization
let nonHoisted = function() {
    console.log("Not hoisted");
};
/* 8) ---------------------------------------------------------------------------------------------*/



/* 9) ---------------------------------------------------------------------------------------------*/
// Function Scope vs Global Scope
let globalMsg = "Global";

function showMessage() {
    let localMsg = "Local";
    console.log(globalMsg); // Accessible
    console.log(localMsg);  // Accessible
}

showMessage();
console.log(globalMsg); // Accessible
console.log(localMsg);  // ❌ ReferenceError: localMsg is not defined
/* 9) ---------------------------------------------------------------------------------------------*/



/* 10) ---------------------------------------------------------------------------------------------*/
// Nested Functions (Function inside another function)
function outer() {
    let outerVar = "I am outer";
    function inner() {
        console.log(outerVar); // Inner can access outer variable
    }
    inner();
}
outer(); // Output: I am outer
/* 10) ---------------------------------------------------------------------------------------------*/



/* 11) ---------------------------------------------------------------------------------------------*/
// Closure Example (VERY IMPORTANT IN INTERVIEWS)
// Inner function remembers the outer function's variables even after outer returns

function counter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}

let increment = counter();
console.log(increment()); // Output: 1
console.log(increment()); // Output: 2
console.log(increment()); // Output: 3
/* 11) ---------------------------------------------------------------------------------------------*/



/* 12) ---------------------------------------------------------------------------------------------*/
// Function as First-Class Citizen
// Functions can be assigned, passed as arguments, or returned

function sayHi() {
    console.log("Hi!");
}
function execute(fn) {
    fn(); // calling the function passed as argument
}
execute(sayHi); // Output: Hi!
/* 12) ---------------------------------------------------------------------------------------------*/



/* 13) ---------------------------------------------------------------------------------------------*/
// Callback Function
// Function passed as an argument to another function and executed later

function fetchData(callback) {
    console.log("Fetching data...");
    callback("Data received!");
}

fetchData(function(result) {
    console.log(result); // Output: Data received!
});
/* 13) ---------------------------------------------------------------------------------------------*/



/* 14) ---------------------------------------------------------------------------------------------*/
// Higher-Order Function
// A function that takes another function as parameter or returns a function

function calculator(a, b, operation) {
    return operation(a, b);
}

function addFn(x, y) { return x + y; }
function subFn(x, y) { return x - y; }

console.log(calculator(5, 3, addFn)); // Output: 8
console.log(calculator(5, 3, subFn)); // Output: 2
/* 14) ---------------------------------------------------------------------------------------------*/



/* 15) ---------------------------------------------------------------------------------------------*/
// Rest Parameters (...args)
// Allows a function to accept any number of arguments

function sumAll(...numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
}
console.log(sumAll(1, 2, 3, 4, 5)); // Output: 15
/* 15) ---------------------------------------------------------------------------------------------*/



/* 16) ---------------------------------------------------------------------------------------------*/
// Spread Operator with Functions
function addThree(a, b, c) {
    return a + b + c;
}
let nums = [10, 20, 30];
console.log(addThree(...nums)); // Output: 60
/* 16) ---------------------------------------------------------------------------------------------*/



/* 17) ---------------------------------------------------------------------------------------------*/
// Default vs Rest vs Spread Difference
function demo(a = 10, b = 20, ...rest) {
    console.log("a:", a);
    console.log("b:", b);
    console.log("rest:", rest);
}
demo(1, 2, 3, 4, 5);
// Output:
// a: 1
// b: 2
// rest: [3, 4, 5]
/* 17) ---------------------------------------------------------------------------------------------*/



/* 18) ---------------------------------------------------------------------------------------------*/
// Arrow Function & 'this' Behavior (Important in Interviews)
const obj = {
    value: 100,
    regularFunc: function() {
        console.log(this.value); // 100 (this refers to obj)
    },
    arrowFunc: () => {
        console.log(this.value); // undefined (this refers to global/window)
    }
};
obj.regularFunc(); // Output: 100
obj.arrowFunc();   // Output: undefined
/* 18) ---------------------------------------------------------------------------------------------*/



/* 19) ---------------------------------------------------------------------------------------------*/
// Function Currying
// Breaking a function into multiple smaller functions that return new functions

function multiply(a) {
    return function(b) {
        return function(c) {
            return a * b * c;
        };
    };
}

console.log(multiply(2)(3)(4)); // Output: 24
/* 19) ---------------------------------------------------------------------------------------------*/



/* 20) ---------------------------------------------------------------------------------------------*/
// Pure Function (same input → same output, no side effects)
function pureAdd(a, b) {
    return a + b; // No external dependency
}
console.log(pureAdd(5, 10)); // Output: 15
/* 20) ---------------------------------------------------------------------------------------------*/



/* 21) ---------------------------------------------------------------------------------------------*/
// Impure Function (depends on external value, causes side effects)
let count = 0;
function impureIncrement() {
    count++;
    return count;
}
console.log(impureIncrement()); // Output: 1
console.log(impureIncrement()); // Output: 2
/* 21) ---------------------------------------------------------------------------------------------*/



/* 22) ---------------------------------------------------------------------------------------------*/
// Function Constructor (less used)
const adder = new Function("a", "b", "return a + b");
console.log(adder(4, 6)); // Output: 10
/* 22) ---------------------------------------------------------------------------------------------*/



/* 23) ---------------------------------------------------------------------------------------------*/
// Recursion (Function calling itself)
function factorial(n) {
    if (n === 0) return 1;
    return n * factorial(n - 1);
}
console.log(factorial(5)); // Output: 120
/* 23) ---------------------------------------------------------------------------------------------*/



/* 24) ---------------------------------------------------------------------------------------------*/
// Named Function Expression
const saySomething = function speak() {
    console.log("Speaking...");
    console.log(speak === saySomething); // true
};
saySomething(); // Output: Speaking...
/* 24) ---------------------------------------------------------------------------------------------*/



/* 25) ---------------------------------------------------------------------------------------------*/
// Arrow Functions vs Regular Functions Summary
// ✅ Arrow: short, no 'this', no 'arguments', can't be used as constructor
// ✅ Regular: has 'this', has 'arguments', can be constructor
function normal() {
    console.log(arguments); // Works
}
const arrow = () => {
    console.log(arguments); // ❌ Error: arguments is not defined
}
normal(1, 2, 3);
arrow(1, 2, 3);
/* 25) ---------------------------------------------------------------------------------------------*/
