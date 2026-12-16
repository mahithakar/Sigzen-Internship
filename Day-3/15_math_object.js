
// JavaScript Math Object

console.log("===== 1. BASIC MATH OPERATIONS =====");

console.log("PI Value:", Math.PI);
console.log("Square Root:", Math.sqrt(25));
console.log("Power:", Math.pow(2, 3));
console.log("Absolute Value:", Math.abs(-15));


console.log("\n===== 2. ROUNDING METHODS =====");

console.log("Round:", Math.round(4.6));
console.log("Ceil:", Math.ceil(4.2));
console.log("Floor:", Math.floor(4.8));
console.log("Trunc:", Math.trunc(4.9));


console.log("\n===== 3. MINIMUM AND MAXIMUM =====");

console.log("Minimum:", Math.min(10, 20, 5, 30));
console.log("Maximum:", Math.max(10, 20, 5, 30));


console.log("\n===== 4. RANDOM NUMBERS =====");

console.log("Random Number:", Math.random());

// Random integer between 1 and 10
let randomNumber = Math.floor(Math.random() * 10) + 1;

console.log("Random Integer (1-10):", randomNumber);


// Random integer between 1 and 100
let randomValue = Math.floor(Math.random() * 100) + 1;

console.log("Random Integer (1-100):", randomValue);


console.log("\n===== 5. OTHER MATH METHODS =====");

console.log("Sign:", Math.sign(-10));
console.log("Cube Root:", Math.cbrt(27));
console.log("Maximum Absolute Value:", Math.abs(-50));


console.log("\n===== 6. PRACTICAL EXAMPLE =====");

// Calculate total and average marks
let marks = [80, 75, 90, 85, 70];

let highestMarks = Math.max(...marks);
let lowestMarks = Math.min(...marks);

let totalMarks = 0;

for (let mark of marks) {
    totalMarks = totalMarks + mark;
}

let averageMarks = totalMarks / marks.length;

console.log("Marks:", marks);
console.log("Highest Marks:", highestMarks);
console.log("Lowest Marks:", lowestMarks);
console.log("Total Marks:", totalMarks);
console.log("Average Marks:", averageMarks);
