// OFSS Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results; the board met
// 19:30-20:17 IST, after the close). Writes data/raw/OFSS/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios are read from data/models/OFSS.json; old estimates are the initiation's
// (history.json). Usage: node src/model.js OFSS && node tools/authoring/OFSS.update-Q2FY27.js && node src/model.js OFSS
// Does NOT touch initiation.json (tools/authoring/OFSS.js must not be re-run after the as-of moves).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'OFSS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'OFSS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`OFSS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pch = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 26-Oct-2026 close). OFSS holds no earnings call; management comment is in the press release.
const SRC = {
  pr: { t: 'OFSS Q2FY27 press release with consolidated statement of operations (streams, segments, geography), filed with BSE/NSE 23-Oct-2026 20:27 IST', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/8f9f14dd-473f-4824-9f8a-efac53fcbba2.pdf' },
  res: { t: 'OFSS unaudited standalone and consolidated results for the quarter ended 30-Sep-2026 (board outcome, notes on severance and the Q1 licence agreement), filed 23-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/4517dd5b-1ade-4c84-ac75-61fc03b27b59.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit) and daily close for 26-Oct-2026', url: 'https://www.screener.in/company/OFSS/consolidated/' },
  tl: { t: 'Trendlyne, Q2FY27 result summary (23-Oct-2026)', url: 'https://trendlyne.com/posts/5909945/q2fy27-quarterly-result-announced-for-oracle-financial-services-software-ltd' },
};

// GAM's Q2 estimate = the initiation's stated path (assumptions revenueBuild._why, _marginWhy, _treasuryWhy):
// each stream = Q2FY26 stream x (1 + FY27 Q2-Q4 growth: licence 10%, maintenance 8.5%, consulting 6.5%, services 5%),
// maintenance less Rs28 cr for the US bank; EBITDA 48.5%; other income = 3.65% x Rs5,478 cr net treasury / 4 + Rs2.25 cr
// misc; D&A Rs15 cr, finance cost Rs0.75 cr; tax 27.5%; EPS on 8.7072 cr shares.
const q2fy26s = [184.9, 578.4, 859.9, 165.6];          // licence, maintenance, consulting, services (Rs cr; press release)
const q2s = [259.9, 647.4, 808.5, 190.8];              // Q2FY27 actual
const q1s = [1366.1, 631.1, 938.6, 189.4];             // Q1FY27 actual (licence incl. the Rs935.3 cr perpetual deal)
const gOld = [10, 8.5, 6.5, 5], lossOld = [0, 28, 0, 0];
const estS = q2fy26s.map((v, i) => v * (1 + gOld[i] / 100) - lossOld[i]);
const est = { rev: estS.reduce((s, x) => s + x, 0) };
est.ebitda = est.rev * 0.485; est.oi = 0.0365 * 5478 / 4 + 2.25;
est.pat = (est.ebitda + est.oi - 15 - 0.75) * (1 - 0.275); est.eps = est.pat / 8.7072;
const act = { rev: 1906.6, ebitda: 926, oi: 65.5, pat: 702.4, eps: 80.66 };
const q1 = { rev: 3125.2, ebitda: 1876, oi: 77.6, pat: 1415.5, eps: 162.59 };
const q2fy26 = { rev: 1788.8, ebitda: 755, oi: 66.3, pat: 546.1, eps: 62.84 };
const mg = o => o.ebitda / o.rev * 100;
const SN = ['Licence & cloud fees', 'Maintenance fees', 'Product consulting', 'Services (Finergy)'];
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Q1 included the ₹935 cr perpetual licence' },
    ...SN.map((k, i) => ({ k: `  ${k} (₹ cr)`, a: q2s[i], e: estS[i], c: null, y: q2fy26s[i], q: q1s[i], f: 'n0' })),
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true, note: 'After ₹35 cr severance (50.4% before)' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: each revenue stream = Q2FY26 x (1 + the FY27 Q2-Q4 growth we modelled: licence +10%, maintenance +8.5%, consulting +6.5%, services +5%), less ₹28 cr of US-bank maintenance; EBITDA margin 48.5%; other income ₹${n0(est.oi)} cr; tax 27.5%. No consensus: OFSS has two to three covering brokers and we found no published poll or post-results note. EBITDA = Screener operating profit (company operating income ₹911 cr + D&A ₹14 cr). Q2FY27 includes ₹35.3 cr of severance (Q1: ₹178.2 cr).`,
  src: [SRC.pr, SRC.res, SRC.scr],
};

const ops = {
  verticals: [
    ['Licence & cloud fees (₹; QoQ vs Q1 ex the deal)', pch(259.9, 1366.1 - 935.3), pch(259.9, 184.9)],
    ['Maintenance fees (₹)', pch(647.4, 631.1), pch(647.4, 578.4)],
    ['Product consulting (₹)', pch(808.5, 938.6), pch(808.5, 859.9)],
    ['Products total (₹)', pch(1715.8, 1715.8 + 0), pch(1715.8, 1623.2)],
    ['Services, Finergy (₹)', pch(190.8, 189.4), pch(190.8, 165.6)],
  ],
  geos: [
    ['Americas (₹; QoQ vs Q1 ex the deal)', pch(654.1, 1703.7 - 935.3), pch(654.1, 753.1)],
    ['Europe (₹)', pch(322.8, 314.9), pch(322.8, 265.2)],
    ['Asia Pacific (₹)', pch(380.7, 499.1), pch(380.7, 322.7)],
    ['Middle East & Africa (₹)', pch(385.7, 411.6), pch(385.7, 306.6)],
    ['India (₹)', pch(163.3, 195.9), pch(163.3, 141.2)],
  ],
  kpis: [
    ['Products segment margin (%)', '52.3', '–', 'Q2FY26 47.8%; segment result ₹898 cr (+16% YoY)'],
    ['Services segment margin (%)', '35.6', '–', 'Q2FY26 23.9%; result ₹68 cr (+71% YoY)'],
    ['Remaining performance obligation (₹ cr)', '7,211', '–', '+14% YoY: the order book still grows'],
    ['Employee cost (₹ cr)', '783', '1,075', `Q2FY26 ₹815 cr; includes severance ₹35 cr (Q1 ₹178 cr)`],
    ['Net margin (%)', r1(act.pat / act.rev * 100).toFixed(1), r1(q1.pat / q1.rev * 100).toFixed(1), 'Q2FY26 30.5%; +6.3 pt YoY'],
    ['Licence share of revenue (%)', '13.6', '43.7', 'Q2FY26 10.3%; Q1 lifted by the US-bank deal'],
    ['Interim dividend (₹/share)', 'None', '–', 'Q2FY26 came with ₹130; none declared on 23-Oct-2026'],
    ['ESOP shares allotted in the quarter', '29,878', '37,006', 'Dilution ~0.03%; we keep 8.7072 cr shares'],
  ],
  src: [SRC.pr, SRC.res],
};
// Products total QoQ: Q1 products = Q1 revenue less services (Rs3,125.2 - 189.4 = 2,935.8 cr incl. the deal; 2,000.5 ex the deal)
ops.verticals[3] = ['Products total (₹; QoQ vs Q1 ex the deal)', pch(1715.8, 2935.8 - 935.3), pch(1715.8, 1623.2)];

const quotes = [
  ['Avadhut Ketkar, MD & CEO', 'We have delivered another strong quarter, reinforcing the growth momentum witnessed at the beginning of the financial year.', 'pr'],
  ['Avadhut Ketkar, MD & CEO', 'Our deep domain expertise, comprehensive portfolio of solutions, and advancements in AI-powered capabilities continue to position us strongly to address the evolving business needs of financial institutions worldwide.', 'pr'],
  ['Manish Bhandari, CFO', 'Our operating and net margins remained healthy during the quarter, reflecting the quality of our financial performance and commitment to operational efficiency.', 'pr'],
  ['Manish Bhandari, CFO', 'Our strong execution contributed to a net margin of 37% for the quarter, an increase of 6 percentage points year-on-year.', 'pr'],
  ['Press release, business highlights', 'A U.S.-based bank has expanded its investment by adding Oracle Extensibility Workbench to its existing suite of Oracle Banking products. (Fifteen deal wins listed, mostly add-ons and renewals; one new pan-European core-banking client.)', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const B = A0.revenueBuild, OB = { FY27E: [2205.3, 2500.6, 3778.4, 769.6], FY28E: [1371.6, 2647.7, 3982.8, 823.5], FY29E: [1481.3, 2846.3, 4281.6, 885.3] };
const yrs = ['FY27E', 'FY28E', 'FY29E'];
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
    ['Licence & cloud fees (₹ cr)', yrs.map(y => OB[y][0]), yrs.map(y => B[y][0])],
    ['Maintenance fees (₹ cr)', yrs.map(y => OB[y][1]), yrs.map(y => B[y][1])],
    ['Product consulting (₹ cr)', yrs.map(y => OB[y][2]), yrs.map(y => B[y][2])],
    ['Services (₹ cr)', yrs.map(y => OB[y][3]), yrs.map(y => B[y][3])],
    ['Treasury yield (%)', [3.65, 3.7, 3.7], A0.treasuryYield],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const out = {
  symbol: 'OFSS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margins beat, but consulting shrinks after the US-bank deal: estimates cut ~2%, SELL retained',
  verdict: `In line on revenue and profit, better on margin. We cut FY27-29E EPS by ${Math.abs(epsChg[0])}-${Math.abs(Math.min(...epsChg))}% and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock trades ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+6.6% YoY), 0.7% above our path. The mix moved against our build: licence & cloud fees +41% YoY and maintenance +12% (no visible loss from the US bank yet), but product consulting fell 6% YoY to ₹809 cr even with a ~5% weaker rupee, after the bank took over OFSS staff under the Q1 agreement. Americas revenue fell 13% YoY.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our 48.5%; 50.4% before ₹35 cr of severance), +640 bp YoY. Employee cost fell 4% YoY. PAT ₹${n0(act.pat)} cr (+29% YoY) was 1.5% above our ₹${n0(est.pat)} cr on higher other income (₹${act.oi} cr).`,
    'Remaining performance obligation ₹7,211 cr, +14% YoY; fifteen deal wins listed, mostly add-ons and renewals. No interim dividend was declared (Q2FY26: ₹130).',
    `What changed: we cut product consulting by 11-14% a year (FY27-29E) to Q2's run-rate and lift the margin by 100 bp to 49.5% from H2FY27 on the leaner cost base. Revenue falls 2.7-4.4%, EPS ${epsChg.map(x => x.toFixed(1)).join('% / ')}%. Method and 14.5x P/E unchanged; the stock is still ~1.8x our target.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation view that OFSS is a 7-8% growth, high-margin business whose share price discounts far more than that. Underlying revenue grew 6.6% YoY (2-3% in constant currency), nowhere near what the ~27x trailing P/E implies once Q1\'s one-off licence is stripped out.',
    'Consulting is the new negative. The US bank\'s Q1 buy-out included a transfer of OFSS personnel, and product consulting dropped to ₹809 cr from ₹939 cr in Q1 and ₹860 cr a year ago. We now carry H2FY27 consulting 10% below H2FY26 and rebuild FY28E from that run-rate (+6%). Licence and maintenance did better than we assumed, but licence is lumpy and we leave its growth unchanged. Maintenance showed no visible loss from the bank yet; we keep the ₹28 cr a quarter loss from Q3.',
    'Margins are the positive. The severance programme (₹214 cr in H1) and the staff transfer cut the cost base: employee cost fell to ₹783 cr from ₹815 cr a year ago while revenue rose 7%. We lift the margin to 49.5% from H2FY27 (was 48.5%), so EBITDA falls less than revenue (FY28E -2.5%). Higher cash yields (no interim dividend) add ~₹30 cr of other income in FY27E.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (14.5x P/E on Sep-28E EPS: OFSS's own one-year-forward median of 21.2x, de-rated by the IT sector's 31% fall vs its five-year median; derived at initiation) and roll nothing forward: four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 26-Oct-2026 close of ₹${n0(M.price.last)}. The stock rose 2.4% on 26-Oct, from ₹9,677 on 23-Oct, and is 7% below our initiation price of ₹${n0(prev.price)}. Even the bull case (₹${n0(SC.bull.tp)}) is below the price.`,
    scen: [['Bear', SC.bear.tp, '10x: more clients buy out licences, growth ~3%, margin ~46%'], ['Base', V.tp, '14.5x Sep-28E'], ['Bull', SC.bull.tp, '18x: cloud/AI products win new cores, licence +15% a year, margin ~50%']],
  },
  risks: [
    'Upside risk to our SELL: Oracle (72.4%) could make an open offer or delist OFSS, as speculation has periodically suggested; the price would then be set by the parent, not by earnings.',
    'Another large perpetual licence or buy-out like Q1\'s (₹935 cr) would lift a year\'s earnings sharply (we model none).',
    'A faster rupee depreciation: ~90% of revenue is earned abroad and costs are mostly in India.',
    'Downside to estimates: consulting keeps shrinking as more clients take implementation in-house or to partners; maintenance attrition from the US bank arrives larger than ₹28 cr a quarter.',
    'Dividend policy: OFSS pays out ~100% of profit; a lower payout or no special dividend changes the cash return the stock trades on.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results filing and press release (filed after market hours), results-day summaries, and the 26-Oct closing price (Screener.in daily series). OFSS does not hold an earnings call.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`OFSS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}, est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg}`);
