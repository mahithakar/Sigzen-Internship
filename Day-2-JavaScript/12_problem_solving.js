
// JavaScript Problem Solving

console.log("===== 1. PALINDROME NUMBER =====");

let number = 121;
let originalNumber = number;
let reversedNumber = 0;

while (number > 0) {
    let digit = number % 10;
    reversedNumber = reversedNumber * 10 + digit;
    number = Math.floor(number / 10);
}

if (originalNumber === reversedNumber) {
    console.log(originalNumber, "is a Palindrome Number");
} else {
    console.log(originalNumber, "is not a Palindrome Number");
}


console.log("\n===== 2. PRIME NUMBER =====");

let primeNumber = 17;
let isPrime = true;

if (primeNumber <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(primeNumber); i++) {
        if (primeNumber % i === 0) {
            isPrime = false;
            break;
        }
    }
}

if (isPrime) {
    console.log(primeNumber, "is a Prime Number");
} else {
    console.log(primeNumber, "is not a Prime Number");
}


console.log("\n===== 3. FIBONACCI SERIES =====");

let terms = 10;
let first = 0;
let second = 1;

console.log("Fibonacci Series:");

for (let i = 1; i <= terms; i++) {
    console.log(first);

    let next = first + second;
    first = second;
    second = next;
}
