/* ============================================================
   JAVASCRIPT ARRAYS — COMPLETE INTERVIEW GUIDE (EASY ➜ ADVANCED)
   Covers: Creation, Access, Methods, Iteration, ES6+, Manipulation,
   Higher-Order Functions, Destructuring, Spread, Copying, etc.
   ============================================================*/

/* 1) ---------------------------------------------------------------------------------------------*/
// Array Creation — literal
const numbers = [1, 2, 3, 4, 5];
console.log(numbers);       // [1,2,3,4,5]
console.log(numbers[0]);    // 1
/* 1) ---------------------------------------------------------------------------------------------*/

/* 2) ---------------------------------------------------------------------------------------------*/
// Array Creation — constructor
const fruits = new Array("Apple", "Banana", "Mango");
console.log(fruits);       // ["Apple","Banana","Mango"]
console.log(fruits.length); // 3
/* 2) ---------------------------------------------------------------------------------------------*/

/* 3) ---------------------------------------------------------------------------------------------*/
// Access & Update Elements
numbers[2] = 99;
console.log(numbers);       // [1,2,99,4,5]
console.log(numbers[10]);   // undefined
/* 3) ---------------------------------------------------------------------------------------------*/

/* 4) ---------------------------------------------------------------------------------------------*/
// Adding & Removing Elements
numbers.push(6);             // add at end
numbers.unshift(0);          // add at start
console.log(numbers);        // [0,1,2,99,4,5,6]
numbers.pop();               // remove last
numbers.shift();             // remove first
console.log(numbers);        // [1,2,99,4,5]
/* 4) ---------------------------------------------------------------------------------------------*/

/* 5) ---------------------------------------------------------------------------------------------*/
// Splice & Slice
const arr = [1, 2, 3, 4, 5];
arr.splice(2, 1, 99, 100);  // remove 1 element at index 2, insert 99,100
console.log(arr);           // [1,2,99,100,4,5]

const sliced = arr.slice(1, 4); // slice from index 1 to 3
console.log(sliced);           // [2,99,100]
/* 5) ---------------------------------------------------------------------------------------------*/

/* 6) ---------------------------------------------------------------------------------------------*/
// Iterating Arrays
arr.forEach((item, index) => {
    console.log(index, item);
});

const mapArr = arr.map(x => x * 2);
console.log(mapArr); // [2,4,198,200,8,10]
/* 6) ---------------------------------------------------------------------------------------------*/

/* 7) ---------------------------------------------------------------------------------------------*/
// Filter & Find
const even = arr.filter(x => x % 2 === 0);
console.log(even); // [100,4]

const findItem = arr.find(x => x > 50);
console.log(findItem); // 99
/* 7) ---------------------------------------------------------------------------------------------*/

/* 8) ---------------------------------------------------------------------------------------------*/
// Reduce
const sum = arr.reduce((acc, val) => acc + val, 0);
console.log(sum); // 1+2+99+100+4+5 = 211
/* 8) ---------------------------------------------------------------------------------------------*/

/* 9) ---------------------------------------------------------------------------------------------*/
// Some & Every
console.log(arr.some(x => x > 100));  // true
console.log(arr.every(x => x > 0));   // true
/* 9) ---------------------------------------------------------------------------------------------*/

/* 10) ---------------------------------------------------------------------------------------------*/
// Includes & IndexOf
console.log(arr.includes(99)); // true
console.log(arr.indexOf(100)); // 3
console.log(arr.lastIndexOf(2)); // 1
/* 10) ---------------------------------------------------------------------------------------------*/

/* 11) ---------------------------------------------------------------------------------------------*/
// FindIndex & FindLastIndex
const numbers2 = [5, 12, 8, 130, 44];
const idx = numbers2.findIndex(x => x > 10);
console.log(idx); // 1 (12)
const lastIdx = numbers2.findLastIndex(x => x > 10);
console.log(lastIdx); // 4 (44)
/* 11) ---------------------------------------------------------------------------------------------*/

