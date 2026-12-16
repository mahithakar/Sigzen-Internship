
// JavaScript Date and Time

console.log("===== 1. CURRENT DATE AND TIME =====");

let currentDate = new Date();

console.log("Current Date and Time:", currentDate);
console.log("Current Year:", currentDate.getFullYear());
console.log("Current Month:", currentDate.getMonth() + 1);
console.log("Current Date:", currentDate.getDate());
console.log("Current Day:", currentDate.getDay());


console.log("\n===== 2. CURRENT TIME =====");

console.log("Hours:", currentDate.getHours());
console.log("Minutes:", currentDate.getMinutes());
console.log("Seconds:", currentDate.getSeconds());


console.log("\n===== 3. CREATING A CUSTOM DATE =====");

let customDate = new Date(2026, 11, 16);

console.log("Custom Date:", customDate);
console.log("Year:", customDate.getFullYear());
console.log("Month:", customDate.getMonth() + 1);
console.log("Date:", customDate.getDate());


console.log("\n===== 4. SETTING DATE AND TIME =====");

let meetingDate = new Date();

meetingDate.setFullYear(2027);
meetingDate.setMonth(5);
meetingDate.setDate(15);

console.log("Updated Meeting Date:", meetingDate);


console.log("\n===== 5. DATE FORMATTING =====");

let formattedDate = currentDate.toLocaleDateString("en-IN");
let formattedTime = currentDate.toLocaleTimeString("en-IN");

console.log("Formatted Date:", formattedDate);
console.log("Formatted Time:", formattedTime);


console.log("\n===== 6. DATE TO STRING =====");

console.log("Date String:", currentDate.toDateString());
console.log("Time String:", currentDate.toTimeString());
console.log("ISO Format:", currentDate.toISOString());


console.log("\n===== 7. TIMESTAMP =====");

console.log("Timestamp:", currentDate.getTime());


console.log("\n===== 8. COMPARING TWO DATES =====");

let date1 = new Date("2026-12-16");
let date2 = new Date("2026-12-20");

if (date1 < date2) {
    console.log("Date 1 is earlier than Date 2");
} else {
    console.log("Date 1 is later than or equal to Date 2");
}
