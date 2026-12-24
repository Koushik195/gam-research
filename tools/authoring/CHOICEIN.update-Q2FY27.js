// Choice International Q2FY27 (Jul-Sep 2026; March year-end, per the Q1FY27 filing: FY 1-Apr-2026 to 31-Mar-2027) results
// update, dated 3-Nov-2026: the trading day after the 2-Nov-2026 results (board meeting 15:30-18:00 IST, after the market;
// presentation filed 20:58 IST). Writes data/raw/CHOICEIN/research/updates/Q2FY27.json, read by public/update.html. New
// estimates, target and scenarios come from data/models/CHOICEIN.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js CHOICEIN && node tools/authoring/CHOICEIN.update-Q2FY27.js && node src/model.js CHOICEIN
// Share basis: the 22.3 cr shares in issue on 3-Nov-2026 (paid-up ₹222.78 cr at 30-Jun-2026; the 1:1 bonus proposed on
// 2-Nov-2026 was not yet effective), the same basis as the initiation (CHOICEIN.patch.js). Profit = profit to Choice's owners.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CHOICEIN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CHOICEIN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`CHOICEIN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// Close on 3-Nov-2026 from the NSE bhavcopy (the engine's weekly series stops at 30-Oct); rating and upside on this price.
const PRICE = 745.0;

