// Adani Green Energy Q2FY27 results update (dated 22-Oct-2026, the trading day after the 21-Oct-2026 results,
// announced during market hours; the earnings call was held on the morning of 22-Oct-2026).
// Writes data/raw/ADANIGREEN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ADANIGREEN.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js ADANIGREEN && node tools/authoring/ADANIGREEN.update-Q2FY27.js && node src/model.js ADANIGREEN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ADANIGREEN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ADANIGREEN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-22';
if (M.meta.asOf !== DATE) throw new Error(`ADANIGREEN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 22-Oct-2026).
const SRC = {
  call: { t: 'Adani Green Energy Q2FY27 earnings call, 22-Oct-2026 (hosted by Emkay Global; transcript filed with BSE/NSE 26-Oct-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/b843f42f-c3dc-446a-93fe-0b16582d311a.pdf' },
  bt: { t: 'Business Today, 21-Oct-2026 15:23 IST (results, power-supply revenue/EBITDA, cash profit, share price on results day)', url: 'https://www.businesstoday.in/markets/stocks/story/adani-green-energy-q2-results-net-profit-rises-15-to-rs-rs-673-crore-stock-reacts-562820-2026-10-21' },
  mercom: { t: 'Mercom India, 22-Oct-2026 (capacity mix, Q2 additions, H1 energy sales and CUF, BESS)', url: 'https://mercomindia.com/higher-electricity-sales-drive-adani-greens-q2-revenue-up-42-yoy' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit = EBITDA before other income) and daily price series', url: 'https://www.screener.in/company/ADANIGREEN/consolidated/' },
};

// Q2FY27 actual vs the quarter implied by the initiation. GAM's Q2 estimate = FY27E × Q2's share of FY26
// (revenue 3,008 / 12,928 = 23.3%; operating EBITDA 2,603 / 10,768 = 24.2%), a quarter of FY27E other income
// (₹1,100 cr), finance cost (₹8,200 cr) and depreciation, and tax plus minorities at 30% of PBT (owners' PAT).
const o = init.estimates, oDep = 4344.9;
const est = { rev: o.sales[0] * 3008 / 12928, ebitda: o.ebitda[0] * 2603 / 10768, oi: 1100 / 4, int: 8200 / 4, dep: oDep / 4 };
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.7; est.eps = est.pat / sh;
const act = { rev: 4258, ebitda: 3797, oi: 262, int: 2119, dep: 1084, pbt: 856, pat: 673, eps: 4.09 };
const q1 = { rev: 4431, ebitda: 3985, oi: 230, int: 2001, dep: 1026, pbt: 1188, pat: 845, eps: 5.13 };
const ly = { rev: 3008, ebitda: 2603, oi: 158, int: 1635, dep: 834, pbt: 292, pat: 583, eps: 3.54 };
const mg = x => x.ebitda / x.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Power-supply revenue (₹ cr)', a: 4019, e: null, c: null, y: 2776, q: 8299 - 4019, f: 'n0', note: 'Company basis' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: ly.int, q: q1.int, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Reported PAT incl. minorities ₹747 cr' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = FY27E (initiation) × Q2's share of FY26 (revenue 23.3%, EBITDA 24.2%); a quarter of FY27E other income, finance cost and depreciation; tax plus minorities 30% of PBT. No pre-results consensus was found. Q2FY26 PBT of ₹292 cr carried a ₹237 cr net tax credit, so owners' PAT (₹583 cr) exceeded PBT. Q1FY27 owners' PAT = EPS × ${r1(sh)} cr shares. Company diluted EPS ₹4.00; Screener ₹4.09.`,
  src: [SRC.scr, SRC.bt, SRC.mercom],
};

