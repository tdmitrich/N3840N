// js/wb-calculator.js
window.N3840N = window.N3840N || {};

N3840N.WBCalculator = (() => {
  const {
    MAX_GROSS_WEIGHT,
    FUEL_LBS_PER_GAL,
    EMPTY_WEIGHT,
    EMPTY_ARM,
    STATIONS,
    CG_ENVELOPE,
  } = N3840N.WBData;

  const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  const lerp = (a, b, t) => a + t * (b - a);

  function getCgLimits(weight) {
    if (weight <= CG_ENVELOPE[0].weight) {
      return { fwd: CG_ENVELOPE[0].fwd, aft: CG_ENVELOPE[0].aft };
    }
    const last = CG_ENVELOPE[CG_ENVELOPE.length - 1];
    if (weight >= last.weight) {
      return { fwd: last.fwd, aft: last.aft };
    }

    for (let i = 0; i < CG_ENVELOPE.length - 1; i++) {
      const low = CG_ENVELOPE[i];
      const high = CG_ENVELOPE[i + 1];
      if (weight >= low.weight && weight <= high.weight) {
        const t = (weight - low.weight) / (high.weight - low.weight);
        return {
          fwd: round2(lerp(low.fwd, high.fwd, t)),
          aft: round2(lerp(low.aft, high.aft, t)),
        };
      }
    }
  }

  function calculate({ front, rear, baggage, hatRack, fuelGal }) {
    const wFront = Number(front) || 0;
    const wRear = Number(rear) || 0;
    const wBag = Number(baggage) || 0;
    const wHat = Number(hatRack) || 0;
    const wFuel = (Number(fuelGal) || 0) * FUEL_LBS_PER_GAL;

    const totalWeight = EMPTY_WEIGHT + wFront + wRear + wBag + wHat + wFuel;
    const totalMoment =
      EMPTY_WEIGHT * EMPTY_ARM +
      wFront * STATIONS.FRONT_SEATS +
      wRear * STATIONS.REAR_SEATS +
      wBag * STATIONS.BAGGAGE +
      wHat * STATIONS.HAT_RACK +
      wFuel * STATIONS.FUEL;

    const cg = totalMoment / totalWeight;
    const limits = getCgLimits(totalWeight);
    const withinWeight = totalWeight <= MAX_GROSS_WEIGHT;
    const withinCg = cg >= limits.fwd && cg <= limits.aft;

    return {
      totalWeight: round2(totalWeight),
      cg: round2(cg),
      limits,
      isValid: withinWeight && withinCg,
    };
  }

  return { calculate };
})();
