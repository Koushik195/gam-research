// Groww (Billionbrains Garage Ventures) Q2FY27 results update (dated 15-Oct-2026, the trading day after the 14-Oct-2026 results).
// Writes data/raw/GROWW/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/GROWW.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js GROWW && node tools/authoring/GROWW.update-Q2FY27.js && node src/model.js GROWW
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GROWW', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GROWW.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-15';
if (M.meta.asOf !== DATE) throw new Error(`GROWW model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 15-Oct-2026). The shareholders' letter was filed at 12:59 IST on 14-Oct-2026; the call was
// held the same afternoon (transcript filed 16-Oct-2026; cited by the call date).
const SRC = {
  letter: { t: 'Groww Q2FY27 shareholders\' letter and results, filed with BSE/NSE 14-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/c59bd487-6ba0-40b5-ab80-8ff6ba50783b.pdf' },
  call: { t: 'Groww Q2FY27 earnings call, 14-Oct-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/af9d191d-a154-41aa-be1c-2ebd99bedaea.pdf' },
  inc42: { t: 'Inc42, 14-Oct-2026 (results-day report: revenue, total income, expenses, share price)', url: 'https://inc42.com/buzz/groww-q2-profit-jumps-54-yoy-to-%e2%82%b9725-cr-revenue-rises-47/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/GROWW/consolidated/' },
};

// Total income by product = total income x the shareholders' letter mix (new classification: IPO and BSDA income moved
// from Stocks to Other operating; delayed-payment charges to Float; treasury to Other income).
const MIX = {
  q2fy27: { ti: 1540.5, ed: 44.8, st: 17.4, cm: 6.2, mtf: 10.1, fl: 8.4, cr: 5.9, oo: 4.8, oi: 2.5 },
  q1fy27: { ti: 1548.7, ed: 51.9, st: 16.1, cm: 4.9, mtf: 8.0, fl: 8.4, cr: 5.5, oo: 2.1, oi: 3.1 },
  q2fy26: { ti: 1070.8, ed: 56.9, st: 17.8, cm: 0.2, mtf: 4.7, fl: 7.4, cr: 6.2, oo: 1.9, oi: 4.9 },
};
const cr = (q, k) => MIX[q].ti * MIX[q][k] / 100;
const brk = q => cr(q, 'ed') + cr(q, 'st') + cr(q, 'cm');
const gr = (a, b) => (b > 5 ? r1((a / b - 1) * 100) : null);

// GAM's Q2 estimate = the path stated in the initiation (assumptions.revenueBuild._why / costBuild._why): broking Rs1,100 cr
// (Q2-Q4 1,100 / 1,150 / 1,200), MTF ~Rs150 cr (book +Rs600-700 cr a quarter at 14.95%), float Rs125 cr, credit ~Rs90 cr,
// other operating ~Rs35 cr = revenue Rs1,500 cr; costs ~Rs575 cr (FY27E Rs2,300 cr less Q1 Rs531 cr, rising through the year);
// other income Rs45 cr, depreciation Rs18 cr, finance cost Rs7 cr (Q1 run rate), tax 26%; EPS on 627.4 cr shares.
const est = { brk: 1100, mtf: 150, rev: 1100 + 150 + 125 + 90 + 35, cost: 575, oi: 45 };
est.ti = est.rev + est.oi; est.ebitda = est.rev - est.cost; est.pat = (est.ebitda + est.oi - 18 - 7) * 0.74; est.eps = est.pat / sh;
const act = { ti: 1540.5, rev: 1501.5, brk: brk('q2fy27'), mtf: cr('q2fy27', 'mtf'), ebitda: 969, pat: 724.7, eps: 1.16 };
const q1 = { ti: 1548.7, rev: 1501.4, brk: brk('q1fy27'), mtf: cr('q1fy27', 'mtf'), ebitda: 971, pat: 735, eps: 1.17 };
const yq = { ti: 1070.8, rev: 1018.7, brk: brk('q2fy26'), mtf: cr('q2fy26', 'mtf'), ebitda: 604, pat: 471.3, eps: 0.78 };
[act, q1, yq, est].forEach(o => { o.cost = o.rev - o.ebitda; });
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Total income (₹ cr)', a: act.ti, e: est.ti, c: null, y: yq.ti, q: q1.ti, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Broking: F&O, stocks, commodities (₹ cr)', a: act.brk, e: est.brk, c: null, y: yq.brk, q: q1.brk, f: 'n0' },
    { k: 'MTF interest (₹ cr)', a: act.mtf, e: est.mtf, c: null, y: yq.mtf, q: q1.mtf, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (broking ₹1,100 cr, MTF ₹150 cr, float ₹125 cr, credit ₹90 cr, other ₹35 cr; costs ₹575 cr; other income ₹45 cr; tax 26%). Broking and MTF = total income × the company\'s product mix (new classification, restated by the company for earlier quarters). EBITDA as reported by the company (Screener: ₹968 cr). Operating costs ₹533 cr vs our ₹575 cr (−7%: marketing). No pre-results consensus was found in public sources.',
  src: [SRC.letter, SRC.inc42, SRC.scr],
};

// Operating metrics. The page's two small tables carry fixed "Industry vertical / Geography" and "QoQ CC / YoY CC" headers
// (written for IT services); for Groww they hold income lines (QoQ and YoY change in ₹, %), as the KPI note says.
const line = (nm, k) => [nm, gr(cr('q2fy27', k), cr('q1fy27', k)), gr(cr('q2fy27', k), cr('q2fy26', k))];
const ops = {
  verticals: [line('Equity derivatives (44.8% of income)', 'ed'), line('Stocks (17.4%)', 'st'), line('Commodity derivatives (6.2%; YoY n.m.)', 'cm'), ['Broking total (68.4%)', gr(brk('q2fy27'), brk('q1fy27')), gr(brk('q2fy27'), brk('q2fy26'))]],
  geos: [line('MTF interest (10.1%)', 'mtf'), line('Float (8.4%)', 'fl'), line('Personal loans + LAS (5.9%)', 'cr'), line('Other operating: IPO, BSDA, wealth (4.8%)', 'oo'), line('Other income: treasury (2.5%)', 'oi')],
  kpis: [
    ['Note on the tables above', 'Income lines', '', 'Left: trading income; right: other income lines. Columns show % change QoQ and YoY in ₹ (not constant currency)'],
    ['Total transacting users (cr)', '2.4', '', '+27% YoY; 11 lakh new transacting users, helped by IPOs (42 lakh users applied; 22% of allotments)'],
    ['Total customer assets (₹ lakh cr)', '3.9', '', '+46% YoY'],
    ['Equity-derivative premium ADTO (₹ cr) / retail share', '12,322 / 11.0%', '', 'Q2FY26: ₹9,574 cr / 8.6%. F&O income −14% QoQ on the Closing Auction System (CAS)'],
    ['Stocks ADTO (₹ cr) / retail share', '14,430 / 15.4%', '', 'Q2FY26: ₹10,129 cr / 12.9%'],
    ['MF SIP inflows (₹ cr) / share', '14,347 / 14.8%', '', 'Q2FY26: ₹11,254 cr / 13.1%'],
    ['MTF book (₹ cr) / market share', '4,351 / 2.7%', '3,775', '+₹576 cr QoQ; Q2FY26 ₹1,668 cr (1.6%)'],
    ['EBITDA margin ex AMC (%)', '65.7', '', 'Cost to serve 13.8%, cost to grow 7.0%, cost to operate 13.5% of revenue'],
    ['Groww AMC AUM (₹ cr)', '7,179', '', '+145% YoY; active 57%; AMC loss ₹8.3 cr in the quarter'],
    ['Cash and investments (₹ cr)', '3,849', '3,893 (Mar-26)', 'H1: ₹1,915 cr into MTF/PL/LAS, ₹203 cr debt repaid, ₹580 cr from State Street Global Advisors'],
  ],
  src: [SRC.letter, SRC.call],
};

const quotes = [
  ['Shareholders\' letter', 'While our Equity Derivatives revenue declined 14.3% QoQ, the bulk of which we attribute to CAS, this was in-line with the decline that the industry has seen.', 'letter'],
  ['Ishan Bansal, Co-founder & CFO', 'Our expectation is that it will go back to like normal in some ways. We are also waiting for the circular to understand the date from which this will be applicable.', 'call'],
  ['Ishan Bansal, Co-founder & CFO', 'What we are seeing is on average we are able to add like INR600 crores, INR700 crores on a quarterly basis. Our expectation is that trend should continue.', 'call'],
  ['Shareholders\' letter', 'We expect the inflation-driven costs to remain a part of the operational baseline run rate going forward.', 'letter'],
  ['Ishan Bansal, Co-founder & CFO', 'We spend between INR400 crores to INR500 crores a year. And in a good year, obviously we\'ll end up spending INR500 crores plus as well.', 'call'],
  ['Lalit Bhimani, Group Head, Finance', 'This quarter had we have seen about 30 IPOs happening in this quarter. And some of the large IPOs, in fact, happened this quarter, which includes your SBI AMC, NSE.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldBrk = [4585, 5320, 6065], newBrk = [4458, 5170, 5895], fy26Brk = 3646;
const g3 = (a, base) => a.map((v, i) => r1((v / (i ? a[i - 1] : base) - 1) * 100));
const oldCost = old.sales.map((s, i) => s - old.ebitda[i]), newCost = F.sales.map((s, i) => s - F.ebitda[i]), fy26Cost = 1898.2;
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
    ['Broking revenue growth (%)', g3(oldBrk, fy26Brk), g3(newBrk, fy26Brk)],
    ['Non-broking share of revenue (%)', old.sales.map((s, i) => r1((s - oldBrk[i]) / s * 100)), F.sales.map((s, i) => r1((s - newBrk[i]) / s * 100))],
    ['Operating cost growth (%)', g3(oldCost, fy26Cost), g3(newCost, fy26Cost)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), pb = V.blend.methods.find(m => m.key === 'pb'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'GROWW', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-14', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Cost discipline covers a CAS-hit F&O quarter; mix keeps broadening. Estimates barely move, HOLD retained',
  verdict: `In line on revenue, a beat on EBITDA (+${r1((act.ebitda / est.ebitda - 1) * 100)}%) and PAT (+${r1((act.pat / est.pat - 1) * 100)}%) as marketing fell. We trim revenue ~0.6-0.8% and keep EPS within ±1%; target unchanged at ₹${n0(V.tp)}. At ₹${n0(M.price.last)} the stock offers ${r1(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+47% YoY, flat QoQ), in line with our ₹${n0(est.rev)} cr; the mix was not. F&O income fell ~14% QoQ after SEBI's Closing Auction System (from 3-Aug), leaving broking ₹${n0(act.brk)} cr, ~4% below our path; ~30 IPOs (SBI AMC, NSE) lifted other operating income to ~₹74 cr and MTF interest (₹${n0(act.mtf)} cr, +26% QoQ) was on track.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%): marketing fell ₹42 cr QoQ with no IPL spend, which more than offset a ₹41 cr rise in cost to serve (trading days, ₹10-13 cr one-time client reimbursements, AI compute). PAT ₹${n0(act.pat)} cr (+54% YoY), ${r1((act.pat / est.pat - 1) * 100)}% above our path.`,
    'Franchise still gaining: transacting users 2.4 cr (+27%), customer assets ₹3.9 lakh cr (+46%), retail share in F&O 11.0% (8.6%) and stocks 15.4% (12.9%), MTF book ₹4,351 cr (+₹576 cr QoQ), Groww AMC AUM ₹7,179 cr.',
    'What changed: F&O is lower for longer until SEBI delinks derivative settlement from CAS, but non-broking lines are growing faster than we modelled. We cut broking (FY27E −3%) and raise other operating income and trim marketing; EPS moves +0.7% / −0.2% / −0.6% for FY27-29E. The 31.5x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis that Groww is becoming less dependent on F&O: equity derivatives fell to 44.8% of income (56.9% a year ago, 51.9% in Q1) while MTF (10.1%) and commodities (6.2%) rose, and the margin held at ~64.5% in a quarter when the biggest line fell 14%. The risk we flagged (regulation setting the F&O run rate) showed up again, this time through market structure (CAS) rather than retail rules.',
    'Broking: we assume a partial recovery in H2 (Q3/Q4 ₹1,100 / 1,175 cr, was 1,150 / 1,200) as SEBI\'s consultation proposes delinking derivative settlement from the closing auction; management expects activity to "normalise" once the circular takes effect, but not to rise because of it. FY27E broking ₹4,458 cr (was ₹4,585 cr); FY28-29E ~3% lower on the lower base and the move of IPO/BSDA income out of stocks.',
    'Other lines and costs: MTF, float and credit are unchanged (book additions of ₹600-700 cr a quarter, per the CFO). Other operating income rises to ₹215 / 260 / 310 cr (IPOs, BSDA, wealth after the Fisdom integration). Marketing comes down to ₹500 / 550 / 600 cr in line with the CFO\'s ₹400-500 cr-a-year range, while technology costs carry the AI-compute inflation. Net: revenue −0.6% to −0.8%, EBITDA +0.8% / −0.3% / −0.6%, PAT +0.7% / −0.2% / −0.6%.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['P/B (cross-check)', `${pb.mult}x Sep-28E book value per share ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; MTF and credit growth charged as working capital`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (31.5x P/E on Sep-28E EPS, set at initiation) and roll nothing forward: two weeks on, only the estimates move, and Sep-28E EPS is within 1% of the initiation's. Target ₹${n0(V.tp)} (unchanged), ${r1(V.upside)}% above the 15-Oct-2026 close of ₹${n0(M.price.last)}: HOLD. The stock closed at ₹192.52 on results day and rose ~3% on 15-Oct.`,
    scen: [['Bear', SC.bear.tp, 'SEBI tightens retail options again, the MTF book shrinks in a market fall: growth 10 pts lower, margin 4 pts lower'], ['Base', V.tp, '31.5x Sep-28E EPS'], ['Bull', SC.bull.tp, 'CAS fixed, volatility stays high, MTF and new lines compound: growth 6 pts higher, margin 2 pts higher']],
  },
  risks: [
    'Regulation and market structure: CAS-related volume loss lasts longer if SEBI\'s fix is delayed or partial; further retail F&O curbs.',
    'MTF credit risk in a sharp market fall (haircuts of up to 80% on crowded stocks reduce, not remove, it); funding the book uses the balance sheet.',
    'Pricing: discount brokers have halved brokerage; Groww\'s ₹20 a trade is under pressure.',
    'Costs: AI compute and technology inflation, a return to higher brand spend; a UPI MDR on capital-market payments (capped amount still undecided).',
    'Supply: pre-IPO shareholders\' one-year lock-ins end in Nov-2026, a year after the listing.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 15-Oct-2026: the 14-Oct-2026 results and shareholders\' letter, the 14-Oct-2026 earnings call, results-day news, and the 15-Oct closing price (Screener.in). No pre-results consensus or post-results broker targets were found in public sources.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GROWW Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.ebitda} / ${act.pat}`);
