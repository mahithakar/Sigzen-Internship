
// JavaScript Sets and Maps

console.log("===== 1. SET IN JAVASCRIPT =====");

// Creating a Set
let numbers = new Set([10, 20, 30, 20, 10]);

console.log("Original Set:", numbers);

// Adding values
numbers.add(40);
numbers.add(50);
console.log("After Adding:", numbers);

// Duplicate values are ignored
numbers.add(20);
console.log("After Adding Duplicate:", numbers);

// Checking a value
console.log("Has 30:", numbers.has(30));

// Deleting a value
numbers.delete(10);
console.log("After Deleting 10:", numbers);

// Set size
console.log("Set Size:", numbers.size);

// Iterating through Set
console.log("Set Values:");

for (let value of numbers) {
    console.log(value);
}

// Clearing a Set
let sampleSet = new Set([1, 2, 3]);
sampleSet.clear();
console.log("After Clear:", sampleSet);


console.log("\n===== 2. MAP IN JAVASCRIPT =====");

// Creating a Map
let employee = new Map();

// Adding key-value pairs
employee.set("name", "Mahi");
employee.set("company", "Sigzen Pvt Ltd");
employee.set("department", "Backend Development");
employee.set("experience", "Fresher");

// Displaying Map
console.log("Employee Details:", employee);

// Getting values
console.log("Employee Name:", employee.get("name"));
console.log("Company:", employee.get("company"));

// Checking a key
console.log("Has Department:", employee.has("department"));

// Deleting a key
employee.delete("experience");
console.log("After Deleting Experience:", employee);

// Map size
console.log("Map Size:", employee.size);

// Iterating through Map
console.log("Employee Information:");

for (let [key, value] of employee) {
    console.log(key + ":", value);
}

// Clearing a Map
let sampleMap = new Map();
sampleMap.set("id", 101);
sampleMap.set("role", "Developer");
sampleMap.clear();

console.log("After Clear:", sampleMap);
