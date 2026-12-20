// js/takeoff-calculator.js
window.N3840N = window.N3840N || {};

N3840N.TakeoffCalculator = (() => {
  const D = N3840N.TakeoffData;
  const round0 = (n) => Math.round(n);

  function calculate(densityAlt, grossWeight, windComponent) {
    const alt = Number(densityAlt);
    const wt = Number(grossWeight);
    const wind = Number(windComponent); // + for headwind, - for tailwind
    /*
          Ground roll claculation
          (weight/Gross Weight)^2 * 1.12^(alt/1000) * 815
          Increases ground roll 12% per thousand feet adjusted for weight
        */
    // Weight scaling factor calculation
    const weightFactor = Math.pow(wt / D.MAX_GROSS_WEIGHT, 2);

    // Density Altitude scaling factor calculation
    const altitudeFactor = Math.pow(1.12, alt / 1000);

    // Final ground roll math
    let estimatedRoll = D.BASE_ROLL * weightFactor * altitudeFactor;
    if (estimatedRoll < 0) estimatedRoll = 0;

    // Wind adjustment factors
    if (wind < 0) {
      // Headwind correction: Decrease ground roll by ~10% for every 4 knots of headwind
      const headwindKnots = Math.abs(wind);
      estimatedRoll *= 1 - (headwindKnots / 4) * 0.1;
    } else if (wind > 0) {
      // Tailwind correction: Increase ground roll by ~20% for every 3 knots of tailwind
      estimatedRoll *= 1 + (wind / 3) * 0.2;
    }

    // Standard performance profile calculation to clear a 50-foot obstacle (~1.65x ground roll baseline)
    let estimatedObstacle = estimatedRoll * 1.65;

    // GPH (200×(1−((Compute Takeoff::B3÷1000)×0.03))×0.5)÷6
    let takeoffGPH = (200 * (1 - (alt / 1000) * 0.03) * 0.5) / 6;

    return {
      groundRoll: Math.round(estimatedRoll),
      clear50: Math.round(estimatedObstacle),
      takeoffGph: takeoffGPH.toFixed(1),
    };
  }

  return { calculate };
})();
