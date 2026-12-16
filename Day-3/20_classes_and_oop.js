
// JavaScript Classes and Object-Oriented Programming

console.log("===== 1. CREATING A CLASS =====");

class Employee {
    constructor(name, age, department) {
        this.name = name;
        this.age = age;
        this.department = department;
    }

    displayDetails() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Department:", this.department);
    }
}

let employee1 = new Employee("Mahi", 21, "Backend Development");

employee1.displayDetails();


console.log("\n===== 2. CREATING MULTIPLE OBJECTS =====");

let employee2 = new Employee("Rahul", 22, "Frontend Development");
let employee3 = new Employee("Priya", 23, "Testing");

employee2.displayDetails();
employee3.displayDetails();


console.log("\n===== 3. CLASS METHODS =====");

class Calculator {
    add(a, b) {
        return a + b;
    }

    subtract(a, b) {
        return a - b;
    }

    multiply(a, b) {
        return a * b;
    }

    divide(a, b) {
        return a / b;
    }
}

let calculator = new Calculator();

console.log("Addition:", calculator.add(10, 5));
console.log("Subtraction:", calculator.subtract(10, 5));
console.log("Multiplication:", calculator.multiply(10, 5));
console.log("Division:", calculator.divide(10, 5));


console.log("\n===== 4. INHERITANCE =====");

class Person {
    constructor(name) {
        this.name = name;
    }

    introduce() {
        console.log("My name is", this.name);
    }
}

class Developer extends Person {
    constructor(name, language) {
        super(name);
        this.language = language;
    }

    showSkill() {
        console.log("Programming Language:", this.language);
    }
}

let developer1 = new Developer("Mahi", "JavaScript");

developer1.introduce();
developer1.showSkill();


console.log("\n===== 5. METHOD OVERRIDING =====");

class Animal {
    makeSound() {
        console.log("Animal makes a sound.");
    }
}

class Dog extends Animal {
    makeSound() {
        console.log("Dog barks.");
    }
}

let dog = new Dog();

dog.makeSound();


console.log("\n===== 6. ENCAPSULATION =====");

class BankAccount {
    #balance;

    constructor(initialBalance) {
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log("Amount Deposited:", amount);
        } else {
            console.log("Invalid Deposit Amount");
        }
    }

    getBalance() {
        return this.#balance;
    }
}

let account = new BankAccount(5000);

account.deposit(2000);

console.log("Current Balance:", account.getBalance());

// Private balance cannot be accessed directly.


console.log("\n===== 7. STATIC METHOD =====");

class Company {
    static showCompanyName() {
        console.log("Company Name: Sigzen Pvt Ltd");
    }
}

Company.showCompanyName();


console.log("\n===== 8. PRACTICAL BACKEND EXAMPLE =====");

class User {
    constructor(id, name, role) {
        this.id = id;
        this.name = name;
        this.role = role;
    }

    getUserDetails() {
        return {
            id: this.id,
            name: this.name,
            role: this.role
        };
    }
}

let user1 = new User(101, "Mahi", "Backend Intern");

console.log("User Details:", user1.getUserDetails());
