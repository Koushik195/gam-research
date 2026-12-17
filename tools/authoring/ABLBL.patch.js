// ABLBL (Aditya Birla Lifestyle Brands): per-share fix to Screener's standalone data. Applied in memory by src/model.js on
// every build (patchRaw); idempotent; screener.json itself is never edited. History and forecast inputs are untouched, so
// the Excel model (which reads the raw file) carries the same forecast and target.
// EPS before listing. The 122.05 crore shares were allotted 1:1 to ABFRL's shareholders under the demerger scheme (record date
// 22-May-2025; listed 23-Jun-2025), so Screener shows no EPS for FY25 or for the quarters before Jun-2025. We fill FY25 with
// the audited basic EPS (Rs0.57, AR FY26 standalone P&L comparative) and each earlier quarter with Profit for EPS / 122.05
// crore shares (TMCV precedent), so FY25 growth rates and the quarterly charts are complete.
const SHARES_CR = 122.0521649;
const FY25_EPS = 0.57; // AR FY26 standalone statement of profit and loss, comparative column

function patchRaw(S) {
  if (S._gamPatch && S._gamPatch.fetchedAt === S.fetchedAt) return S;
  const keep = { note: 'FY25 EPS = audited Rs0.57; pre-listing quarterly EPS = Profit for EPS / 122.05 cr shares. Originals below.', fetchedAt: S.fetchedAt, original: {} };
  const PL = S.tables?.['profit-loss'];
  if (PL && PL.rows['EPS in Rs']) {
    const i = PL.periods.indexOf('Mar 2025');
    keep.original.annualEps = PL.rows['EPS in Rs'].slice();
    if (i >= 0 && PL.rows['EPS in Rs'][i] == null) PL.rows['EPS in Rs'][i] = FY25_EPS;
  }
  const Q = S.tables?.quarters, pfe = S.schedules?.quarters?.['Net Profit']?.['Profit for EPS'];
  if (Q && Q.rows['EPS in Rs']) {
    keep.original.quartersEps = Q.rows['EPS in Rs'].slice();
    Q.rows['EPS in Rs'] = Q.periods.map((p, i) => {
      if (Q.rows['EPS in Rs'][i] != null) return Q.rows['EPS in Rs'][i];
      const np = (pfe && typeof pfe[p] === 'number') ? pfe[p] : Q.rows['Net Profit'][i];
      return typeof np === 'number' ? Math.round(np / SHARES_CR * 100) / 100 : null;
    });
  }
  S._gamPatch = keep;
  return S;
}

module.exports = { patchRaw };