const ops = { // the page's two small tables are headed "Industry vertical / Geography" and "QoQ CC / YoY CC": here they are P&L lines and capacity, with plain QoQ / YoY % changes
  verticals: [
    ['Power-supply revenue (₹4,019 cr)', pc(4019, 4280), pc(4019, 2776)],
    ['Power-supply EBITDA (₹3,835 cr)', pc(3835, 7957 - 3835), pc(3835, 2543)],
    ['Revenue from operations (₹4,258 cr)', pc(act.rev, q1.rev), pc(act.rev, ly.rev)],
    ['Operating EBITDA, Screener (₹3,797 cr)', pc(act.ebitda, q1.ebitda), pc(act.ebitda, ly.ebitda)],
    ['Finance cost (₹2,119 cr)', pc(act.int, q1.int), pc(act.int, ly.int)],
    ['Cash profit (₹1,951 cr)', null, 45],
  ],
  geos: [
    ['Operating capacity (20,762 MW)', pc(20762, 20762 - 621), pc(20762, 20762 - 4080)],
    ['  Solar 14,550 / wind 2,950 / hybrid 3,270 MW', null, null],
    ['BESS installed (6,632 MWh)', pc(6632, 6632 - 3081), null],
    ['Energy sold, Q2', null, 33],
    ['Energy sold, H1 (25,747 MU)', null, pc(25747, 19569)],
    ['Power-supply revenue, H1 (₹8,299 cr)', null, 36],
  ],
  kpis: [
    ['Capacity added in quarter (MW)', '621', '848', 'FY27 guidance 4.5-5 GW, now Q4-loaded (Khavda Phase-3 line slips to Q4)'],
    ['BESS added in quarter (MWh)', '3,081', '—', '3.5 GWh contracted; 3.1 GWh being tied up; 10+ GWh by Mar-27'],
    ['Solar CUF, H1 (%)', '22.9', '24.8 (H1FY26)', 'Curtailment at Khavda (management)'],
    ['Wind / hybrid CUF, H1 (%)', '42.9 / 45.2', '', 'Better wind year'],
    ['Merchant realisation (₹/kWh)', '2.4', '2.1 (last year)', 'AESL 25-year PPAs: solar ₹2.7, wind ₹3.93'],
    ['Power-supply EBITDA margin (%)', '92.0', '96.3 (Q1)', 'Q2FY26 90.5%; H1 92.9% (company basis)'],
    ['Average cost of debt (%)', '8.9', '8.9', '72% of project loans fixed for 3-5 years'],
    ['Net debt / EBITDA (x)', '5.6', '', 'As cited on the call; seen in this range to FY28-29'],
  ],
  src: [SRC.call, SRC.bt, SRC.mercom],
};

const quotes = [
  ['Ashish Khanna, CEO', 'We were earlier expecting these lines to come by the end of this year. Now we are expecting this transmission line of Phase 3, the evacuations to come by the next quarter.', 'call'],
  ['Ashish Khanna, CEO', 'If this corridor comes by the end of this next quarter, I mean quarter 4, we will be in a position to commission 4.5 to 5 gigawatt.', 'call'],
  ['Ashish Khanna, CEO', 'We are very committed to not only commission the 10 gigawatt by the end of the year, but would be definitely able to surpass it too.', 'call'],
  ['Ashish Khanna, CEO', 'In the second half of the year, the curtailment impact should not be as high as the earlier half because of the accelerated development on the batteries.', 'call'],
  ['Saurabh Shah, CFO', 'On a merchant basis, last year, our number was nearer to about INR 2.1, and this year ... our merchant rates have come to INR 2.4.', 'call'],
  ['Saurabh Shah, CFO', 'Our leverage, it will be in this range till FY \'28, \'29. After \'29, \'30 ... the leverage profile will start to be in the range between 4.5 to 5x.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const oe = o.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const PB = A.powerBuild;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: o.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: o.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: o.ebitda.map((v, i) => v / o.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: o.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Capacity added (GW)', [5, 5, 5.5], PB.addMw.map(v => v / 1000)],
    ['Average operating capacity (GW)', [21.5, 26.5, 31.8], PB.avgMw.map(v => v / 1000)],
    ['Realisation (INR/kWh)', [3.05, 2.98, 2.93], PB.revPerKwh],
    ['BESS earning, average (GWh)', [2, 8, 15], PB.bessGwhAvg],
    ['Finance cost (₹ thousand cr)', [8.2, 10.6, 13.2], A.interest.map(v => v / 1000)],
  ],
};

