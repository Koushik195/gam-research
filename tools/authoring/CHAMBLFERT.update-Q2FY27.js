// Chambal Fertilisers & Chemicals Q2FY27 results update (dated 4-Nov-2026). Chambal's financial year ends on 31 March
// (FY27 = Apr-2026 to Mar-2027), so Jul-Sep 2026 is Q2FY27. Results and the investor presentation were filed on
// 3-Nov-2026 (presentation 18:43 IST); the earnings call was held on the morning of 4-Nov-2026, so the note is dated
// the trading day after the results and uses the call. Writes data/raw/CHAMBLFERT/research/updates/Q2FY27.json.
// New estimates/target come from data/models/CHAMBLFERT.json; old estimates from history.json (initiation); old
// segment detail and drivers from the frozen initiation model (public/frozen/CHAMBLFERT.json).
// Usage: node src/model.js CHAMBLFERT && node tools/authoring/CHAMBLFERT.update-Q2FY27.js && node src/model.js CHAMBLFERT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CHAMBLFERT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CHAMBLFERT.json'), 'utf8'));
const O = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'CHAMBLFERT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`CHAMBLFERT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = O.forecast.F, A0 = O.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// Close on 4-Nov-2026 from the NSE bhavcopy (ClsPric). The engine prices the model off Screener's weekly series
// (30-Oct, ₹353.90) until the exchange close is on file, so the update uses the actual close and its own upside.
const PX = 394.15, upside = (V.tp / PX - 1) * 100;

const SRC = {
  ppt: { t: 'Chambal Q2/H1-FY27 earnings presentation, filed with BSE/NSE 3-Nov-2026 (18:43 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f8f014c2-ab75-4b68-b463-e20ef4aaac59.pdf' },
  call: { t: 'Chambal Q2 FY27 earnings call, 4-Nov-2026 (morning; hosted by Valorem Advisors; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5c3f5801-c88f-4163-bce6-16219345eb25.pdf' },
  news: { t: 'Investywise, "Chambal Fertilisers reports Q2/H1-FY27 results and business updates" (3-Nov-2026)', url: 'https://www.investywise.com/chambal-fertilisers-and-chemicals-limited-financial-results-presentation/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and price series', url: 'https://www.screener.in/company/CHAMBLFERT/consolidated/' },
  nse: { t: 'NSE equity bhavcopy, 4-Nov-2026 (close ₹394.15; previous close ₹381.70)', url: 'https://www.nseindia.com/all-reports' },
};

