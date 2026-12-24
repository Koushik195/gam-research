// Angel One Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026 results; call 16-Oct-2026 morning).
// Writes data/raw/ANGELONE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/ANGELONE.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js ANGELONE && node tools/authoring/ANGELONE.update-Q2FY27.js && node src/model.js ANGELONE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ANGELONE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ANGELONE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`ANGELONE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 16-Oct-2026 close). The deck was filed 15-Oct-2026 after the board meeting; the call was held
// on the morning of 16-Oct-2026 ("Good morning"; transcript filed 21-Oct-2026, cited by the call date). A web search on
// 23-Dec-2026 found no pre-results consensus or broker preview with Q2FY27 numbers, so the consensus column is empty.
const SRC = {
  deck: { t: 'Angel One Q2FY27 investor presentation, filed with NSE/BSE 15-Oct-2026 (pp.24-29: highlights, P&L, balance sheet)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/c57bba43-d063-4961-9c0c-4d5e234ce542.pdf' },
  call: { t: 'Angel One Q2FY27 earnings call, 16-Oct-2026 (morning; transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/26db0e05-b08b-4c36-8d44-5fa600164fe0.pdf' },
  scr: { t: 'Screener.in quarterly results, consolidated (EBITDA = revenue from operations less fees, employee, ESOP, other expenses and impairment) and price series', url: 'https://www.screener.in/company/ANGELONE/consolidated/' },
};

// GAM Q2 estimate = the path stated in the initiation (assumptions.revenueBuild._why, costBuild._why, _interestWhy):
// broking ~Rs735 cr (5.5 mn orders a day at Rs21); interest ~Rs530 cr (low end of Rs530-560 cr); other = (FY27E 440 - Q1 101.3)/3;
// fees 14.2% of revenue; employee + ESOP = (FY27E 1,100 - Q1 268.6)/3; other expenses ex-IPL ~Rs335 cr (no IPL in Q2);
// impairment (FY27E 5 - Q1 0.6)/3; finance cost ~Rs150 cr; depreciation Rs35 cr; other income (FY27E 16 - Q1 4.0)/3;
// tax 28.3%; EPS on the model share count.
const est = { brk: 735, int: 530, oth: (440 - 101.3) / 3 };
est.rev = est.brk + est.int + est.oth;
est.ebitda = est.rev * (1 - 0.142) - (1100 - 268.6) / 3 - 335 - (5 - 0.6) / 3;
est.fin = 150; est.pat = (est.ebitda + (16 - 4.0) / 3 - 150 - 35) * (1 - 0.283); est.eps = est.pat / sh;
// Actuals from the deck P&L (p.29, ₹ mn / 10) and the consolidated revenue split (p.27): other = revenue - broking - interest.
// EBITDA = revenue - fees and commission - impairment - employee - ESOP - other expenses (Screener basis: 636 / 485 / 415).
const eb = (rev, fees, imp, emp, esop, oth) => (rev - fees - imp - emp - esop - oth) / 10;
const act = { rev: 1427.0, brk: 780.4, int: 510.0, ebitda: eb(14270, 1911, -2, 2095, 460, 3443), fin: 147.5, pat: 335.0, eps: 3.66 };
const q1 = { rev: 1429.7, brk: 861.5, int: 466.9, ebitda: eb(14297, 2031, 6, 2297, 389, 4726), fin: 129.2, pat: 231.4, eps: 2.53 };
const yq = { rev: 1201.8, brk: 719.1, int: 379.4, ebitda: eb(12018, 1700, -8, 2275, 470, 3427), fin: 93.2, pat: 211.7, eps: 2.33 };
[act, q1, yq].forEach(o => { o.oth = Math.round((o.rev - o.brk - o.int) * 10) / 10; });
const mg = o => o.ebitda / o.rev * 100;
const row = (k, key, f = 'n0', extra = {}) => ({ k, a: act[key], e: est[key], c: null, y: yq[key], q: q1[key], f, ...extra });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Gross broking (₹ cr)', 'brk'), row('Interest income (₹ cr)', 'int'), row('Other operating revenue (₹ cr)', 'oth'),
    row('Revenue from operations (₹ cr)', 'rev'), row('EBITDA (₹ cr)', 'ebitda'),
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    row('PAT (₹ cr)', 'pat'), row('EPS (₹)', 'eps', 'n2'),
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (broking ~₹735 cr on 5.5 mn orders a day, interest ~₹530 cr, other ~₹113 cr, fees 14.2% of revenue, employee cost on the ₹1,100 cr FY27 guidance, other expenses ~₹335 cr with no IPL, finance cost ~₹150 cr, tax 28.3%). No pre-results consensus or broker preview with Q2 numbers was found in public sources. Q1FY27 carried ₹136.6 cr of IPL spend. EBITDA on the Screener basis: before finance cost on the borrowings that fund the client book.',
  src: [SRC.deck, SRC.scr],
};

