// Jaiprakash Power Ventures Q2FY27 (Jul-Sep 2026) results update, dated 21-Oct-2026: the trading day after the 19-Oct-2026
// results (board meeting Monday 19-Oct, 16:30-17:35 IST, after market; 20-Oct-2026 was an exchange holiday, Dussehra).
// JPVL holds no earnings call and publishes no quarterly volume or PLF data; no broker covers it (no consensus).
// Two modes:
//   node tools/authoring/JPPOWER.update-Q2FY27.js --assumptions   re-derives data/raw/JPPOWER/research/assumptions.json from
//       the initiation's drivers (versions/2026-09-30-initiation.json) with the Q2FY27 revisions below.
//   node tools/authoring/JPPOWER.update-Q2FY27.js                 writes data/raw/JPPOWER/research/updates/Q2FY27.json, read by
//       public/update.html. New estimates, target and scenarios come from data/models/JPPOWER.json; old estimates are the
//       initiation's (history.json).
// Build: --assumptions -> node src/model.js JPPOWER -> this script -> node src/model.js JPPOWER
// Price: NSE bhavcopy close (ClsPric) on 21-Oct-2026, ₹13.94 (19-Oct ₹14.91). Shares: 685.35 cr (JPPOWER.patch.js), unchanged.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JPPOWER', 'research');
const FILE = path.join(RD, 'assumptions.json');
const DATE = '2026-10-21', PX = 13.94;
const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100, r4 = x => Math.round(x * 1e4) / 1e4;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const I0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;

// Consolidated results filed 19-Oct-2026 (₹ lakh / 100). Q1FY27 as restated in this filing: revenue ₹1,724.03 cr and other
// expenses ₹45.23 cr (filed on 20-Jul as ₹1,775.70 cr and ₹96.90 cr: ₹51.67 cr now netted against revenue; EBITDA unchanged).
const Q2 = { rev: 1512.12, oi: 67.22, mat: 788.11, emp: 37.24, oth: 30.23, int: 83.81, dep: 118.49, pbtPre: 521.46, exc: 511.00, pbt: 10.46, tax: 10.46 - 33.34, pat: 33.34 };
const Q1 = { rev: 1724.03, oi: 30.79, mat: 882.61, emp: 37.17, oth: 45.23, int: 102.12, dep: 117.26, pbtPre: 570.43, exc: 193.63, pbt: 376.80, tax: 376.80 - 468.84, pat: 468.84 };
const LY = { rev: 1438.30, oi: 40.19, mat: 840.48, emp: 41.80, oth: 85.29, int: 99.76, dep: 119.15, pbtPre: 292.01, exc: 0, pbt: 292.01, tax: 292.01 - 182.10, pat: 182.10 };
for (const o of [Q2, Q1, LY]) o.ebitda = o.rev - o.mat - o.emp - o.oth;
const H1 = { rev: 3236.15, ebitda: Q1.ebitda + Q2.ebitda, oi: 98.01, int: 185.93, capex: 18.28, pat: 502.18, exc: 704.63, dtCredit: 115.01, cfo: 879.57, fvGain: 37.50, intInc: 56.03, stRepaid: 350.72 };
// Balance sheet (₹ cr): borrowings non-current + current; cash + other bank balances; non-current investments.
const BS = { sep: { debt: 2836.16 + 401.14, cash: 785.21 + 2094.62, inv: 520.80 }, mar: { debt: 2874.87 + 505.38, cash: 754.95 + 1253.90, inv: 483.09 } };
const nd = b => b.debt - b.cash - b.inv;

// Revisions (all from the 19-Oct filing and IEX's 6-Oct Q2 update; see the _q2fy27*Why notes).
const H2EBITDA = 600; // initiation's H2 path ₹513 cr; FY25 H2 ₹678 cr
const NET = 0.15; // ₹/kWh now netted against revenue (~₹52 cr a quarter)
const REV = { salesMu: I0.powerBuild.salesMu, revPerKwh: [4.07, 3.95 - NET, 3.95 - NET], ebitdaPerKwh: [r4((H1.ebitda + H2EBITDA) * 10 / I0.powerBuild.salesMu[0]), 1.17, 1.17] };
const OI = [180, 215, 240], INT = [350, 305, 270], CAPEX = [100, 150, 150];

