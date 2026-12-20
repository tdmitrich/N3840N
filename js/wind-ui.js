// js/wind-ui.js
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("compute-wind-btn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const dir = document.getElementById("wind-dir").value;
    const speed = document.getElementById("wind-speed").value;
    const rwy = document.getElementById("runway-num").value;

    const res = N3840N.WindCalculator.calculate(dir, speed, rwy);

    document.getElementById("out-crosswind").textContent =
      `${res.crosswind} kts (${res.crosswindSide})`;
    document.getElementById("out-headwind").textContent =
      `${res.headwind} kts (${res.headwindType})`;
  });
});
