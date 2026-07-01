// javascript Assignment 9 to 11 chapter ;

// question number 1

// var city = prompt("Enter your city name:");

// if (city.toLowerCase() === "karachi") {
//     alert("Welcome to city of lights");
// }

// question number 2

// var gender = prompt("Enter your gender (Male/Female):");

// if (gender.toLowerCase() === "male") {
//     alert("Good Morning Sir");
// }

// if (gender.toLowerCase() === "female") {
//     alert("Good Morning Ma'am");
// }

// question number 3


// var signalColor = prompt("Enter the traffic signal color (Red, Yellow, Green):");

// if (signalColor.toLowerCase() === "red") {
//     alert("Must Stop");
// }

// if (signalColor.toLowerCase() === "yellow") {
//     alert("Ready to Move");
// }

// if (signalColor.toLowerCase() === "green") {
//     alert("Move Now");
// }


// question number 4


// var fuel = +prompt("Enter remaining fuel in your car (in litres):");

// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// }


// question number 5

// part (a)
// var a = 4;

// if (++a === 5) {
//     alert("given condition for variable a is true");
// }
// output

// given condition for variable a is true ;

// part (b)


// var b = 82;

// if (b++ === 83) {
//     alert("given condition for variable b is true");
// }

// output 

// No output (Alert will not be displayed)


// part (c)

// var c = 12;

// if (c++ === 13) {
//     alert("condition 1 is true");
// }

// if (c === 13) {
//     alert("condition 2 is true");
// }

// if (++c < 14) {
//     alert("condition 3 is true");
// }

// if (c === 14) {
//     alert("condition 4 is true");
// }


// output

// condition 2 is true
// condition 4 is true

// part (d)

// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;

// if (totalCost === laborCost + materialCost) {
//     alert("The cost equals");
// }

// output

// The cost equals;

// part (e)

// if (true) {
//     alert("True");
// }

// if (false) {
//     alert("False");
// }

output;

True

// part (f)

// if ("car" < "cat") {
//     alert("car is smaller than cat");
// }

// output

// car is smaller than cat;

// question number 6


// var totalMarks = +prompt("Enter Total Marks:");

// var subject1 = +prompt("Enter Marks of Subject 1:");
// var subject2 = +prompt("Enter Marks of Subject 2:");
// var subject3 = +prompt("Enter Marks of Subject 3:");

// var obtainedMarks = subject1 + subject2 + subject3;
// var percentage = (obtainedMarks / totalMarks) * 100;

// var grade;
// var remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// }
// else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// }
// else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// }
// else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1>");
// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + obtainedMarks + "<br>");
// document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks);

//  question number 7


// var secretNumber = 7;

// var guess = +prompt("Guess the secret number (1 to 10):");

// if (guess === secretNumber) {
//     alert("Bingo! Correct answer");
// }
// else if (guess + 1 === secretNumber) {
//     alert("Close enough to the correct answer");
// }

// question number 8

// var number = +prompt("Enter a number:");

// if (number % 3 === 0) {
//     alert("The number is divisible by 3");
// }

// question number 9

// var number = +prompt("Enter a number:");

// if (number % 2 === 0) {
//     alert("The number is Even");
// }
// else {
//     alert("The number is Odd");
// }

// question number 10

// var temperature = +prompt("Enter the temperature:");

// if (temperature > 40) {
//     alert("It is too hot outside.");
// }
// else if (temperature > 30) {
//     alert("The Weather today is Normal.");
// }
// else if (temperature > 20) {
//     alert("Today's Weather is cool.");
// }
// else if (temperature > 10) {
//     alert("OMG! Today's weather is so Cool.");
// }

// question number 11


// var num1 = +prompt("Enter first number:");
// var num2 = +prompt("Enter second number:");
// var operation = prompt("Enter operation (+, -, *, /, %):");

// if (operation === "+") {
//     alert("Result: " + (num1 + num2));
// }
// else if (operation === "-") {
//     alert("Result: " + (num1 - num2));
// }
// else if (operation === "*") {
//     alert("Result: " + (num1 * num2));
// }
// else if (operation === "/") {
//     alert("Result: " + (num1 / num2));
// }
// else if (operation === "%") {
//     alert("Result: " + (num1 % num2));
// }

// 12 to 13 Chapter

// question 1

// var input = prompt("Enter a character:");
// var ascii = input.charCodeAt(0);

// if (ascii >= 48 && ascii <= 57) {
//     alert("It is a number.");
// }
// else if (ascii >= 65 && ascii <= 90) {
//     alert("It is an uppercase letter.");
// }
// else if (ascii >= 97 && ascii <= 122) {
//     alert("It is a lowercase letter.");

// }


// question 2


// var num1 = +prompt("Enter first integer:");
// var num2 = +prompt("Enter second integer:");

// if (num1 > num2) {
//     alert(num1 + " is larger.");
// }
// else if (num2 > num1) {
//     alert(num2 + " is larger.");
// }
// else {
//     alert("Both integers are equal.");
// }


// question number 3


// var number = +prompt("Enter a number:");

// if (number > 0) {
//     alert("The number is Positive.");
// }
// else if (number < 0) {
//     alert("The number is Negative.");
// }
// else {
//     alert("The number is Zero.");
// }

// question number 4


// var character = prompt("Enter a character:");

// if (
//     character === "a" ||
//     character === "e" ||
//     character === "i" ||
//     character === "o" ||
//     character === "u" ||
//     character === "A" ||
//     character === "E" ||
//     character === "I" ||
//     character === "O" ||
//     character === "U"
// ) {
//     alert(true);
// }
// else {
//     alert(false);
// }


// question number 5


// var correctPassword = "admin123";
// var userPassword = prompt("Enter your password:");

// if (userPassword === "") {
//     alert("Please enter your password");
// }
// else if (userPassword === correctPassword) {
//     alert("Correct! The password you entered matches the original password");
// }
// else {
//     alert("Incorrect password");
// }


// question number 6


// var greeting;
// var hour = 13;

// if (hour < 18) {
//     greeting = "Good day";
// }
// else {
//     greeting = "Good evening";
// }

// alert(greeting);


// question number 7

// var time = +prompt("Enter time in 24-hour format:");

// if (time >= 0 && time < 1200) {
//     alert("Good Morning!");
// }
// else if (time >= 1200 && time < 1700) {
//     alert("Good Afternoon!");
// }
// else if (time >= 1700 && time < 2100) {
//     alert("Good Evening!");
// }
// else if (time >= 2100 && time <= 2359) {
//     alert("Good Night!");
// }