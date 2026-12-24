// HSCL (Himadri Speciality Chemical) Q2FY27 results update, dated 23-Oct-2026: the trading day after the 22-Oct-2026
// earnings call (results were filed after market on Fri 16-Oct-2026; the note waits for the call so that management's
// explanation of the margin is in it). Writes data/raw/HSCL/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/HSCL.json; old estimates from history.json (initiation).
// Usage: node src/model.js HSCL && node tools/authoring/HSCL.update-Q2FY27.js && node src/model.js HSCL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HSCL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HSCL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`HSCL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  res: { t: 'HSCL unaudited results (consolidated and standalone) and segment data for the quarter to 30-Sep-2026, filed after the board meeting of 16-Oct-2026', url: 'https://www.himadri.com/home/uploads/performance/financial_info_doc/1792155905_Result_30.09.2026.pdf' },
  call: { t: 'HSCL Q2FY27 earnings call, 22-Oct-2026 16:00 IST (Anurag Choudhary, CMD & CEO; Somesh Satnalika, EVP Tyre & Strategy; transcript filed with BSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/a3c36537-38f2-4ff1-aff7-a71cbd5cda43.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and share prices', url: 'https://www.screener.in/company/HSCL/consolidated/' },
  tb: { t: 'Trade Brains results-day report, 16/17-Oct-2026', url: 'https://tradebrains.in/indian-markets/himadri-speciality-chemical-q2-revenue-surges-58-to-rs-1691-crore-pat-rises-31-to-rs-231-crore-12689405' },
};