const WHY = {
  seg: `Q2FY27: revenue ₹${n0(Q2.rev)} cr (+5.1% YoY), EBITDA ₹${n0(Q2.ebitda)} cr (43.4% margin; Q2FY26 ₹${n0(LY.ebitda)} cr, 32.7%) as IEX day-ahead prices averaged ₹5.7/kWh (+46% YoY; September ₹7.3, +105%). H1 EBITDA ₹${n0(H1.ebitda)} cr. FY27E EBITDA = H1 + H2 ₹${H2EBITDA} cr (initiation's H2 path ₹513 cr, FY25 H2 ₹678 cr; September's price argues for more, winter demand and solar additions for less) = ₹${n0(H1.ebitda + H2EBITDA)} cr, ₹${REV.ebitdaPerKwh[0].toFixed(2)}/kWh on an unchanged 14,100 MU (was ₹1.25). FY28-29E ₹1.17/kWh unchanged: the case rests on exchange prices normalising as solar grows, which one quarter neither proves nor disproves. Revenue is now on the company's net presentation (Q1 restated: ₹51.67 cr of other expenses netted against revenue; Q2 other expenses ₹30 cr vs ₹85 cr a year ago): ₹${NET.toFixed(2)}/kWh lower from FY27E H2, EBITDA unaffected. FY27E revenue = H1 ₹${n0(H1.rev)} cr + H2 ~₹2,500 cr = ₹4.07/kWh; FY28-29E ₹${(3.95 - NET).toFixed(2)}/kWh (₹3.95 gross).`,
  oi: `Q2FY27: other income ₹${r1(Q2.oi)} cr; H1 ₹${r1(H1.oi)} cr incl. interest ₹${r1(H1.intInc)} cr and a ₹${r1(H1.fvGain)} cr fair-value gain on investments (cash-flow statement). Cash and bank ₹${n0(BS.sep.cash)} cr at 30-Sep-2026 (₹${n0(BS.mar.cash)} cr at Mar-26) plus investments ₹${n0(BS.sep.inv)} cr. FY27E = H1 + ~₹40 cr a quarter = ₹${OI[0]} cr (was ₹${I0.otherIncome[0]} cr); FY28-29E ₹${OI[1]} / ${OI[2]} cr (was ₹${I0.otherIncome[1]} / ${I0.otherIncome[2]} cr) on the larger cash balance after the ₹511 cr NARCL payment.`,
  int: `Q2FY27: finance cost ₹${r1(Q2.int)} cr (Q1 ₹${r1(Q1.int)} cr) after ₹${n0(H1.stRepaid)} cr of short-term borrowings repaid in H1; borrowings ₹${n0(BS.sep.debt)} cr at 30-Sep-2026 (₹${n0(BS.mar.debt)} cr at Mar-26). FY27E = H1 ₹${r1(H1.int)} cr + ~₹82 cr a quarter = ₹${INT[0]} cr (was ₹${I0.interest[0]} cr); FY28-29E ₹${INT[1]} / ${INT[2]} cr (was ₹${I0.interest[1]} / ${I0.interest[2]} cr): the Q2 rate (~10%) on scheduled repayments of ~₹350 cr a year.`,
  capex: `H1FY27 capex ₹${r1(H1.capex)} cr (cash-flow statement); no project under construction. FY27E ₹${CAPEX[0]} cr (was ₹${I0.capex[0]} cr); FY28-29E unchanged.`,
  val: 'Method and multiples unchanged (9.5x Sep-28E EV/EBITDA, bull 12x, bear 9x; P/E 12.5x and DCF as cross-checks): one quarter does not change the own-history and peer-move evidence behind them. The NARCL settlement was provided as a ₹511 cr exceptional item in Q2FY27 (note 3) but was unpaid at 30-Sep-2026 (payable on conditions) and is outside our cash-flow forecast, so it is still deducted.',
};

