
// JavaScript Destructuring and Spread Operator

console.log("===== 1. ARRAY DESTRUCTURING =====");

let fruits = ["Apple", "Mango", "Banana", "Orange"];

let [firstFruit, secondFruit, thirdFruit] = fruits;

console.log("First Fruit:", firstFruit);
console.log("Second Fruit:", secondFruit);
console.log("Third Fruit:", thirdFruit);


console.log("\n===== 2. SKIPPING ARRAY ELEMENTS =====");

let numbers = [10, 20, 30, 40];

let [first, , third] = numbers;

console.log("First Number:", first);
console.log("Third Number:", third);


console.log("\n===== 3. DEFAULT VALUES =====");

let colors = ["Red"];

let [color1, color2 = "Blue"] = colors;

console.log("Color 1:", color1);
console.log("Color 2:", color2);


console.log("\n===== 4. OBJECT DESTRUCTURING =====");

let employee = {
    name: "Mahi",
    age: 21,
    company: "Sigzen Pvt Ltd",
    department: "Backend Development"
};

let { name, age, company, department } = employee;

console.log("Name:", name);
console.log("Age:", age);
console.log("Company:", company);
console.log("Department:", department);


console.log("\n===== 5. RENAMING VARIABLES =====");

let student = {
    studentName: "Rahul",
    studentAge: 22
};

let { studentName: nameOfStudent, studentAge: ageOfStudent } = student;

console.log("Student Name:", nameOfStudent);
console.log("Student Age:", ageOfStudent);


console.log("\n===== 6. SPREAD OPERATOR WITH ARRAYS =====");

let frontendSkills = ["HTML", "CSS"];
let backendSkills = ["JavaScript", "Node.js"];

let allSkills = [...frontendSkills, ...backendSkills];

console.log("Frontend Skills:", frontendSkills);
console.log("Backend Skills:", backendSkills);
console.log("All Skills:", allSkills);


console.log("\n===== 7. COPYING AN ARRAY =====");

let originalNumbers = [10, 20, 30];

let copiedNumbers = [...originalNumbers];

copiedNumbers.push(40);

console.log("Original Array:", originalNumbers);
console.log("Copied Array:", copiedNumbers);


console.log("\n===== 8. SPREAD OPERATOR WITH OBJECTS =====");

let employeeDetails = {
    name: "Mahi",
    company: "Sigzen Pvt Ltd"
};

let updatedEmployee = {
    ...employeeDetails,
    department: "Backend Development",
    role: "Intern"
};

console.log("Original Employee:", employeeDetails);
console.log("Updated Employee:", updatedEmployee);


console.log("\n===== 9. REST OPERATOR WITH ARRAYS =====");

let [firstNumber, ...remainingNumbers] = [10, 20, 30, 40, 50];

console.log("First Number:", firstNumber);
console.log("Remaining Numbers:", remainingNumbers);


console.log("\n===== 10. REST PARAMETERS IN FUNCTIONS =====");

function calculateTotal(...prices) {
    let total = 0;

    for (let price of prices) {
        total = total + price;
    }

    return total;
}

console.log("Total Price:", calculateTotal(100, 200, 300));


console.log("\n===== 11. REST OPERATOR WITH OBJECTS =====");

let user = {
    id: 101,
    name: "Mahi",
    email: "mahi@example.com",
    role: "Backend Intern"
};

let { id, ...otherDetails } = user;

console.log("User ID:", id);
console.log("Other Details:", otherDetails);


console.log("\n===== 12. PRACTICAL BACKEND EXAMPLE =====");

let apiUser = {
    id: 1,
    name: "Mahi",
    email: "mahi@example.com"
};

// Extract user details from API data
let { name: userName, email: userEmail } = apiUser;

console.log("API User Name:", userName);
console.log("API User Email:", userEmail);

// Add more information without changing the original object
let completeUser = {
    ...apiUser,
    department: "Backend Development"
};

console.log("Complete User:", completeUser);
