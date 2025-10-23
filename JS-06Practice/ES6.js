/* ============================================================
   JAVASCRIPT ES6 FEATURES — COMPLETE INTERVIEW GUIDE (EASY ➜ ADVANCED)
   Covers: let/const, Template Literals, Destructuring, Arrow Functions,
   Default Params, Spread/Rest, Classes, Modules, Promises, Maps/Sets, etc.
   ============================================================*/

/* 1) ---------------------------------------------------------------------------------------------*/
// let & const
// ✅ Block-scoped variables
let age = 30;
age = 31;           // ✅ Reassign allowed
// let age = 32;     // ❌ Cannot redeclare in same scope

const country = "USA";
// country = "Canada"; // ❌ Cannot reassign
console.log(age, country); // 31, USA
/* 1) ---------------------------------------------------------------------------------------------*/

/* 2) ---------------------------------------------------------------------------------------------*/
// Template Literals
const name = "Nadim";
const greeting = `Hello, ${name}!`; // ✅ Embedded expressions
console.log(greeting); // Hello, Nadim
/* 2) ---------------------------------------------------------------------------------------------*/

/* 3) ---------------------------------------------------------------------------------------------*/
// Destructuring — Arrays
const numbers = [1,2,3];
const [first, second, third] = numbers;
console.log(first, second, third); // 1 2 3

// Destructuring — Objects
const person = {name: "John", age: 25};
const {name: n, age: a} = person;
console.log(n, a); // John 25
/* 3) ---------------------------------------------------------------------------------------------*/

/* 4) ---------------------------------------------------------------------------------------------*/
// Default Parameters
function multiply(a, b=2) {
  return a*b;
}
console.log(multiply(5)); // 10
console.log(multiply(5,3)); // 15
/* 4) ---------------------------------------------------------------------------------------------*/

/* 5) ---------------------------------------------------------------------------------------------*/
// Arrow Functions
// ✅ Shorter syntax, lexical this
const add = (x, y) => x + y;
console.log(add(2,3)); // 5

const square = n => n*n; // single param, implicit return
console.log(square(4)); // 16
/* 5) ---------------------------------------------------------------------------------------------*/

/* 6) ---------------------------------------------------------------------------------------------*/
// Spread Operator (...)
const arr1 = [1,2,3];
const arr2 = [...arr1, 4,5];
console.log(arr2); // [1,2,3,4,5]

const obj1 = {a:1,b:2};
const obj2 = {...obj1, c:3};
console.log(obj2); // {a:1,b:2,c:3}
/* 6) ---------------------------------------------------------------------------------------------*/

/* 7) ---------------------------------------------------------------------------------------------*/
// Rest Parameters
function sumAll(...nums) {
  return nums.reduce((a,b)=>a+b, 0);
}
console.log(sumAll(1,2,3,4)); // 10
/* 7) ---------------------------------------------------------------------------------------------*/

/* 8) ---------------------------------------------------------------------------------------------*/
// Enhanced Object Literals
const key = "age";
const value = 25;
const obj = {
  name: "Nadim",
  [key]: value,       // computed property
  greet() {           // shorthand method
    console.log("Hello");
  }
};
console.log(obj); // {name:"Nadim", age:25}
obj.greet();      // Hello
/* 8) ---------------------------------------------------------------------------------------------*/

/* 9) ---------------------------------------------------------------------------------------------*/
// Classes
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    console.log(`Hi, I'm ${this.name}`);
  }
}
const p1 = new Person("John", 30);
p1.greet(); // Hi, I'm John
/* 9) ---------------------------------------------------------------------------------------------*/

/* 10) ---------------------------------------------------------------------------------------------*/
// Inheritance
class Employee extends Person {
  constructor(name, age, role) {
    super(name, age);
    this.role = role;
  }
  getDetails() {
    return `${this.name} is a ${this.role}`;
  }
}
const e1 = new Employee("Alice", 28, "Developer");
console.log(e1.getDetails()); // Alice is a Developer
/* 10) ---------------------------------------------------------------------------------------------*/

/* 11) ---------------------------------------------------------------------------------------------*/
// Modules (export/import)
// export const PI = 3.14;
// import {PI} from './module.js';
/* 11) ---------------------------------------------------------------------------------------------*/

/* 12) ---------------------------------------------------------------------------------------------*/
// Default Export/Import
// export default function() { console.log("default"); }
// import defaultFunc from './module.js';
/* 12) ---------------------------------------------------------------------------------------------*/

