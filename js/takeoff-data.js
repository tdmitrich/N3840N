// js/takeoff-data.js
window.N3840N = window.N3840N || {};

N3840N.TakeoffData = {
  BASE_WEIGHT: 2000,
  BASE_ALT: 0,
  BASE_GROUND_ROLL: 760, // Sea level, 2000 lbs standard day
  OBSTACLE_MULTIPLIER: 1.75,
  // Adjustment rates per 100 lbs / 1,000 ft DA
  WEIGHT_FACTOR_PER_100LBS: 0.085,
  ALT_FACTOR_PER_1000FT: 0.1,
  // Wind adjustments (headwind = positive, tailwind = negative)
  HEADWIND_REDUCTION_PER_10KTS: 0.15,
  TAILWIND_PENALTY_PER_10KTS: 0.35,
  TAKEOFF_GPH: 18.2,
};