const S = V.sotp, ev = S.parts[0], nd = S.parts[1], other = S.parts[2].perShare + S.parts[3].perShare;
const fz = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ADANIGREEN.json'), 'utf8')).forecast.dcf.sotp.parts[0].metric; } catch (e) { return null; } })();
const out = {
  symbol: 'ADANIGREEN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-21', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Strong H1 on price and BESS; Khavda line slips a quarter. FY27E EBITDA +3%, BUY retained',
  verdict: `A clear beat: operating EBITDA ₹${n0(act.ebitda)} cr was 9% above our implied ₹${n0(est.ebitda)} cr and owners' PAT ₹${n0(act.pat)} cr well ahead of ~₹${n0(est.pat)} cr. We raise FY27E EBITDA 3% and FY28E ~2%; the target moves to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pc(act.rev, ly.rev)}% YoY) and operating EBITDA ₹${n0(act.ebitda)} cr (+${pc(act.ebitda, ly.ebitda)}% YoY, margin ${r1(mg(act))}%), 13% and 9% above the quarter our FY27E implied. Power-supply revenue +45% YoY on +33% energy sold: better realisations (merchant ₹2.4/kWh vs ₹2.1), a good wind year and first BESS income.`,
    `Owners' PAT ₹${n0(act.pat)} cr (+15% YoY) despite finance cost of ₹${n0(act.int)} cr (+30% YoY) and a normal tax charge against a ₹237 cr credit a year ago. H1 EBITDA is already 54% of our old FY27E, in a year whose second half is seasonally weaker.`,
    'Capacity 20.8 GW (+621 MW in Q2, +24% YoY); BESS 6.6 GWh after 3.1 GWh added in the quarter, over half of India\'s operating storage; 3.5 GWh contracted. Solar CUF fell to 22.9% in H1 on Khavda curtailment.',
    'What changed: the Khavda Phase-3 evacuation line is now expected in Q4 (was end-CY26), so the 4.5-5 GW FY27 additions bunch into Q4. We cut FY27E additions to 4,750 MW and average capacity 3%, but raise realisation and BESS; FY27E EBITDA +3%, FY29E unchanged. Method and the 30x multiple unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter backs the initiation\'s case that EBITDA compounds with capacity at 90%+ margins: power-supply EBITDA grew 51% YoY on 33% more units. What surprised us was price, not volume: merchant power fetched ~₹2.4/kWh (₹2.1 a year ago), wind was strong, and storage started to earn sooner than we modelled (6.6 GWh installed by Sep-26 against the ~2 GWh average we had for the year).',
    'The negative is timing. Transmission out of Khavda, outside AGEL\'s control, slipped by a quarter, curtailment cut H1 solar CUF to 22.9% (24.8% a year earlier), and most of FY27\'s additions now arrive in Q4. Management says BESS (~2 GW of solar absorbed per 10 GWh) mitigates curtailment in H2. We now assume 4,750 MW added in FY27 (was 5,000) and average capacity of 20,950 MW (was 21,544), with FY28 getting the full-year benefit.',
    `Net, FY27E revenue rises 3.0% to ₹${n0(F.sales[0])} cr and EBITDA 3.0% to ₹${n0(F.ebitda[0])} cr (realisation ₹3.15/kWh, was ₹3.05; BESS 3.5 GWh average, was 2); FY28E EBITDA +1.7%. Finance cost goes up ₹400 cr in FY27E to ₹8,600 cr (H1 ₹4,120 cr) and ₹200 cr a year after that, while a lower FY27E tax-plus-minorities rate (28%, H1 26%) leaves owners' PAT ${pc(F.pat[0], o.pat[0])}% higher in FY27E and ${pc(F.pat[2], o.pat[2])}% in FY29E.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `30x Sep-28E operating EBITDA ₹${n0(ev.metric)} cr${fz ? ` (was ₹${n0(fz)} cr)` : ''}`, Math.round(ev.perShare)],
      ['Less: net debt', 'Sep-27E (model)', Math.round(nd.perShare)],
      ['Less: minorities and perpetuals', 'Mar-26 book (₹9,914 cr + ₹675 cr)', Math.round(other)],
      ['Target price', 'Rounded to ₹5', V.tp],
    ],
    text: `Method and multiple unchanged: 30x one-year-forward EV/EBITDA, AGEL's own median since Apr-2021 adjusted for the Power peers' five-year move (house rule), on Sep-28E EBITDA less Sep-27E net debt; nothing is rolled forward three weeks on. The quarter raises EBITDA, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 22-Oct-2026 close of ₹${n0(M.price.last)}; the stock fell from ₹1,300 to ₹1,258.5 on results day. At the post-Feb-2023 median of ~21x the target would be roughly half: the gap to the street is the multiple, not the earnings.`,
    scen: [['Bear', SC.bear.tp, '17.5x: additions slip to ~4 GW a year, merchant prices fall, BESS earns less under AESL contracts'], ['Base', V.tp, '30x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '41.5x: 6-7 GW a year, curtailment ends on time, realisation holds near ₹3/kWh']],
  },
  risks: [
    'Transmission: the Khavda Phase-3 line slips beyond Q4FY27 (Phase-6/7 schemes are also under review), delaying commissioning and prolonging curtailment.',
    'Contracting: 3.1 GWh of BESS and new capacity still to be tied up; related-party (AESL) PPAs at ₹2.7/kWh solar and ₹3.93/kWh wind set the return.',
    'Leverage and rates: net debt ~5.6x EBITDA until FY28-29; 28% of project loans floating; any rating setback raises the cost of debt.',
    'Multiple: our 30x is far above the post-2023 median (~21x) and the last year (~17x); governance or legal news on the group could compress it further.',
    'Merchant prices: the H1 uplift to ₹2.4/kWh may not repeat.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 22-Oct-2026: the 21-Oct-2026 results and press release as reported on results day, the 22-Oct-2026 earnings call, results-day news, and the 22-Oct-2026 closing price (Screener.in daily series). Broker notes published after the call are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ADANIGREEN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