/* 13) ---------------------------------------------------------------------------------------------*/
// Promises
const promise = new Promise((resolve, reject) => {
  let success = true;
  if(success) resolve("Done!");
  else reject("Error");
});

promise
  .then(res => console.log(res))   // Done!
  .catch(err => console.log(err));
/* 13) ---------------------------------------------------------------------------------------------*/

/* 14) ---------------------------------------------------------------------------------------------*/
// Async/Await
async function fetchData() {
  return "Fetched Data";
}
async function run() {
  const data = await fetchData();
  console.log(data); // Fetched Data
}
run();
/* 14) ---------------------------------------------------------------------------------------------*/

/* 15) ---------------------------------------------------------------------------------------------*/
// Maps
const map = new Map();
map.set("name","Nadim");
map.set("age",25);
console.log(map.get("name")); // Nadim
console.log(map.has("age"));  // true
map.delete("age");
console.log(map.size);        // 1
/* 15) ---------------------------------------------------------------------------------------------*/

/* 16) ---------------------------------------------------------------------------------------------*/
// Sets
const set = new Set([1,2,3,2]);
set.add(4);
console.log(set); // Set {1,2,3,4}
set.delete(2);
console.log(set.has(2)); // false
/* 16) ---------------------------------------------------------------------------------------------*/

/* 17) ---------------------------------------------------------------------------------------------*/
// Symbol
const sym = Symbol("id");
const objSym = { [sym]: 123 };
console.log(objSym[sym]); // 123
/* 17) ---------------------------------------------------------------------------------------------*/

/* 18) ---------------------------------------------------------------------------------------------*/
// Iterators & for..of
const arrIter = [10,20,30];
for(const val of arrIter){
  console.log(val); // 10,20,30
}
/* 18) ---------------------------------------------------------------------------------------------*/

/* 19) ---------------------------------------------------------------------------------------------*/
// Default + Named Parameters
function createUser({name="Guest", age=18} = {}) {
  console.log(name, age);
}
createUser({name:"John"}); // John 18
createUser();               // Guest 18
/* 19) ---------------------------------------------------------------------------------------------*/

/* 20) ---------------------------------------------------------------------------------------------*/
// Optional Chaining
const user = {name:"Nadim", address:{city:"Mumbai"}};
console.log(user?.address?.city); // Mumbai
console.log(user?.contact?.phone); // undefined
/* 20) ---------------------------------------------------------------------------------------------*/

/* 21) ---------------------------------------------------------------------------------------------*/
// Nullish Coalescing Operator (??)
const val = null ?? "Default";
console.log(val); // Default
const val2 = 0 ?? 10;
console.log(val2); // 0 (only null or undefined triggers fallback)
/* 21) ---------------------------------------------------------------------------------------------*/

/* 22) ---------------------------------------------------------------------------------------------*/
// String Methods (ES6)
const str = "hello world";
console.log(str.startsWith("he")); // true
console.log(str.endsWith("ld"));   // true
console.log(str.includes("o w"));  // true
console.log(str.repeat(2));        // hello worldhello world
/* 22) ---------------------------------------------------------------------------------------------*/

/* 23) ---------------------------------------------------------------------------------------------*/
// Number & Math Methods
console.log(Number.isFinite(10)); // true
console.log(Number.isInteger(10.5)); // false
console.log(Math.trunc(4.9)); // 4
console.log(Math.sign(-5));   // -1
/* 23) ---------------------------------------------------------------------------------------------*/

/* 24) ---------------------------------------------------------------------------------------------*/
// Array Methods (ES6+)
const arrES6 = [1,2,3,4];
console.log(arrES6.find(x=>x>2));    // 3
console.log(arrES6.findIndex(x=>x>2)); // 2
console.log(arrES6.fill(0,1,3));     // [1,0,0,4]
console.log(arrES6.copyWithin(2,0,2)); // [1,0,1,0]
/* 24) ---------------------------------------------------------------------------------------------*/

/* 25) ---------------------------------------------------------------------------------------------*/
// Summary:
// ✅ ES6 introduces block scope (let/const), template literals, arrow functions, destructuring,
//    spread/rest, classes, modules, promises, maps/sets, default params, optional chaining.
// ✅ These features improve readability, maintainability, and reduce errors.
// ✅ Must understand usage and subtle differences (let vs const, arrow vs function, etc.)
/* 25) ---------------------------------------------------------------------------------------------*/
