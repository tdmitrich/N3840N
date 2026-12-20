// js/wb-ui.js
document.addEventListener("DOMContentLoaded", () => {
  const inputs = ["wb-front", "wb-rear", "wb-baggage", "wb-hatrack", "wb-fuel"];
  const elements = inputs
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (elements.length === 0) return;

  function updateWB() {
    const res = N3840N.WBCalculator.calculate({
      front: document.getElementById("wb-front").value,
      rear: document.getElementById("wb-rear").value,
      baggage: document.getElementById("wb-baggage").value,
      hatRack: document.getElementById("wb-hatrack").value,
      fuelGal: document.getElementById("wb-fuel").value,
    });

    document.getElementById("out-operating-weight").textContent =
      `${res.totalWeight} lbs`;
    document.getElementById("out-cg").textContent = `${res.cg.toFixed(1)} in`;
    /*
    document.getElementById("out-cg-limits").textContent =
      `${res.limits.fwd}" to ${res.limits.aft}"`;

    */
    // banner
    const banner = document.getElementById("status-banner");
    if (res.isValid && res.totalWeight > 0) {
      banner.className = "status-banner status-pass";
      banner.innerText = "✓ Flight Manifest Within Envelope Limits";
    } else {
      banner.className = "status-banner status-fail";
      banner.innerHTML = `<strong>⚠️ Envelope Violation:</strong><ul>${res.errors.map((e) => `<li>${e}</li>`).join("")}</ul>`;
    }
  }

  elements.forEach((el) => el.addEventListener("input", updateWB));
  updateWB(); // Run initial calculation on load
});
