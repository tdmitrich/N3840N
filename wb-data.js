// js/wb-data.js
window.N3840N = window.N3840N || {};

N3840N.WBData = {
  MAX_GROSS_WEIGHT: 2740,
  FUEL_LBS_PER_GAL: 6.0,
  EMPTY_WEIGHT: 1640, // Replace with N3840N actual empty weight
  EMPTY_ARM: 45.2, // Replace with N3840N actual empty CG
  STATIONS: {
    FRONT_SEATS: 37.0,
    REAR_SEATS: 73.0,
    BAGGAGE: 96.5,
    HAT_RACK: 120.0,
    FUEL: 48.0,
  },
  // Typical M20F CG Envelope vertices [weight, forwardLimit, aftLimit]
  CG_ENVELOPE: [
    { weight: 1640, fwd: 41.0, aft: 50.5 },
    { weight: 2300, fwd: 43.0, aft: 50.5 },
    { weight: 2740, fwd: 45.5, aft: 50.5 },
  ],
};
