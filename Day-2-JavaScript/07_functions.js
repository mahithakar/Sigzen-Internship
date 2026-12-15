
// JavaScript Functions

console.log("===== 1. FUNCTION DECLARATION =====");

function greet() {
    console.log("Welcome to JavaScript!");
}

greet();


console.log("\n===== 2. FUNCTION WITH PARAMETERS =====");

function addNumbers(a, b) {
    console.log("Addition:", a + b);
}

addNumbers(10, 20);


console.log("\n===== 3. FUNCTION WITH RETURN =====");

function calculateSquare(number) {
    return number * number;
}

let square = calculateSquare(5);

console.log("Square:", square);


console.log("\n===== 4. FUNCTION EXPRESSION =====");

const subtract = function(a, b) {
    return a - b;
};

console.log("Subtraction:", subtract(20, 5));


console.log("\n===== 5. ARROW FUNCTION =====");

const multiply = (a, b) => {
    return a * b;
};

console.log("Multiplication:", multiply(5, 4));


console.log("\n===== 6. ANONYMOUS FUNCTION =====");

const divide = function(a, b) {
    return a / b;
};

console.log("Division:", divide(20, 4));


console.log("\n===== 7. CALLBACK FUNCTION =====");

function processUser(name, callback) {
    console.log("Processing user:", name);
    callback();
}

function showMessage() {
    console.log("User registered successfully!");
}

processUser("Mahi", showMessage);


console.log("\n===== 8. DEFAULT PARAMETERS =====");

function welcomeUser(name = "Guest") {
    console.log("Welcome,", name);
}

welcomeUser("Mahi");
welcomeUser();


console.log("\n===== 9. REST PARAMETERS =====");

function calculateTotal(...prices) {
    let total = 0;

    for (let price of prices) {
        total = total + price;
    }

    return total;
}

console.log("Total Price:", calculateTotal(100, 200, 300));


console.log("\n===== 10. GLOBAL AND LOCAL SCOPE =====");

let companyName = "Sigzen Pvt Ltd";

function showCompany() {
    let department = "Backend Development";

    console.log("Company:", companyName);
    console.log("Department:", department);
}

showCompany();


console.log("\n===== 11. ARROW FUNCTION SHORT SYNTAX =====");

const calculateCube = number => number * number * number;

console.log("Cube:", calculateCube(3));
