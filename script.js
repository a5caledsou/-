function calcBMI() {
  let h = document.getElementById("height").value / 100;
  let w = document.getElementById("weight").value;

  let bmi = w / (h * h);

  let result = "";

  if (bmi < 18.5) {
    result = "Underweight";
  } else if (bmi < 25) {
    result = "Normal";
  } else if (bmi < 30) {
    result = "Overweight";
  } else {
    result = "Obese";
  }

  document.getElementById("result").innerText =
    "BMI: " + bmi.toFixed(2) + " (" + result + ")";
}