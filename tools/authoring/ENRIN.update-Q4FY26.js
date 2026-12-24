// Siemens Energy India (ENRIN) Q4FY26 results update (September year: Q4FY26 = Jul-Sep 2026).
// Board approved the audited FY26 results on Wed 25-Nov-2026; the analyst call was held on the morning of Fri 27-Nov-2026.
// The note is dated Mon 30-Nov-2026, the first trading day after the call (all of results, presentation and call public).
// Writes data/raw/ENRIN/research/updates/Q4FY26.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/ENRIN.json; old estimates are the initiation's (history.json). Usage:
//   node src/model.js ENRIN && node tools/authoring/ENRIN.update-Q4FY26.js && node src/model.js ENRIN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ENRIN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ENRIN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-30';
if (M.meta.asOf !== DATE) throw new Error(`ENRIN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 30-Nov-2026 close).
const SRC = {
  call: { t: 'Siemens Energy India Q4 & FY26 earnings call, 27-Nov-2026 (morning; audio on the company site the same day, transcript filed later)', url: 'https://www.siemens-energy-india.com/audio/analyst-call-audio-recording-q4-fy26.mp3' },
  ppt: { t: 'Siemens Energy India FY26 analyst presentation, filed with BSE/NSE 27-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/64668845-de12-4222-bf5a-18a2aa4145f2.pdf' },
  res: { t: 'Audited financial results for FY ended 30-Sep-2026, approved by the board 25-Nov-2026 (newspaper notice filed 27-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/9a244305-c2bf-4037-9d1a-5852156d2feb.pdf' },
  scr: { t: 'Screener.in quarterly and annual results (standalone; EBITDA = operating profit excl. other income)', url: 'https://www.screener.in/company/ENRIN/' },
};

// GAM's Q4FY26 estimate = what the initiation's FY26E implied after the nine reported months (Screener basis):
// Q4 = FY26E less 9M FY26 actual. Revenue 10,097 - 6,791; EBITDA 2,241 - 1,545 (21.0% margin, the seasonally lower Q4
// the initiation described); PAT 1,656 - 1,129. EPS on 35.61 cr shares.
const nine = { rev: 1911 + 2394 + 2486, ebitda: 461 + 498 + 586, pat: 313 + 375 + 441 };
const fy26e = { rev: init.estimates.sales[0], ebitda: init.estimates.ebitda[0], pat: init.estimates.pat[0] };
const est = { rev: fy26e.rev - nine.rev, ebitda: fy26e.ebitda - nine.ebitda, pat: fy26e.pat - nine.pat };
est.eps = est.pat / 35.61;
const act = { rev: 3453, ebitda: 822, oi: 101, pat: 652, eps: 18.32 };
const q4fy25 = { rev: 2646, ebitda: 479, oi: 37, pat: 360, eps: 10.1 };
const q3 = { rev: 2486, ebitda: 586, oi: 57, pat: 441, eps: 12.38 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q4FY26A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q4FY25', 'YoY', 'Q3FY26', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q4fy25.rev, q: q3.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q4fy25.ebitda, q: q3.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q4fy25), q: mg(q3), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: null, c: null, y: q4fy25.oi, q: q3.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q4fy25.pat, q: q3.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q4fy25.eps, q: q3.eps, f: 'n2' },
    { k: 'Order inflow (₹ cr)', a: 4510, e: null, c: null, y: 2350, q: null, f: 'n0' },
    { k: 'Profit from operations, company (%)', a: 22.6, e: null, c: null, y: 16.9, q: null, f: 'pct', bp: true },
  ],
  note: `GAM est. = Q4 implied by the initiation: FY26E (revenue ₹${n0(fy26e.rev)} cr, EBITDA ₹${n0(fy26e.ebitda)} cr, PAT ₹${n0(fy26e.pat)} cr) less the nine reported months (₹${n0(nine.rev)} / ${n0(nine.ebitda)} / ${n0(nine.pat)} cr), i.e. +25% YoY revenue and a ~21% margin. No pre-results consensus was found on file. Company figures (order inflow, profit from operations) from the FY26 presentation; Q3 order inflow was not disclosed.`,
  src: [SRC.scr, SRC.ppt, SRC.res],
};

// Operating metrics. The page's tables are headed "QoQ CC / YoY CC" (built for IT services): here the first column is
// left blank and the second is FY26 YoY growth in rupees (Siemens Energy India reports segments annually).
const ops = {
  verticals: [['Power Transmission revenue (FY26, ₹6,010 cr)', null, 43.4], ['Power Generation revenue (FY26, ₹4,230 cr)', null, 16.4], ['Products (35.9% of revenue)', null, 48.2], ['Solutions (41.7%)', null, 28.7], ['Services (22.4%)', null, 13.2]],
  geos: [['Domestic (70% of revenue)', null, 19.0], ['Export (30% of revenue, ~₹3,070 cr)', null, 70.7], ['Company revenue FY26 (₹10,243 cr)', null, 30.9]],
  kpis: [
    ['Order backlog (₹ cr)', '20,360', '19,331', '+25.6% YoY; ~2.0x FY26 revenue. PT ₹14,610 cr (+37%), PG ₹5,750 cr (+3%)'],
    ['Order inflow (₹ cr)', '4,510', '~3,380', 'Q4 +92% YoY; FY26 ₹14,580 cr (+11%). Q3 implied, not disclosed'],
    ['FY26 orders by segment (₹ cr)', 'PT 10,030', 'PG 4,550', 'PT +19%, PG -3% YoY'],
    ['Profit from operations, FY26 (%)', '21.7', '18.0 (FY25)', 'Underlying 20.2% (16.7%) excl. FX/commodity gains and one-offs'],
    ['Segment margin, underlying FY26 (%)', 'PT 19.9', 'PG 20.5', 'Reported PT 21.4%, PG 22.0%'],
    ['EBITDA margin, Screener basis (%)', '23.8', '23.6', 'FY26 23.1% (FY25 19.6%)'],
    ['PAT (₹ cr)', '652', '441', '+81% YoY; FY26 ₹1,781 cr (+62%)'],
    ['Dividend (₹/share)', '12', '4 (FY25)', 'Recommended with FY26 results; payout 24%'],
    ['Employees', '5,091', '', '+12% YoY'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Harish Shekar, ED & CFO', 'The underlying margin was approximately 20.2% compared to 16.7% in fiscal \'25, and even after adjusting, there has been a meaningful improvement in our profitability by 370 basis points.', 'call'],
  ['Harish Shekar, ED & CFO', 'The contribution from exports has increased significantly from 23% to 30% in our revenue ... exports are making an increasingly meaningful contribution to our bottom line.', 'call'],
  ['Guilherme Mendonca, MD & CEO', 'We reached order backlog of Rs. 200 billion, that was a growth of 25% ... more or less two years of revenue.', 'call'],
  ['Guilherme Mendonca, MD & CEO', 'These expansions are about to be concluded and start operations next year, and in both of them, we are doubling the capacity of these factories.', 'call'],
  ['Guilherme Mendonca, MD & CEO', 'Despite the STATCOM market in \'26 being dramatically smaller than \'25 with a reduction of more or less 56% in terms of volume, Siemens Energy India managed to keep its market share of 50%.', 'call'],
  ['Guilherme Mendonca, MD & CEO', 'We saw the first project being planned for next year with the VSC 800. And this is a technology that we have developed fundamentally for India.', 'call'],
  ['Harish Shekar, ED & CFO', 'As we do not give any forward-looking statements, I guess you would be able to put two and two together and decipher where exactly the profit will take us.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (FY26E-FY28E); the forecast years roll to FY27E-FY29E with FY26 reported.
// The table shows the two years with an old estimate (FY27E, FY28E). FY29E has no old figure: the page and the Excel
// update sheet (src/excel-update.js) would turn a missing old value into a false change, so FY29E is given in the text,
// the drivers note and the key financials instead.
const old = init.estimates, Y = F.years.slice(0, 2), oi = y => old.years.indexOf(y);
const oS = Y.map(y => old.sales[oi(y)]), oE = Y.map(y => old.ebitda[oi(y)]), oP = Y.map(y => old.pat[oi(y)]);
const nw = k => F[k].slice(0, 2);
const estimates = {
  years: Y,
  rows: [
    { k: 'Revenue (₹ cr)', old: oS, neu: nw('sales'), f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: oE, neu: nw('ebitda'), f: 'n0' },
    { k: 'EBITDA margin (%)', old: oE.map((v, i) => v / oS[i] * 100), neu: Y.map((_, i) => F.ebitda[i] / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: oP, neu: nw('pat'), f: 'n0' },
    { k: 'EPS (₹)', old: oP.map(p => p / sh), neu: Y.map((_, i) => F.pat[i] / sh), f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [20, 19], [21.9, 18.8]],
    ['Power Transmission growth (%)', [25.5, 24], [27.5, 23]],
    ['EBITDA margin (%)', [21.5, 22], Y.map((_, i) => r1(F.ebitda[i] / F.sales[i] * 100))],
  ],
  fy29: { year: F.years[2], sales: F.sales[2], ebitda: F.ebitda[2], pat: F.pat[2], eps: F.pat[2] / sh },
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const dEps27 = (F.pat[0] / oP[0] - 1) * 100, dEps28 = (F.pat[1] / oP[1] - 1) * 100;
const out = {
  symbol: 'ENRIN', quarter: 'Q4FY26', date: DATE, resultDate: '2026-11-25', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Q4 beats on margin and orders; FY27-28E EPS up ${Math.round(dEps28)}-${Math.round(dEps27)}%, target to ₹${n0(V.tp)}, BUY retained`,
  verdict: `A clear beat: revenue 4% and PAT 24% above our implied Q4, with orders back up 92% YoY. We raise FY27E/FY28E EPS by ${r1(dEps27)}%/${r1(dEps28)}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)} (57x Sep-28E EPS, unchanged); at ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+30.5% YoY; our path ₹${n0(est.rev)} cr); FY26 ₹10,243 cr (+30.9%), the first ₹10,000 cr year. Power Transmission +43% for the year, Power Generation +16%; exports rose to 30% of revenue from 23%.`,
    `EBITDA margin 23.8% (Screener basis) against the ~21% we expected for a seasonally soft Q4; PAT ₹${n0(act.pat)} cr (+81% YoY) beat our ₹${n0(est.pat)} cr. Company profit from operations 22.6% (+570 bp YoY). FY26 underlying margin (ex FX/commodity gains and one-offs) 20.2% vs 16.7%: about 1.5 pt of the reported 21.7% does not recur.`,
    'Orders rebounded: Q4 inflow ₹4,510 cr (+92% YoY), FY26 ₹14,580 cr (+11%), including two 765 kV AIS substations and 3 of 6 STATCOMs; backlog ₹20,360 cr (+25.6%), ~2x revenue. PT backlog +37%; PG backlog flat (+3%).',
    'What changed: the FY25-peak ordering worry eased in Q4 and margins are structurally higher than we modelled. We add 50 bp to FY27E-28E EBITDA margin (22.0%/22.5%), lift PT growth and raise payout to 24% (₹12 dividend). Method and multiple unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was a strong backlog meeting a flattening order cycle, with margins at risk of normalising once FX and commodity gains faded. Q4 answered both concerns better than we expected: order intake jumped 92% YoY on transmission (765 kV substations, STATCOMs, transformer and reactor exports), and the margin gain is mostly operating: management\'s underlying profit from operations rose 350 bp to 20.2%, with both segments above 19.9%.',
    'We now model revenue growth of 21.9% / 18.8% / 15.5% for FY27-29E (FY27E was 20%): Power Transmission +27.5% in FY27E on a backlog 2.4x its FY26 revenue and the Kalwa transformer and Aurangabad switchgear doublings that start in 2027; Power Generation +14%, where FY26 (+16%) came in below our +26% and the backlog is flat. FY27E EBITDA margin 22.0% (was 21.5%) and 22.5% for FY28-29E: below FY26\'s reported 23.1% because we assume no repeat of FX/commodity gains.',
    `Capex rises to ₹550-700 cr a year (Ujjain greenfield: land bought, construction from 2027, ready ~2031), and we raise payout to 24% after the ₹12 dividend. New FY29E (first estimate): revenue ₹${n0(F.sales[2])} cr (+15.5%), EBITDA margin ${r1(F.ebitda[2] / F.sales[2] * 100)}%, PAT ₹${n0(F.pat[2])} cr, EPS ₹${r1(F.pat[2] / sh)}. The STATCOM market fell ~56% in FY26 and HVDC VSC 800 kV, the company\'s entry to large HVDC, is only "planned for next year": both are upside to our numbers if they arrive.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E (FY28E) EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x FY28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (57x P/E on Sep-28E EPS, derived at initiation from the stock's own one-year-forward P/E since listing, median ~58x); two months on, only the earnings change and FY28E is still the 12-month-forward year. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 30-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 7.4% on 30-Nov after the call, and ~12% from ₹2,970 on results day. The DCF (₹${n0(dcf.value)}) remains far below the price: the market is paying for a long period of growth above our 15-year fade.`,
    scen: [['Bear', SC.bear.tp, 'Orders stall, new T&D capacity cuts prices, margin back to ~19%'], ['Base', V.tp, '57x Sep-28E EPS'], ['Bull', SC.bull.tp, 'Ordering re-accelerates (765 kV, HVDC VSC, STATCOM), exports grow, margin ~24%']],
  },
  risks: [
    'Margin normalisation: ~1.5 pt of FY26 margin came from FX/commodity gains and one-offs; new industry transformer and switchgear capacity may erode scarcity pricing.',
    'Order cycle: FY26 orders +11% only, STATCOM volumes fell ~56%, PG orders -3%; HVDC LCC awards are not addressable.',
    'Exports (30% of revenue) are allocated by the parent Siemens Energy; the company cannot choose markets outside South Asia.',
    'Execution of the 765 kV AIS substation projects (construction-heavy) and the timing of the Kalwa/Aurangabad expansions and the Ujjain greenfield.',
    'Valuation: at ~45x FY28E EPS the stock leaves little room for a slowdown; DCF value is far below the price.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Nov-2026: the audited FY26 results (board meeting 25-Nov-2026), the FY26 analyst presentation and the 27-Nov-2026 earnings call (cited from the call; the transcript was filed later), Screener.in quarterly and annual data, and the 30-Nov-2026 closing price (Screener.in daily series). No pre-results consensus or broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q4FY26.json'), JSON.stringify(out, null, 1));
console.log(`ENRIN Q4FY26 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg FY27E ${r1(dEps27)}% FY28E ${r1(dEps28)}%`);
