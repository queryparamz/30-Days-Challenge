console.log("Hello, JavaScript!");

// Details about me
const name = "Derek Ajibola";
let age = 1000;
const isStudent = true;

// Check each data type
console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);

// Join text and variables
console.log(`I am ${name} and I am ${age} years old.`);
console.log(`Am I a student? ${isStudent}`);

// Math
const birthYear = 2027 - age;
console.log(`I was born around ${birthYear}.`);
console.log(`In 5 years I will be ${age + 5}.`);
console.log(`My age in months is ${age * 12}.`);
console.log(`Half my age is ${age / 2}.`);
console.log(`Remainder after dividing by 2: ${age % 2}`);

// let values can change
age = age + 1;
console.log(`Next birthday I will be ${age}.`);