function writeAssumptions() {
  const A = JSON.parse(JSON.stringify(I0)), Y = I0.years, base = I0.segments[0].base;
  const revenue = Y.map((_, i) => r1(REV.salesMu[i] * REV.revPerKwh[i] / 10)), ebitda = Y.map((_, i) => r1(REV.salesMu[i] * REV.ebitdaPerKwh[i] / 10));
  A.asOf = DATE;
  A._q2fy27Note = `Revised for the Q2FY27 results (19-Oct-2026), as of ${DATE}. Changed: FY27E EBITDA per kWh, revenue per kWh (net presentation), other income, finance cost, FY27E capex; valuation note on NARCL. Unchanged: volumes, FY28-29E EBITDA per kWh, tax, depreciation, DCF, scenarios, multiples. Forecasts still carry no one-offs (H1's ₹705 cr of exceptional items and ₹115 cr deferred-tax credit are outside them).`;
  const s = A.segments[0];
  s.growth = revenue.map((r, i) => r4((r / (i ? revenue[i - 1] : base) - 1) * 100));
  s.marginPct = revenue.map((r, i) => r4(ebitda[i] / r * 100));
  s._q2fy27Why = WHY.seg;
  A.powerBuild = { ...A.powerBuild, revPerKwh: REV.revPerKwh, ebitdaPerKwh: REV.ebitdaPerKwh, revenue, ebitda, _q2fy27Why: `See segments[0]._q2fy27Why. Initiation: ₹/kWh revenue ${I0.powerBuild.revPerKwh.join(' / ')}, EBITDA ${I0.powerBuild.ebitdaPerKwh.join(' / ')}.` };
  A.otherIncome = OI; A._q2fy27OiWhy = WHY.oi;
  A.interest = INT; A._q2fy27InterestWhy = WHY.int;
  A.capex = CAPEX; A._q2fy27CapexWhy = WHY.capex;
  const narcl = A.valuation.parts.find(p => /NARCL/.test(p.name));
  narcl.metricLabel = '₹511 cr full and final settlement of the JAL corporate-guarantee claim (agreed Sep-2026; provided as an exceptional item in Q2FY27, payable on conditions)';
  narcl.note = 'Booked in the Q2FY27 P&L but unpaid at 30-Sep-2026 and outside our cash-flow forecast, so deducted here.';
  A._q2fy27ValWhy = WHY.val;
  fs.writeFileSync(FILE, JSON.stringify(A, null, 1));
  console.log(`assumptions.json -> asOf ${DATE}; revenue ${revenue.join(' / ')} (was ${I0.powerBuild.revenue.join(' / ')}); EBITDA ${ebitda.join(' / ')} (was ${I0.powerBuild.ebitda.join(' / ')}); growth ${s.growth.join('/')}; margin ${s.marginPct.join('/')}; OI ${OI}; int ${INT}; capex ${CAPEX}`);
}

if (process.argv.includes('--assumptions')) { writeAssumptions(); process.exit(0); }

