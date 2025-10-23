/* ============================================================
   JAVASCRIPT OBJECTS — COMPLETE INTERVIEW GUIDE (EASY ➜ ADVANCED)
   Covers: Creation, Access, Methods, Properties, Prototype, Inheritance, ES6+, Destructuring, Spread, Object Methods, Loops, etc.
   ============================================================*/

/* 1) ---------------------------------------------------------------------------------------------*/
// Object Literal — simplest way to create an object
const person = {
    name: "Nadim",
    age: 25,
    city: "Mumbai"
};
console.log(person.name);    // Output: Nadim
console.log(person["city"]); // Output: Mumbai
/* 1) ---------------------------------------------------------------------------------------------*/

/* 2) ---------------------------------------------------------------------------------------------*/
// Object Creation using `new Object()`
const car = new Object();
car.brand = "Toyota";
car.model = "Fortuner";
console.log(car.brand); // Output: Toyota
console.log(car.model); // Output: Fortuner
/* 2) ---------------------------------------------------------------------------------------------*/

/* 3) ---------------------------------------------------------------------------------------------*/
// Constructor Function — older way to create multiple objects
function Person(name, age) {
    this.name = name;
    this.age = age;
}
const p1 = new Person("Alice", 30);
const p2 = new Person("Bob", 28);
console.log(p1.name); // Alice
console.log(p2.age);  // 28
/* 3) ---------------------------------------------------------------------------------------------*/

/* 4) ---------------------------------------------------------------------------------------------*/
// ES6 Class — modern way to create objects
class Car {
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }
    showBrand() {
        return `Car brand is ${this.brand}`;
    }
}
const car1 = new Car("BMW", "X5");
console.log(car1.showBrand()); // Car brand is BMW
/* 4) ---------------------------------------------------------------------------------------------*/

/* 5) ---------------------------------------------------------------------------------------------*/
// Object.create() — create object with prototype
const proto = {
    greet() { return "Hello!"; }
};
const obj = Object.create(proto);
console.log(obj.greet()); // Hello!
/* 5) ---------------------------------------------------------------------------------------------*/

/* 6) ---------------------------------------------------------------------------------------------*/
// Accessing Properties
const user = { name: "Nadim", age: 25 };
console.log(user.name);    // Dot notation
console.log(user["age"]);  // Bracket notation
/* 6) ---------------------------------------------------------------------------------------------*/

/* 7) ---------------------------------------------------------------------------------------------*/
// Adding & Updating Properties
user.gender = "Male";
console.log(user.gender); // Male
user.age = 26;
console.log(user.age); // 26
/* 7) ---------------------------------------------------------------------------------------------*/

/* 8) ---------------------------------------------------------------------------------------------*/
// Deleting Properties
delete user.gender;
console.log(user.gender); // undefined
/* 8) ---------------------------------------------------------------------------------------------*/

/* 9) ---------------------------------------------------------------------------------------------*/
// Checking Property Existence
console.log("name" in user); // true
console.log(user.hasOwnProperty("age")); // true
console.log("gender" in user); // false
/* 9) ---------------------------------------------------------------------------------------------*/

/* 10) ---------------------------------------------------------------------------------------------*/
// Object Methods — Functions inside objects
const emp = {
    name: "John",
    greet() {
        return `Hello, ${this.name}`;
    }
};
console.log(emp.greet()); // Hello, John
/* 10) ---------------------------------------------------------------------------------------------*/

/* 11) ---------------------------------------------------------------------------------------------*/
// `this` in Objects
const objThis = {
    value: 100,
    regularFunc() { console.log(this.value); },  // 100
    arrowFunc: () => console.log(this.value)    // undefined (lexical this)
};
objThis.regularFunc();
objThis.arrowFunc();
/* 11) ---------------------------------------------------------------------------------------------*/

/* 12) ---------------------------------------------------------------------------------------------*/
// Object.keys(), Object.values(), Object.entries()
const data = { a: 1, b: 2, c: 3 };
console.log(Object.keys(data));   // ["a","b","c"]
console.log(Object.values(data)); // [1,2,3]
console.log(Object.entries(data)); // [["a",1],["b",2],["c",3]]
/* 12) ---------------------------------------------------------------------------------------------*/

/* 13) ---------------------------------------------------------------------------------------------*/
// Object Destructuring
const profile = { name: "Alice", age: 30 };
const { name, age } = profile;
console.log(name); // Alice
console.log(age);  // 30

