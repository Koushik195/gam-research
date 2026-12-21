// SIGNATURE: net asset value (NAV) cross-check, at 1.0x. Built the way Motilal Oswal builds it (a discounted cash flow of
// the ongoing and forthcoming projects), on disclosed numbers:
//   NAV = book value (which already carries the land at cost, customer advances, debt and the RMZ joint-venture stake at the
//         price RMZ paid) + present value of the after-tax profit not yet booked on (i) ongoing projects, (ii) the launches
//         since Feb-2024 and (iii) the homes still to be launched on land already in the portfolio.
// Profit not yet booked = sales value x pre-tax margin. Margins: (ii) and (iii) at the company's embedded EBITDA margin (35%)
// less two points for interest and depreciation (its own pro-forma: embedded PBT 33%); (i) at 22% (adjusted gross margin of
// 24-30% on these older homes, less capitalised interest). Tax 25.2%. Discount rate 12.6% (Motilal Oswal's WACC).
// The joint venture's commercial area (about 6.1 mn sq ft of the 17.8 forthcoming) is left out of (iii): it is in book value.
// Nothing is added for land not yet bought or for growth beyond the current portfolio.
const X = require('./SIGNATURE.mult');
const { M, SH, price } = X;
const C = JSON.parse(X.fs.readFileSync(X.path.join(X.RD, 'company.json'), 'utf8'));
const BASE = { r: 12.6, tax: 25.2, mOld: 22, mNew: 33, priceCut: 0, jvMult: 1, fwd: true };
const T = { ongoing: [0, 2], recent: [0, 5], forthcoming: [1, 7] };
const pvf = ([a, b], r) => { let s = 0; for (let k = a; k < b; k++) s += Math.pow(1 + r / 100, -(k + 0.5)); return s / (b - a); };
const BOOK = C.fy26.netWorth + C.q1fy27.pat, JV = C.rmzJv.fairValueOfRetainedHalf, JV_NET = JV - C.fy26.deferredTaxOnJv;
// Forthcoming homes by micro-market: area (mn sq ft) x management's estimated selling price (Q1FY27 presentation p.17).
const FWD = [['Sector 71, Southern Peripheral Road', 11.9 - 6.1, 22000], ['Sector 37D, Dwarka Expressway', 2.7, 16500], ['Sohna corridor', 1.1, 15000], ['Manesar', 0.1, 13800], ['Others', 2.0, 15000]].map(([n, msf, p]) => ({ n, msf, p, gdv: msf * p / 10 }));
const GDV = { ongoing: 7340, recent: C.snapshot.recentLaunchGdv, forthcoming: FWD.reduce((s, x) => s + x.gdv, 0) };
const SOLD = { ongoing: 6820, recent: C.snapshot.recentLaunchSold };
const navOf = (o = {}) => { const p = { ...BASE, ...o };
  const part = (k, name, margin, cutBase) => { const gdv = GDV[k], unsold = k === 'forthcoming' ? gdv : gdv - SOLD[k];
    const pre = gdv * margin / 100 - unsold * p.priceCut / 100, at = pre * (1 - p.tax / 100), f = pvf(T[k], p.r), on = k !== 'forthcoming' || p.fwd;
    return { k, name, gdv, margin, pre, at, f, t: T[k], v: on ? at * f : 0 }; };
  const parts = [part('ongoing', 'Ongoing projects (9.2 mn sq ft, 93% sold)', p.mOld), part('recent', 'Launches since Feb-2024 (23.2 mn sq ft, about 70% sold)', p.mNew), part('forthcoming', 'Homes still to launch (11.7 mn sq ft)', p.mNew)];
  const book = BOOK + JV_NET * (p.jvMult - 1), nav = book + parts.reduce((s, x) => s + x.v, 0);
  return { parts, book, nav, navPs: nav / SH, pnav: price / (nav / SH), by: Object.fromEntries(parts.map(x => [x.k, x])) }; };
const now = navOf(), bullN = navOf({ r: 11, mNew: 35 }), bearN = navOf({ priceCut: 10 });
module.exports = { BASE, T, pvf, BOOK, JV, JV_NET, FWD, GDV, SOLD, navOf, now, bullN, bearN, C };
if (require.main === module) {
  now.parts.forEach(x => console.log(x.k.padEnd(12), Math.round(x.gdv), x.margin, Math.round(x.pre), Math.round(x.at), x.f.toFixed(3), Math.round(x.v)));
  console.log('book', Math.round(now.book), 'NAV', Math.round(now.nav), 'per share', now.navPs.toFixed(1), 'P/NAV', now.pnav.toFixed(2), '| bull', bullN.navPs.toFixed(0), 'bear', bearN.navPs.toFixed(0));
  [['r 11', { r: 11 }], ['r 14', { r: 14 }], ['margin -5', { mNew: 28, mOld: 17 }], ['price -10%', { priceCut: 10 }], ['no forthcoming', { fwd: false }], ['JV nil', { jvMult: 0 }]].forEach(([n, o]) => console.log(n, navOf(o).navPs.toFixed(0)));
}