const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JPPOWER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const FR = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'JPPOWER.json'), 'utf8')); // the initiation as published
const A = JSON.parse(fs.readFileSync(FILE, 'utf8'));
if (M.meta.asOf !== DATE) throw new Error(`JPPOWER model as-of is ${M.meta.asOf}; run --assumptions and node src/model.js JPPOWER first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];

// Sources (all public by the 21-Oct-2026 close).
const SRC = {
  res: { t: 'Jaiprakash Power Ventures, outcome of board meeting and unaudited standalone and consolidated results for the quarter and half year ended 30-Sep-2026, with segment report, balance sheet, cash flow and limited-review reports (board meeting 19-Oct-2026, 16:30-17:35 IST; filed with NSE/BSE)', url: 'https://www.jppowerventures.com/wp-content/uploads/2026/10/Quick-Results_30092026.pdf' },
  iex: { t: 'IEX Q2FY27 market update (day-ahead and real-time prices), 6-Oct-2026, as reported by SolarQuarter', url: 'https://solarquarter.com/2026/10/06/iex-records-12-7-yoy-growth-in-electricity-traded-volume-to-39685-mu-in-q2-fy27/' },
  tb: { t: 'Trade Brains, "Jaiprakash Power Q2 profit slumps 82% YoY to 33 crore as 511 crore NARCL settlement hits the books", 21-Oct-2026 14:21 IST', url: 'https://tradebrains.in/indian-markets/jaiprakash-power-q2-profit-slumps-82-yoy-to-33-crore-as-511-crore-narcl-settlement-hits-the-books-12694456' },
  nse: { t: 'NSE equity bhavcopy, 19-Oct-2026 and 21-Oct-2026 (closing price, ClsPric)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261021_F_0000.csv.zip' },
  scr: { t: 'Screener.in quarterly results (consolidated), FY25-FY26 quarters', url: 'https://www.screener.in/company/JPPOWER/consolidated/' },
};

// GAM's implied Q2 estimate = the path stated at initiation (assumptions as of 30-Sep): FY27E EBITDA = Q1 + ~₹1,000 cr for
// Q2-Q4, spread by Q2's average share of Q2-Q4 EBITDA in FY25 (386 / 1,064) and FY26 (471 / 766); revenue "FY26-like Q2-Q4"
// = (FY27E − filed Q1 ₹1,775.70 cr) × Q2FY26's share of FY26 Q2-Q4 revenue (1,438 / 3,980), less the ₹51.67 cr a quarter now
// netted against revenue (Q1 restated); other income, depreciation and finance cost = (FY27E − Q1) ÷ 3; tax 25.2%; no one-offs.
const share = (386 / 1064 + 471 / 766) / 2;
const est = { ebitda: (init.estimates.ebitda[0] - Q1.ebitda) * share, rev: (init.estimates.sales[0] - 1775.70) * 1438 / 3980 - 51.67 };
est.oi = (I0.otherIncome[0] - 30.73) / 3; est.dep = (FR.forecast.F.dep[0] - Q1.dep) / 3; est.int = (I0.interest[0] - Q1.int) / 3;
est.pbtPre = est.ebitda + est.oi - est.dep - est.int; est.exc = 0; est.pat = est.pbtPre * 0.748;
const adj = o => o.pbtPre * 0.748, mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: Q2.rev, e: est.rev, c: null, y: LY.rev, q: Q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: Q2.ebitda, e: est.ebitda, c: null, y: LY.ebitda, q: Q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(Q2), e: est.ebitda / est.rev * 100, c: null, y: mg(LY), q: mg(Q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: Q2.oi, e: est.oi, c: null, y: LY.oi, q: Q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: Q2.int, e: est.int, c: null, y: LY.int, q: Q1.int, f: 'n0' },
    { k: 'PBT before exceptional items (₹ cr)', a: Q2.pbtPre, e: est.pbtPre, c: null, y: LY.pbtPre, q: Q1.pbtPre, f: 'n0' },
    { k: 'Exceptional items (₹ cr)', a: -Q2.exc, e: null, c: null, y: null, q: -Q1.exc, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: Q2.pat, e: est.pat, c: null, y: LY.pat, q: Q1.pat, f: 'n0' },
    { k: 'PAT before exceptional items, 25.2% tax (₹ cr)', a: adj(Q2), e: est.pat, c: null, y: adj(LY), q: adj(Q1), f: 'n0' },
    { k: 'EPS before exceptional items (₹)', a: adj(Q2) / sh, e: est.pat / sh, c: null, y: adj(LY) / sh, q: adj(Q1) / sh, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: Q2-Q4 EBITDA ~₹1,000 cr spread by the FY25-FY26 average Q2 share (${Math.round(share * 100)}%), "FY26-like" revenue on the company's new net presentation (Q1 restated: ₹51.67 cr of other expenses now netted against revenue; EBITDA unchanged), 25.2% tax, no one-offs. Exceptional items (none forecast, none in Q2FY26): Q2 the ₹511 cr NARCL settlement of the JAL guarantee, Q1 the ₹193.63 cr coal-mine surrender provision. Reported tax was a credit in both quarters (Q2 ₹${r1(-Q2.tax)} cr, Q1 ₹${r1(-Q1.tax)} cr: new tax regime, deferred tax re-measured), so the comparable PAT line applies 25.2% to PBT before exceptional items. EPS on 685.35 cr shares (the company's ₹0.04 also counts the CCCPs). No consensus: no broker covers the stock.`,
  src: [SRC.res, SRC.scr],
};

