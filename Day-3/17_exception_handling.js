
// JavaScript Exception Handling

console.log("===== 1. TRY AND CATCH =====");

try {
    let result = 10 / 0;
    console.log("Result:", result);

    throw new Error("Something went wrong!");
} catch (error) {
    console.log("Error Message:", error.message);
}


console.log("\n===== 2. FINALLY BLOCK =====");

try {
    console.log("Program is running...");
    throw new Error("Testing finally block");
} catch (error) {
    console.log("Caught Error:", error.message);
} finally {
    console.log("Finally block always executes.");
}


console.log("\n===== 3. THROW STATEMENT =====");

function checkAge(age) {
    if (age < 18) {
        throw new Error("You must be 18 or older.");
    }

    return "Access granted.";
}

try {
    console.log(checkAge(21));
    console.log(checkAge(16));
} catch (error) {
    console.log("Error:", error.message);
}


console.log("\n===== 4. HANDLING INVALID INPUT =====");

function divideNumbers(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }

    return a / b;
}

try {
    console.log("Division:", divideNumbers(20, 5));
    console.log("Division:", divideNumbers(20, 0));
} catch (error) {
    console.log("Error:", error.message);
}


console.log("\n===== 5. TYPE ERROR EXAMPLE =====");

try {
    let student = null;
    console.log(student.name);
} catch (error) {
    console.log("Error Type:", error.name);
    console.log("Error Message:", error.message);
}


console.log("\n===== 6. JSON ERROR HANDLING =====");

let jsonData = '{"name":"Mahi","age":21}';

try {
    let user = JSON.parse(jsonData);
    console.log("User Name:", user.name);
} catch (error) {
    console.log("Invalid JSON:", error.message);
}


console.log("\n===== 7. PRACTICAL BACKEND EXAMPLE =====");

function registerUser(name, email) {
    try {
        if (!name || !email) {
            throw new Error("Name and email are required.");
        }

        return "User registered successfully.";
    } catch (error) {
        return "Registration Failed: " + error.message;
    }
}

console.log(registerUser("Mahi", "mahi@example.com"));
console.log(registerUser("", ""));
