/* ========================================================================
   🔥 JAVASCRIPT STRINGS — INTERVIEW PREPARATION (Beginner → Advanced)
   Covers: Declaration, Properties, Methods, Searching, Manipulation,
           Template literals, Conversion, and Common Interview Questions
   ========================================================================*/


/* 1) STRING DECLARATION */
let str1 = "Hello";
let str2 = 'World';
let str3 = `Welcome to JavaScript`;
console.log(str1, str2, str3);
// Explanation: Strings can be defined using single, double, or backticks.
// Backticks (``) allow template literals and multi-line strings.


/* 2) STRING LENGTH PROPERTY */
console.log(str1.length); // Output: 5
// Explanation: `.length` returns total number of characters.


/* 3) ACCESS CHARACTERS BY INDEX */
console.log(str1[0]); // Output: H
console.log(str1.charAt(1)); // Output: e
// Explanation: You can access characters using index or `.charAt()`


/* 4) CONCATENATION */
let message = str1 + " " + str2;
console.log(message); // Output: Hello World

let msg2 = `${str1} ${str2}!`;
console.log(msg2); // Output: Hello World!
// Explanation: Template literals make concatenation cleaner and readable.


/* 5) STRING IMMUTABILITY */
let name = "John";
name[0] = "P";
console.log(name); // Output: John (unchanged)
// Explanation: Strings are immutable; operations create new strings.


/* 6) ESCAPE CHARACTERS */
let text = "He said, \"JavaScript is fun!\"";
console.log(text); // Output: He said, "JavaScript is fun!"


/* 7) MULTILINE STRINGS */
let para = `This is
a multiline
string.`;
console.log(para);


/* 8) CHANGE CASE */
let city = "mumbai";
console.log(city.toUpperCase()); // MUMBAI
console.log(city.toLowerCase()); // mumbai


/* 9) TRIM WHITESPACES */
let spaced = "   Hello JS   ";
console.log(spaced.trim()); // "Hello JS"
// trimStart(), trimEnd() remove from one side


/* 10) SEARCHING IN STRINGS */
let sentence = "JavaScript is awesome";
console.log(sentence.indexOf("is")); // 11
console.log(sentence.lastIndexOf("a")); // 3
console.log(sentence.includes("awesome")); // true
console.log(sentence.startsWith("Java")); // true
console.log(sentence.endsWith("some")); // true
// Explanation: indexOf → position, includes → boolean, startsWith/endsWith → boolean


/* 11) EXTRACTING PARTS OF STRING */
let lang = "JavaScript";
console.log(lang.slice(0, 4)); // "Java"
console.log(lang.substring(4, 10)); // "Script"
console.log(lang.substr(0, 4)); // "Java" (deprecated)
// slice() → supports negative indexes, substring() doesn’t


/* 12) REPLACING PART OF STRING */
let phrase = "I love Java";
console.log(phrase.replace("Java", "JavaScript")); // I love JavaScript
// Explanation: replace() replaces first occurrence only.
let newPhrase = "I love JS and JS";
console.log(newPhrase.replaceAll("JS", "JavaScript"));
// Output: I love JavaScript and JavaScript


/* 13) SPLIT STRING INTO ARRAY */
let words = "Learn,Practice,Code".split(",");
console.log(words); // ["Learn", "Practice", "Code"]
// Explanation: split() converts string to array based on separator


/* 14) REPEAT STRING */
let star = "*";
console.log(star.repeat(5)); // *****


/* 15) PAD STRINGS */
let num = "5";
console.log(num.padStart(4, "0")); // 0005
console.log(num.padEnd(4, "0")); // 5000


/* 16) CONVERT STRING TO ARRAY AND REVERSE */
let word = "hello";
let reversed = word.split("").reverse().join("");
console.log(reversed); // "olleh"
// Explanation: split() → array, reverse() → reverse array, join() → back to string


/* 17) COUNT OCCURRENCE OF CHARACTER */
let text1 = "banana";
let countA = text1.split("a").length - 1;
console.log(countA); // 3


/* 18) CHECK PALINDROME STRING */
function isPalindrome(str) {
  str = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return str === str.split("").reverse().join("");
}
console.log(isPalindrome("Madam")); // true


