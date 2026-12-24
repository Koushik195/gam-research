// The Ramco Cements Q2FY27 results update (dated 6-Nov-2026, the trading day after the results, declared after market
// on 5-Nov-2026 with the Investor Update 2QFY27/1HFY27; management commentary as reported by MOFSL on 5-Nov). Writes
// data/raw/RAMCOCEM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/RAMCOCEM.json; old estimates are the initiation's (history.json), old drivers the initiation's
// assumptions (versions/2026-09-30-initiation.json). Assumptions were revised by the Team A scratch script assump-q2.js
// (from the initiation file, the build synced as RAMCOCEM.val.js does; val.js itself is not run).
// Team B started this on 22-Dec-2026; Team A re-checked every number against the sources and finished it on 23-Dec-2026.
// Usage: node src/model.js RAMCOCEM && node tools/authoring/RAMCOCEM.update-Q2FY27.js && node src/model.js RAMCOCEM
// Do NOT expect tools/authoring/RAMCOCEM.js to rebuild the initiation: it exits once assumptions.asOf moves past 30-Sep.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RAMCOCEM', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RAMCOCEM.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`RAMCOCEM model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
const cb = A.cementBuild, cb0 = A0.cementBuild;

// Sources (all public by 6-Nov-2026).
const SRC = {
  iu: { t: 'The Ramco Cements, financial results and Investor Update 2QFY27 / 1HFY27, filed with NSE/BSE on 5-Nov-2026 (declared 18:12 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8241738a-0d19-449f-ad89-36a0aa7bcdae.pdf' },
  mosl: { t: 'Motilal Oswal (MOFSL), The Ramco Cements 2QFY27 results update, 5-Nov-2026 (Neutral, TP ₹850; pre-results estimates and management commentary)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/b4f5c91b_TRCL-20261105-MOFSL-RU-PG008.pdf' },
  elara: { t: 'Elara Capital, The Ramco Cements results note, 6-Nov-2026 (Accumulate, TP ₹925; consensus EBITDA ~₹2.8 bn)', url: 'https://investmentguruindia.com/newsdetail/accumulate-the-ramco-cements-ltd-for-target-rs-925-by-elara-capital721324' },
  tb: { t: 'Trade Brains, results report, 6-Nov-2026 (consolidated results; 6-Nov close ₹817.35)', url: 'https://tradebrains.in/indian-markets/ramco-cements-q2-net-profit-declines-477-yoy-to-4043-cr-on-higher-fuel-costs-revenue-rises-10-12789174' },
  sov: { t: 'Sovrenn results page (declaration time 5-Nov-2026, 18:12 IST; other income and exceptional items)', url: 'https://www.sovrenn.com/financial-results/the-ramco-cements' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily prices', url: 'https://www.screener.in/company/RAMCOCEM/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (30-Sep-2026): volume at the FY27E growth rates (cement 19.9 MT,
// +9.2% on FY26's 18.22 MT; construction chemicals 0.68 MT, +16% on 0.586 MT) applied to Q2FY26 (4.40 MT and 1.48 lakh t);
// cement revenue per tonne at the FY27E ₹4,900 and construction chemicals ₹6,300/t, other operating revenue 0.2%.
// EBITDA: "Q2FY27 is the weakest quarter ... H2 recovers to ~₹800/t ... FY27E EBITDA ₹1,482 cr on 20.6 MT", so
// Q2 = FY27E EBITDA less Q1 (₹306.45 cr) less H2 at ₹800/t on the remaining volume. PBT before exceptional items adds a
// third of the FY27E other income left after Q1 and deducts a third of the depreciation and finance cost left after Q1;
// PAT at 25% tax (the initiation's rate), no exceptional items.
const IF = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'RAMCOCEM.json'), 'utf8')).forecast.F;
const q1 = { vol: 4.615, cem: 4.48, rev: 2273.05, nsr: 2182.86 / 4.48 * 10, ebitda: 306.45, oi: 6.74, dep: 189.84, int: 95.58, pbtx: 27.77, pat: 31.23, eps: 1.32 };
const est = { cem: 4.40 * cb0.cementVol[0] / 18.22, cc: 0.148 * cb0.ccVol[0] / 0.586, nsr: cb0.cementNsr[0] };
est.vol = est.cem + est.cc;
est.rev = (est.cem * est.nsr + est.cc * cb0.ccRpt[0]) / 10 * (1 + cb0.otherPct[0] / 100);
const h2vol = (cb0.volume[0] - q1.vol - est.vol);
est.ebitda = IF.ebitda[0] - q1.ebitda - h2vol * 800 / 10; est.ept = est.ebitda / est.vol * 10;
est.pbtx = est.ebitda + (IF.otherIncome[0] - q1.oi) / 3 - (IF.dep[0] - q1.dep) / 3 - (IF.interest[0] - q1.int) / 3;
est.pat = est.pbtx * 0.75; est.eps = est.pat / sh;
// Actuals: consolidated (results; Investor Update p.13-15; Screener). Cement revenue per tonne = standalone cement
// revenue / cement volume. PAT and EPS attributable, reported (Q2 includes a ₹4.80 cr gain on non-core land; Q1 ₹12.62 cr).
const act = { vol: 4.942, cem: 4.738, rev: 2462.75, nsr: 2327.51 / 4.738 * 10, ebitda: 326.34, pbtx: 50.22, pat: 40.43, eps: 1.71 };
const ly = { vol: 4.548, cem: 4.40, rev: 2238.74, nsr: 2147.58 / 4.40 * 10, ebitda: 388.01, pbtx: 99.83, pat: 77.34, eps: 3.27 };
const ML = { vol: 4.80, rev: 2330, ebitda: 488 * 4.80 / 10, ept: 488 };
for (const o of [est, act, ly, q1, ML]) { o.m = o.ebitda / o.rev * 100; if (!o.ept) o.ept = o.ebitda / o.vol * 10; }
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'MOFSL est.', 'Var. vs MOFSL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Sales volume (MT)', a: act.vol, e: est.vol, c: ML.vol, y: ly.vol, q: q1.vol, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: ML.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Cement revenue per tonne (₹)', a: act.nsr, e: est.nsr, c: null, y: ly.nsr, q: q1.nsr, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: ML.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.m, e: est.m, c: ML.m, y: ly.m, q: q1.m, f: 'pct', bp: true },
    { k: 'EBITDA per tonne (₹)', a: act.ept, e: est.ept, c: ML.ept, y: ly.ept, q: q1.ept, f: 'n0' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbtx, e: est.pbtx, c: null, y: ly.pbtx, q: q1.pbtx, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated; EBITDA on Screener basis, before other income (company basis ₹333 cr incl. other income; ₹669/t standalone). GAM est. = the quarterly path implied by the initiation: volume at the FY27E growth rates (cement +9.2% on 4.40 MT, construction chemicals +16% on 1.48 lakh t), cement revenue/t at the FY27E ₹4,900; EBITDA = FY27E ₹1,482 cr less Q1's ₹306 cr less H2 at ~₹800/t on the remaining ${r1(h2vol)} MT = ₹${n0(est.ebitda)} cr (₹${n0(est.ept)}/t); PBT adds a third of the FY27E other income left after Q1 and deducts a third of the depreciation and finance cost left; PAT at 25% tax, no exceptional items. MOFSL est. = its pre-results estimate (5-Nov note); it expected PBT of about −₹40 cr and a ₹28 cr loss. Consensus EBITDA ~₹280 cr (Elara Capital, 6-Nov): actual +${Math.round((act.ebitda / 280 - 1) * 100)}%. Q2 PAT includes a ₹4.8 cr gain on non-core land (Q1 ₹12.6 cr).`,
  src: [SRC.iu, SRC.tb, SRC.sov, SRC.mosl, SRC.elara],
};

