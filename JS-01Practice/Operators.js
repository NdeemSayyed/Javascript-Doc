// 🧠 JavaScript Operators & Variables — From Beginner to Advanced
// ================================================================

// 🟢 LEVEL 1 — Beginner (Fundamentals)
// ------------------------------------

// Arithmetic Operators
let a = 10, b = 3;
console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.333...
console.log(a % b); // 1
console.log(a ** b); // 1000

// Increment & Decrement
let val = 5;
console.log(val++); // 5 (then becomes 6)
console.log(++val); // 7
console.log(val--); // 7 (then becomes 6)
console.log(--val); // 5

// Assignment Operators
let x = 5;
x += 3; // 8
x -= 2; // 6
x *= 4; // 24
x /= 6; // 4
x %= 3; // 1

// Comparison Operators
console.log(5 == '5');  // true
console.log(5 === '5'); // false
console.log(5 != '5');  // false
console.log(5 !== '5'); // true
console.log(7 > 3);     // true
console.log(3 < 7);     // true
console.log(5 >= 5);    // true
console.log(4 <= 2);    // false


// 🟡 LEVEL 2 — Intermediate (Logic & Type Coercion)
// -------------------------------------------------

// Logical Operators
console.log(true && false); // false
console.log(true || false); // true
console.log(!true); // false

// Short-Circuiting
let username = "" || "Guest";
let age = 0 && 25;
console.log(username); // "Guest"
console.log(age); // 0

// Double NOT (!!) for Boolean Conversion
console.log(!!1); // true
console.log(!1);  // false
console.log(!!0); // false
console.log(!!"Hello"); // true
console.log(!!""); // false
console.log(!!{}); // true
console.log(!![]); // true

// Ternary Operator
let age2 = 18;
let result = age2 >= 18 ? "Adult" : "Minor";
console.log(result); // "Adult"

// Loose vs Strict Equality (Tricky!)
console.log(5 == "5"); // true
console.log(5 === "5"); // false
console.log(null == undefined); // true
console.log(null === undefined); // false
console.log("0" == false); // true
console.log("0" === false); // false

// Type Conversion Tricks
console.log("5" - 2); // 3
console.log("5" + 2); // "52"
console.log(true + 1); // 2
console.log(false + 5); // 5

// Chained Assignment
let m, n;
m = n = 20;
console.log(m, n); // 20 20


// 🟠 LEVEL 3 — Advanced (Type Coercion & Special Operators)
// --------------------------------------------------------

// Weird Type Coercion
console.log([] + []); // ""
console.log([] + {}); // "[object Object]"
console.log({} + []); // 0
console.log({} + {}); // NaN
console.log(true + false); // 1
console.log("2" + 1 + 1); // "211"
console.log(1 + 1 + "2"); // "22"

// Nullish Coalescing (??) vs Logical OR (||)
let input = 0;
let val1 = input || 10; // 10 (0 is falsy)
let val2 = input ?? 10; // 0 (0 is not null/undefined)
console.log(val1, val2);

// Bitwise Operators
console.log(5 & 3); // 1
console.log(5 | 3); // 7
console.log(5 ^ 3); // 6
console.log(~5); // -6
console.log(5 << 1); // 10
console.log(5 >> 1); // 2
console.log(5 >>> 1); // 2

// Typeof Operator
console.log(typeof 42); // "number"
console.log(typeof 'Hello'); // "string"
console.log(typeof true); // "boolean"
console.log(typeof {}); // "object"

// Nullish, Optional, and Spread
let userInput = null;
let finalVal = userInput ?? "Default";
console.log(finalVal); // "Default"

let user = {profile: {name: "Alice"}};
console.log(user?.profile?.name); // "Alice"
console.log(user?.address?.city); // undefined

let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5];
console.log(arr2); // [1,2,3,4,5]

// Destructuring
let [first, second] = [10, 20];
console.log(first, second); // 10 20

// Comma Operator
let c = (1, 2, 3);
console.log(c); // 3

// Unary +, -, typeof, delete, void
let num = "5";
console.log(+num); // 5

let obj = {a: 1, b: 2};
delete obj.a;
console.log(obj); // {b:2}

function logMessage() { console.log("Hello, World!"); }
void logMessage(); // Hello, World!

// in and instanceof
let person = {name: "Bob", age: 25};
console.log("name" in person); // true
console.log("gender" in person); // false

let date = new Date();
console.log(date instanceof Date); // true
console.log(date instanceof Object); // true


// 🔴 LEVEL 4 — Expert (Tricky & Interview-Favorite Questions)
// -----------------------------------------------------------

// NaN Comparison
console.log(NaN == NaN); // false
console.log(Object.is(NaN, NaN)); // true

// Operator Precedence
console.log(3 + 4 * 2); // 11
console.log((3 + 4) * 2); // 14

// Increment Order Puzzle
let a5 = 1;
let b5 = a5++ + ++a5 + a5;
console.log(b5); // 6

// Practice Mix
let a3 = 10, b3 = "10";
console.log(a3 != b3);   // false
console.log(a3 !== b3);  // true
console.log((a3 > 5) && (b3 < 15)); // true
console.log((a3 < 5) || (b3 > 5));  // true
console.log(!(a3 === b3));          // true

console.log(0 == false);  // true
console.log(0 === false); // false
console.log(null == undefined); // true
console.log(null === undefined); // false

let res1 = true && "Hello";
let res2 = false || "World";
console.log(res1); // "Hello"
console.log(res2); // "World"

let user3 = "" || "Guest";
console.log(user3); // "Guest"

let x4 = 0;
console.log(x4 || 100); // 100
console.log(x4 ?? 100); // 0
console.log(!!"text");  // true
console.log(!!0);       // false


// ✅ How to Practice Effectively
// 1️⃣ Start from Level 1 and write outputs before running them.
// 2️⃣ Predict results — then verify by running the code.
// 3️⃣ Focus on "why" it happens (type coercion, precedence, truthy/falsy).
// 4️⃣ Create variations — mix ++, ==, ||, ?? in your own questions.
// ================================================================