/* 19) REVERSE EACH WORD IN SENTENCE */
let input = "Hello World";
let reversedWords = input
  .split(" ")
  .map(word => word.split("").reverse().join(""))
  .join(" ");
console.log(reversedWords); // "olleH dlroW"


/* 20) FIND REPEATED CHARACTERS */
let strx = "programming";
let repeats = strx.split("").filter((ch, i, arr) => arr.indexOf(ch) !== i);
console.log([...new Set(repeats)]); // ['r', 'g', 'm']


/* 21) REMOVE DUPLICATE CHARACTERS */
let uniqueChars = [...new Set(strx)].join("");
console.log(uniqueChars); // "progamin"


/* 22) COUNT VOWELS IN STRING */
function countVowels(str) {
  let vowels = "aeiou";
  return str
    .toLowerCase()
    .split("")
    .filter(ch => vowels.includes(ch)).length;
}
console.log(countVowels("JavaScript")); // 3


/* 23) REPLACE MULTIPLE SPACES WITH SINGLE SPACE */
let messy = "This   is   JavaScript";
let clean = messy.replace(/\s+/g, " ");
console.log(clean); // "This is JavaScript"


/* 24) CAPITALIZE FIRST LETTER OF EACH WORD */
let title = "hello javascript world";
let capitalized = title
  .split(" ")
  .map(word => word[0].toUpperCase() + word.slice(1))
  .join(" ");
console.log(capitalized); // "Hello Javascript World"


/* 25) EXTRACT NUMBERS FROM STRING */
let mix = "Room no 420 and 421";
let nums = mix.match(/\d+/g);
console.log(nums); // ["420", "421"]


/* 26) CONVERT STRING TO NUMBER AND VICE VERSA */
let numStr = "123";
console.log(Number(numStr)); // 123
console.log(String(123)); // "123"


/* 27) COMPARE STRINGS */
console.log("apple" === "apple"); // true
console.log("a" > "b"); // false (lexicographical order)


/* 28) CHARACTER CODE OPERATIONS */
console.log("A".charCodeAt(0)); // 65
console.log(String.fromCharCode(65)); // "A"
// Explanation: charCodeAt() gives ASCII code, fromCharCode() converts it back.


/* 29) TEMPLATE LITERALS & EXPRESSIONS */
let user = "Nadim";
let greet = `Hello ${user}, welcome to JavaScript!`;
console.log(greet);
// Explanation: Template literals support variable embedding and multi-line strings.


/* 30) ADVANCED INTERVIEW TASK — FIND FIRST NON-REPEATED CHARACTER */
function firstNonRepeat(str) {
  for (let ch of str) {
    if (str.indexOf(ch) === str.lastIndexOf(ch)) return ch;
  }
  return null;
}
console.log(firstNonRepeat("aabbccddeeef")); // "f"


/* 31) ADVANCED INTERVIEW TASK — ANAGRAM CHECK */
function isAnagram(str1, str2) {
  return (
    str1.split("").sort().join("") === str2.split("").sort().join("")
  );
}
console.log(isAnagram("listen", "silent")); // true


/* 32) ADVANCED INTERVIEW TASK — FIND LONGEST WORD IN SENTENCE */
function longestWord(sentence) {
  return sentence.split(" ").reduce((longest, word) =>
    word.length > longest.length ? word : longest
  );
}
console.log(longestWord("I love programming in JavaScript")); // "programming"


/* 33) ADVANCED INTERVIEW TASK — REVERSE WORD ORDER */
let sentence2 = "JavaScript is amazing";
let reversedOrder = sentence2.split(" ").reverse().join(" ");
console.log(reversedOrder); // "amazing is JavaScript"


/* ✅ SUMMARY — WHAT YOU LEARNED
   -----------------------------
   ➤ String Basics — Declaration, Length, Indexing
   ➤ String Methods — slice, substring, replace, split, trim, pad, repeat
   ➤ Search — indexOf, includes, startsWith, endsWith
   ➤ Case Conversion — toUpperCase, toLowerCase
   ➤ Template Literals — dynamic expressions & multiline strings
   ➤ Advanced Tasks — palindrome, anagram, reverse, vowels, duplicates
   ➤ Interview Patterns — find first unique char, extract numbers, capitalize words
   -----------------------------
   This covers everything asked in interviews about strings in JavaScript!
   ========================================================================*/
