
// JavaScript Scope and Hoisting

console.log("===== 1. GLOBAL SCOPE =====");

let companyName = "Sigzen Pvt Ltd";

function showCompany() {
    console.log("Company Name:", companyName);
}

showCompany();
console.log("Outside Function:", companyName);


console.log("\n===== 2. FUNCTION SCOPE =====");

function showEmployee() {
    let employeeName = "Mahi";
    var department = "Backend Development";

    console.log("Employee Name:", employeeName);
    console.log("Department:", department);
}

showEmployee();

// employeeName and department cannot be accessed outside the function.


console.log("\n===== 3. BLOCK SCOPE =====");

if (true) {
    let age = 21;
    const role = "Backend Intern";

    console.log("Age:", age);
    console.log("Role:", role);
}

// let and const cannot be accessed outside this block.


console.log("\n===== 4. VAR FUNCTION SCOPE =====");

if (true) {
    var city = "Ahmedabad";
}

console.log("City:", city);


console.log("\n===== 5. FUNCTION HOISTING =====");

greet();

function greet() {
    console.log("Hello! Welcome to JavaScript.");
}


console.log("\n===== 6. VAR HOISTING =====");

console.log("Before Declaration:", employeeAge);

var employeeAge = 21;

console.log("After Declaration:", employeeAge);


console.log("\n===== 7. LET AND CONST HOISTING =====");

// let and const are hoisted but cannot be accessed
// before their declarations.

let salary = 25000;

console.log("Salary:", salary);


console.log("\n===== 8. TEMPORAL DEAD ZONE =====");

// The code below would cause a ReferenceError.
// Uncomment it to test the error.

// console.log(experience);
// let experience = "Fresher";


console.log("\n===== 9. FUNCTION EXPRESSION HOISTING =====");

var welcome = function () {
    console.log("Welcome to backend development!");
};

welcome();


console.log("\n===== 10. PRACTICAL EXAMPLE =====");

var company = "Sigzen Pvt Ltd";

function employeeDetails() {
    let name = "Mahi";
    const position = "Backend Intern";

    console.log("Company:", company);
    console.log("Name:", name);
    console.log("Position:", position);
}

employeeDetails();
