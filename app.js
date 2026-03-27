// Chapter#21 to 25// Q1
document.writeln("<h2>Question 1</h2>");
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
alert("Hello, " + fullName + "!");
document.writeln("<hr>");

// Q2
document.writeln("<h2>Question 2</h2>");
var mobileModel = prompt("Enter your favorite mobile phone model:");
document.writeln("My favorite phone is: " + mobileModel + "<br>");
document.writeln("Length of string: " + mobileModel.length);
document.writeln("<hr>");

// Q3
document.writeln("<h2>Question 3</h2>");
var word3 = "Pakistani";
var index3 = word3.indexOf("n");
document.writeln("String: " + word3 + "<br>");
document.writeln("Index of 'n': " + index3);
document.writeln("<hr>");

// Q4
document.writeln("<h2>Question 4</h2>");
var word4 = "Hello World";
var lastIndex4 = word4.lastIndexOf("l");
document.writeln("String: " + word4 + "<br>");
document.writeln("Last index of 'l': " + lastIndex4);
document.writeln("<hr>");

// Q5
document.writeln("<h2>Question 5</h2>");
var word5 = "Pakistani";
var char5 = word5.charAt(3);
document.writeln("String: " + word5 + "<br>");
document.writeln("Character at index 3: " + char5);
document.writeln("<hr>");

// Q6
document.writeln("<h2>Question 6</h2>");
var fName6 = prompt("Enter first name:");
var lName6 = prompt("Enter last name:");
var fullName6 = fName6.concat(" ", lName6);
document.writeln("Full Name: " + fullName6);
document.writeln("<hr>");

// Q7
document.writeln("<h2>Question 7</h2>");
var city7 = "Hyderabad";
var replacement7 = city7.replace("Hyder", "Islam");
document.writeln("City: " + city7 + "<br>");
document.writeln("After replacement: " + replacement7);
document.writeln("<hr>");

// Q8
document.writeln("<h2>Question 8</h2>");
var message8 = "Ali and Sami are best friends. They play cricket and football together.";
var newMessage8 = message8.replace(/and/g, "&");
document.writeln("After replacement: " + newMessage8);
document.writeln("<hr>");

// Q9
document.writeln("<h2>Question 9</h2>");
var str9 = "472";
var num9 = Number(str9);
document.writeln("Value: " + str9 + "<br>Type: " + typeof(str9) + "<br>");
document.writeln("Value: " + num9 + "<br>Type: " + typeof(num9));
document.writeln("<hr>");

// Q10
document.writeln("<h2>Question 10</h2>");
var input10 = prompt("Enter text:");
document.writeln("User input: " + input10 + "<br>");
document.writeln("Upper case: " + input10.toUpperCase());
document.writeln("<hr>");

// Q11
document.writeln("<h2>Question 11</h2>");
var input11 = prompt("Enter text:");
var titleCase11 = input11.charAt(0).toUpperCase() + input11.slice(1).toLowerCase();
document.writeln("User input: " + input11 + "<br>");
document.writeln("Title case: " + titleCase11);
document.writeln("<hr>");

// Q12
document.writeln("<h2>Question 12</h2>");
var num12 = 35.36;
var str12 = num12.toString().replace(".", "");
document.writeln("Number: " + num12 + "<br>");
document.writeln("Result: " + str12);
document.writeln("<hr>");

// Q13
document.writeln("<h2>Question 13</h2>");
var username13 = prompt("Enter username:");
var isValid13 = true;
for (var i = 0; i < username13.length; i++) {
    var charCode = username13.charCodeAt(i);
    if (charCode === 33 || charCode === 44 || charCode === 46 || charCode === 64) {
        isValid13 = false;
        break;
    }
}
if (!isValid13) {
    alert("Please enter a valid username");
} else {
    document.writeln("Username: " + username13);
}
document.writeln("<hr>");

// Q14
document.writeln("<h2>Question 14</h2>");
var A14 = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput14 = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
var index14 = A14.indexOf(userInput14);
if (index14 !== -1) {
    document.writeln(userInput14 + " is <b>available</b> at index " + index14 + " in our bakery");
} else {
    document.writeln("We are sorry. " + userInput14 + " is <b>not available</b> in our bakery");
}
document.writeln("<hr>");

// Q15
document.writeln("<h2>Question 15</h2>");
var pass15 = prompt("Enter password:");
var hasAlpha15 = /[a-zA-Z]/.test(pass15);
var hasNum15 = /[0-9]/.test(pass15);
var startsWithNum15 = /^[0-9]/.test(pass15);
if (pass15.length < 6 || startsWithNum15 || !hasAlpha15 || !hasNum15) {
    document.writeln("Invalid Password! Please enter a valid password.");
} else {
    document.writeln("Password is valid.");
}
document.writeln("<hr>");

// Q16
document.writeln("<h2>Question 16</h2>");
var university16 = "University of Karachi";
var arr16 = university16.split("");
for (var j = 0; j < arr16.length; j++) {
    document.writeln(arr16[j] + "<br>");
}
document.writeln("<hr>");

// Q17
document.writeln("<h2>Question 17</h2>");
var input17 = prompt("Enter text:");
var lastChar17 = input17.charAt(input17.length - 1);
document.writeln("User input: " + input17 + "<br>");
document.writeln("Last character of input: " + lastChar17);
document.writeln("<hr>");

// Q18
document.writeln("<h2>Question 18</h2>");
var text18 = "The quick brown fox jumps over the lazy dog";
var count18 = (text18.toLowerCase().match(/the/g) || []).length;
document.writeln("Text: " + text18 + "<br>");
document.writeln("There are " + count18 + " occurrence(s) of word 'the'");