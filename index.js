// ==================== Chapter 21 to 25: STRING METHODS ====================

// ===== Task 1: Greet the user using his full name =====
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
alert("Hello, " + fullName + "! Welcome!");

// ===== Task 2: Favorite mobile model length =====
var mobileModel = prompt("Enter your favorite mobile phone model:");
var lengthOfInput = mobileModel.length;
document.writeln("Your favorite mobile phone model is: " + mobileModel + "<br>");
document.writeln("Length of your input is: " + lengthOfInput + "<br>");

// ===== Task 3: Index of "n" in "Pakistani" =====
var word = "Pakistani";
var index = word.indexOf("n");
document.writeln("String: " + word + "<br>");
document.writeln("Index of 'n': " + index + "<br>");

// ===== Task 4: Last index of "l" in "Hello World" =====
var text = "Hello World";
var lastIndex = text.lastIndexOf("l");
document.writeln("String: " + text + "<br>");
document.writeln("Last index of 'l': " + lastIndex + "<br>");

// ===== Task 5: Character at index 3 in "Pakistani" =====
var character = word.charAt(3);
document.writeln("Character at index 3: " + character + "<br>");

// ===== Task 6: Repeat Task 1 using concat() =====
var fullNameConcat = firstName.concat(" ", lastName);
alert("Hello, " + fullNameConcat + "! Welcome!");

// ===== Task 7: Replace "Hyder" with "Islam" =====
var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
document.writeln("City: " + city + "<br>");
document.writeln("After replacement: " + newCity + "<br>");

// ===== Task 8: Replace all "and" with "&" =====
var message = "Ali and Sami are best friends. They play cricket and football together.";
var newMessage = message.replaceAll("and", "&");
document.writeln("Original Message: " + message + "<br>");
document.writeln("After Replacement: " + newMessage + "<br>");

// ===== Task 9: Convert string "472" to number =====
var strValue = "472";
var numValue = Number(strValue);
document.writeln("Value: " + strValue + " (Type: " + typeof strValue + ")<br>");
document.writeln("Value: " + numValue + " (Type: " + typeof numValue + ")<br>");

// ===== Task 10: Convert input to uppercase =====
var userInput = prompt("Enter any text:");
var upperCaseInput = userInput.toUpperCase();
document.writeln("User Input: " + userInput + "<br>");
document.writeln("Upper Case: " + upperCaseInput + "<br>");

// ===== Task 11: Convert input to title case =====
var words = userInput.toLowerCase().split(" ");
for (var i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
}
var titleCaseInput = words.join(" ");
document.writeln("Title Case: " + titleCaseInput + "<br>");

// ===== Task 12: Convert number 35.36 to string and remove dot =====
var num = 35.36;
var str = num.toString();
var result = str.replace(".", "");
document.writeln("Number: " + num + "<br>");
document.writeln("Result: " + result + "<br>");

// ===== Task 13: Username validation =====
var username = prompt("Enter your username:");
for (var i = 0; i < username.length; i++) {
    var charCode = username.charCodeAt(i);
    if (charCode === 64 || charCode === 46 || charCode === 44 || charCode === 33) {
        alert("Please enter a valid username (no @ . , ! allowed).");
        break;
    }
}
document.writeln("Your username is: " + username + "<br>");

// ===== Task 14: Search in bakery array (case-insensitive) =====
var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
var userOrder = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
if (bakeryItems.indexOf(userOrder) !== -1) {
    alert(userOrder + " is available at index " + bakeryItems.indexOf(userOrder) + " in our bakery.");
} else {
    alert("We are sorry, " + userOrder + " is not available in our bakery.");
}

// ===== Task 15: Password validation =====
var password = prompt("Enter your password:");
function isValidPassword(pass) {
    if (pass.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false;
    }
    if (!isNaN(pass.charAt(0))) {
        alert("Password cannot start with a number.");
        return false;
    }
    var hasLetter = false;
    var hasNumber = false;
    for (var i = 0; i < pass.length; i++) {
        var charCode = pass.charCodeAt(i);
        if ((charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122)) hasLetter = true;
        if (charCode >= 48 && charCode <= 57) hasNumber = true;
    }
    if (!hasLetter || !hasNumber) {
        alert("Password must contain both alphabets and numbers.");
        return false;
    }
    return true;
}
if (isValidPassword(password)) {
    alert("Password is valid: " + password);
} else {
    alert("Please enter a valid password.");
}

// ===== Task 16: Convert "University of Karachi" to array =====
var university = "University of Karachi";
var arr = university.split("");
for (var i = 0; i < arr.length; i++) {
    document.writeln(arr[i] + "<br>");
}

// ===== Task 17: Display last character of input =====
var userInput2 = prompt("Enter something:");
document.writeln("Last character: " + userInput2.charAt(userInput2.length - 1) + "<br>");

// ===== Task 18: Count occurrences of "the" =====
var str18 = "The quick brown fox jumps over the lazy dog";
var countThe = str18.toLowerCase().split(" ").filter(word => word === "the").length;
document.writeln("There are " + countThe + " occurrence(s) of word 'the'.<br>");

// ==================== Chapter 26 to 30: MATH METHODS ====================

// ===== Task 1: Positive integer rounding =====
var num1 = +prompt("Enter a positive integer:");
document.writeln("Number: " + num1 + "<br>");
document.writeln("Round off value: " + Math.round(num1) + "<br>");
document.writeln("Floor value: " + Math.floor(num1) + "<br>");
document.writeln("Ceil value: " + Math.ceil(num1) + "<br>");