// GAM's Q2 estimate = the path implied by the initiation (FY27E less Q1FY27 actual, stated drivers):
// Urea: 32.5 lakh t for FY27 less Q1's 6.10, in FY26's Q2-Q4 seasonal shares (Q2 9.09 of 25.64); realisation the
// rest-of-year average implied by ₹44,000/t for the year after Q1's ₹46,885; EBITDA the FY27E segment EBITDA less
// Q1 (EBIT ₹431.8 cr + ~₹86 cr of segment D&A), plus back the Dec-Mar Gadepan-III cut (₹3,000/t on 13 lakh t for
// four months), spread per tonne; EBIT = EBITDA less ₹86 cr. Complex fertilisers and CPC: FY27E less Q1 in FY26's
// Q2-Q4 revenue shares, at the stated ~3.5% (traded) and CPC's rest-of-year margin. TAN: a third of FY27E at 20%.
// Unallocated ₹70 cr / 4. Other income (incl. IMACID), D&A and finance cost: rest of FY27E evenly; tax 26%.
const seg = OF.seg, ud = 345.38 / 4, Y26 = { u: [9.09, 9.83, 6.72], cf: [2721.3, 1850.1, 323.0], cpc: [374.1, 340.1, 30.5] };
const share = a => a[0] / (a[0] + a[1] + a[2]);
const est = {};
est.uVol = (32.5 - 6.10) * share(Y26.u);
est.uReal = (32.5 * 44000 - 6.10 * 46885) / (32.5 - 6.10);
est.uRev = est.uVol * est.uReal / 100;
est.uPerT = (seg.urea.adjEbitda[0] - (431.8 + ud) + 13 * 3000 * 4 / 12 / 100) / (32.5 - 6.10) * 100;
est.uEbitda = est.uVol * est.uPerT / 100; est.uEbit = est.uEbitda - ud;
est.cfRev = (seg.cf.revenue[0] - 1736.7) * share(Y26.cf); est.cfEbit = est.cfRev * 0.035;
est.cpcRev = (seg.cpc.revenue[0] - 430.3) * share(Y26.cpc); est.cpcM = (seg.cpc.adjEbitda[0] - 108.4) / (seg.cpc.revenue[0] - 430.3);
est.tanRev = seg.tan.revenue[0] / 3;
est.rev = est.uRev + est.cfRev + est.cpcRev + est.tanRev;
est.ebitda = est.uEbitda + est.cfEbit + est.cpcRev * est.cpcM + est.tanRev * 0.2 - A0.unallocated[0] / 4;
est.oi = (OF.otherIncome[0] - (26.9 - 25.1)) / 3; est.dep = (OF.dep[0] - 89.1) / 3; est.int = (OF.interest[0] - 16.8) / 3;
est.pat = (est.ebitda + est.oi - est.dep - est.int) * 0.74; est.eps = est.pat / sh;
// Actuals (consolidated, presentation). EBITDA excludes the IMACID share (company basis; Screener's ₹898 cr nets the
// ₹3 cr JV loss). Q1FY27 urea EBIT as restated in the Q2 deck (₹431.8 cr; Q1 deck ₹434.5 cr).
const act = { rev: 6999.5, ebitda: 900.9, oi: 51.2, dep: 100.4, int: 22.4, jv: -3.1, pat: 631.9, eps: 15.77, uRev: 4629.2, uEbit: 668.5, uVol: 8.90, uProd: 9.13, cfRev: 1978.2, cfEbit: 78.5, cfVol: 3.04, cpcRev: 325.1, cpcEbit: 87.0, tanRev: 66.9, tanEbit: 12.0 };
const q1 = { rev: 5027.0, ebitda: 850.8, pat: 523.6, eps: 13.07, uRev: 2860.0, uEbit: 431.8, uVol: 6.10, uProd: 6.45, cfRev: 1736.7, cfEbit: 238.7, cfVol: 2.80, cpcRev: 430.3, cpcEbit: 108.4 };
const y = { rev: 6412.8, ebitda: 841.7, pat: 648.8, eps: 16.19, uRev: 3317.4, uEbit: 552.6, uVol: 9.09, uProd: 8.81, cfRev: 2721.3, cfEbit: 124.2, cfVol: 4.50, cpcRev: 374.1, cpcEbit: 104.3 };
const mg = (o, a = 'ebitda', b = 'rev') => o[a] / o[b] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Urea revenue (₹ cr)', a: act.uRev, e: est.uRev, c: null, y: y.uRev, q: q1.uRev, f: 'n0' },
    { k: 'Urea sales (lakh t)', a: act.uVol, e: est.uVol, c: null, y: y.uVol, q: q1.uVol, f: 'n2' },
    { k: 'Urea segment EBIT (₹ cr)', a: act.uEbit, e: est.uEbit, c: null, y: y.uEbit, q: q1.uEbit, f: 'n0' },
    { k: 'Complex fertilisers revenue (₹ cr)', a: act.cfRev, e: est.cfRev, c: null, y: y.cfRev, q: q1.cfRev, f: 'n0' },
    { k: 'Complex fertilisers margin (%)', a: mg(act, 'cfEbit', 'cfRev'), e: 3.5, c: null, y: mg(y, 'cfEbit', 'cfRev'), q: mg(q1, 'cfEbit', 'cfRev'), f: 'pct', bp: true },
    { k: 'CPC, nutrients & seeds revenue (₹ cr)', a: act.cpcRev, e: est.cpcRev, c: null, y: y.cpcRev, q: q1.cpcRev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. GAM est. = the quarterly path implied by the initiation: FY27E less Q1 in FY26's Q2-Q4 seasonal shares; urea at ₹${n0(est.uReal)}/t (the rest-of-year average implied by ₹44,000 for FY27) and ₹${n0(est.uPerT)}/t of EBITDA before the Gadepan-III cut (from 1-Dec), less ~₹86 cr of segment D&A; traded fertilisers at the stated ~3.5%; CPC at its rest-of-year margin (${r1(est.cpcM * 100)}%); TAN a third of FY27E (₹120 cr) at 20%; other income incl. IMACID, D&A and finance cost the rest of FY27E evenly; tax 26%. Margins are segment EBIT (traded fertilisers have ~₹0.4 cr of D&A a quarter). EBITDA excludes the IMACID share (−₹3 cr; Screener's ₹898 cr nets it). Q1 urea EBIT as restated in the Q2 deck. No pre-results consensus found (no poll or broker preview located).`,
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const g = (a, b) => (b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticalsHead: 'Segment (Q2FY27, ₹ cr)', geosHead: 'Volumes (Q2FY27, lakh t)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Urea revenue (₹${n0(act.uRev)} cr)`, g(act.uRev, q1.uRev), g(act.uRev, y.uRev)],
    [`Urea segment EBIT (₹${n0(act.uEbit)} cr)`, g(act.uEbit, q1.uEbit), g(act.uEbit, y.uEbit)],
    [`Complex fertilisers revenue (₹${n0(act.cfRev)} cr)`, g(act.cfRev, q1.cfRev), g(act.cfRev, y.cfRev)],
    [`Complex fertilisers EBIT (₹${n0(act.cfEbit)} cr)`, g(act.cfEbit, q1.cfEbit), g(act.cfEbit, y.cfEbit)],
    [`CPC, nutrients & seeds revenue (₹${n0(act.cpcRev)} cr)`, g(act.cpcRev, q1.cpcRev), g(act.cpcRev, y.cpcRev)],
    [`CPC, nutrients & seeds EBIT (₹${n0(act.cpcEbit)} cr)`, g(act.cpcEbit, q1.cpcEbit), g(act.cpcEbit, y.cpcEbit)],
    [`TAN revenue (₹${n0(act.tanRev)} cr; first quarter)`, null, null],
  ],
  geos: [
    [`Urea sales (${act.uVol.toFixed(2)})`, g(act.uVol, q1.uVol), g(act.uVol, y.uVol)],
    [`Urea production (${act.uProd.toFixed(2)})`, g(act.uProd, q1.uProd), g(act.uProd, y.uProd)],
    ['of which Gadepan-III sales (3.49)', g(3.49, 3.29), null],
    [`Complex fertilisers sales (${act.cfVol.toFixed(2)})`, g(act.cfVol, q1.cfVol), g(act.cfVol, y.cfVol)],
    ['of which DAP/TSP (0.71)', g(0.71, 0.25), g(0.71, 2.32)],
    ['of which NPK (1.70)', g(1.70, 2.42), g(1.70, 1.66)],
    ['of which MOP (0.63)', g(0.63, 0.13), g(0.63, 0.52)],
  ],
  kpis: [
    ['Urea realisation (₹/t)', n0(act.uRev / act.uVol * 100), n0(q1.uRev / q1.uVol * 100), 'Gas US$20.2/mmBtu (NCV) in Q2, ~US$24.5 at the call; passed through in subsidy'],
    ['Urea segment EBIT (₹/t)', n0(act.uEbit / act.uVol * 100), n0(q1.uEbit / q1.uVol * 100), `Q2FY26 ₹${n0(y.uEbit / y.uVol * 100)}/t. Gadepan-III under NIP-2012 until 30-Nov-2026`],
    ['Traded fertiliser realisation (₹/t)', n0(act.cfRev / act.cfVol * 100), n0(q1.cfRev / q1.cfVol * 100), 'DAP sales cut by ~1.5 lakh t (fixed-margin product); no inventory write-down'],
    ['TAN segment EBIT (₹ cr / %)', '12 / 18.0', '–', 'Commercial from 20-Aug; WNA 24,985 t, ANS 16,269 t, HDAN 554 t sold incl. trial'],
    ['IMACID share of profit (₹ cr)', '(3)', '(25)', 'Resumed at lower capacity; sulphur scarce and costly (Q2FY26 +₹47 cr)'],
    ['Subsidy received (₹ cr)', '3,299', '2,481', 'H1 ₹5,780 cr (−9% YoY); ~₹1,300 cr more in October'],
    ['Subsidy receivable, 30-Sep (₹ cr)', '4,157', '1,954 (Mar-26)', 'Urea gas escalation ~₹1,150 cr, POS-pending stock ~₹1,500 cr, DAP ~₹350 cr'],
    ['Borrowings, standalone (₹ cr)', '1,668', '963 (Mar-26)', `Finance cost ₹${r1(act.int)} cr (Q1 ₹16.8 cr)`],
    ['Depreciation (₹ cr)', r1(act.dep).toString(), '89.1', 'TAN capitalised at ~₹1,500 cr; ~₹70 cr a year of D&A'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Abhay Baijal, Managing Director', 'I am not in the business of giving guidance, but I would say that we will more or less maintain this for the 3rd Quarter. Going forward in the 4th Quarter, we will see.', 'call'],
  ['Abhay Baijal, Managing Director', 'The one that really absorbed the pressure in prices was the traded fertilizer segment.', 'call'],
  ['Abhay Baijal, Managing Director', 'We have soft-pedaled or dialed-down DAP sales by almost 1.5 lakh tons, which as you know, currently is a fixed-margin business.', 'call'],
  ['Abhay Baijal, Managing Director', 'Definitely, there will be an impact on EBITDA going forward. What is the quantum of it? That we will know, I think, very soon, because the policy expires by end of November.', 'call'],
  ['Abhay Baijal, Managing Director', 'As long as the prices remain elevated, this subsidy problem would be also in a similar situation of going up.', 'call'],
  ['Vivek Misra, Business Head, TAN', 'We expect that now with the demand increasing in the 3rd and 4th Quarter, the pricing power to become stronger, and the margin should improve in these two quarters.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));
// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segOf = k => A.segments.find(s => s.key === k), seg0 = k => A0.segments.find(s => s.key === k);
const k3 = o => ['FY27E', 'FY28E', 'FY29E'].map(y => o[y] / 1000);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Urea realisation (₹ \'000/t)', k3(A0.ureaBuild.realisationPerT), k3(A.ureaBuild.realisationPerT)],
    ['Urea EBITDA (₹ \'000/t)', k3(A0.ureaBuild.ebitdaPerT), k3(A.ureaBuild.ebitdaPerT)],
    ['Traded fertiliser revenue growth (%)', seg0('cf').growth, segOf('cf').growth],
    ['CPC, nutrients & seeds revenue growth (%)', seg0('cpc').growth, segOf('cpc').growth],
    ['TAN EBITDA margin (%)', seg0('tan').marginPct, segOf('tan').marginPct],
    ['Finance cost (₹ cr)', A0.interest, A.interest],
    ['IMACID share of profit (₹ cr)', [65, 130, 145], [-8, 100, 130]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ch = (a, b) => r1((a / b - 1) * 100).toFixed(1), sgn = v => (v > 0 ? '+' : '') + v;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'CHAMBLFERT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Urea carries the quarter; the Gadepan-III reset still decides FY28. ${rating} retained, target ₹${n0(V.tp)}`,
  verdict: `A beat on our path at EBITDA (${sgn(ch(act.ebitda, est.ebitda))}%) and PAT (${sgn(ch(act.pat, est.pat))}%), all from urea; traded fertilisers and crop protection were weaker. FY27E EPS ${sgn(ch(ne[0], oe[0]))}%, FY28-29E ${ch(ne[1], oe[1])}% / ${ch(ne[2], oe[2])}%: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on an unchanged 8.8x Sep-28E P/E. At ₹${PX.toFixed(2)} the stock is fairly priced (${r1(upside)}%): ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${ch(act.rev, y.rev)}% YoY) was ${Math.abs(ch(act.rev, est.rev))}% below our path, but EBITDA ₹${n0(act.ebitda)} cr (margin ${r1(mg(act))}%) beat it by ${ch(act.ebitda, est.ebitda)}% and PAT ₹${n0(act.pat)} cr (${ch(act.pat, y.pat)}% YoY; EPS ₹${act.eps}) by ${ch(act.pat, est.pat)}%. Urea did it: sales ${act.uVol.toFixed(2)} lakh t (production ${act.uProd}, 107% of capacity), realisation ₹${n0(act.uRev / act.uVol * 100)}/t on US$20.2 gas, segment EBIT ₹${n0(act.uEbit)} cr (+${ch(act.uEbit, y.uEbit)}% YoY, ₹${n0(act.uEbit / act.uVol * 100)}/t).`,
    `Traded fertilisers absorbed the squeeze (MD): volume ${ch(act.cfVol, y.cfVol)}% to ${act.cfVol} lakh t as DAP, a fixed-margin product, was cut by ~1.5 lakh t; segment margin ${r1(mg(act, 'cfEbit', 'cfRev'))}% after Q1's 13.7%. CPC revenue ${ch(act.cpcRev, y.cpcRev)}% in a 12.6% monsoon deficit (margin 26.8%). TAN began: ₹${n0(act.tanRev)} cr of revenue at an 18% EBIT margin in 41 days.`,
    'Cash is the weak spot: subsidy receivables ₹4,157 cr (2.1x March) and standalone borrowings ₹1,668 cr as gas rose to ~US$24.5; finance cost ₹22 cr; IMACID lost ₹3 cr on scarce sulphur.',
    `What changed: urea at ₹7,500/t of EBITDA (was ₹6,520) and an earlier, richer TAN lift FY27E EPS to ₹${r1(ne[0])}; a lower CPC base, weaker IMACID and higher finance cost trim FY28-29E. The Gadepan-III reset (from 1-Dec, size still unknown on 4-Nov) stays at ₹3,000/t in our base; the bear case now takes ~₹6,000/t.`,
  ],
  results, ops, quotes,
  keyFinNote: 'EBITDA excludes other income and the IMACID share (both below EBITDA); FY27E has Gadepan-III on NIP-2012 economics to 30-Nov-2026 and ₹3,000/t lower from 1-Dec.',
  view: [
    `The initiation's HOLD rested on one trade-off: urea earns well today, but Gadepan-III leaves NIP-2012 and FY28E EPS falls. Q2 shows the urea engine at full power before the reset. H1 urea EBITDA was ~₹8,490/t (H1FY26 ~₹6,780/t; our FY27E ₹6,520/t), on Gadepan-III's dollar-linked price at ₹95/US$, efficiency savings that are worth more at US$20+ gas, and plants run above capacity. Most of that excess is what the reset targets, so we take it into FY27E (₹7,500/t: H2 at FY26's seasonal ratio to H1, less four months of the cut) but leave FY28-29E unchanged at ₹5,270/₹5,320 per t.`,
    `The call fixed the date of the reset, not its size: the NIP-2012 period "expires by end of November" and a new formula applies from 1-Dec. Asked for a range, the MD said it "can be anything" and gave "₹6,000 to ... ₹9,000" without a unit; a participant's reading (₹6,000-8,000/t, ₹700-1,000 cr of EBITDA a year) was neither confirmed nor corrected. Our ₹3,000/t (~₹390 cr a year, close to Elara and IIFL) is below that reading. We keep it in the base, as no formula was public on 4-Nov, and widen the bear case to ~₹6,000/t (bear ₹${n0(SC.bear.tp)}). Each ₹1,000/t is ~₹130 cr of EBITDA, ~₹2.4 of EPS and ~₹21 on our target.`,
    `Elsewhere the quarter was weaker than our path. Traded fertilisers: FY27E volume 10.0 lakh t (was 11.0) at ~3.75% in H2; Rabi NBS rates were still pending at the call. CPC: FY27E ₹${n0(F.seg.cpc.revenue[0])} cr (−2%; we had +15%) after a −9% H1, margin 24.5%; FY28-29E growth kept at 18%/16% on the lower base. TAN: FY27E ₹${n0(F.seg.tan.revenue[0])} cr at 28% EBITDA (was ₹360 cr at 20%); FY28-29E unchanged at 25% as new capacity and imports arrive. Below EBITDA: finance cost ₹90/₹40/₹20 cr (was ₹40/₹15/₹15 cr) on subsidy receivables; IMACID −₹8/₹100/₹130 cr (was ₹65/₹130/₹145 cr). Net: FY27E EPS ${sgn(ch(ne[0], oe[0]))}%, FY28E ${ch(ne[1], oe[1])}%, FY29E ${ch(ne[2], oe[2])}%.`,
    `The stock fell from ₹409 at our initiation to ₹354 by 30-Oct and rose 3.3% on 4-Nov to ₹${PX.toFixed(2)} after the results: ${(PX / pe.metric).toFixed(1)}x our Sep-28E EPS of ₹${r1(pe.metric)}, against our 8.8x. The market already prices a reset roughly like ours; the Gadepan-III formula, due by 1-Dec, is the next catalyst in either direction.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 8.8x Sep-28E EPS (the stock's 10.1x one-year-forward median since Apr-2021 less the 12% median de-rating of seven listed fertiliser peers at initiation), as most of the street values Chambal on P/E. The quarter changes the earnings path, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}; unrounded ₹${n0(pe.value)}), ${Math.abs(r1(upside))}% ${upside < 0 ? 'below' : 'above'} the 4-Nov-2026 close of ₹${PX.toFixed(2)}. As at initiation, EV/EBITDA and DCF read higher (₹${n0(ev.value)}, ₹${n0(dcf.value)}): they ignore the TAN plant's depreciation and the tax on treasury income.`,
    scen: [['Bear', SC.bear.tp, '7x Sep-28E: Gadepan-III cut ~₹6,000/t, traded NPK loss-making for a season, TAN prices fall'], ['Base', V.tp, '8.8x Sep-28E; Gadepan-III ₹3,000/t lower from 1-Dec'], ['Bull', SC.bull.tp, '11x: Gadepan-III cut ~₹1,500/t, traded margins near FY25, CPC 20%+, TAN firm']],
  },
  risks: [
    'Gadepan-III: the formula from 1-Dec-2026 may cut more than our ₹3,000/t (each ₹1,000/t ≈ ₹21 on our target), or less if it recognises the plant\'s undepreciated cost.',
    'Subsidy and working capital: receivables doubled in six months; if gas stays near US$24 and payments lag, borrowings and finance cost exceed our ₹90 cr.',
    'Rabi NBS rates (pending on 4-Nov) and import costs decide whether traded NPK keeps ~4%; DAP remains a fixed-margin product.',
    'IMACID: sulphur shortages keep the JV near break-even; the P2O5 expansion (2027) may slip.',
    'Upside: TAN margins hold near Q2\'s level into FY28, or a fourth urea plant under NIPU-2026 is approved on attractive terms (not in our numbers).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results and earnings presentation, the 4-Nov-2026 earnings call (held in the morning; transcript later filed with BSE/NSE), results-day news, and the 4-Nov closing price (NSE bhavcopy). Rabi 2026-27 NBS rates and the Gadepan-III formula were not yet announced.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CHAMBLFERT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; model price ₹${M.price.last} (${M.price.lastDate}); est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)}; EPS chg ${ne.map((v, i) => ch(v, oe[i])).join('/')}`);