// Implied Q2 estimate (the initiation's FY27E path less the reported Q1): core revenue = (FY27E Rs 5,132 cr - Q1 Rs 1,288 cr) / 3;
// volume = (600 kt - Q1 131.8 kt) / 3; core EBITDA = (FY27E Rs 1,232 cr - Q1 ~Rs 311 cr) / 3 (~Rs 19,600/t, as stated at initiation);
// Others = (Rs 620 cr - Rs 144 cr) / 3 at ~Rs 3.5 cr EBITDA; new energy materials nil revenue, -Rs 6 cr (a quarter of -Rs 25 cr);
// D&A (Rs 100 cr - Q1 21) / 3, interest (85 - 22) / 3, other income (150 - 56) / 3, tax 25%; no forex.
const est = { core: (5132 - 1288) / 3, vol: (600 - 131.8) / 3, coreE: (1232 - 311) / 3, oth: (620 - 144) / 3 };
est.rev = est.core + est.oth; est.ebitda = est.coreE + 3.5 - 6;
est.pat = (est.ebitda - (100 - 21) / 3 - (85 - 22) / 3 + (150 - 56) / 3) * 0.75; est.eps = est.pat / sh; est.ept = est.coreE / est.vol * 10;
// Actual (consolidated). EBITDA = company definition (before forex and other income): PBT 307.3 + finance 27.7 + D&A 22.0 - other income 41.8
// = Rs 315.3 cr (Screener 'operating profit'), less the Rs 11.7 cr forex gain in other expenses = Rs 303.5 cr (company: Rs 303 cr).
// Core = CMC 1,539.0 + Power 33.3 - inter-segment 25.1. Core EBITDA/t as stated on the call (standalone EBITDA Rs 308 cr / ~146 kt).
const act = { rev: 1691.43, core: 1547.29, vol: 146, ebitda: 303.5, ept: 21.0, pat: 231.3, eps: 4.60 };
const q1 = { rev: 1431.88, core: 1287.99, vol: 131.8, ebitda: 313.1, ept: 22.75, pat: 228.4, eps: 4.55 };
const yq = { rev: 1071.03, core: 1023.54, vol: 135.5, ebitda: 238.0, ept: 17.91, pat: 176, eps: 3.57 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Core revenue: carbon materials, chemicals, power (₹ cr)', a: act.core, e: est.core, c: null, y: yq.core, q: q1.core, f: 'n0' },
    { k: 'Sales volume, standalone (kt)', a: act.vol, e: est.vol, c: null, y: yq.vol, q: q1.vol, f: 'n1' },
    { k: 'EBITDA, before forex (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Core EBITDA per tonne (₹ \'000)', a: act.ept, e: est.ept, c: null, y: yq.ept, q: q1.ept, f: 'n1' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0', note: 'Q2 includes an ₹11.7 cr forex gain (Q1: ₹25.2 cr loss)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation\'s FY27E path less the reported Q1: core revenue ~₹1,281 cr on ~156 kt at ~₹19,600/t EBITDA, Others ~₹159 cr, new-energy start-up loss ~₹6 cr; no forex. No pre-results consensus was found (two brokers cover the stock). PAT includes an ₹11.7 cr forex gain in Q2 (₹25.2 cr loss in Q1); before it, Q2 PAT is ~₹222 cr. EBITDA per tonne and volume as stated on the 22-Oct call (Q2FY26 and Q1FY27 from the presentations).',
  src: [SRC.res, SRC.call, SRC.scr],
};

const ops = {
  // The page's generic tables are headed 'Industry vertical' / 'Geography' with QoQ / YoY columns: here segment revenue and segment EBIT (% change).
  verticals: [['Carbon materials & chemicals: revenue', 20.3, 50.9], ['Power: revenue (mostly captive)', 4.5, 45.5], ['Others (Birla Tyres trading, mining): revenue', 0.2, 203.5], ['Total revenue', 18.1, 57.9]],
  geos: [['Carbon materials & chemicals: EBIT', -4.2, 24.6], ['Power: EBIT', 6.2, 55.8], ['Standalone EBITDA', 2.2, 26.7], ['Consolidated PAT', 1.3, 31.4]],
  kpis: [
    ['Sales volume (kt, standalone)', '~146', '131.8', '+8% YoY, +11% QoQ; anthraquinone/carbazole not yet started'],
    ['Core EBITDA per tonne (₹)', '~20,990', '~22,750', 'Q2FY26 ₹17,910; management range ₹20,000-24,000'],
    ['Exports (% of sales)', '33', '', '26% in Q2FY26; container freight "on top of the roof"'],
    ['Carbon black utilisation (%)', '88', '', 'Guided 88-95%'],
    ['Net working capital (% of sales)', '37', '41', 'Q2FY26 31.3%; receivable days 65 (63)'],
    ['Birla Tyres revenue (₹ cr)', '~140', '~127', 'Trading sales through HSCL, ~₹1 cr EBITDA'],
    ['Forex (₹ cr, in other expenses)', '11.7 gain', '25.2 loss', 'H1 net loss ₹13.5 cr'],
    ['Capex (₹ cr)', '>400 in H1', '', 'FY27 guided ₹800-900 cr, internal accruals'],
    ['Borrowings (₹ cr)', '~1,160', '', 'Working-capital lines; net debt ~₹500 cr (per a call participant)'],
  ],
  src: [SRC.res, SRC.call],
};

const quotes = [
  ['Anurag Choudhary, CMD & CEO', 'Per metric ton EBITDA is around 21,000, which in the sequential quarter was at around 22,700-22,800 and in the corresponding quarter, that is last year, it was at around 17,900.', 'call'],
  ['Anurag Choudhary, CMD & CEO', 'You should factor in EBITDA per metric ton from 20,000 to 24,000 ... in the current quarter, there was so much -- the freight rate just went on the top of the roof.', 'call'],
  ['Anurag Choudhary, CMD & CEO', 'If tomorrow, the raw material prices come down by 30%, 40%, the realisation has also to come down.', 'call'],
  ['Anurag Choudhary, CMD & CEO', 'We remain confident in achieving our previously guided target of INR 1,100 crores plus PAT by FY28.', 'call'],
  ['Anurag Choudhary, CMD & CEO', 'LFP margins, that it\'s premature now because it will commence in FY29 only.', 'call'],
  ['Anurag Choudhary, CMD & CEO', 'We have received environmental clearance during the current month and the mining will be operational during the current quarter.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const cs = F.seg.core, nVol = [580, 640, 680];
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
    ['Core revenue growth (%)', [17, 6, 7], [35.8, 4, 7]],
    ['Sales volume (kt)', [600, 648, 680], nVol],
    ['Core EBITDA per tonne (₹ \'000)', [20.5, 21.0, 21.5], cs.adjEbitda.map((e, i) => r1(e / nVol[i] * 10))],
    ['Core EBITDA margin (%)', [24.0, 25.0, 25.1], cs.adjEbitda.map((e, i) => r1(e / cs.revenue[i] * 100))],
    ['New energy materials revenue (₹ cr)', [20, 350, 1000], F.seg.nem.revenue],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'HSCL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-16', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Pass-through inflates revenue; EBITDA per tonne holds at ~₹21,000. Stock down 27% since our SELL: upgrade to HOLD',
  verdict: `Revenue 17% above our path on higher realisations, EBITDA in line, PAT 7% ahead (a forex gain helped). FY27-28E EPS are unchanged, FY29E rises 2%, and the target rises 2% to ₹${n0(V.tp)}; after a 27% fall from our ₹678 initiation price to ₹${n0(M.price.last)}, the stock offers ${Math.round(up)}% upside: HOLD (was SELL).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +58% YoY and +18% QoQ: volume ~146 kt (+8% YoY, +11% QoQ) and much higher realisations as coal-tar and carbon-black feedstock costs were passed on. Birla Tyres trading sales (~₹140 cr) added the rest. Margin % fell to ${r1(mg(act))}% (Q1 ${r1(mg(q1))}%) because the price is higher, not because profit per tonne fell much.`,
    `EBITDA (before forex) ₹${n0(act.ebitda)} cr, in line with our ₹${n0(est.ebitda)} cr; core EBITDA per tonne ~₹20,990 (Q1 ~₹22,750, Q2FY26 ₹17,910), above the ~₹19,600 we assumed for Q2-Q4. Freight on a larger export share (33% vs 26%) and a one-month lag in passing on feedstock rises cost ~₹1,800/t QoQ.`,
    `PAT ₹${n0(act.pat)} cr (+31% YoY) vs our ₹${n0(est.pat)} cr, helped by an ₹11.7 cr forex gain; interest rose to ₹28 cr as working capital reached 37% of sales (borrowings ~₹1,160 cr).`,
    'What changed: FY27E revenue +14% on realisations; EBITDA per tonne +₹500-1,000 a year; but LFP is now FY29 revenue (40,000 tpa plant at end-FY28), so new-energy revenue is cut by ₹15 cr / ₹250 cr in FY27-28E. FY27-28E EPS unchanged, FY29E +2%. The 25x Sep-28E P/E stays; the upgrade is the share price, not the earnings.',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation\'s central view: Himadri\'s profit is a per-tonne spread on a pass-through raw material, and percentage margins and revenue growth move with feedstock prices. Revenue +58% looks spectacular, but EBITDA was +27% and in line with our path. What surprised us positively is the per-tonne figure: ~₹21,000 in a quarter with freight and pass-through drag, versus the ~₹19,600 we had expected once Q1\'s price windfall faded. Management now frames ₹20,000-24,000 as the range.',
    'What surprised us negatively is cash: working capital rose to 37% of sales (31% a year ago), borrowings to ~₹1,160 cr and interest to ₹28 cr a quarter, while H1 capex passed ₹400 cr. LFP has also moved right: the 2,000 tpa line runs trials in Q3, samples go out in Q4, approvals take 12-18 months and the 40,000 tpa plant is now planned for end-FY28, so we cut FY28E new-energy revenue to ₹100 cr. Mining resumes in Q3 (clearance received). We do not model the DBRL tyre demerger (share issue) until its terms and approvals are final.',
    `Net, FY27E EPS is unchanged at ₹${r1(ne[0])} (higher EBITDA per tonne offset by forex, interest and the LFP delay); FY28E is ₹${r1(ne[1])} (unchanged) and FY29E ₹${r1(ne[2])} (+2%). Management\'s ₹1,100 cr+ FY28 PAT target remains ~13% above our ₹${n0(F.pat[1])} cr: the gap is LFP and per-tonne margins at the top of their range, which we do not underwrite.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple: 25x Sep-28E EPS, HSCL's own one-year-forward P/E median since 2021; the quarter does not change the evidence on growth or returns. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 23-Oct-2026 close of ₹${n0(M.price.last)}. The stock fell from ₹661 before the results to ₹492 over the week (−26%), much of it on 21-Oct (−11%), before the call; we found no single published cause beyond the margin contraction. At ₹492 it trades on ~${r1(M.price.last / ((ne[1] + ne[2]) / 2))}x Sep-28E EPS, close to our multiple: HOLD.`,
    scen: [['Bear', SC.bear.tp, '18x: feedstock prices fall and EBITDA/t slips back towards ₹17,000; tyres sub-scale; LFP a year later'], ['Base', V.tp, '25x Sep-28E'], ['Bull', SC.bull.tp, '32x: EBITDA/t near ₹24,000 with SSCB, CNT and anthraquinone; LFP approvals on time']],
  },
  risks: [
    'Upside: EBITDA per tonne at the top of the ₹20,000-24,000 range as anthraquinone/carbazole (Q4FY27), CNT and SSCB lift the mix; mining adds ~₹500 cr of revenue over time.',
    'Upside: faster LFP approvals; management targets 50%+ use of 40,000 tpa in the first year.',
    'Downside: feedstock prices fall and realisations follow; freight and pass-through lags persist; carbon black competition.',
    'Working capital and capex: borrowings up to ~₹1,160 cr; negative free cash flow in FY27-28E.',
    'DBRL tyre demerger: HSCL would issue shares for a sub-scale, loss-making-to-breakeven tyre business; terms and dilution not yet in our numbers.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 16-Oct-2026 results and segment data, the 22-Oct-2026 earnings call, results-day news and the 23-Oct closing price (Screener.in). The call transcript was filed on 28-Oct; we cite the call itself. Not used: the investor presentation file (not retrieved), later broker initiations.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HSCL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS new ${ne.map(r1)} old ${oe.map(r1)}`);
