function getpayment(event) {
    event.preventDefault();

    var Inputpayment = document.getElementById('Payment');
    
    var payment = prompt("Please input payment");

    
    var currency = Number(payment).toLocaleString("en-US", {
        style: "currency",
        currency: "USD"
    });
    var noDollar = currency.replace("$", "");

    var addcurrency = noDollar + "$";

    
    Inputpayment.value = addcurrency;

    alert("Your payment is : " + addcurrency);
}
function getpayment() {***

}
function toggleicon() {
    var Inputpayment = document.getElementById("payment");
    var toggle = document.getElementById("toggle");
}