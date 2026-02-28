//Declear variable in Javascript
let studentid=1,age=21,payment =2000;
var studentname="chhunleng",gender ="Male";
subject ="Web Development II";
//format studentid =1 =>formatid=001
let format = studentid. toString().padStart(3, 0);
//format payment =1000 =>corrency: $1,000.00
let paymentformat = payment. toLocaleString("en-US",{
      style: "currency",
    currency: "USD",
}
  
)
//Output On console javascript
console.log("1. My Personal Studentid ",format);
console.log("2. My Full Name is  "+studentname);
console.log("3. The gender : ",gender);
console.log("4. I'm ",age,"year old");
console.log("5. I'm studying with subject :",subject);
console.log("6. I will booking payment with :",paymentformat);
