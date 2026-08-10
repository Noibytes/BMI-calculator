// ================================
// GET HTML ELEMENTS
// ================================

const age = document.getElementById("age");

const height = document.getElementById("height");
const heightRange = document.getElementById("heightRange");

const weight = document.getElementById("weight");
const weightRange = document.getElementById("weightRange");

const bmiValue = document.getElementById("bmiValue");
const bmiStatus = document.getElementById("bmiStatus");
const message = document.getElementById("message");

const maleBtn = document.getElementById("maleBtn");
const femaleBtn = document.getElementById("femaleBtn");


// ================================
// GENDER SELECTION
// ================================

maleBtn.addEventListener("click", function () {

    maleBtn.classList.add("active");

    femaleBtn.classList.remove("active");

});


femaleBtn.addEventListener("click", function () {

    femaleBtn.classList.add("active");

    maleBtn.classList.remove("active");

});


// ================================
// HEIGHT SLIDER
// ================================

heightRange.addEventListener("input", function () {

    height.value = heightRange.value;

});


// If height textbox changes
height.addEventListener("input", function () {

    heightRange.value = height.value;

});


// ================================
// WEIGHT SLIDER
// ================================

weightRange.addEventListener("input", function () {

    weight.value = weightRange.value;

});


// If weight textbox changes
weight.addEventListener("input", function () {

    weightRange.value = weight.value;

});


// ================================
// BMI CALCULATION
// ================================

function calculateBMI() {

    let ageValue = Number(age.value);

    let heightValue = Number(height.value);

    let weightValue = Number(weight.value);


    // Validate
    if (
        ageValue <= 0 ||
        heightValue <= 0 ||
        weightValue <= 0
    ) {

        alert("Please enter valid details.");

        return;
    }


    // Convert height cm to meters

    let heightMeter = heightValue / 100;


    // BMI formula

    let bmi =
        weightValue /
        (heightMeter * heightMeter);


    // Round BMI

    bmi = bmi.toFixed(1);


    // Display BMI

    bmiValue.textContent = bmi;


    // ============================
    // BMI CATEGORY
    // ============================

    if (bmi < 18.5) {

        bmiStatus.textContent = "Underweight 😟";

        bmiStatus.style.color = "#00c8ff";

        message.innerHTML = `
            <span>!</span>

            <p>
                Your BMI is below the normal range.
                <br>
                Consider maintaining a balanced diet.
            </p>
        `;

    }

    else if (bmi >= 18.5 && bmi <= 24.9) {

        bmiStatus.textContent = "Normal 😊";

        bmiStatus.style.color = "#00ff73";

        message.innerHTML = `
            <span>✓</span>

            <p>
                Great! You have a normal body weight.
                <br>
                Keep maintaining a healthy lifestyle.
            </p>
        `;

    }

    else if (bmi >= 25 && bmi <= 29.9) {

        bmiStatus.textContent = "Overweight ⚠️";

        bmiStatus.style.color = "#ffe000";

        message.innerHTML = `
            <span>!</span>

            <p>
                Your BMI is in the overweight range.
                <br>
                Regular exercise and a balanced diet may help.
            </p>
        `;

    }

    else {

        bmiStatus.textContent = "Obesity ⚠️";

        bmiStatus.style.color = "#ff405c";

        message.innerHTML = `
            <span>!</span>

            <p>
                Your BMI is in the obesity range.
                <br>
                Consider discussing your health with a professional.
            </p>
        `;
    }


    // Animation

    bmiValue.style.animation = "none";

    setTimeout(function () {

        bmiValue.style.animation =
            "circleAppear 0.6s ease";

    }, 10);
}