const ugisInput = document.getElementById("ugis");
const svorisInput = document.getElementById("svoris");
const mygtukas = document.getElementById("skaiciuoti");
const rezultatas = document.getElementById("rezultatas");

mygtukas.addEventListener("click", function () {
  const ugisCm = ugisInput.value;
  const svorisKg = svorisInput.value;

  if (!ugisCm || !svorisKg) {
    rezultatas.textContent = `Prasome ivesti ugi ir svori!`;
    rezultatas.style.backgroundColor = "red";
    // iseina is funkcijos ir toliau nebeskaito
    return;
  }

  const ugisM = ugisCm / 100;
  const bmi = (svorisKg / (ugisM * ugisM)).toFixed(1);

  if (bmi < 18.5) {
    rezultatas.textContent = `Jusu BMI: ${bmi} (Sveriate per mazai)`;
    rezultatas.style.backgroundColor = "yellow";
  } else if (bmi < 25) {
    rezultatas.textContent = `Jusu BMI: ${bmi} (Normalus svoris)`;
    rezultatas.style.backgroundColor = "green";
  } else if (bmi < 30) {
    rezultatas.textContent = `Jusu BMI: ${bmi} (Antsvoris)`;
    rezultatas.style.backgroundColor = "purple";
  } else {
    rezultatas.textContent = `Jusu BMI: ${bmi} (Nutukimas)`;
    rezultatas.style.backgroundColor = "red";
  }
});
