// fullname: Thon Chhunleng  ( SW4 )
function getPayment() {
    var Payment = prompt("Please input your payment: ");
    var payment = document.getElementById("payment").value;
    //format payment => currency:$12,000.00
    var currency = Number(payment). toLocaleString("en-US", {
        style:"currency",
        currency: "USD", // USD,EUR,KHR
    })
    if (payment=== "" ){
        alert("please input payment!");
    }else{
        alert("your are get payment with :" + payment );
    }
}