// Sources (all public by the 3-Nov-2026 close). The earnings call was held at 16:00 IST on 3-Nov-2026, after the close: not used.
const SRC = {
  deck: { t: 'Choice International Q2FY27 earnings presentation, filed with BSE/NSE 2-Nov-2026 (consolidated P&L p.39; highlights pp.7-9; broking p.12; wealth p.17; NBFC pp.24-25; advisory p.31; IPOs pp.36-38)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/2dd635d3-b796-433a-9ef7-b258bdefd884.pdf' },
  board: { t: 'Board meeting outcome, 2-Nov-2026 (15:30-18:00 IST): Q2 results adopted, 1:1 bonus and higher authorised capital proposed, as reported by Multibagg (2-Nov-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/choice-international-bonus-capital-increase-cmvzhkvmr000v2vpev0600trx' },
  res: { t: 'Unaudited consolidated results for the quarter to 30-Sep-2026 (filed 2-Nov-2026): profit attributable to owners ₹670.2 mn (Q2FY26 ₹552.1 mn), via the Quartr results summary', url: 'https://quartr.com/events/choice-international-limited-531358-q2-26-27_FOOQKdS8' },
  q1: { t: 'Q1FY27 integrated filing (NSE, 10-Aug-2026): financial year 1-Apr-2026 to 31-Mar-2027; Q1 P&L; paid-up capital ₹222.78 cr', url: 'https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_184829_10082026204716_iXBRL_WEB.html' },
  scr: { t: 'Screener.in quarterly results, consolidated (EBITDA = revenue from operations less employee and other expenses; profit for EPS) and price series', url: 'https://www.screener.in/company/CHOICEIN/consolidated/' },
  nse: { t: 'NSE equity bhavcopy, 3-Nov-2026 (CHOICEIN close ₹745.00; 2-Nov-2026 ₹751.15; 30-Oct-2026 ₹721.35)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261103_F_0000.csv.zip' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E path before the NH money (revenue ₹1,399 cr less ₹33 cr of NH-funded
// MTF income, which starts in H2; ex-NH EBITDA margin 35.0%) less Q1 actuals, split on last year's Q2 share of Q2-Q4 revenue
// (Q2FY26 ₹274.4 cr of ₹884.5 cr); other income, finance cost and depreciation = (FY27E - Q1) / 3; tax plus minorities 31.2%
// (the Q1FY27 rate the initiation cites, before NH's CCPS share the broking arm's profit).
const q1 = { rev: 309.8, emp: 94.0, oth: 111.0, oi: 9.24, fin: 27.7, dep: 6.44, pbt: 79.9, pat: 55.3, eps: 2.48, brk: 172.3 };
const w = 274.4 / (274.4 + 303.4 + 306.7), exNh = 1399 - 33;
const est = { rev: (exNh - q1.rev) * w };
est.ebitda = est.rev * (exNh * 0.35 - (q1.rev - q1.emp - q1.oth)) / (exNh - q1.rev);
est.pbt = est.ebitda + (34 - q1.oi) / 3 - (120 - q1.fin) / 3 - (27.45 - q1.dep) / 3;
est.pat = est.pbt * (1 - 0.312); est.eps = est.pat / sh;
// Actuals (₹ cr) from the deck's consolidated P&L (p.39, ₹ mn / 10); profit to owners and EPS from the filing (Screener: profit for
// EPS ₹67 cr; EPS ₹3.00 before the bonus). Q2FY26 EPS as reported (₹2.68, on ~20.6 cr shares before FY26's warrant conversions).
const act = { rev: 372.9, emp: 112.1, oth: 136.3, oi: 6.16, fin: 30.6, dep: 6.2, pbt: 93.8, tax: 24.4, patAll: 69.5, pat: 67.0, eps: 3.0, brk: 178.2 };
const yq = { rev: 274.4, emp: 77.2, oth: 107.9, fin: 20.6, pbt: 74.4, pat: 55.2, eps: 2.68, brk: 160.7 };
[act, q1, yq].forEach(o => { o.ebitda = o.rev - o.emp - o.oth; });
const mg = o => o.ebitda / o.rev * 100;
const row = (k, key, f = 'n0', extra = {}) => ({ k, a: act[key], e: est[key] ?? null, c: null, y: yq[key], q: q1[key], f, ...extra });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Revenue from operations (₹ cr)', 'rev'), row('Broking & distribution segment revenue (₹ cr)', 'brk'),
    row('EBITDA (₹ cr)', 'ebitda'),
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    row('PBT (₹ cr)', 'pbt'), row('PAT to owners (₹ cr)', 'pat'), row('EPS (₹)', 'eps', 'n2'),
  ],
  note: `GAM est. = the initiation's FY27E path before the NH money (revenue ₹1,366 cr, EBITDA margin 35.0%) less Q1 actuals, on last year's Q2 share of Q2-Q4 revenue (${r1(w * 100)}%); other income, finance cost and depreciation one third of FY27E less Q1; tax plus minorities 31.2%. EBITDA on the Screener basis (before other income; company basis incl. other income ₹130.6 cr). PAT and EPS are profit to Choice's owners (total PAT ₹69.5 cr), EPS before the proposed 1:1 bonus. No pre-results consensus or broker preview was found; no broker covers the stock.`,
  src: [SRC.deck, SRC.res, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'P&L line (Q2FY27, ₹ cr)', geosHead: 'Volumes and books (30-Sep-2026)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [[`Revenue from operations (${n0(act.rev)})`, g(act.rev, q1.rev), g(act.rev, yq.rev)], [`Broking & distribution segment (${n0(act.brk)})`, g(act.brk, q1.brk), g(act.brk, yq.brk)],
    [`Other segments, derived (${n0(act.rev - act.brk)})`, g(act.rev - act.brk, q1.rev - q1.brk), g(act.rev - act.brk, yq.rev - yq.brk)],
    [`Employee cost (${n0(act.emp)})`, g(act.emp, q1.emp), g(act.emp, yq.emp)], [`Administrative and other expenses (${n0(act.oth)})`, g(act.oth, q1.oth), g(act.oth, yq.oth)],
    [`Finance cost (${n0(act.fin)})`, g(act.fin, q1.fin), g(act.fin, yq.fin)], [`Profit to owners (${n0(act.pat)})`, g(act.pat, q1.pat), g(act.pat, yq.pat)]],
  geos: [['Demat accounts (1.38 mn)', g(1379, 1294), g(1379, 1205)], ['Retail ADTO (₹1,599 cr a day)', g(15989, 18019), g(15989, 12023)], ['MTF book (₹463 cr)', null, 42],
    ['Wealth products AUM (₹6,047 cr)', g(60471, 49609), g(60471, 48067)], ['Equity MF AUM (₹3,013 cr)', g(30134, 26747), g(30134, 20234)],
    ['NBFC loan book (₹936 cr)', g(936, 836), null], ['Advisory order book (₹710 cr)', g(710, 777), g(710, 666)]],
  kpis: [
    ['EBITDA margin, Screener basis (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Q2FY26 ${r1(mg(yq))}%; H1 33.6% vs H1FY26 33.9%; H2FY26 was 37.4%`],
    ['Minorities (₹ cr)', '2.5', '5.3', 'Total PAT ₹69.5 cr (+23% YoY); NH\'s CCPS share the broking arm\'s profit only from Q3'],
    ['IPOs executed (issue size, ₹ cr)', '5 (680)', '1', '24 mandates ongoing (Q1: 30); pipeline ₹6,210 cr (₹6,760 cr)'],
    ['NBFC: NIM / GNPA / NNPA (%)', '10.76 / 3.22 / 2.44', '11.10 / 3.78 / 2.74', 'Retail book ₹609 cr; CRAR 37.4% (43.4%); PCR 24.7%'],
    ['NSE active clients (000)', '242', '242', '+0.4% YoY: new demat accounts are not trading'],
    ['Retail equity market share (%)', '1.54', '1.45', 'ADTO −11% QoQ, +33% YoY'],
    ['MTF book (₹ cr)', '463', '–', '+42% YoY; ₹292 cr at Mar-2026; NH\'s ₹900 cr received 27-Oct-2026'],
    ['Bonus issue proposed', '1:1', '–', 'Board, 2-Nov-2026: one ₹10 share for each held, from reserves; needs shareholder approval; record date to be fixed'],
  ],
  src: [SRC.deck, SRC.board, SRC.scr],
};
module.exports = { DATE, PRICE, SRC, est, act, q1, yq, results, ops, M, F, V, SC, sh, init, prev, r1, n0, RD };
if (require.main === module) require('./CHOICEIN.update-Q2FY27.b.js');
