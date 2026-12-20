// js/wind-calculator.js
window.N3840N = window.N3840N || {};

N3840N.WindCalculator = (() => {
  const round1 = (n) => Math.round((n + Number.EPSILON) * 10) / 10;

  function calculate(windDir, windSpeed, runwayNumber) {
    const dir = Number(windDir);
    const speed = Number(windSpeed);
    const rwyHeading = Number(runwayNumber) * 10;

    // Angle difference normalized between -180 and +180
    let angleDiff = ((dir - rwyHeading + 540) % 360) - 180;
    const rad = (angleDiff * Math.PI) / 180;

    const headwind = speed * Math.cos(rad);
    const crosswind = speed * Math.sin(rad);

    return {
      headwind: round1(Math.abs(headwind)),
      headwindType: headwind >= 0 ? "Headwind" : "Tailwind",
      crosswind: round1(Math.abs(crosswind)),
      crosswindSide:
        crosswind === 0 ? "Calm" : crosswind > 0 ? "Right" : "Left",
    };
  }

  return { calculate };
})();