const ops = {
  verticalsHead: 'Volume, price and unit profit', geosHead: 'Unit costs (standalone, per tonne)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Cement volume, 4.74 MT', pc(47.38, 44.80), pc(47.38, 44.00)],
    ['Construction chemicals volume, 2.04 lakh t', pc(2.04, 1.35), pc(2.04, 1.48)],
    ['Total volume, 4.94 MT', pc(act.vol, q1.vol), pc(act.vol, ly.vol)],
    [`Cement revenue per tonne, ₹${n0(act.nsr)}`, pc(act.nsr, q1.nsr), pc(act.nsr, ly.nsr)],
    ['Construction chemicals revenue, ₹131 cr', pc(130.77, 216.88 - 130.77), pc(130.77, 87.26)],
    [`EBITDA per tonne (Screener basis), ₹${n0(act.ept)}`, pc(act.ept, q1.ept), pc(act.ept, ly.ept)],
  ],
  geos: [
    ['Power and fuel, ₹1,397', pc(1397, 1326), pc(1397, 1029)],
    ['Fuel cost per 000 kcal, ₹1.99', pc(1.99, 1.85), pc(1.99, 1.49)],
    ['Logistics, ₹1,065', pc(1065, 1061), pc(1065, 1044)],
    ['Employee cost, ₹310', pc(310, 329), pc(310, 318)],
    ['Other expenditure incl. packing, ₹620', pc(620, 634), pc(620, 578)],
    ['TN limestone levy expensed, ₹69 (₹33 cr, to 22-Aug only)', pc(69, 84), null],
  ],
  kpis: [
    ['Cement capacity / utilisation', '27.17 MTPA / 72%', '26.44 MTPA / 70%', 'Jayanthipuram debottlenecked (+0.73 MTPA); Kolimigundla 3.15 MTPA clinker by Dec-26; ~31 MTPA by Mar-27'],
    ['Volume share South / East', '83% / 17%', '83% / 17% (Q2FY26)', 'South trade prices +1% vs the Jun-26 exit, East flat; prices up in both in October (MOFSL)'],
    ['Premium share South / East', '32% / 23%', '28% / 23%', 'Q2FY26: 30% / 24%; new premium packaging lowers packing cost'],
    ['Fuel mix: coal / pet coke / alternative', '72% / 27% / 1%', '83% / 16% / 1%', 'Q2FY26: 49% / 50% / 1%; fuel stocks kept low until prices correct (MOFSL)'],
    ['Green power share', '50%', '37%', 'Q2FY26: 48%; a 15 MW WHRS comes with Kolimigundla Line II'],
    ['Gross / net debt (₹ cr)', '3,963 / 3,921', '3,852 / 3,664 (Mar-26)', 'Working capital +₹352 cr in H1; effective rate 7.04%'],
    ['Capex (₹ cr)', '197', '176', 'H1 ₹373 cr; FY27 ₹800 cr guided'],
    ['Construction chemicals revenue per tonne', '₹6,410', '₹6,379', 'Hard Worker: ₹390 cr net revenue in its first 12 months; a 1.2 lakh t Kolimigundla unit (₹20 cr) by Q2FY28'],
    ['Profit on sale of non-core assets (₹ cr, exceptional)', '4.8', '12.6', '₹29 cr realised in H1 of the ~₹150 cr left to sell (cash flow)'],
  ],
  src: [SRC.iu, SRC.mosl],
};

