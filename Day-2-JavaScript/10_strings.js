
// JavaScript Strings

console.log("===== 1. CREATE STRINGS =====");

let firstName = "Mahi";
let lastName = "Thakar";

console.log("First Name:", firstName);
console.log("Last Name:", lastName);


console.log("\n===== 2. STRING LENGTH =====");

let message = "Hello JavaScript";

console.log("Length:", message.length);


console.log("\n===== 3. UPPERCASE AND LOWERCASE =====");

console.log("Uppercase:", firstName.toUpperCase());
console.log("Lowercase:", lastName.toLowerCase());


console.log("\n===== 4. ACCESS STRING CHARACTERS =====");

console.log("First Character:", firstName[0]);
console.log("Second Character:", firstName[1]);


console.log("\n===== 5. INCLUDES METHOD =====");

let company = "Sigzen Pvt Ltd";

console.log("Contains Sigzen:", company.includes("Sigzen"));
console.log("Contains Google:", company.includes("Google"));


console.log("\n===== 6. STARTS WITH AND ENDS WITH =====");

console.log("Starts With Sigzen:", company.startsWith("Sigzen"));
console.log("Ends With Ltd:", company.endsWith("Ltd"));


console.log("\n===== 7. TRIM METHOD =====");

let userName = "   Mahi   ";

console.log("Before Trim:", userName);
console.log("After Trim:", userName.trim());


console.log("\n===== 8. SLICE METHOD =====");

let language = "JavaScript";

console.log("Slice:", language.slice(0, 4));


console.log("\n===== 9. REPLACE METHOD =====");

let text = "I am learning Python";

console.log("Updated Text:", text.replace("Python", "JavaScript"));


console.log("\n===== 10. SPLIT METHOD =====");

let skills = "JavaScript, Node.js, MongoDB";

console.log("Skills Array:", skills.split(", "));


console.log("\n===== 11. CONCATENATION =====");

let fullName = firstName + " " + lastName;

console.log("Full Name:", fullName);


console.log("\n===== 12. TEMPLATE LITERALS =====");

let department = "Backend Development";

console.log(`My name is ${firstName} and I work in ${department}.`);