/* 12) ---------------------------------------------------------------------------------------------*/
// Sorting Arrays
const strArr = ["Banana", "Apple", "Mango"];
strArr.sort();
console.log(strArr); // ["Apple","Banana","Mango"]

const numArr = [10, 2, 5, 1];
numArr.sort((a,b) => a-b);  // numeric sort
console.log(numArr);        // [1,2,5,10]

numArr.sort((a,b) => b-a);  // numeric sort
console.log(numArr);        //
/* 12) ---------------------------------------------------------------------------------------------*/

/* 13) ---------------------------------------------------------------------------------------------*/
// Reversing Array
numArr.reverse();
console.log(numArr); // [10,5,2,1]
/* 13) ---------------------------------------------------------------------------------------------*/

/* 14) ---------------------------------------------------------------------------------------------*/
// Join & Split
const joined = strArr.join(", ");
console.log(joined); // Apple, Banana, Mango

const splitted = "a,b,c,d".split(",");
console.log(splitted); // ["a","b","c","d"]
/* 14) ---------------------------------------------------------------------------------------------*/

/* 15) ---------------------------------------------------------------------------------------------*/
// Array Destructuring
const [first, second, ...rest] = numbers;
console.log(first);  // 1
console.log(second); // 2
console.log(rest);   // [99,100,4,5]
/* 15) ---------------------------------------------------------------------------------------------*/

/* 16) ---------------------------------------------------------------------------------------------*/
// Nested Array Destructuring
const nested = [1, [2,3], 4];
const [a, [b,c], d] = nested;
console.log(a,b,c,d); // 1 2 3 4
/* 16) ---------------------------------------------------------------------------------------------*/

/* 17) ---------------------------------------------------------------------------------------------*/
// Spread Operator in Arrays
const arrCopy = [...numbers];
const arrMerged = [...numbers, ...numArr];
console.log(arrCopy);   // [1,2,99,100,4,5]
console.log(arrMerged); // [1,2,99,100,4,5,10,5,2,1]
/* 17) ---------------------------------------------------------------------------------------------*/

/* 18) ---------------------------------------------------------------------------------------------*/
// Array.from() & Array.of()
const str = "hello";
const charArr = Array.from(str);
console.log(charArr); // ["h","e","l","l","o"]

const arrOf = Array.of(1,2,3);
console.log(arrOf);   // [1,2,3]
/* 18) ---------------------------------------------------------------------------------------------*/

/* 19) ---------------------------------------------------------------------------------------------*/
// CopyWithin & Fill
let fillArr = [1,2,3,4,5];
fillArr.fill(0, 2, 4);   // fill with 0 from index 2 to 3
console.log(fillArr);    // [1,2,0,0,5]

let copyArr = [10,20,30,40,50];
copyArr.copyWithin(1,3,5); // copy index 3-4 to index 1
console.log(copyArr);     // [10,40,50,40,50]
/* 19) ---------------------------------------------------------------------------------------------*/

/* 20) ---------------------------------------------------------------------------------------------*/
// Flat & FlatMap
const nestedArr = [1, [2, [3,4]], 5];
console.log(nestedArr.flat());       // [1,2,[3,4],5]
console.log(nestedArr.flat(2));     // [1,2,3,4,5]

let nested1 = [1,[2,3],[4,[5,6]]];
let flat = nested1.flat(2);
console.log(flat); // Output: [1,2,3,4,5,6]

const arrMap = [1,2,3];
const flatMapArr = arrMap.flatMap(x => [x*2, x*3]);
console.log(flatMapArr); // [2,3,4,6,6,9]
/* 20) ---------------------------------------------------------------------------------------------*/

/* 21) ---------------------------------------------------------------------------------------------*/
// Multidimensional Arrays
const matrix = [
  [1,2,3],
  [4,5,6],
  [7,8,9]
];
console.log(matrix[1][2]); // 6
/* 21) ---------------------------------------------------------------------------------------------*/

