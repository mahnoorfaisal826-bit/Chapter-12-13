//chapter 12-13

// Q2
var num1 = +prompt("Enter first integer:");
var num2 = +prompt("Enter second integer:");
if (num1 > num2) {
    alert(num1 + " is larger");
}
else if (num2 > num1) {
    alert(num2 + " is larger");
}
else {
    alert("Both integers are equal");
}

// Q3
var num = +prompt("Enter a number:");
if (num > 0) {
    alert("Number is Positive");
}
else if (num < 0) {
    alert("Number is Negative");
}
else {
    alert("Number is Zero");
}


// Q6
var greeting;
var hour = 13;
if (hour < 18) {
    greeting = "Good day";
}
else {
    greeting = "Good evening";
}
alert(greeting);
