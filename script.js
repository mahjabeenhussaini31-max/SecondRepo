const weight = document.getElementById("weight");
const height = document.getElementById("height");
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const num3 = document.getElementById("num3");
const BMIBtn = document.getElementById("BMIBtn");
const averageBtn = document.getElementById("averageBtn");
const output = document.getElementById("output");

function BMI (event) {
    event.preventDefault();
    let BMI = Number(weight.value) / (Number(height.value) * Number(height.value));
    if (BMI>30) {
       output.innerHTML = "BMI:"+ BMI + "<br> obisity";
    } else if (BMI>20 && BMI<30) {
       output.innerHTML = "BMI:" + BMI +"<br> Overweight";
    } else {
        output.innerHTML = "BMI:" + BMI +"<br> Healthy";
    }

}
BMIBtn.addEventListener("click", BMI);

function Average (event) { 
    event.preventDefault();
    let Average = (Number(num1.value) + Number(num2.value) + Number(num3.value)) / 3;
    output.innerHTML = "Average:"+ Average;
}
averageBtn.addEventListener("click", Average);