// Nested destructuring
const userObj = { id: 1, address: { city: "Mumbai", zip: 400001 } };
const { address: { city, zip } } = userObj;
console.log(city, zip); // Mumbai 400001
/* 13) ---------------------------------------------------------------------------------------------*/

/* 14) ---------------------------------------------------------------------------------------------*/
// Spread Operator in Objects (Shallow copy)
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
console.log(obj2); // {a:1,b:2,c:3}
/* 14) ---------------------------------------------------------------------------------------------*/

/* 15) ---------------------------------------------------------------------------------------------*/
// Object.assign() — merge objects
const target = { x: 1 };
const source = { y: 2, z: 3 };
Object.assign(target, source);
console.log(target); // {x:1,y:2,z:3}
/* 15) ---------------------------------------------------------------------------------------------*/

/* 16) ---------------------------------------------------------------------------------------------*/
// Object.freeze() & Object.seal()
const frozen = { name: "Nadim" };
Object.freeze(frozen);
frozen.name = "Ali"; // ❌ Not allowed
console.log(frozen.name); // Nadim

const sealed = { name: "Bob" };
Object.seal(sealed);
sealed.name = "Tom";  // ✅ Allowed
sealed.age = 25;       // ❌ Not allowed
console.log(sealed);   // {name:"Tom"}
/* 16) ---------------------------------------------------------------------------------------------*/

/* 17) ---------------------------------------------------------------------------------------------*/
// Prototype & Inheritance
function Animal(name) {
    this.name = name;
}
Animal.prototype.speak = function() {
    return `${this.name} makes a sound`;
};
const dog = new Animal("Dog");
console.log(dog.speak()); // Dog makes a sound
/* 17) ---------------------------------------------------------------------------------------------*/

/* 18) ---------------------------------------------------------------------------------------------*/
// Object Looping
const loopObj = { a: 1, b: 2, c: 3 };

// for...in → keys
for (let key in loopObj) {
    console.log(key, loopObj[key]);
}

// Object.entries() → keys & values
for (const [key, value] of Object.entries(loopObj)) {
    console.log(key, value);
}
/* 18) ---------------------------------------------------------------------------------------------*/

/* 19) ---------------------------------------------------------------------------------------------*/
// Object.is() — compare objects/values correctly
console.log(Object.is(NaN, NaN)); // true
console.log(Object.is(0, -0));    // false
console.log(Object.is(5, 5));     // true
/* 19) ---------------------------------------------------------------------------------------------*/

/* 20) ---------------------------------------------------------------------------------------------*/
// Nested Objects & Access
const company = {
    name: "TechCorp",
    address: { city: "Mumbai", zip: 400001 },
    employees: ["Alice", "Bob"]
};
console.log(company.address.city);    // Mumbai
console.log(company.employees[0]);    // Alice
/* 20) ---------------------------------------------------------------------------------------------*/

/* 21) ---------------------------------------------------------------------------------------------*/
// Dynamic Property Names (ES6)
const propName = "score";
const student = { [propName]: 100 };
console.log(student.score); // 100
/* 21) ---------------------------------------------------------------------------------------------*/

/* 22) ---------------------------------------------------------------------------------------------*/
// Object Methods Shorthand (ES6)
const objShorthand = {
    greet() { return "Hello!"; }
};
console.log(objShorthand.greet()); // Hello!
/* 22) ---------------------------------------------------------------------------------------------*/

/* 23) ---------------------------------------------------------------------------------------------*/
// Object Destructuring with Default Values
const userProfile = { name: "Alice" };
const { name: uName, age: uAge = 30 } = userProfile;
console.log(uName, uAge); // Alice 30
/* 23) ---------------------------------------------------------------------------------------------*/

/* 24) ---------------------------------------------------------------------------------------------*/
// Shallow Copy vs Deep Copy
const original = { a: 1, b: { c: 2 } };
const shallowCopy = { ...original };
shallowCopy.b.c = 99;
console.log(original.b.c); // 99 (changed → shallow copy)

const deepCopy = JSON.parse(JSON.stringify(original));
deepCopy.b.c = 100;
console.log(original.b.c); // 99 (unchanged → deep copy)
/* 24) ---------------------------------------------------------------------------------------------*/

/* 25) ---------------------------------------------------------------------------------------------*/
// Objects as Map (key-value pairs with any type key)
const mapObj = new Map();
mapObj.set("name", "Nadim");
mapObj.set(1, "Number key");
console.log(mapObj.get("name")); // Nadim
console.log(mapObj.get(1));      // Number key
/* 25) ---------------------------------------------------------------------------------------------*/
