btnEl = document.querySelector(".btn");
weightEl = document.getElementById("weight");
heightEl = document.getElementById("height");
bmiResultEl = document.getElementById("bmiResult");
messageEl = document.querySelector(".message");
btnEl.addEventListener("click", () => {
    calculateBMI();
})


function calculateBMI() {
    const weight = weightEl.value;
    const height = heightEl.value; 
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    bmiResultEl.value = bmi.toFixed(4);
    bmiResultEl.innerText = bmi.toFixed(4);
    if (bmi < 18.5) {
        messageEl.innerText = "You are underweight";
    }   else if (bmi >= 18.5 && bmi < 25) { 
        messageEl.innerText = "You are normal weight";
    }   else if (bmi >= 25 && bmi < 30) {
        messageEl.innerText = "You are overweight";
    }   else {
        messageEl.innerText = "You are obese";
    }       
    if (height < 150 || weight < 50) {
        bmiResultEl.value = 0;
        messageEl.innerText = "Please enter valid height and weight values.(Height must be at least 150 cm and weight must be at least 50 kg.)";
    }
}
