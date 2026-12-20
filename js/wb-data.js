// js/wb-data.js
window.N3840N = window.N3840N || {};

N3840N.WBData = {
  MAX_GROSS_WEIGHT: 2740,
  FUEL_LBS_PER_GAL: 6.0,
  EMPTY_WEIGHT: 1744.36, // Replace with N3840N actual empty weight
  EMPTY_ARM: 44.8, // Replace with N3840N actual empty CG
  MAX_HATRACK: 10,
  MAX_BAGGAGE: 120,
  MAX_FUEL: 64,

  STATIONS: {
    FRONT_SEATS: 37.0,
    REAR_SEATS: 73.0,
    BAGGAGE: 95.5,
    HAT_RACK: 119.0,
    FUEL: 48.4,
  },
  // Typical M20F CG Envelope vertices [weight, forwardLimit, aftLimit]
  CG_ENVELOPE: [
    { weight: 1744, fwd: 41.0, aft: 50.1 },
    { weight: 2250, fwd: 41.0, aft: 50.1 },
    { weight: 2470, fwd: 41.8, aft: 50.1 },
    { weight: 2740, fwd: 45, aft: 50.1 },
  ],
};