// Segment report (₹ lakh / 100): [label, Q2FY27, Q1FY27, Q2FY26]; cost lines from the results statement.
const pc = (a, b) => (a * b > 0 ? r1((a - b) / Math.abs(b) * 100) : null);
const seg = [['Power revenue (₹1,512 cr)', 1512.28, 1724.03, 1438.39], ['Coal revenue, mostly captive (₹40 cr)', 40.16, 239.73, 202.57], ['Power result before interest, D&A (₹685 cr)', 685.11, 786.07, 525.33], ['Coal result (₹3 cr)', 3.26, 6.94, 7.86], ['Others, cement grinding (₹35 cr)', 35.39, -3.20, -22.27]];
const cost = [['Cost of materials and operation (₹788 cr)', Q2.mat, Q1.mat, LY.mat], ['Employee cost (₹37 cr)', Q2.emp, Q1.emp, LY.emp], ['Other expenses (₹30 cr)', Q2.oth, Q1.oth, LY.oth], ['Depreciation (₹118 cr)', Q2.dep, Q1.dep, LY.dep], ['Finance cost (₹84 cr)', Q2.int, Q1.int, LY.int], ['Other income (₹67 cr)', Q2.oi, Q1.oi, LY.oi]];
const ops = {
  verticalsHead: 'Segments, Q2FY27 (before inter-segment eliminations)', geosHead: 'Cost lines, Q2FY27', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: seg.map(s => [s[0], pc(s[1], s[2]), pc(s[1], s[3])]),
  geos: cost.map(s => [s[0], pc(s[1], s[2]), pc(s[1], s[3])]),
  kpis: [
    ['IEX day-ahead price (₹/kWh)', '5.7', '–', '+46% YoY; September ₹7.3 (+105%). About half of JPVL\'s output is sold on exchanges or short-term'],
    ['EBITDA margin (%)', r1(mg(Q2)).toFixed(1), r1(mg(Q1)).toFixed(1), `Q2FY26 ${r1(mg(LY))}%; no volume or PLF data published, so price and volume cannot be split`],
    ['Exceptional items (₹ cr)', '511.0', '193.6', 'Q2: NARCL settlement of the JAL guarantee (payable on conditions); Q1: Amelia (North) and Bandha North coal-mine surrender'],
    ['Tax (₹ cr)', `(${r1(-Q2.tax).toFixed(1)})`, `(${r1(-Q1.tax).toFixed(1)})`, 'New tax regime from FY27: MAT credit ₹140.78 cr reinstated, deferred tax re-measured (net ₹108.09 cr)'],
    ['Cash and bank (₹ cr)', n0(BS.sep.cash), `${n0(BS.mar.cash)} (Mar-26)`, `H1 operating cash flow ₹${n0(H1.cfo)} cr; investments ₹${n0(BS.sep.inv)} cr`],
    ['Borrowings (₹ cr)', n0(BS.sep.debt), `${n0(BS.mar.debt)} (Mar-26)`, `₹${n0(H1.stRepaid)} cr short-term debt repaid in H1; term loans assigned to new lenders (note 7)`],
    ['Net debt / (cash) (₹ cr)', `(${n0(-nd(BS.sep))})`, `${n0(nd(BS.mar))} (Mar-26)`, 'Borrowings less cash, bank and investments; before the ₹511 cr NARCL payment'],
    ['H1 capex (₹ cr)', r1(H1.capex).toFixed(1), '–', 'Maintenance only; no project under construction'],
    ['Claims not provided (₹ cr)', '5,697 / 3,479', '5,697 / –', 'Lenders\' recompense claim (audit qualification repeated) / Andhra Pradesh sand-mining demands (stayed)'],
    ['UPPCL recovery from JPVL (₹ cr)', '476', '–', 'Income-tax and secondary-energy claims incl. ₹187 cr carrying cost, recovered by Jul-26 pending the APTEL appeal (note 4)'],
  ],
  src: [SRC.res, SRC.iex],
};

