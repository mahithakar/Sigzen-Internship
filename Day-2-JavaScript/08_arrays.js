
// JavaScript Arrays

console.log("===== 1. CREATE ARRAY =====");

let fruits = ["Apple", "Mango", "Banana", "Orange"];

console.log("Fruits:", fruits);


console.log("\n===== 2. ACCESS ARRAY ELEMENTS =====");

console.log("First Fruit:", fruits[0]);
console.log("Second Fruit:", fruits[1]);


console.log("\n===== 3. MODIFY ARRAY ELEMENTS =====");

fruits[1] = "Grapes";

console.log("Updated Fruits:", fruits);


console.log("\n===== 4. ARRAY LENGTH =====");

console.log("Total Fruits:", fruits.length);


console.log("\n===== 5. ADD ELEMENTS =====");

fruits.push("Pineapple");
console.log("After Push:", fruits);

fruits.unshift("Watermelon");
console.log("After Unshift:", fruits);


console.log("\n===== 6. REMOVE ELEMENTS =====");

fruits.pop();
console.log("After Pop:", fruits);

fruits.shift();
console.log("After Shift:", fruits);


console.log("\n===== 7. FIND ELEMENTS =====");

console.log("Index of Banana:", fruits.indexOf("Banana"));
console.log("Contains Apple:", fruits.includes("Apple"));


console.log("\n===== 8. LOOP THROUGH ARRAY =====");

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}


console.log("\n===== 9. FOREACH METHOD =====");

fruits.forEach(function(fruit) {
    console.log(fruit);
});


console.log("\n===== 10. MAP METHOD =====");

let upperCaseFruits = fruits.map(function(fruit) {
    return fruit.toUpperCase();
});

console.log("Uppercase Fruits:", upperCaseFruits);


console.log("\n===== 11. FILTER METHOD =====");

let numbers = [10, 15, 20, 25, 30];

let evenNumbers = numbers.filter(function(number) {
    return number % 2 === 0;
});

console.log("Even Numbers:", evenNumbers);


console.log("\n===== 12. FIND METHOD =====");

let selectedNumber = numbers.find(function(number) {
    return number > 20;
});

console.log("First Number Greater Than 20:", selectedNumber);
