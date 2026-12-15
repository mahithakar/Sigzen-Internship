
// JavaScript Operators

console.log("===== 1. Arithmetic Operators =====");

let a = 10;
let b = 5;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);
console.log("Exponentiation:", a ** b);


console.log("\n===== 2. Assignment Operators =====");

let number = 10;

number += 5;
console.log("After += :", number);

number -= 3;
console.log("After -= :", number);

number *= 2;
console.log("After *= :", number);

number /= 4;
console.log("After /= :", number);


console.log("\n===== 3. Comparison Operators =====");

let x = 10;
let y = 5;

console.log("Equal:", x == y);
console.log("Strict Equal:", x === y);
console.log("Not Equal:", x != y);
console.log("Strict Not Equal:", x !== y);
console.log("Greater Than:", x > y);
console.log("Less Than:", x < y);
console.log("Greater Than or Equal:", x >= y);
console.log("Less Than or Equal:", x <= y);


console.log("\n===== 4. Logical Operators =====");

let age = 21;
let hasID = true;

console.log("AND:", age >= 18 && hasID);
console.log("OR:", age >= 18 || hasID);
console.log("NOT:", !hasID);


console.log("\n===== 5. Increment Operator =====");

let count = 5;

count++;
console.log("After Increment:", count);


console.log("\n===== 6. Decrement Operator =====");

count--;
console.log("After Decrement:", count);


console.log("\n===== 7. String Operator =====");

let firstName = "Mahi";
let lastName = "Thakar";

let fullName = firstName + " " + lastName;

console.log("Full Name:", fullName);


console.log("\n===== 8. Ternary Operator =====");

let studentAge = 21;

let result = studentAge >= 18 ? "Eligible" : "Not Eligible";

console.log("Result:", result);


console.log("\n===== 9. Type Operators =====");

let studentName = "Mahi";
let studentMarks = 85;

console.log("Name Type:", typeof studentName);
console.log("Marks Type:", typeof studentMarks);
console.log("Array Check:", Array.isArray([10, 20, 30]));

