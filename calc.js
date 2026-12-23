// Pure calculation logic, shared by the browser and the Node test.
(function (root) {
  function toNumber(v) {
    if (typeof v === "number") return v;
    if (v == null) return NaN;
    var s = String(v).replace(/[$,\s_]/g, "");
    if (s === "") return NaN;
    return Number(s);
  }

  // volumeUsd: monthly trading volume in USD
  // feePct: base fee rate in percent (e.g. 1 = 1%)
  // discountPct: referral discount in percent (e.g. 10 = 10%)
  function computeSavings(volumeUsd, feePct, discountPct) {
    var v = toNumber(volumeUsd);
    var f = toNumber(feePct);
    var d = toNumber(discountPct);
    if (!isFinite(v) || v < 0) v = 0;
    if (!isFinite(f) || f < 0) f = 0;
    if (f > 100) f = 100;
    if (!isFinite(d) || d < 0) d = 0;
    if (d > 100) d = 100;
    var feeBefore = v * (f / 100);
    var effectiveRatePct = f * (1 - d / 100);
    var feeAfter = v * (effectiveRatePct / 100);
    var monthlySavings = feeBefore - feeAfter;
    return {
      volumeUsd: v,
      feePct: f,
      discountPct: d,
      effectiveRatePct: effectiveRatePct,
      feeBefore: feeBefore,
      feeAfter: feeAfter,
      monthlySavings: monthlySavings,
      annualSavings: monthlySavings * 12
    };
  }

  var api = { computeSavings: computeSavings, toNumber: toNumber };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.DexFeeCalc = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