/* 22) ---------------------------------------------------------------------------------------------*/
// Array.isArray() — check if value is array
console.log(Array.isArray(numbers)); // true
console.log(Array.isArray({}));      // false
/* 22) ---------------------------------------------------------------------------------------------*/

/* 23) ---------------------------------------------------------------------------------------------*/
// Fill vs Map
let arrFill = new Array(5).fill(0); // [0,0,0,0,0]
let arrMap2 = Array.from({length:5}, (_, i) => i+1); // [1,2,3,4,5]
console.log(arrFill, arrMap2);
/* 23) ---------------------------------------------------------------------------------------------*/

/* 24) ---------------------------------------------------------------------------------------------*/
// ReduceRight
const sumRight = [1,2,3,4].reduceRight((acc,val) => acc+val, 0);
console.log(sumRight); // 10
/* 24) ---------------------------------------------------------------------------------------------*/

/* 25) ---------------------------------------------------------------------------------------------*/
// Arrays as Stack & Queue
let stack = [];
stack.push(1);
stack.push(2);
stack.pop(); // 2
console.log(stack); // [1]

let queue = [];
queue.push(1);
queue.push(2);
queue.shift(); // 1
console.log(queue); // [2]
/* 25) ---------------------------------------------------------------------------------------------*/



/* ============================================================
   FIND REPEATED ELEMENTS IN ARRAY — JAVASCRIPT INTERVIEW PRACTICE
   ============================================================*/

//How do you remove duplicates from an array?
let arr3 = [1,2,2,3,3,4];
let unique = [...new Set(arr3)];
console.log(unique); // [1,2,3,4]


//Deduplication without Set
let arr5 = [1,2,2,3,3];
let unique1 = arr5.filter((v,i)=>arr5.indexOf(v)===i);
console.log(unique1); // [1,2,3]

// Example Array
let arr1 = [1, 2, 3, 2, 4, 5, 1, 6, 3];

// 1) Using Object / Map to Count Frequency
let freq = {};
let repeated = [];

for (let num of arr1) {
    if (freq[num]) {
        freq[num]++;
    } else {
        freq[num] = 1;
    }
}

for (let key in freq) {
    if (freq[key] > 1) repeated.push(Number(key));
}

console.log(repeated); // Output: [1, 2, 3]

// 2) Using Set and Filter
let repeated2 = arr1.filter((item, index) => arr1.indexOf(item) !== index);
let uniqueRepeated = [...new Set(repeated2)];
console.log(uniqueRepeated); // Output: [1, 2, 3]

// 3) Using Map (ES6)
let map = new Map();
arr1.forEach(num => map.set(num, (map.get(num) || 0) + 1));
let repeated3 = [...map].filter(([key, value]) => value > 1).map(([key]) => key);
console.log(repeated3); // Output: [1, 2, 3]

// 4) Using Reduce
let repeated4 = Object.entries(
    arr1.reduce((acc, num) => { 
        acc[num] = (acc[num] || 0) + 1; 
        return acc; 
    }, {})
).filter(([key, value]) => value > 1).map(([key]) => Number(key));  
console.log(repeated4); // Output: [1, 2, 3]

/* ============================================================
   END OF JAVASCRIPT ARRAYS — COMPLETE INTERVIEW GUIDE
   ============================================================*/

/*  Sum of array elements */
let sum1 = arr1.reduce((acc, val) => acc + val, 0);
console.log(sum1); // Output: 15
// Explanation: reduce accumulates values


/*Rotate array (common interview task) */
function rotateArray(arr, k) {
    k = k % arr.length;
    return [...arr.slice(-k), ...arr.slice(0, -k)];
}
console.log(rotateArray([1,2,3,4,5],2)); // Output: [4,5,1,2,3]


//Find missing number in sequence
let arr6 = [1,2,4,5];
let n = 5;
let expectedSum = n*(n+1)/2; // 15
let actualSum = arr6.reduce((a,b)=>a+b,0);
console.log(expectedSum - actualSum); // 3
