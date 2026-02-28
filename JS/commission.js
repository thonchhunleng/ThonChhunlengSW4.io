var btncalculate = document .getElementById("calculate-btn");
var salaryinput = document .getElementById ("salary");
var commissioninput = document .getElementById ("commission");
var spantotal = document .getElementById ("total");

//format currency  USDdolar
var USDdolar = new Intl.NumberFormat ("en-us",{
    style: "currency",
    currency: "USD",
});

// create function calculatesalary
function calculate_salary(){
    var salary= salaryinput.value;
    var commission = commissioninput.value;
    var totalsalary = salary * (1 + commission / 100);
    spantotal.innerText= USDdolar.format(totalsalary);
}

function changeIcon(){
    if(salaryInput.type == "number") {
        salaryInput.type = "password";
        toggle.classList.remove("fa-dollar-sign");
        toggle.classList.add("fa-money-bill");
        toggle.style.color = "blue";
        spanTotal.style.display = 'none';
    } else {
        salaryInput.type = "number";
        toggle.classList.remove("fa-money-bill");
        toggle.classList.add("fa-dollar-sign");
        toggle.style.color ="green";
        spanTotal.style.display = 'inline';
    }
}
// create event or action on button  get id
btncalculate.addEventListener("click", calculate_salary);
