
// JavaScript Objects

console.log("===== 1. CREATE AN OBJECT =====");

let employee = {
    name: "Mahi",
    age: 21,
    company: "Sigzen Pvt Ltd",
    department: "Backend Development",
    isIntern: true
};

console.log("Employee Details:", employee);


console.log("\n===== 2. ACCESS OBJECT PROPERTIES =====");

console.log("Name:", employee.name);
console.log("Company:", employee.company);
console.log("Department:", employee["department"]);


console.log("\n===== 3. MODIFY OBJECT PROPERTIES =====");

employee.age = 22;
employee.department = "Software Development";

console.log("Updated Age:", employee.age);
console.log("Updated Department:", employee.department);


console.log("\n===== 4. ADD NEW PROPERTY =====");

employee.email = "mahi@example.com";

console.log("Email:", employee.email);


console.log("\n===== 5. DELETE A PROPERTY =====");

delete employee.isIntern;

console.log("Updated Employee:", employee);


console.log("\n===== 6. OBJECT METHODS =====");

let user = {
    name: "Mahi",

    greet: function() {
        console.log("Hello, " + this.name);
    }
};

user.greet();


console.log("\n===== 7. LOOP THROUGH OBJECT =====");

for (let key in employee) {
    console.log(key + ":", employee[key]);
}


console.log("\n===== 8. OBJECT KEYS AND VALUES =====");

console.log("Keys:", Object.keys(employee));
console.log("Values:", Object.values(employee));


console.log("\n===== 9. CHECK OBJECT PROPERTY =====");

console.log("Has Name:", employee.hasOwnProperty("name"));
console.log("Has Salary:", employee.hasOwnProperty("salary"));
