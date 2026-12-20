// js/takeoff-ui.js
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("compute-takeoff-btn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const da = document.getElementById("takeoff-da").value;
    const wt = document.getElementById("takeoff-weight").value;
    const wind = document.getElementById("takeoff-wind").value;

    const res = N3840N.TakeoffCalculator.calculate(da, wt, wind);

    document.getElementById("out-weight-penalty").textContent =
      `+${res.weightPenalty} ft`;
    document.getElementById("out-alt-penalty").textContent =
      `+${res.altPenalty} ft`;
    document.getElementById("out-clear-50").textContent = `${res.clear50} ft`;
    document.getElementById("out-takeoff-gph").textContent =
      `${res.takeoffGph} GPH`;
    document.getElementById("out-ground-roll").textContent =
      `${res.groundRoll} ft`;
  });
});