// ===== Task 2: Negative floating number rounding =====
var num2 = +prompt("Enter a negative floating point number:");
document.writeln("Number: " + num2 + "<br>");
document.writeln("Round off value: " + Math.round(num2) + "<br>");
document.writeln("Floor value: " + Math.floor(num2) + "<br>");
document.writeln("Ceil value: " + Math.ceil(num2) + "<br>");

// ===== Task 3: Absolute value =====
var num3 = +prompt("Enter a number:");
document.writeln("The absolute value of " + num3 + " is " + Math.abs(num3) + "<br>");

// ===== Task 4: Dice simulation =====
var dice = Math.floor(Math.random() * 6) + 1;
document.writeln("Random dice value: " + dice + "<br>");

// ===== Task 5: Coin toss =====
var toss = Math.floor(Math.random() * 2);
document.writeln("Random coin value: " + (toss === 0 ? "Heads" : "Tails") + "<br>");

// ===== Task 6: Random number 1-100 =====
var randomNum = Math.floor(Math.random() * 100) + 1;
document.writeln("Random number between 1 and 100: " + randomNum + "<br>");

// ===== Task 7: Weight input =====
var weightInput = prompt("Enter your weight:");
var weight = parseFloat(weightInput);
document.writeln("Your weight is: " + weight + " kilograms<br>");

// ===== Task 8: Secret number guessing =====
var secretNumber = Math.floor(Math.random() * 10) + 1;
var userGuess = parseInt(prompt("Guess a number between 1 and 10:"));
document.writeln(userGuess === secretNumber ? 
    "Congratulations! You guessed the secret number " + secretNumber + " correctly!" :
    "Sorry, the secret number was " + secretNumber + ". Try again!");

// ==================== Chapter 31 to 34: DATE METHODS ====================

// ===== Task 1: Display current date & time =====
var currentDate = new Date();
document.writeln("Current Date and Time: " + currentDate + "<br>");

// ===== Task 2: Alert current month =====
var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
alert("Current Month: " + months[currentDate.getMonth()]);

// ===== Task 3: First 3 letters of current day =====
var days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
alert("Today is " + days[currentDate.getDay()].slice(0,3));

// ===== Task 4: Fun day check =====
document.writeln((currentDate.getDay() === 0 || currentDate.getDay() === 6) ? 
    "It's Fun day<br>" : "It's a working day<br>");

// ===== Task 5: First or last 15 days of month =====
document.writeln(currentDate.getDate() < 16 ? 
    "First fifteen days of the month<br>" : "Last days of the month<br>");

// ===== Task 6: Minutes since Jan 1, 1970 =====
var minutesSince1970 = currentDate.getTime() / (1000*60);
document.writeln("Minutes since midnight, Jan 1, 1970: " + minutesSince1970 + "<br>");

// ===== Task 7: AM or PM =====
document.writeln(currentDate.getHours() < 12 ? "It's AM<br>" : "It's PM<br>");

// ===== Task 8: Last day of 2020 =====
var laterDate = new Date(2020,11,31);
document.writeln("Later Date: " + laterDate + "<br>");

// ===== Task 9: Days passed since Ramadan 2015 =====
var ramadanStart = new Date("June 18, 2015");
var diffDays = Math.floor((currentDate - ramadanStart)/(1000*60*60*24));
alert(diffDays + " days have passed since 1st Ramadan, 2015");

// ===== Task 10: Seconds elapsed since Jan 1, 2015 =====
var beginning2015 = new Date("Jan 1, 2015");
var secondsElapsed = Math.floor((currentDate - beginning2015)/1000);
document.writeln("Seconds elapsed between beginning of 2015 and now: " + secondsElapsed + "<br>");

// ===== Task 11: Date 1 hour ahead =====
var futureDate = new Date(currentDate);
futureDate.setHours(futureDate.getHours() + 1);
document.writeln("Updated Date & Time (1 hour ahead): " + futureDate + "<br>");

// ===== Task 12: Date 100 years back =====
var pastDate = new Date();
pastDate.setFullYear(pastDate.getFullYear() - 100);
alert("Date 100 years back: " + pastDate);

// ===== Task 13: Calculate birth year =====
var age = parseInt(prompt("Enter your age:"));
var birthYear = currentDate.getFullYear() - age;
document.writeln("Your age is: " + age + "<br>");
document.writeln("Your birth year is: " + birthYear + "<br>");

// ===== Task 14: K-Electric Bill =====
var customerName = prompt("Enter Customer Name:");
var currentMonthName = months[currentDate.getMonth()];
var numberOfUnits = parseFloat(prompt("Enter number of units consumed:"));
var chargesPerUnit = parseFloat(prompt("Enter charges per unit:"));
var latePaymentSurcharge = parseFloat(prompt("Enter late payment surcharge:"));
var netAmount = (numberOfUnits * chargesPerUnit).toFixed(2);
var grossAmount = (parseFloat(netAmount) + latePaymentSurcharge).toFixed(2);
document.writeln("<h2>K-Electric Bill</h2>");
document.writeln("Customer Name: <b>" + customerName + "</b><br>");
document.writeln("Month: <b>" + currentMonthName + "</b><br>");
document.writeln("Number of Units: <b>" + numberOfUnits + "</b><br>");
document.writeln("Charges per Unit: <b>Rs " + chargesPerUnit.toFixed(2) + "</b><br>");
document.writeln("Net Amount Payable (within Due Date): <b>Rs " + netAmount + "</b><br>");
document.writeln("Late Payment Surcharge: <b>Rs " + latePaymentSurcharge.toFixed(2) + "</b><br>");
document.writeln("Gross Amount Payable (after Due Date): <b>Rs " + grossAmount + "</b><br>");

