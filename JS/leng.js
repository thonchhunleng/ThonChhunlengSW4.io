function getPayment() {
    let userPayment = prompt("Please input your payment :");
    payment.style.border = "2px gray solid  "
    //Reset defaull border to white color
    

    if (userPayment<=0){
        alert("invvalid payment input");
        payment.style.border = "2px red solid  "
        return;
    }

    else if (isNaN(userPayment)){
        alert ("input payment only number!");
        payment.style.border = "2px red solid  "
        return;

    }

    var formatPayment = Number(userPayment).toLocaleString("de-DE",
        {
           style: "currency", currency: "USD" 
            });

    document.getElementById("payment").value = formatPayment;
    
}
function toggleIcon(){
    var inputpayment =document.getElementById("payment");
    var toggle=document.getElementById("toggle");
    if(inputpayment.type== "text"){
        inputpayment.type ="password";
        toggle.classList.remove("fa-eye")
        toggle.classList.add("fa-eye-slash")
        toggle.style.color="blue"
    }else {
        inputpayment.type="text";
        toggle.classList.remove("fa-eye-slash")
        toggle.classList.add("fa-eye")
        toggle.style.color="green"


    }

}

function actionbulton(){
    var container=document.getElementById("comtainer");
    var button= document.getElementById("btn-show");
    if (container.classList.toggle("show")){
        button.value = "CLOSE";
        button.style.backgroundColor = "red";
      }else
      {
        button.value = "OPEN";
        button.style.backgroundColor = "green";
      }

    


}