// The page's two small tables: P&L lines (left) and business volumes and books (right), % change QoQ and YoY in ₹ or units.
// Finance cost (₹147.5 cr, Q1 129.2, Q2FY26 93.2) is left out of the results table: the page's beat/miss tag reads a lower cost as a miss.
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'P&L line', geosHead: 'Volumes and books', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Gross broking (₹780 cr)', g(act.brk, q1.brk), g(act.brk, yq.brk)], ['Interest income (₹510 cr)', g(act.int, q1.int), g(act.int, yq.int)], [`Other operating revenue (₹${n0(act.oth)} cr)`, g(act.oth, q1.oth), g(act.oth, yq.oth)], ['Revenue from operations (₹1,427 cr)', g(act.rev, q1.rev), g(act.rev, yq.rev)], ['Fees & commission paid (₹191 cr)', g(191.1, 203.1), g(191.1, 170.0)], ['PAT (₹335 cr)', g(act.pat, q1.pat), g(act.pat, yq.pat)]],
  geos: [['Orders (366 mn)', -9.8, null], ['Avg client funding book (₹7,450 cr)', 21.4, 40.5], ['Credit distributed (₹690 cr)', 30.2, 51.8], ['Gross client additions (1.5 mn)', 11.6, null], ['Ionic Wealth AUM (₹16,000 cr)', 19.1, null], ['AMC AUM (₹570 cr)', -8.7, null]],
  kpis: [
    ['Average daily orders (mn)', '5.63', '6.77', '366 mn over 65 days; September 5.8 mn a day (+12% on August)'],
    ['Overall retail equity turnover share (%)', '19.7', '20.2', '−51 bp QoQ; F&O retail share 22.1% (September 22.5%); cash share lower'],
    ['Closing client funding book (₹ cr)', '8,212', '7,153', '+14.8% QoQ, a record; 437k funded clients (~+30% YoY); 82% of the book < 30 days old'],
    ['Registered clients (mn)', '40.0', '–', 'Gross additions 1.5 mn (+11.6% QoQ); NSE active share up each month of Q2'],
    ['Standalone EBDAT margin (%)', '48.9', '36.6', 'Company basis (on net income); guided ~45% a year incl. IPL'],
    ['Consolidated EBDAT margin, normalised (%)', '43.8', '43.6', 'Ex-IPL and ESOP reversals; reported 45.1% (Q1 32.7%)'],
    ['Employee cost incl. ESOP (₹ cr)', '255.5', '268.6', 'Office-return attrition; FY27 guide ~₹1,100 cr kept'],
    ['Net worth (₹ cr)', '6,712', '–', 'Mar-2026 ₹6,149 cr; book value ₹73.4 a share'],
    ['Interim dividend (₹/share)', '1.4', '1.0', 'Second FY27 interim; record date 22-Oct-2026'],
  ],
  src: [SRC.deck, SRC.call],
};

const quotes = [
  ['Ambarish Kenghe, Group CEO', 'This wasn\'t a typical quarter ... As you know, there have been some regulatory changes that have impacted the market volumes.', 'call'],
  ['Ambarish Kenghe, Group CEO', 'In September, average daily orders rebounded to 5.8 million, up nearly 12% from August.', 'call'],
  ['Ambarish Kenghe, Group CEO', 'If you see October ADTO for, let\'s say, F&O overall in the industry, the October ADTO month-to-date compared to September is up about 39% for options ... That doesn\'t mean like one-to-one increase in orders.', 'call'],
  ['Ambarish Kenghe, Group CEO', 'The new circular provides clarity and it will create more tailwinds for us.', 'call'],
  ['Vineet Agrawal, Group CFO', 'While quarterly margins will naturally fluctuate ... we remain confident in our ability to sustain stand-alone operating margins of around 45% on an annual basis.', 'call'],
  ['Vineet Agrawal, Group CFO', 'We\'ll continue to maintain our guidance of about ₹1,100 crores of employee costs, including the cost of stock options for this financial year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Gross broking (₹ cr)', [3150, 3528, 3881], [3250, 3640, 4004]],
    ['Interest income (₹ cr)', [2100, 2415, 2753], [2115, 2432, 2773]],
    ['Other operating revenue (₹ cr)', [440, 506, 582], [532, 612, 704]],
    ['Fees paid (% of revenue)', [14.2, 14.2, 14.2], [13.9, 13.9, 13.9]],
    ['Finance cost (₹ cr)', [580, 670, 760], [600, 690, 780]],
  ],
};
module.exports = { DATE, SRC, est, act, results, ops, quotes, estimates, M, F, V, SC, sh, prev, r1, n0, RD };
if (require.main === module) require('./ANGELONE.update-Q2FY27.b.js');
