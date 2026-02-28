var studentid = prompt("1. Enter your Student ID: ");
var studentname = prompt("2. Enter your Full Name: ");
var gender = prompt("3. Enter your Gender: ");
var subject = prompt("4. Enter your Subject: ");
var payment = prompt("5. Enter your Payment: ");





// Format StudentId
var formatid = studentid.toString().padStart(3, "0");
// Format Payment 
var currency=new Intl.NumberFormat("en-us",{
    style : "currency",
    currency :"USD"
});






// 1.Output result on console HTML
console.log("1. My personal ID is: " + formatid);
console.log("2. My Full Name is: " + studentname);
console.log("3. My Gender is: " + gender);
console.log("4. My Subject is: " + subject);
console.log("5. My payment is: " + currency.format(payment)
);





// 2.Output Result on HTML FORM
document.writeln("1. My personal ID is: " + formatid + "<br>");
document.writeln("2. My Full Name is: " + studentname + "<br>");
document.writeln("3. My Gender is: " + gender + "<br>");
document.writeln("4. My Subject is: " + subject + "<br>");
document.writeln("5. My payment is: " + currency.format(payment) + "<br>");

// 3.Output Result on alert message
alert(
"1. My Personal Student ID: " + formatid +
"\n2. My Full Name is: " + studentname +
"\n3. The Gender: " + gender +
"\n4. I'm Studying with Subject: " + subject +
"\n5. I'm Booking Payment With: " +currency.format(payment)
);
