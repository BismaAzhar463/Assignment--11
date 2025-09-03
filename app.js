function calculateBMI() {
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);
  const resultDiv = document.getElementById('result');

  // Check inputs first
  if (!weight || !height || weight <= 0 || height <= 0) {
    resultDiv.innerHTML = "Please enter valid values.";
    resultDiv.style.color = "red";
    return;
  }

  // BMI formula
  const bmi = (weight / (height * height)).toFixed(2);
  let category = "";
  let color = "";

  if (bmi < 18.5) {
    category = "Underweight";
    color = "blue";
  } else if (bmi < 25) {
    category = "Normal weight";
    color = "green";
  } else if (bmi < 30) {
    category = "Overweight";
    color = "orange";
  } else {
    category = "Obese";
    color = "red";
  }

  // Show result
  resultDiv.innerHTML = `Your BMI is <strong>${bmi}</strong> (${category})`;
  resultDiv.style.color = color;
}
