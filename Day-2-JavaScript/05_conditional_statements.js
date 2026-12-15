
// JavaScript Conditional Statements

console.log("===== 1. IF Statement =====");

let isLoggedIn = true;

if (isLoggedIn) {
    console.log("Login successful!");
}


console.log("\n===== 2. IF-ELSE Statement =====");

let age = 20;

if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}


console.log("\n===== 3. ELSE-IF Statement =====");

let marks = 82;

if (marks >= 90) {
    console.log("Grade: A+");
} else if (marks >= 80) {
    console.log("Grade: A");
} else if (marks >= 70) {
    console.log("Grade: B");
} else if (marks >= 60) {
    console.log("Grade: C");
} else {
    console.log("Grade: Fail");
}


console.log("\n===== 4. SWITCH Statement =====");

let dayNumber = 3;

switch (dayNumber) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    default:
        console.log("Invalid day number");
}