const quotes = [
  ['JPVL, results note 3 (NARCL)', 'purely as a commercial measure, the Company had made an offer to NARCL for settlement of claim subject to certain terms and conditions including withdrawal of Proceedings upon payment, which offer has been accepted by NARCL.'],
  ['JPVL, results note 3 (NARCL)', 'The Proceedings shall stand withdrawn once all the conditions of settlement terms are fulfilled. Accordingly, the Company has provided for Rs 511.00 crores as an exceptional item during the current quarter.'],
  ['JPVL, results note 7 (recompense claim)', 'ICICI bank and all other lenders of the existing consortium have transferred and assigned the term loans (together with all rights and claims) to new lenders.'],
  ['JPVL, results note 4 (UPPCL)', 'The management is confident of recovering said receivables and does not expect any adverse outcome in the matter.'],
  ['JPVL, results note 9 (coal mines)', 'The regulatory evaluation, compensation receivable and other assessment are in their initial stages.'],
  ['JPVL, results note 8 (tax)', 'In view of the above one-time adjustments and reversals, the tax provision for the current quarter is not comparable with previous periods.'],
].map(([who, text]) => ({ who, text, src: 'Q2FY27 results filing, 19-Oct-2026 (no earnings call is held)' }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const PB0 = I0.powerBuild, PB = A.powerBuild;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Power sold (MU)', PB0.salesMu, PB.salesMu],
    ['Revenue per kWh (INR)', PB0.revPerKwh, PB.revPerKwh],
    ['EBITDA per kWh (INR)', PB0.ebitdaPerKwh, PB.ebitdaPerKwh],
    ['Other income (₹ cr)', I0.otherIncome, A.otherIncome],
    ['Finance cost (₹ cr)', I0.interest, A.interest],
    ['Capex (₹ cr)', I0.capex, A.capex],
  ],
};

