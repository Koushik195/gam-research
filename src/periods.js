// Financial-year helpers shared by the engine, the Excel model and the authoring tools.
// A company's year-end month is the month of its last annual column on Screener (TTM ignored).
//   March (Indian fiscal year): FY26 = Apr-2025 to Mar-2026; quarters Q1FY27 = Apr-Jun 2026. These
//   are the original labels and stay exactly as they were.
//   December (calendar year): CY25 = Jan-Dec 2025; quarters Q2CY26 = Apr-Jun 2026.
// Columns in another month (a company that changed its year-end, e.g. CIEINDIA's "Mar 2015") keep
// month labels ("Mar15"), as the March engine always did for off-month columns.
// Screener periods may carry a suffix: "Mar 2015 (S)" (a standalone year on a consolidated page) or
// "Dec 2015 9m" / "Mar 2023 15m" (a short or long transition period). Parsing ignores the suffix.
const MON = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const MNAME = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// December companies published before year-end support: their text, exhibit windows and statement
// notes use the old labels (Dec25, Q1FY27), so they keep them. An author can override either way
// with assumptions.periodLabels = 'legacy' | 'yearEnd'.
const LEGACY_LABELS = new Set(['VBL', 'HEXT']);

const parsePeriod = p => {
  const m = /^([A-Z][a-z]{2}) (\d{4})(?: (.+))?$/.exec(String(p ?? ''));
  return m && MON[m[1]] ? { mon: m[1], m: MON[m[1]], y: +m[2], suffix: m[3] || '' } : null;
};
const yearEndOf = periods => { const ps = (periods || []).map(parsePeriod).filter(Boolean); return ps.length ? ps[ps.length - 1].m : 3; };
const prefixOf = ye => (ye === 12 ? 'CY' : 'FY');
// Label style for a company: { ye, legacy }. ye = 3 means the original March behaviour throughout.
const labelStyle = (sym, periods, as) => {
  const ye = yearEndOf(periods);
  return { ye, legacy: ye !== 3 && (as?.periodLabels ? as.periodLabels === 'legacy' : LEGACY_LABELS.has(sym)) };
};
const marchStyle = st => !st || st.ye === 3 || st.legacy;

function fyLabel(p, st) {
  const [m, y] = p.split(' ');
  if (!y) return p; // "TTM"
  if (marchStyle(st)) return m === 'Mar' ? `FY${y.slice(2)}` : `${m}${y.slice(2)}`;
  return MON[m] === st.ye ? `${prefixOf(st.ye)}${y.slice(2)}` : `${m}${y.slice(2)}`;
}
function qLabel(p, st) {
  const [m, y] = p.split(' ');
  const mm = MON[m];
  if (marchStyle(st)) {
    const fy = mm <= 3 ? +y : +y + 1;
    const q = mm <= 3 ? 4 : mm <= 6 ? 1 : mm <= 9 ? 2 : 3;
    return `Q${q}FY${String(fy).slice(2)}`;
  }
  const fy = mm <= st.ye ? +y : +y + 1;
  const q = Math.floor(((mm - st.ye - 1 + 12) % 12) / 3) + 1;
  return `Q${q}${prefixOf(st.ye)}${String(fy).slice(2)}`;
}
// Days after quarter-end by which results count as public: 60 for the year-end quarter, 45 otherwise.
const resultLag = (mon, ye = 3) => (MON[mon] === ye ? 60 : 45);

// "FY27E" + 2 -> "FY29E"; "CY26E" + 1 -> "CY27E".
const yearPlus = (first, k) => { const m = /^([A-Z]{2})(\d{2})/.exec(first || ''); return m ? `${m[1]}${+m[2] + k}E` : `FY${26 + 1 + k}E`; };
// End of a forecast-year label as a month count (year*12 + month).
const yearEndMonths = (label, ye) => { const m = /^[A-Z]{2}(\d{2})/.exec(label || ''); return m ? (2000 + +m[1]) * 12 + ye : null; };
// Target date = as-of + 12 months, as a month count (the as-of month counts whole).
const targetMonths = asOf => (/^\d{4}-\d{2}/.test(asOf || '') ? (+asOf.slice(0, 4) + 1) * 12 + +asOf.slice(5, 7) : null);
// Without an as-of date, the house as-of (end-September) is assumed: roll = months from year-end to September.
const septemberRoll = ye => (9 - ye + 12) % 12;
// DCF / residual income: months from the end of the first forecast year to the 12-month target date.
// March: 6 (end-FY27 -> Sep-27), unchanged. December, as of 30-Sep-2026: end-CY26 -> Sep-27 = 9.
function defaultRollMonths(ye, first, asOf) {
  if (ye === 3) return 6;
  const e = yearEndMonths(first, ye), t = targetMonths(asOf);
  return e != null && t != null ? t - e : septemberRoll(ye);
}
// P/B on a forward book: months to discount from the book year's end back to the target date
// (March: 6, book at end-FY28 vs target Sep-27; December: 3, end-CY27 vs Sep-27).
function bookDiscountMonths(ye, bookYear, asOf) {
  if (ye === 3) return 6;
  const e = yearEndMonths(bookYear, ye), t = targetMonths(asOf);
  return e != null && t != null ? e - t : 12 - septemberRoll(ye);
}

module.exports = { MON, MNAME, LEGACY_LABELS, parsePeriod, yearEndOf, prefixOf, labelStyle, fyLabel, qLabel, resultLag, yearPlus, defaultRollMonths, bookDiscountMonths };
