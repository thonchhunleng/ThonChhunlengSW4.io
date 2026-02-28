var btncalculate = document.getElementById("calculate-btn");
var salaryInput = document.getElementById("salary");
var commissionInput = document.getElementById("commission");
var spanTotal = document.getElementById("total");
var toggle_1=document.getElementById("toggle_1");
var toggle_2=document.getElementById("toggle_2");

// format Currency USD dollar
var USDdollar = new Intl.NumberFormat("en-us",{
    style: "currency",
    currency: "USD",
});

// Create function calculate_salary
function calculate_salary (){
    var salary= salaryInput.value;
    var commission=commissionInput.value;
    var total_salary = salary * (1 + commission / 100);
    spanTotal.innerText=USDdollar.format(total_salary);
}
// Creat function changeIcon
function changeIcon(){
    if(salaryInput.type=="number"){
        salaryInput.type="password";
        toggle_1.classList.remove("fa-dollar-sign");
        toggle_1.classList.add("fa-eye-slash");
        toggle_1.style.color = "black";
        spanTotal.style.display="none";
       
        commissionInput.type="password";
        toggle_2.classList.remove("fa-percent");
        toggle_2.classList.add("fa-check");
        toggle_2.style.color="black";
    }else{
        salaryInput.type = "number";
        toggle_1.classList.remove("fa-eye-slash");
        toggle_1.classList.add("fa-dollar-sign");
        toggle_1.style.color = "green";
        spanTotal.style.display="inline";

         commissionInput.type="number";
        toggle_2.classList.remove("fa-check");
        toggle_2.classList.add("fa-percent");
        toggle_2.style.color = "green";
    }
    
}

// Create event or action on button get id
btncalculate.addEventListener("click",calculate_salary);

// Create event or action on icon 
toggle_1.addEventListener("click",changeIcon);
toggle_2.addEventListener("click",changeIcon2);
