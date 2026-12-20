// js/cruise-calculator.js
window.N3840N = window.N3840N || {};

N3840N.CruiseCalculator = (() => {
  const { MIN_ALT, MAX_ALT, KTS_TO_MPH, TABLES } = N3840N.CruiseData;

  const round1 = (n) => Math.round((n + Number.EPSILON) * 10) / 10;
  const lerp = (a, b, t) => a + t * (b - a);
  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

  function getBounds(sortedValues, target) {
    if (target <= sortedValues[0]) return [sortedValues[0], sortedValues[0]];
    const last = sortedValues[sortedValues.length - 1];
    if (target >= last) return [last, last];

    for (let i = 0; i < sortedValues.length - 1; i++) {
      if (target >= sortedValues[i] && target <= sortedValues[i + 1]) {
        return [sortedValues[i], sortedValues[i + 1]];
      }
    }
  }

  function interpolateAtRpm(table, rpm, targetMp) {
    const rows = table.filter((r) => r.RPM === rpm).sort((a, b) => a.MP - b.MP);
    const [mpLow, mpHigh] = getBounds(
      rows.map((r) => r.MP),
      targetMp,
    );

    const rLow = rows.find((r) => r.MP === mpLow);
    const rHigh = rows.find((r) => r.MP === mpHigh);
    const t = mpHigh === mpLow ? 0 : (targetMp - mpLow) / (mpHigh - mpLow);

    return {
      BHP: lerp(rLow.BHP, rHigh.BHP, t),
      GPH: lerp(rLow.GPH, rHigh.GPH, t),
      KTS: lerp(rLow.KTS, rHigh.KTS, t),
    };
  }

  function interpolateTable(table, targetRpm, targetMp) {
    const rpms = [...new Set(table.map((r) => r.RPM))].sort((a, b) => a - b);
    const [rpmLow, rpmHigh] = getBounds(rpms, targetRpm);

    const low = interpolateAtRpm(table, rpmLow, targetMp);
    const high = interpolateAtRpm(table, rpmHigh, targetMp);
    const t =
      rpmHigh === rpmLow ? 0 : (targetRpm - rpmLow) / (rpmHigh - rpmLow);

    return {
      BHP: lerp(low.BHP, high.BHP, t),
      GPH: lerp(low.GPH, high.GPH, t),
      KTS: lerp(low.KTS, high.KTS, t),
    };
  }

  function calculate(targetAlt, targetRpm, targetMp) {
    const alt = clamp(Number(targetAlt), MIN_ALT, MAX_ALT);
    const rpm = Number(targetRpm);
    const mp = Number(targetMp);

    const rLow = interpolateTable(TABLES[MIN_ALT], rpm, mp);
    const rHigh = interpolateTable(TABLES[MAX_ALT], rpm, mp);
    const tAlt = (alt - MIN_ALT) / (MAX_ALT - MIN_ALT);

    const kts = lerp(rLow.KTS, rHigh.KTS, tAlt);

    return {
      alt,
      RPM: rpm,
      MP: mp,
      BHP: round1(lerp(rLow.BHP, rHigh.BHP, tAlt)),
      GPH: round1(lerp(rLow.GPH, rHigh.GPH, tAlt)),
      KTS: round1(kts),
      MPH: round1(kts * KTS_TO_MPH),
    };
  }

  return { calculate };
})();
