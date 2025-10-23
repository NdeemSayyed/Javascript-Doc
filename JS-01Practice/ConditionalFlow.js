`/* 1) ---------------------------------------------------------------------------------------------*/`

'//Understanding if...else and Ternary Operator'

    // 1. Check if a number is positive, negative, or zero.
let num = 5;
if (num > 0) console.log("Positive");
else if (num < 0) console.log("Negative");
else console.log("Zero"); // Output: Positive

// 2. Find the largest of two numbers.
let a = 10, b = 20;
let max = (a > b) ? a : b;
console.log(max); // Output: 20

// 3. Check if a number is even or odd.
let n = 7;
if (n % 2 === 0) console.log("Even");
else console.log("Odd"); // Output: Odd

// 4. Check if user is eligible to vote (age ≥ 18).
let age = 16;
console.log(age >= 18 ? "Eligible" : "Not Eligible"); // Output: Not Eligible




'//LEVEL 2 — USING switch AND SIMPLE LOOPS'

    // 5. Print day name based on number using switch.
let day = 3;
switch(day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  default: console.log("Invalid Day");
} // Output: Wednesday

// 6. Print numbers 1 to 5 using for loop.
for (let i = 1; i <= 5; i++) console.log(i); // Output: 1 2 3 4 5

// 7. Use do...while to print numbers from 1 to 5.
let numDo = 1;
do { console.log(numDo); numDo++; } while (numDo <= 5); // Output: 1 2 3 4 5

// 8. Use while loop to print even numbers from 2 to 10.
let evenNum = 2;
while (evenNum <= 10) { console.log(evenNum); evenNum += 2; } // Output: 2 4 6 8 10



'//LEVEL 3 — LOOP PRACTICE (ITERATIONS & CONDITIONS)'

  // 9. Calculate the sum of first 5 natural numbers.
let sum = 0, i = 1;
while (i <= 5) { sum += i; i++; }
console.log(sum); // Output: 15

// 10. Print even numbers between 1 to 10.
for (let i = 1; i <= 10; i++) if (i % 2 === 0) console.log(i); // Output: 2 4 6 8 10

// 11. Print numbers 5 to 1 using do...while loop.
let j = 5;
do { console.log(j); j--; } while (j >= 1); // Output: 5 4 3 2 1

// 12. Print numbers 1 to 10 but skip 5 using continue.
for (let i = 1; i <= 10; i++) {
  if (i === 5) continue;
  console.log(i);
} // Output: 1 2 3 4 6 7 8 9 10

// 13. Print numbers 1 to 10 but stop when number equals 7.
for (let i = 1; i <= 10; i++) {
  if (i === 7) break;
  console.log(i);
} // Output: 1 2 3 4 5 6



'//LEVEL 4 — NUMERIC LOGIC QUESTIONS'
    
   // 14. Print multiplication table of 3.
for (let i = 1; i <= 10; i++) console.log(`3 x ${i} = ${3 * i}`);

// 15. Find factorial of 5.
let fact = 1, numFact = 5;
for (let i = 1; i <= numFact; i++) fact *= i;
console.log(fact); // Output: 120

// 16. Check if number is prime.
let num1 = 13, isPrime = true;
for (let i = 2; i <= num1 / 2; i++) if (num1 % i === 0) isPrime = false;
console.log(isPrime ? "Prime" : "Not Prime"); // Output: Prime

// 17. Check if a year is leap year.
let year = 2020;
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) console.log("Leap Year");
else console.log("Not a Leap Year"); // Output: Leap Year
 



'//LEVEL 5 — REVERSING, COUNTING & SUMMING'
    
  // 18. Reverse a number.
let number = 12345, reversed = 0;
while (number > 0) { reversed = reversed * 10 + number % 10; number = Math.floor(number / 10); }
console.log(reversed); // Output: 54321

// 19. Count digits of a number.
let numCount = 123456, count = 0;
while (numCount > 0) { numCount = Math.floor(numCount / 10); count++; }
console.log(count); // Output: 6

// 20. Find sum of digits.
let digitNum = 1234, digitSum = 0;
while (digitNum > 0) { digitSum += digitNum % 10; digitNum = Math.floor(digitNum / 10); }
console.log(digitSum); // Output: 10

