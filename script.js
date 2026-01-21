var ch = prompt("Enter a character:");

var ascii = ch.charCodeAt(0);

if (ascii >= 48 && ascii <= 57) {
    alert("It is a Number");;
    
}
else if (ascii >= 65 && ascii <= 90) {
    alert("It is an Uppercase Letter");
    
}
else if (ascii >= 97 && ascii <= 122) {
    alert("It is a Lowercase Letter");

}
else {
    alert("It is neither a number nor a letter");
}
console.log(ch);
console.log(ascii);

var num1 = (prompt("Enter first number:"));
var num2 = (prompt("Enter second number:"));

if (num1 > num2){
    alert("The larger number is: " + num1);
}
else if (num2 > num1) {
    alert("The larger number is: " + num2);
}
else {
    alert("Both numbers are equal");
}

console.log(num1 > num2);


var num = (prompt("Enter a number:"));

if (num > 0) {
    alert("The number is Positive");
}
else if (num < 0) {
    alert("The number is Negative");
}
else {
    alert("The number is Zero");
}

console.log(num);

var check = prompt("Enter a character:");

ch = check.toLowerCase();

if (check === 'a' || check === 'e' || check === 'i' || check === 'o' || check === 'u') {
    alert(true);
}
else {
    alert(false);
}

const correctPassword = "MySecretPassword123";


let userPassword = prompt("Enter your password:");

if (userPassword === null || userPassword.trim() === "") {
    alert("Please enter your password");
}

else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
}
else {
    alert("Incorrect password");
}

var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "**Good day**";
} 
else {
    greeting = "Good evening";
}

console.log(greeting); y

function formatTime(hour24) {
  
    if (isNaN(hour24) || hour24 < 0 || hour24 > 2359) {
        return "**Invalid time input**";
    }

    let hours = Math.floor(hour24 / 100);
    let minutes = hour24 % 100;
    let ampm = "AM";

    if (hours >= 12) {
        ampm = "PM";
        if (hours > 12) {
            hours -= 12;
        }
    }
    if (hours === 0) {
        hours = 12; 
    }

    let formattedMinutes = minutes < 10 ? '0' + minutes : minutes;

    return `${hours}:${formattedMinutes} **${ampm}**`;
}

let userInput = parseInt(prompt("Enter time in 24-hour format (e.g., 1900):"));
let displayTime = formatTime(userInput);

console.log(`The time ${userInput} is: ${displayTime}`);


const totalMarks = 500;

let studentNames = ["Michael", "John", "Tony"];

let studentScores = [320, 230, 480];

for (let i = 0; i < studentNames.length; i++) {
    let name = studentNames[i];
    let score = studentScores[i];
}
    let percentage = (score / totalMarks) * 100;
    
    console.log(`Score of ${name} is ${score}. Percentage: **${percentage}%**`);



    