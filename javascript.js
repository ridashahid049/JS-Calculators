
// Arithmetic Operators

// 1️⃣ Total price of items in cart
let item1Price = 10;
let item2Price = 20;
let item3Price = 30;
let totalPrice = item1Price + item2Price + item3Price;
console.log("Total Cart Price:", totalPrice);

// 2️⃣ Discounted price (10% coupon)
let price = 1000;
let discount = price * 0.10;

let finalPrice = price - discount;

console.log("Final Price After Discount:", finalPrice);

// 3️⃣ Bill with 18% tax
let bill = 2000;
let tax = bill * 0.18;

let totalBill = bill + tax;

console.log("Total Bill With Tax:", totalBill);

// 4️⃣ BMI Calculator


let weight = 70; // kg
let height = 1.75; // meters

let bmi = weight / (height * height);

console.log("Your BMI:", bmi);

// 5️⃣ Monthly salary after tax
 salary = 50000;
 tax = salary * 0.05;

 finalSalary = salary - tax;

console.log("Salary After Tax:", finalSalary);

// 6️⃣ Average rating from 5 users
let r1 = 4;
let r2 = 5;
let r3 = 3;
let r4 = 4;
let r5 = 5;

let average = (r1 + r2 + r3 + r4 + r5) / 5;

console.log("Average Rating:", average);

// 7️⃣ Delivery charge calculator

let orderAmount = 1500;
let deliveryCharge;

if (orderAmount >= 1000) {
  deliveryCharge = 0;
} else {
  deliveryCharge = 200;
}

console.log("Delivery Charge:", deliveryCharge);

// 8️⃣ Simple Interest Calculator

// Formula:

// Simple Interest = (P × R × T) / 100

let P = 10000;
let R = 5;
let T = 2;

let SI = (P * R * T) / 100;

console.log("Simple Interest:", SI);

// 9️⃣ Remaining balance after withdrawal
let balance = 10000;
let withdraw = 2500;

let remaining = balance - withdraw;

console.log("Remaining Balance:", remaining);

// 🔟 Minutes to hours converter
let minutes = 130;

let hours = minutes / 60;
let remainingMinutes = minutes % 60;

console.log("Hours:", hours);
console.log("Minutes:", remainingMinutes);

// If-Else Statements

// 1️⃣ Login System (Username & Password Check)
let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
  console.log("Login Successful");
} else {
  console.log("Invalid Username or Password");
}
// 2️⃣ Age Restriction System (Under 18 Block)
let age = 16;

if (age >= 18) {
  console.log("Access Granted");
} else {
  console.log("Access Denied - You must be 18+");
}
// 3️⃣ Online Store Discount System
 orderAmount = 220;
 discount;

if (orderAmount > 200) {
  discount = 20;
} else if (orderAmount > 100) {
  discount = 10;
} else {
  discount = 0;
}

console.log("Discount:", discount + "%");

// 4️⃣ Student Grade System
let marks = 75;
let grade;

if (marks >= 80) {
  grade = "A";
} else if (marks >= 60) {
  grade = "B";
} else if (marks >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}

console.log("Grade:", grade);

// 5️⃣ Weather Advisory System
let weather = "rainy";

if (weather === "hot") {
  console.log("It's very hot. Drink more water.");
} 
else if (weather === "cold") {
  console.log("It's cold. Wear warm clothes.");
} 
else if (weather === "rainy") {
  console.log("Take an umbrella.");
} 
else {
  console.log("Weather is normal.");
}

// ✅ Beginner Tip

// If-Else ka simple formula:

// if (condition) {
//   code
// } else {
//   code
// }

// Matlab:

// Agar condition true ho
// ➡ pehla code chalega

// Agar false ho
// ➡ else wala code chalega