const P = V.sotp.parts, P0 = FR.forecast.dcf.sotp.parts;
const raw = P.reduce((s, p) => s + p.perShare, 0), raw0 = P0.reduce((s, p) => s + p.perShare, 0);
const upside = (V.tp / PX - 1) * 100, upRaw = (raw / PX - 1) * 100;
const impl = (px, parts) => (px * sh - parts[1].value - parts[2].value - parts[3].value) / parts[0].metric;
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chgE = i => Math.round((ne[i] / oe[i] - 1) * 100), pv = (a, e) => Math.round((a / e - 1) * 100);
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'JPPOWER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-19', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Exchange prices lift EBITDA ${pv(Q2.ebitda, est.ebitda)}% above our path; the NARCL settlement takes PAT to ₹33 cr. FY27E EPS +${chgE(0)}%, target ₹18, BUY retained`,
  verdict: `An operating beat behind a one-off: EBITDA ₹${n0(Q2.ebitda)} cr vs our ₹${n0(est.ebitda)} cr path (+${pv(Q2.ebitda, est.ebitda)}%) as exchange prices ran 46% above last year, while the ₹511 cr NARCL settlement, provided as an exceptional item, cut reported PAT to ₹33 cr. We raise FY27E EPS ${chgE(0)}% (mostly H1, already booked) and FY28-29E ${chgE(1) === chgE(2) ? `~${chgE(1)}` : `${Math.min(chgE(1), chgE(2))}-${Math.max(chgE(1), chgE(2))}`}% (more cash, less interest); the target stays ₹18 (₹${raw.toFixed(2)} unrounded, was ₹${raw0.toFixed(2)}). At ₹${PX} the stock offers ${Math.round(upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(Q2.rev)} cr (+${r1((Q2.rev / LY.rev - 1) * 100)}% YoY, ${r1((Q2.rev / Q1.rev - 1) * 100)}% QoQ), ${pv(Q2.rev, est.rev)}% above our path on the company's new net presentation. EBITDA ₹${n0(Q2.ebitda)} cr (+${pv(Q2.ebitda, LY.ebitda)}% YoY), margin ${r1(mg(Q2))}% (${r1(mg(LY))}% a year ago): IEX day-ahead prices averaged ₹5.7/kWh (+46% YoY) and ₹7.3 in September, and about half of JPVL's output is merchant. Captive coal is winding down with the mine surrender (coal revenue ₹40 cr vs ₹203 cr), yet cost of materials fell 6% YoY.`,
    `PBT before exceptional items ₹${n0(Q2.pbtPre)} cr (+${pv(Q2.pbtPre, LY.pbtPre)}% YoY) vs our ₹${n0(est.pbtPre)} cr: finance cost ₹${n0(Q2.int)} cr (−16% YoY) after ₹${n0(H1.stRepaid)} cr of short-term debt was repaid in H1; other income ₹${n0(Q2.oi)} cr (H1 ₹${n0(H1.oi)} cr incl. a ₹${r1(H1.fvGain)} cr fair-value gain). Reported PAT ₹${r1(Q2.pat)} cr (−82% YoY) after the ₹511 cr provision and a ₹${n0(-Q2.tax)} cr tax credit; before exceptional items at 25.2% tax it would be ~₹${Math.round(adj(Q2) / 10) * 10} cr, ${pv(adj(Q2), est.pat)}% above our path.`,
    `Net cash ₹${n0(-nd(BS.sep))} cr at 30-Sep (net debt ₹${n0(nd(BS.mar))} cr at Mar-26) before the ₹511 cr NARCL payment; H1 operating cash flow ₹${n0(H1.cfo)} cr. The lenders' ₹5,697 cr recompense claim is still not provided and the audit qualification is repeated; the term loans, with that claim, now sit with unnamed new lenders. Management is changing under Adani Power, the 24% promoter: a CFO from 1-Nov (ex-Adani, Essar, Torrent), a new company secretary and a new independent director.`,
    `What changed: FY27E EBITDA +${r1((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% to ₹${n0(F.ebitda[0])} cr (H1 actual + H2 ₹${H2EBITDA} cr); finance cost and capex lower, other income higher; FY28-29E EBITDA per kWh unchanged at ₹1.17, revenue moved to the net presentation. Method and 9.5x Sep-28E EV/EBITDA unchanged; the extra FY27E cash lifts net cash at Sep-27E by ₹${n0(P[1].value - P0[1].value)} cr (₹${r2((P[1].value - P0[1].value) / sh)} a share).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter backs the initiation\'s central point, that about half of JPVL\'s output is merchant and its earnings move with exchange prices, and it says Q1 was not a one-off spike: day-ahead prices stayed 46% above last year through Q2 and doubled in September. But price is the one variable we chose not to extrapolate, and nothing in the quarter shows that FY28-29 prices will stay here as solar capacity grows. JPVL publishes no volumes or PLF and holds no call, so the beat cannot be split between price and volume.',
    `Estimates: FY27E EBITDA ₹${n0(F.ebitda[0])} cr = H1 ₹${n0(H1.ebitda)} cr + H2 ₹${H2EBITDA} cr (our initiation H2 path ₹513 cr, FY25 H2 ₹678 cr): ₹${PB.ebitdaPerKwh[0].toFixed(2)}/kWh (was ₹1.25). FY28-29E stay at ₹1.17/kWh. Revenue moves to the company's net presentation (Q1 restated: ₹52 cr of costs netted against revenue; Q2 other expenses ₹30 cr vs ₹85 cr a year ago), ₹0.15/kWh lower with no effect on EBITDA. Finance cost ₹${A.interest.join(' / ')} cr (Q2 run-rate ₹84 cr), other income ₹${A.otherIncome.join(' / ')} cr on more cash, FY27E capex ₹${A.capex[0]} cr (H1 ₹18 cr). EPS ₹${ne.map(v => v.toFixed(2)).join(' / ')} (was ₹${oe.map(v => v.toFixed(2)).join(' / ')}); forecasts still exclude exceptional items.`,
    `The rating and target do not move. Sep-28E EBITDA is unchanged, so the operating value is too; only net cash at Sep-27E rises, which takes the unrounded value from ₹${raw0.toFixed(2)} to ₹${raw.toFixed(2)}. The ₹511 cr NARCL deduction stays: it is booked but unpaid and outside our cash flow. The 6.5% fall on 21-Oct reads the headline PAT, not the operating line; at ₹${PX} the stock prices ~${r1(impl(PX, P))}x Sep-28E EBITDA after the CCCP and NARCL claims (${r1(impl(prev.price, P0))}x at initiation). The contingent claims (recompense, sand mining, UPPCL) remain the reason the multiple is low, and Adani Power's management now owns them. Taking off half the ₹5,697 cr recompense claim, as the initiation's sensitivity did, gives ~₹${r1(raw - 0.5 * 5697 / sh)} (₹${r1(raw0 - 0.5 * 5697 / sh)} then): about where the stock now trades.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA, power (primary)', `${P[0].mult}x Sep-28E EBITDA ₹${n0(P[0].metric)} cr`, r2(P[0].perShare)],
      ['Add: net cash, Sep-27E', `½ Mar-27E + ½ Mar-28E (model): ₹${n0(P[1].value)} cr`, r2(P[1].perShare)],
      ['Less: CCCPs and NARCL', '₹3,806 cr CCCPs + ₹511 cr NARCL settlement', r2(P[2].perShare + P[3].perShare)],
      ['SOTP = target', `Rounded to ₹1 (₹${raw.toFixed(2)} unrounded)`, V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, r2(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, r2(dcf.value)],
    ],
    text: `We keep the method and multiple (9.5x Sep-28E EV/EBITDA: JPVL's own one-year-forward median since the FY24 turnaround, × the ten power names' move over the same window). A strong quarter earned on exchange prices is not evidence for a higher multiple. Target ₹${V.tp} (was ₹${prev.tp}; ₹${raw.toFixed(2)} unrounded): ${Math.round(upside)}% above the 21-Oct-2026 NSE close of ₹${PX} (${Math.round(upRaw)}% on the unrounded value). The stock fell 6.5% that day from ₹14.91, its first session after the results.`,
    scen: [['Bear', SC.bear.tp, '9x: exchange prices back to FY26 levels, dearer bought coal for Nigrie, ~₹1.0/kWh EBITDA'], ['Base', V.tp, '9.5x Sep-28E EBITDA, ₹1.17/kWh'], ['Bull', SC.bull.tp, '12x: merchant prices near H1FY27 levels, Adani Power coal sourcing and scheduling, ~₹1.4/kWh']],
  },
  risks: [
    'Downside: exchange prices fall back towards FY26 levels (Q2FY26 day-ahead ~₹3.9/kWh) as solar grows; about half the output is merchant, and we put the strong prices into FY27E only.',
    'Claims not provided: lenders\' recompense ₹5,697 cr (now held by new lenders), Andhra Pradesh sand-mining demands ₹3,479 cr (notices ~₹8,573 cr, stayed), UPPCL\'s ₹476 cr recovery pending APTEL; the audit qualification is repeated.',
    'NARCL: the ₹511 cr settlement still depends on conditions and definitive agreements; until it is paid and the insolvency petition withdrawn, the claim stands.',
    'Coal: Nigrie\'s fuel cost after the captive-mine surrender is not disclosed; compensation for the surrender is "in initial stages" (note 9).',
    'Upside: Adani Power improves coal sourcing and scheduling (our bull case); a deal with the new lenders retires the recompense claim; net cash keeps building.',
  ],
  estimates,
  keyFinNote: 'FY27E excludes H1\'s ₹705 cr of exceptional items (coal mines ₹194 cr, NARCL ₹511 cr) and its ₹115 cr deferred-tax credit (reported H1 PAT ₹502 cr); revenue from FY27E is on the company\'s new net presentation. EPS on 685.35 cr shares.',
  asOfNote: 'Written with information public by the close on 21-Oct-2026: the 19-Oct-2026 results filing (board meeting 16:30-17:35 IST, after market; 20-Oct was an exchange holiday), IEX\'s Q2FY27 market update (6-Oct-2026), results-day news and the 21-Oct NSE closing price. JPVL holds no earnings call and publishes no volume data; no broker covers it, so there is no consensus.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JPPOWER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${PX} on ${DATE}, upside ${out.upside}% (unrounded ₹${raw.toFixed(3)}, ${r1(upRaw)}%); est rev ${n0(est.rev)} EBITDA ${n0(est.ebitda)} PBT ${n0(est.pbtPre)} PAT ${n0(est.pat)} vs act ${n0(Q2.rev)}/${n0(Q2.ebitda)}/${n0(Q2.pbtPre)}/${r1(Q2.pat)} (adj ${n0(adj(Q2))}); EPS ${oe.map(v => v.toFixed(2))} -> ${ne.map(v => v.toFixed(2))}; impl ${r1(impl(PX, P))}x; engine price ${M.price.last} ${M.price.lastDate}`);
