/* ===============================================
   VARIABLE CONCEPTS IN JAVASCRIPT (EASY ➜ HARD)
   ===============================================*/

/* 1) ---------------------------------------------------------------------------------------------*/
// var  →  function-scoped, can be redeclared and reassigned.
var FirstName = "John";
console.log(FirstName);    // Output: John

FirstName = "Doe";
console.log(FirstName);     // Output: Doe

var FirstName = "Smith";
console.log(FirstName);     // Output: Smith

function details() {
    var FirstName = "Alice";            
    console.log(FirstName); // Output: Alice (function-scoped, value inside function)
}
details();
console.log(FirstName);     // Output: Smith (global value remains unchanged)



// let → block-scoped, can be reassigned but not redeclared.
let age = 30;
console.log(age);     // Output: 30

age = 31;
console.log(age);     // Output: 31

let age = 32; // ❌ Error: Identifier 'age' has already been declared


// const → block-scoped, cannot be reassigned or redeclared.
const country = "USA";
console.log(country); // Output: USA

country = "Canada"; // ❌ Error: Assignment to constant variable.

const country = "UK"; // ❌ Error: Identifier 'country' has already been declared
/* 1) ---------------------------------------------------------------------------------------------*/



/* 2) ---------------------------------------------------------------------------------------------*/
/*  Variable Declaration without Initialization  */
// If a variable is declared but not assigned  It gets the default value undefined.

var city;
console.log(city);    // Output: undefined

let score;
console.log(score);   // Output: undefined

const pi; // ❌ Error: Missing initializer in const declaration
/* 2) ---------------------------------------------------------------------------------------------*/



/* 3) ---------------------------------------------------------------------------------------------*/
/*  Difference between undefined and not defined */
//  undefined → variable declared but no value given
let height;
console.log(height);  // Output: undefined (declared but no value assigned)

// not defined → variable never declared at all.
console.log(weight);  // ❌ ReferenceError: weight is not defined
/* 3) ---------------------------------------------------------------------------------------------*/



/* 4) ---------------------------------------------------------------------------------------------*/
/*  Hoisting Behavior */
// var → hoisted and initialized with undefined
console.log(car);    // Output: undefined
var car = "Toyota"; 
console.log(car);    // Output: Toyota

// let → hoisted but not initialized
console.log(bike);   // ❌ ReferenceError: Cannot access 'bike' before initialization
let bike = "Honda"; 
console.log(bike);   // Output: Honda  

// const → hoisted but not initialized
console.log(bus);    // ❌ ReferenceError: Cannot access 'bus' before initialization
const bus = "Mercedes"; 
console.log(bus);    // Output: Mercedes
/* 4) ---------------------------------------------------------------------------------------------*/



/* 5) ---------------------------------------------------------------------------------------------*/
// Global Variables vs Local Variables
// Global Variable
var globalVar = "I am a global variable";   
function showVars() {
    // Local Variable
    var localVar = "I am a local variable";  
    console.log(globalVar); // I am a global variable - Accessing global variable inside function
    console.log(localVar);  // I am a local variable - Accessing local variable inside function
}       
showVars();
console.log(globalVar);   // I am a global variable - outside function
console.log(localVar);    // ❌ Error: localVar is not defined
/* 5) ---------------------------------------------------------------------------------------------*/



/* 6) ---------------------------------------------------------------------------------------------*/
// Block Scope with let and const
{
    let blockLet = "I am block-scoped with let";        
    const blockConst = "I am block-scoped with const";        
    console.log(blockLet);    // inside block
    console.log(blockConst);  // inside block
}
console.log(blockLet);   // ❌ Error: blockLet is not defined - outside block
console.log(blockConst); // ❌ Error: blockConst is not defined - outside block

{
    var blockVar = "I am function-scoped with var";
}    
console.log(blockVar); // Output: I am function-scoped with var (var leaks out of block)
/* 6) ---------------------------------------------------------------------------------------------*/



/* 7) ---------------------------------------------------------------------------------------------*/
// Temporal Dead Zone (TDZ) with let and const
// Accessing let variable before declaration
console.log(tdzLet); // ❌ ReferenceError: Cannot access 'tdzLet' before initialization
let tdzLet = "I am in TDZ";

// Accessing const variable before declaration
console.log(tdzConst); // ❌ ReferenceError: Cannot access 'tdzConst' before initialization
const tdzConst = "I am in TDZ";
/* 7) ---------------------------------------------------------------------------------------------*/



/* 8) ---------------------------------------------------------------------------------------------*/
// Hoisting with Functions and Variables
console.log(myVar);       // Output: undefined
var myVar = 10;
console.log(myVar);       // Output: 10

// Function Declaration - hoisted
console.log(declaredFunc()); // Output: I am a declared function  
function declaredFunc() {
    return "I am a declared function";
}

// let hoisting
console.log(myLetVar);    // ❌ ReferenceError: Cannot access 'myLetVar' before initialization
let myLetVar = 20;
console.log(myLetVar);    // Output: 20

// Function Expression - not hoisted
console.log(expressFunc()); // ❌ TypeError: expressFunc is not a function
var expressFunc = function() {
    return "I am an expressed function";
}
/* 8) ---------------------------------------------------------------------------------------------*/



/* 9) ---------------------------------------------------------------------------------------------*/
// Primitive vs Reference Variables
// Primitive Variable
let primVar1 = 50;
let primVar2 = primVar1; 
console.log(primVar1); // Output: 50
console.log(primVar2); // Output: 50  
primVar2 = 60;
console.log(primVar1); // Output: 50 (unchanged)
console.log(primVar2); // Output: 60 (changed)

// Reference Variable
let refVar1 = {value: 100};
let refVar2 = refVar1; 
console.log(refVar1.value); // Output: 100
console.log(refVar2.value); // Output: 100  
refVar2.value = 200;
console.log(refVar1.value); // Output: 200 (changed due to reference)
console.log(refVar2.value); // Output: 200 (changed)
/* 9) ---------------------------------------------------------------------------------------------*/



/* 10) ---------------------------------------------------------------------------------------------*/
// Variable Shadowing
let shadowVar = "Global Shadow";
console.log(shadowVar); // Output: Global Shadow  
function shadowFunction() {
    let shadowVar = "Local Shadow"; 
    console.log(shadowVar); // Output: Local Shadow  
}
shadowFunction();
console.log(shadowVar); // Output: Global Shadow
/* 10) ---------------------------------------------------------------------------------------------*/



/* 11) ---------------------------------------------------------------------------------------------*/
// Variable Leakage
function leakTest() {
    leakedVar = "I am leaked"; // ❌ Not declared with var, let, or const
}   
leakTest();
console.log(leakedVar); // Output: I am leaked (leakedVar becomes a global variable)
/* 11) ---------------------------------------------------------------------------------------------*/



/* 12) ---------------------------------------------------------------------------------------------*/
// Const with Objects and Arrays
// The reference is constant, but the contents can still change.
const person = {name: "John", age: 25};
console.log(person); // Output: {name: "John", age: 25}

person.age = 30; // ✅ allowed
console.log(person); // Output: {name: "John", age: 30}

// Arrays
const arr = [1, 2, 3];
arr.push(4);             // ✅ allowed
console.log(arr);        // Output: [1, 2, 3, 4]
arr = [5, 6];            // ❌ Error (cannot reassign)
/* 12) ---------------------------------------------------------------------------------------------*/
