
// JavaScript Scope

console.log("===== 1. GLOBAL SCOPE =====");

let companyName = "Sigzen Pvt Ltd";

function showCompany() {
    console.log("Company Name:", companyName);
}

showCompany();

console.log("Access Outside Function:", companyName);


console.log("\n===== 2. LOCAL FUNCTION SCOPE =====");

function showEmployee() {
    let employeeName = "Mahi";

    console.log("Employee Name:", employeeName);
}

showEmployee();

// employeeName cannot be accessed outside showEmployee()


console.log("\n===== 3. BLOCK SCOPE WITH LET =====");

if (true) {
    let department = "Backend Development";
    console.log("Department:", department);
}

// department cannot be accessed outside this block


console.log("\n===== 4. BLOCK SCOPE WITH CONST =====");

if (true) {
    const experience = "Fresher";
    console.log("Experience:", experience);
}

// experience cannot be accessed outside this block


console.log("\n===== 5. VAR FUNCTION SCOPE =====");

function showRole() {
    var role = "Backend Intern";
    console.log("Role:", role);
}

showRole();


console.log("\n===== 6. VAR IS NOT BLOCK SCOPED =====");

if (true) {
    var city = "Ahmedabad";
}

console.log("City:", city);