const quotes = [
  'Sale volume increased by 9% YoY and 7% QoQ despite demand disruption due to monsoon; Average Cement prices improved by 2% YoY & 1% QoQ',
  'Power & fuel cost / T has increased by 36% YoY and 5% QoQ in view of fuel price increase due to West Asia War',
  'The levy has been disputed effective from 22-8-2026, in view of the cessation of such levy through MMDR Amendment Act, 2026.',
  'Other Expenditure increased due to increase in packing material cost per ton by 30% YoY in H1FY27 in view of increase in polymer prices due to West Asia War',
  'Clinkering unit at Kolimigundla with a capacity of 3.15 MTPA is expected to be commissioned ahead of schedule by Dec-26.',
  'Despite annual increments & ramping up of manpower for construction chemicals business, employee cost per ton reduced by 4% YoY in 1HFY27 due to operating leverage',
].map(text => ({ who: 'The Ramco Cements (company statement)', text, src: 'Investor Update 2QFY27 / 1HFY27, filed 5-Nov-2026' }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, before exceptional items (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Cement volume (MT)', cb0.cementVol, cb.cementVol],
    ['Construction chemicals volume (lakh t)', cb0.ccVol.map(v => v * 10), cb.ccVol.map(v => v * 10)],
    ['Cement revenue per tonne (₹)', cb0.cementNsr, cb.cementNsr],
    ['EBITDA per tonne (₹)', cb0.ebitdaPerTonne, cb.ebitdaPerTonne],
    ['Finance cost (₹ cr)', A0.interest, A.interest],
  ],
};
const chE = i => Math.round((F.ebitda[i] / old.ebitda[i] - 1) * 1000) / 10, chP = i => Math.round((ne[i] / oe[i] - 1) * 100);

// Derived figures for the text (all from the sources above or this build).
const sg = v => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(1), sgi = v => (v < 0 ? '−' : '+') + Math.abs(v);
const r5 = v => Math.round(v / 5) * 5;
const h1 = { ebitda: q1.ebitda + act.ebitda, vol: q1.vol + act.vol }, h1ept = h1.ebitda / h1.vol * 10;
const h2ept = (F.ebitda[0] - h1.ebitda) / (cb.volume[0] - h1.vol) * 10;
const h2nsr = (cb.cementVol[0] * cb.cementNsr[0] / 10 - 4510.37) / (cb.cementVol[0] - 9.218) * 10;
const exLevy = (act.ebitda + 33) / act.vol * 10, cons = 280;
const FV = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'RAMCOCEM.json'), 'utf8')).forecast.dcf;
const ev = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pe0 = FV.blend.methods.find(m => m.key === 'pe'), dcf0 = FV.blend.methods.find(m => m.key === 'dcf');
const P = V.sotp.parts, op = P[0], nd = P[1], st = P[2], op0 = FV.sotp.parts[0];
const seg = A.segments[0], sv = (cb.volume[1] + cb.volume[2]) / 2, per50 = sv * 50 / 10 * op.mult / sh;
const scEpt = d => [1, 2].map(i => r5(F.sales[i] * (seg.marginPct[i] + d) / 100 / cb.volume[i] * 10));
const bullE = scEpt(A.scenarios.bull.segments.cement.marginDelta), bearE = scEpt(A.scenarios.bear.segments.cement.marginDelta);
const px = M.price.last, MB = A.valuation.parts[0].multiple;
const out = {
  symbol: 'RAMCOCEM', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volume and price beat fuel in Q2 (₹${n0(act.ept)}/t); dearer fuel trims FY28-29E. TP ₹${n0(V.tp)}, BUY retained`,
  verdict: `A beat on volume and price: EBITDA ₹${n0(act.ebitda)} cr was ${Math.round(pc(act.ebitda, est.ebitda))}% above our path and ~${Math.round(pc(act.ebitda, cons))}% above consensus, though fuel held it to ₹${n0(act.ept)}/t. Fuel is not easing, so we cut FY28-29E EBITDA per tonne by ₹15-20 and EPS by ${Math.abs(chP(1))}% / ${Math.abs(chP(2))}%, and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(px)} the upside is ${Math.round(V.upside)}%: BUY.`,
  takeaways: [
    `Volume ${act.vol.toFixed(2)} MT (${sg(pc(act.vol, ly.vol))}% YoY, ${sg(pc(act.vol, q1.vol))}% QoQ; our path ${est.vol.toFixed(2)} MT): cement 4.74 MT (+8%) at 72% utilisation, construction chemicals 2.04 lakh t (+38%). Cement revenue per tonne ₹${n0(act.nsr)} (${sg(pc(act.nsr, ly.nsr))}% YoY, ${sg(pc(act.nsr, q1.nsr))}% QoQ) on a South-heavy mix; revenue ₹${n0(act.rev)} cr (+10% YoY), in line with our ₹${n0(est.rev)} cr.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${sg(pc(act.ebitda, ly.ebitda))}% YoY), ₹${n0(act.ept)}/t: ${Math.round(pc(act.ebitda, est.ebitda))}% above our ₹${n0(est.ebitda)} cr path and ${Math.round(pc(act.ebitda, ML.ebitda))}% above MOFSL. Power and fuel rose ₹368/t YoY to ₹1,397 (fuel ₹1.99 per 000 kcal vs ₹1.49) and packing ~30%; the TN levy was expensed only to 22-Aug (₹33 cr). PBT before exceptional items ₹50 cr (our ₹${n0(est.pbtx)} cr); reported PAT ₹40 cr (−48% YoY) incl. a ₹4.8 cr gain on non-core assets.`,
    `Not yet the proof we asked for. At initiation we said another quarter at Q1's EBITDA per tonne after the levy's end would change our mind. Q2 was ₹${n0(act.ept)}/t, but the levy was in the P&L for 53 of its 92 days: without it, ~₹${n0(exLevy)}/t. Q3 is the first clean quarter: prices rose in South and East in October, but fuel is dearer still and Ramco is keeping fuel stocks low until prices correct.`,
    `What changed: EBITDA per tonne ₹${cb.ebitdaPerTonne.join(' / ')} for FY27-29E (was ${cb0.ebitdaPerTonne.join(' / ')}) as we no longer assume fuel eases; FY27E cement revenue per tonne ₹${n0(cb.cementNsr[0])} (was ${n0(cb0.cementNsr[0])}) and construction chemicals ${r1(cb.ccVol[0] * 10)} lakh t (was ${r1(cb0.ccVol[0] * 10)}). EPS ${sgi(chP(0))}% / ${sgi(chP(1))}% / ${sgi(chP(2))}%; 14x Sep-28E EV/EBITDA unchanged; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    `The initiation called Q2FY27 the quarter of peak fuel cost and only part of the levy relief, with H2 recovering to ~₹800/t and FY28E at ₹830/t as the levy's end (~₹85/t) and easing fuel lifted margins. Half of that is on track: the levy is disputed from 22-Aug-2026 and was expensed for only part of Q2 (₹33 cr vs ~₹39 cr in Q1), and volume grew 9% before Kolimigundla's clinker line arrives. The other half has gone the wrong way: blended fuel rose again to ₹1.99 per 000 kcal (Q1 ₹1.85, a year ago ₹1.49) with Brent near US$115 and the rupee ~10% weaker. Q2 beat our path because volume, price and the partial levy relief more than offset fuel.`,
    `Volume and price: H1 cement volume was 9.22 MT (+10%). We keep FY27E cement at 19.9 MT (H2 10.7 MT, +8.7% on H2FY26), helped by the 0.73 MTPA Jayanthipuram debottlenecking (27.17 MTPA now) and Kolimigundla's 3.15 MTPA clinker line by Dec-26 (~31 MTPA by Mar-27); FY28-29E stay at 21.7 / 23.2 MT. Construction chemicals rise to ${r1(cb.ccVol[0] * 10)} lakh t in FY27E on H1's +26%. Cement revenue per tonne is ₹${n0(cb.cementNsr[0])} in FY27E (H2 ~₹${n0(r5(h2nsr))}, keeping part of the October rise); FY28-29E stay at ₹4,975 / 5,075 because new southern supply, Ramco's own included, caps price.`,
    `Margins: H1 EBITDA per tonne was ₹${n0(h1ept)}. We assume ~₹${n0(r5(h2ept))} in H2: the levy out of the P&L (~₹75/t against H1), October prices and Q4 operating leverage, less ₹30-50/t of further fuel cost, so FY27E ₹${cb.ebitdaPerTonne[0]} (was ${cb0.ebitdaPerTonne[0]}). For FY28-29E we take ₹${cb.ebitdaPerTonne[1]} / ${cb.ebitdaPerTonne[2]} (was ${cb0.ebitdaPerTonne[1]} / ${cb0.ebitdaPerTonne[2]}): fuel stays ~10% above FY26 for longer, partly offset by green power (50% in Q2) and the 15 MW WHRS at Kolimigundla. Finance cost is ₹${A.interest.join(' / ')} cr (was ${A0.interest.join(' / ')}) as net debt rose ₹257 cr in H1 to ₹3,921 cr on a ₹352 cr working-capital build. EPS before exceptional items ₹${ne.map(r1).join(' / ')} (was ${oe.map(r1).join(' / ')}). MOFSL's post-results ₹700 / 804 a tonne for FY27-28E (its basis) is close to ours.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${op.mult}x Sep-28E EBITDA ₹${n0(op.metric)} cr = ₹${n0(op.value)} cr; less net debt at Sep-27E ₹${n0(-nd.value)} cr; plus listed group stakes ₹${n0(st.value)} cr (30-Sep-2026 market value less 20%, net of book)`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiples (14x Sep-28E EV/EBITDA: Ramco's own one-year-forward median × the cement sector's de-rating; 25x P/E as a cross-check; listed stakes at the 30-Sep-2026 marks): five weeks on, only the earnings change. Sep-28E EBITDA falls ${Math.abs(r1(pc(op.metric, op0.metric)))}% to ₹${n0(op.metric)} cr (each 1x ≈ ₹${n0(op.metric / sh)} a share). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 6-Nov-2026 close of ₹${px}: BUY while the price is below ~₹${n0(V.tp / 1.15)}. The stock rose 5.3% on 5-Nov before the results and 0.7% on 6-Nov; it is ${Math.abs(r1(pc(px, prev.price)))}% below the initiation price of ₹${prev.price}. The P/E (₹${n0(pe.value)}) and DCF (₹${n0(dcf.value)}) cross-checks stay below the target, as at initiation (₹${n0(pe0.value)} and ₹${n0(dcf0.value)}): this is still a multiple call. Post-results, MOFSL is at Neutral (TP ₹850, 13x FY28E EV/EBITDA) and Elara Capital at Accumulate (TP ₹925).`,
    scen: [['Bear', SC.bear.tp, `${MB.bear}x: new southern supply cuts prices as in Q3FY26 and fuel stays high; EBITDA/t ~₹${n0(bearE[0])}-${n0(bearE[1])} in FY28-29E`], ['Base', V.tp, `${MB.base}x Sep-28E EV/EBITDA`], ['Bull', SC.bull.tp, `${MB.bull}x (own median): levy gone, October prices hold, fuel normalises and 31 MTPA fills; ~₹${n0(bullE[0])}-${n0(bullE[1])}/t`]],
  },
  risks: [
    `Fuel: blended fuel ₹1.99 per 000 kcal and rising; with low fuel stocks Ramco buys at spot pet coke and coal prices and a weak rupee. Each ₹50/t of EBITDA on Sep-28E volume moves the target by ~₹${n0(per50)}.`,
    'Southern prices: ~31 MTPA of Ramco\'s own capacity by Mar-27 plus the leaders\' new plants; South prices fell 8% in Q3FY26 when capacity came in, and the October rise may not hold.',
    'TN levy: the dispute (from 22-Aug-2026, under the MMDR Amendment Act, 2026) could fail or a new state levy replace it; the ₹8.6 cr paid but not expensed in Q2 would then be charged and ~₹75-85/t would return to costs.',
    'Balance sheet: net debt ₹3,921 cr (~3x TTM EBITDA) rose in H1 on working capital; FY27 capex of ₹800 cr and the Karnataka greenfield (61% of mining land acquired) keep it high; deleveraging needs H2 cash flow and the ~₹120 cr of non-core assets left to sell.',
    `Upside: October prices hold, the levy stays out of the P&L and fuel corrects; our bull case (${MB.bull}x) has ~₹${n0(bullE[0])}-${n0(bullE[1])}/t in FY28-29E.`,
  ],
  estimates,
  keyFinNote: 'Consolidated, Screener basis (EBITDA before other income); FY26 PAT includes exceptional gains on land and investments and FY27E excludes H1\'s ₹17.4 cr profit on non-core assets; dividends declared were ₹2.00 (FY25) and ₹2.50 (FY26), as the DPS row uses Screener\'s payout series, which runs a year late.',
  asOfNote: 'Written with information public by the end of 6-Nov-2026: the 5-Nov-2026 results and Investor Update 2QFY27 / 1HFY27 (declared 18:12 IST, after the market), MOFSL\'s 5-Nov-2026 results note (its pre-results estimates and management commentary), Elara Capital\'s 6-Nov-2026 note (consensus EBITDA), results-day news, and the 6-Nov close (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RAMCOCEM Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} (₹${Math.round(est.ept)}/t) vs act ${act.ebitda}; est PAT ${r1(est.pat)} vs act ${act.pat}; H1 ept ${Math.round(h1ept)}, H2 ept ${Math.round(h2ept)}, H2 NSR ${Math.round(h2nsr)}, ex-levy ${Math.round(exLevy)}; bull ${bullE}, bear ${bearE}; per50 ${Math.round(per50)}`);
