// js/cruise-ui.js
document.addEventListener("DOMContentLoaded", () => {
  const computeBtn = document.getElementById("compute-cruise-btn");
  if (!computeBtn) return;

  computeBtn.addEventListener("click", () => {
    const alt = document.getElementById("cruise-alt").value;
    const rpm = document.getElementById("cruise-rpm").value;
    const mp = document.getElementById("cruise-mp").value;

    const results = N3840N.CruiseCalculator.calculate(alt, rpm, mp);

    document.getElementById("out-kias").textContent = results.KTS;
    document.getElementById("out-mph").textContent = results.MPH;
    document.getElementById("out-bhp").textContent = results.BHP;
    document.getElementById("out-gph").textContent = results.GPH;
  });
});