// 21. Check if a number is palindrome.
let palNum = 121, original = palNum, rev = 0;
while (palNum > 0) { rev = rev * 10 + palNum % 10; palNum = Math.floor(palNum / 10); }
console.log(rev === original ? "Palindrome" : "Not Palindrome"); // Output: Palindrome
  
    
'//LEVEL 6 — SERIES & MATHEMATICAL LOGIC'
    
// 22. Print all numbers divisible by 3 and 5 from 1 to 50.
for (let i = 1; i <= 50; i++) if (i % 3 === 0 && i % 5 === 0) console.log(i); // Output: 15 30 45

// 23. Find sum of even numbers from 1 to 10.
let evenSum = 0;
for (let i = 1; i <= 10; i++) if (i % 2 === 0) evenSum += i;
console.log(evenSum); // Output: 30

// 24. Find GCD of two numbers.
let x = 56, y = 98;
while (y !== 0) { let temp = y; y = x % y; x = temp; }
console.log(x); // Output: 14

// 25. Find LCM of two numbers.
let numA = 4, numB = 5, lcm = (numA > numB) ? numA : numB;
while (true) { if (lcm % numA === 0 && lcm % numB === 0) break; lcm++; }
console.log(lcm); // Output: 20

// 26. Print Fibonacci series up to 10 terms.
let n1 = 0, n2 = 1, nextTerm;
for (let i = 1; i <= 10; i++) { console.log(n1); nextTerm = n1 + n2; n1 = n2; n2 = nextTerm; }
 



'//LEVEL 7 — STRING LOGIC QUESTIONS'
    
 // 27. Reverse a string.
let str = "hello", revStr = "";
for (let i = str.length - 1; i >= 0; i--) revStr += str[i];
console.log(revStr); // Output: olleh

// 28. Check if string is palindrome.
let string = "madam", reversedString = "";
for (let i = string.length - 1; i >= 0; i--) reversedString += string[i];
console.log(reversedString === string ? "Palindrome" : "Not Palindrome"); // Output: Palindrome

// 29. Check if a character is vowel or consonant.
let char = 'e';
if ('aeiouAEIOU'.includes(char)) console.log("Vowel");
else console.log("Consonant"); // Output: Vowel

// 30. Count vowels in a string.
let sampleStr = "hello world", vowelCount = 0;
for (let i = 0; i < sampleStr.length; i++)
  if ('aeiouAEIOU'.includes(sampleStr[i])) vowelCount++;
console.log(vowelCount); // Output: 3



'//LEVEL 8 — ARRAY & Pattern LOGIC QUESTIONS'
    
    // 31. Find largest number in an array.
let arr = [3, 5, 7, 2, 8], largest = arr[0];
for (let i = 1; i < arr.length; i++) if (arr[i] > largest) largest = arr[i];
console.log(largest); // Output: 8

// 32. Find smallest number in an array.
let arrSmall = [3, 5, 7, 2, 8], smallest = arrSmall[0];
for (let i = 1; i < arrSmall.length; i++) if (arrSmall[i] < smallest) smallest = arrSmall[i];
console.log(smallest); // Output: 2

// 33. Print only odd numbers from an array.
let numbersArray = [1,2,3,4,5,6,7,8,9];
for (let number of numbersArray) if (number % 2 !== 0) console.log(number); // Output: 1 3 5 7 9

// 34. Print simple pattern (triangle).
for (let i = 1; i <= 3; i++) {
  let pattern = "";
  for (let j = 1; j <= i; j++) pattern += "*";
  console.log(pattern);
}
// Output:
// *
// **
// ***

// 35. Print square pattern of size 4.
for (let i = 1; i <= 4; i++) {
  let squarePattern = "";
  for (let j = 1; j <= 4; j++) squarePattern += "* ";
  console.log(squarePattern);
}
// Output:
// * * * *
// * * * *
// * * * *
// * * * *

// 36. Print square pattern of numbers.
for (let i = 1; i <= 3; i++) {
  let row = "";
  for (let j = 1; j <= 3; j++) row += j + " ";
  console.log(row);
}
// Output:
// 1 2 3
// 1 2 3
// 1 2 3


`/* 1) ---------------------------------------------------------------------------------------------*/`