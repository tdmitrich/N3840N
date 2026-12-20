// js/takeoff-calculator.js
window.N3840N = window.N3840N || {};

N3840N.TakeoffCalculator = (() => {
  const D = N3840N.TakeoffData;
  const round0 = (n) => Math.round(n);

  function calculate(densityAlt, grossWeight, windComponent) {
    const da = Number(densityAlt);
    const wt = Number(grossWeight);
    const wind = Number(windComponent); // + for headwind, - for tailwind

    const weightPenalty =
      D.BASE_GROUND_ROLL *
      ((wt - D.BASE_WEIGHT) / 100) *
      D.WEIGHT_FACTOR_PER_100LBS;
    const altPenalty =
      (D.BASE_GROUND_ROLL + weightPenalty) *
      (da / 1000) *
      D.ALT_FACTOR_PER_1000FT;

    let rawRoll = D.BASE_GROUND_ROLL + weightPenalty + altPenalty;

    if (wind > 0) {
      rawRoll *= 1 - (wind / 10) * D.HEADWIND_REDUCTION_PER_10KTS;
    } else if (wind < 0) {
      rawRoll *= 1 + (Math.abs(wind) / 10) * D.TAILWIND_PENALTY_PER_10KTS;
    }

    const groundRoll = Math.max(0, round0(rawRoll));
    const clear50 = round0(groundRoll * D.OBSTACLE_MULTIPLIER);

    return {
      weightPenalty: round0(weightPenalty),
      altPenalty: round0(altPenalty),
      groundRoll,
      clear50,
      takeoffGph: D.TAKEOFF_GPH,
    };
  }

  return { calculate };
})();
