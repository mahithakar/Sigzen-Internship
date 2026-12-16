
// JavaScript JSON

console.log("===== 1. JAVASCRIPT OBJECT =====");

let employee = {
    name: "Mahi",
    age: 21,
    company: "Sigzen Pvt Ltd",
    department: "Backend Development",
    isIntern: true
};

console.log("Employee Object:", employee);
console.log("Employee Name:", employee.name);


console.log("\n===== 2. JSON.stringify() =====");

// Convert JavaScript object into JSON string
let jsonData = JSON.stringify(employee);

console.log("JSON Data:", jsonData);
console.log("Data Type:", typeof jsonData);


console.log("\n===== 3. JSON.stringify() WITH FORMATTING =====");

// Convert object into a readable JSON string
let formattedJSON = JSON.stringify(employee, null, 4);

console.log("Formatted JSON:");
console.log(formattedJSON);


console.log("\n===== 4. JSON.parse() =====");

// Convert JSON string into JavaScript object
let parsedData = JSON.parse(jsonData);

console.log("Parsed Object:", parsedData);
console.log("Employee Name:", parsedData.name);
console.log("Data Type:", typeof parsedData);


console.log("\n===== 5. JSON WITH ARRAY =====");

let employees = [
    {
        id: 1,
        name: "Mahi",
        department: "Backend"
    },
    {
        id: 2,
        name: "Rahul",
        department: "Frontend"
    },
    {
        id: 3,
        name: "Priya",
        department: "Testing"
    }
];

let employeesJSON = JSON.stringify(employees);

console.log("Employees JSON:", employeesJSON);


console.log("\n===== 6. ACCESSING PARSED ARRAY =====");

let parsedEmployees = JSON.parse(employeesJSON);

for (let emp of parsedEmployees) {
    console.log("ID:", emp.id);
    console.log("Name:", emp.name);
    console.log("Department:", emp.department);
}


console.log("\n===== 7. PRACTICAL BACKEND EXAMPLE =====");

// Simulating data received from an API
let apiResponse = '{"status":"success","message":"Employee data fetched successfully","employee":{"id":101,"name":"Mahi"}}';

// Convert API JSON response into JavaScript object
let responseData = JSON.parse(apiResponse);

console.log("API Status:", responseData.status);
console.log("API Message:", responseData.message);
console.log("Employee ID:", responseData.employee.id);
console.log("Employee Name:", responseData.employee.name);
