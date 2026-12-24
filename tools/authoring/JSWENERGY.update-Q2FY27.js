// JSW Energy Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results and call).
// Writes data/raw/JSWENERGY/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/JSWENERGY.json; old estimates are the initiation's (history.json events[0]).
// Usage: node src/model.js JSWENERGY && node tools/authoring/JSWENERGY.update-Q2FY27.js && node src/model.js JSWENERGY
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JSWENERGY', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JSWENERGY.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`JSWENERGY model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 29-Oct-2026 close). The call was held on 28-Oct-2026 at 16:30 IST; the transcript was
// filed with BSE on 2-Nov-2026, so quotes are cited to the call itself.
const SRC = {
  ppt: { t: 'JSW Energy Q2FY27 results presentation, filed with BSE/NSE 28-Oct-2026 15:19 IST', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=793205a1-32ad-4e1d-8f3a-39d46dca4fcd.pdf' },
  call: { t: 'JSW Energy Q2FY27 earnings call, 28-Oct-2026 16:30 IST (audio on the company site; transcript filed later with BSE)', url: 'https://jswin.s3.ap-south-1.amazonaws.com/jswenergy/uploads/2026/10/JSWEL-Q2FY27-Earnings-Call-Audio.mp3' },
  news: { t: 'SolarQuarter, 29-Oct-2026 (results-day report)', url: 'https://solarquarter.com/2026/10/29/jsw-energy-reports-38-pat-growth-to-inr-1141-crore-in-q2-fy27-as-capacity-reaches-15147-mw/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily price (close 29-Oct-2026)', url: 'https://www.screener.in/company/JSWENERGY/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the initiation's FY27E build (assumptions.powerBuild at 30-Sep-2026) spread by
// FY26's own seasonality. Thermal 32,500 MU x 23.6% (Q2FY26 7.8 BU of FY26 33,060 MU) at Rs4.15 revenue / Rs1.64
// EBITDA per kWh; hydro 6,300 MU x 47.7% (Q2FY26 ~3,030 of 6,344 MU) at Rs2.05 / 1.72; wind/solar/hybrid 16,319 MU x
// 34.3% (Q2FY26 4.07 of 11,873 MU) x 7,300/7,590 MW (Q2 average vs FY27E average capacity) at Rs3.60 / 2.88; others a
// quarter of Rs450 / 50 cr. Below EBITDA: a quarter of FY27E other income (Rs884 cr), depreciation (Rs3,609 cr) and
// finance cost (Rs6,550 cr); tax plus minorities 42.5% of PBT (the initiation's FY27E line).
const mu = { th: 32500 * 0.236, hy: 6300 * 0.477, ws: 16318.5 * 0.343 * 7300 / 7590 };
const est = {};
est.rev = (mu.th * 4.15 + mu.hy * 2.05 + mu.ws * 3.6) / 10 + 450 / 4;
est.ebitda = (mu.th * 1.64 + mu.hy * 1.72 + mu.ws * 2.88) / 10 + 50 / 4;
est.pbt = est.ebitda + 884 / 4 - 3609.1 / 4 - 6550 / 4;
est.pat = est.pbt * (1 - 0.425); est.eps = est.pat / sh;
// Actuals: Screener / company filing. PAT = attributable to owners.
const act = { rev: 6368, ebitda: 3617, pbt: 1348, pat: 1056, eps: 5.76, gen: 17504 };
const q1 = { rev: 5207, ebitda: 2873, pbt: 696, pat: 471, eps: 2.57, gen: 27649 - 17504 };
const ly = { rev: 5177, ebitda: 2996, pbt: 955, pat: 705, eps: 4.03, gen: 14938 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net generation (MU)', a: act.gen, e: mu.th + mu.hy + mu.ws, c: null, y: ly.gen, q: q1.gen, f: 'n0', note: 'Incl. 321 MU from Maruti (not in our FY27E path)' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation\'s FY27E capacity build spread by FY26 seasonality (thermal 23.6%, hydro 47.7%, wind/solar 34.3% of the year in Q2), with a quarter of FY27E other income, depreciation and finance cost and a 42.5% tax-plus-minorities line. EBITDA is before other income (company EBITDA ₹3,907 cr includes ₹289 cr of other income). No pre-results consensus found.',
  src: [SRC.ppt, SRC.scr, SRC.news],
};

const ops = {
  verticals: [
    ['Net generation (17.5 BU)', r1((act.gen / q1.gen - 1) * 100), r1((act.gen / ly.gen - 1) * 100)],
    ['Thermal (8.9 BU, incl. Maruti 0.3 BU)', null, 13],
    ['Renewables incl. hydro (8.6 BU)', null, 21],
    ['Hydro (3.4 BU)', null, 13],
    ['Wind', null, 25],
    ['Solar', null, 36],
    ['Long-term PPA sales (16.4 BU)', null, 22],
    ['Short-term / merchant sales (1.1 BU)', null, -28],
  ],
  geos: [
    ['Revenue (₹6,368 cr)', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / ly.rev - 1) * 100)],
    ['EBITDA before other income (₹3,617 cr)', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / ly.ebitda - 1) * 100)],
    ['Depreciation (₹943 cr)', r1((943 / 890 - 1) * 100), r1((943 / 809 - 1) * 100)],
    ['Finance cost (₹1,615 cr)', r1((1615 / 1519 - 1) * 100), r1((1615 / 1418 - 1) * 100)],
    ['PBT (₹1,348 cr)', r1((act.pbt / q1.pbt - 1) * 100), r1((act.pbt / ly.pbt - 1) * 100)],
    ['PAT to owners (₹1,056 cr)', r1((act.pat / q1.pat - 1) * 100), r1((act.pat / ly.pat - 1) * 100)],
  ],
  kpis: [
    ['Installed capacity (MW, 5-Oct-2026)', '15,147', '14,535', 'H1 +1,686 MW (1,386 MW organic RE + 300 MW Maruti); renewables ~61%'],
    ['FY27 RE additions (GW)', '1.4 done', '3.0 target', 'Balance 1.6 GW across 30 projects: land, connectivity, PPAs secured'],
    ['Thermal PLF (%)', '75', '', 'All-India 67.8%; Mahanadi 90%, Utkal 82%'],
    ['Utkal EBITDA (₹ cr)', '368', '', 'More than 3x YoY on long-term PPAs (Karnataka, Assam)'],
    ['Merchant realisation (₹/kWh)', '~6.9', '', 'DAM average ₹5.7; Q3 "fully booked" at same or better'],
    ['Curtailment (MU / ₹ cr)', '~225 / 59', '', 'H1 4.8% of generation vs ~5.4% nationally'],
    ['Net debt (₹ cr)', '65,576', '61,322', 'Operational net debt / TTM EBITDA 4.94x (4.95x)'],
    ['Cost of debt (%)', '8.28', '8.36', 'CFO: not above ~8.50% even if RBI tightens further'],
    ['Cash and equivalents (₹ cr)', '15,698', '12,881', 'H1 capex ₹9,517 cr incl. Maruti (FY27 guide ₹20,000 cr organic)'],
    ['Receivable days', '63', '65', ''],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Sharad Mahendra, Jt. MD & CEO', 'On the remaining 1.6 GW, we are fully on track. Land and transmission connectivity are secured, equipment is either on site or in transit, and offtake is backed by long-term PPAs.', 'call'],
  ['Sharad Mahendra, Jt. MD & CEO', 'Utkal had an exceptional quarter, now that it operates under long-term PPAs. Plant EBITDA more than tripled year-on-year to ₹368 crore in Q2 FY27.', 'call'],
  ['Sharad Mahendra, Jt. MD & CEO', 'Definitely, third quarter is fully booked ... the pricing discovered may be either same or better than this, not lower than these for quarter 3.', 'call'],
  ['Sharad Mahendra, Jt. MD & CEO', 'About 60% of our curtailed capacity currently on temporary GNA will move to permanent GNA by the end of Q3 FY27, which should reduce our exposure meaningfully.', 'call'],
  ['C. Prabhakaran, CFO', 'With 8.28% and 30 bps, it should be 8.58%. But we are closely working with the banks and others to kind of refinance some of this ... not more than 8.50% is what we can look at.', 'call'],
  ['C. Prabhakaran, CFO', 'We\'ll do about 20,000 crores this year in FY27 ... a cash accrual of about close to 6,500 crores ... So, our equity funding visibility is ample.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Thermal generation (BU)', [32.5, 36.2, 38.0], [33.75, 36.2, 38.0]],
    ['Thermal EBITDA per kWh (INR)', [1.64, 1.62, 1.62], [1.70, 1.64, 1.64]],
    ['Hydro generation (BU)', [6.3, 6.75, 6.75], [6.5, 6.75, 6.75]],
    ['Finance cost (₹ \'000 cr)', [6.55, 7.25, 8.35], F.interest.map(v => v / 1000)],
    ['Tax + minorities (% of PBT)', [42.5, 37.2, 36.0], [32.7, 37.2, 36.0]],
  ],
};

const S = V.sotp.parts, pt = n => S.find(p => p.name.startsWith(n));
const out = {
  symbol: 'JSWENERGY', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record quarter on Utkal, Maruti and hydro; H1 profit already above our FY27E. Target up 2%, HOLD retained',
  verdict: `A clear beat: EBITDA ${r1((act.ebitda / est.ebitda - 1) * 100)}% and owners' PAT ${Math.round((act.pat / est.pat - 1) * 100)}% above our path. We raise FY27E EPS by ${Math.round((ne[0] / oe[0] - 1) * 100)}% but trim FY28-29E by 3-4% on a higher cost of debt; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). After a 5.6% rise on 29-Oct to ₹${n0(M.price.last)}, the stock is ${Math.abs(Math.round(V.upside))}% above our target: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+23% YoY) and EBITDA ₹${n0(act.ebitda)} cr (+21% YoY; company EBITDA incl. other income ₹3,907 cr, +23%) were ~9% above our implied quarter. Generation rose 17% to 17.5 BU: thermal +13% (incl. 321 MU from Maruti, acquired 6-Aug), hydro +13% (Kutehr, Tidong) in a weak monsoon, wind +25%, solar +36%.`,
    `The surprise was thermal: Utkal's EBITDA more than tripled to ₹368 cr on its new long-term PPAs at 82% PLF, and 1.1 BU of merchant power earned ~₹6.9/kWh (DAM ₹5.7). Q3 merchant is "fully booked" at the same or better. Owners' PAT ₹${n0(act.pat)} cr (+50% YoY; Q2 tax 15%) takes H1 to ₹1,527 cr, above our whole-year FY27E of ₹1,086 cr.`,
    'Execution on track: 1.4 GW of organic RE commissioned in H1 (all FY26: ~1.2 GW), the 1.6 GW balance fully de-risked; capacity 15.1 GW. Net debt ₹65,576 cr; operational net debt / TTM EBITDA 4.94x; cost of debt 8.28% (−8 bp QoQ).',
    'What changed: we add Maruti from FY27E, raise thermal EBITDA/kWh and hydro, and cut the FY27E tax line to H1\'s run-rate; FY27E EBITDA +4%, EPS +44%. FY28-29E EPS falls 3-4% as we add ~30 bp to the cost of debt (CFO: up to ~8.5%). Method and 11.5x EV/EBITDA unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the question the initiation left open after a weak Q1: whether the thermal fleet could hold ₹1.6-1.7/kWh of EBITDA after Utkal moved from merchant to long-term contracts. It can, and more: Utkal is earning PPA tariffs well above last year\'s exchange prices, Mahanadi ran at 90% PLF, and the merchant book (~4% of capacity, ~7% of energy) is selling at a 20% premium to the exchange with Q3 already contracted. H1 EBITDA of ₹6,490 cr is 58% of our old FY27E, the same share as FY26\'s H1 (57.5%), so the beat is real but not a reason to double the year.',
    'Renewables did what we modelled. Hydro was the swing factor (Q1 −26%, Q2 +13%); we now take 6,500 MU for FY27E. Wind/solar additions (1.4 GW in H1, 1.6 GW lined up for H2 across 30 projects) support our 2.85 GW FY27E; curtailment (4.8% of H1 generation, ₹59 cr of revenue in Q2) should ease as ~60% of the affected capacity gets permanent GNA by Q3.',
    'Profit is where the numbers move most. FY27E PAT to owners rises to ₹1,568 cr (was ₹1,086 cr) as H1 tax plus minorities ran at 25% of PBT against our 42.5% (Q2 effective tax 15%), and H2 is seasonally thin (H2FY26 PBT was ~₹15 cr). For FY28-29E, a 2-2.5% higher finance cost (the CFO sees the cost of debt drifting to ~8.5% after the RBI\'s tightening) outweighs the higher thermal EBITDA: EPS −3% / −4%.',
  ],
  valuation: {
    rows: [
      ['Thermal', `11.5x Sep-28E EBITDA ₹${n0(pt('Thermal').metric)} cr`, Math.round(pt('Thermal').perShare)],
      ['Renewables incl. hydro', `11.5x Sep-28E EBITDA ₹${n0(pt('Renewables').metric)} cr`, Math.round(pt('Renewables').perShare)],
      ['Storage, packs, others', `11.5x Sep-28E EBITDA ₹${n0(pt('Storage').metric)} cr`, Math.round(pt('Storage').perShare)],
      ['Less: net debt (Sep-27E)', `₹${n0(-pt('Less: net debt').value)} cr`, Math.round(pt('Less: net debt').perShare)],
      ['QIP cash less minorities', '₹4,000 cr less ₹2,826 cr', Math.round(pt('Add: QIP').perShare + pt('Less: minorities').perShare)],
      ['P/E (cross-check)', '44.5x Sep-28E EPS', Math.round(V.blend.methods.find(m => m.key === 'pe').value)],
    ],
    text: `We keep the method (sum of the parts at 11.5x Sep-28E EV/EBITDA, the stock's own median since 2021, less Sep-27E net debt and minorities, plus the May-2026 QIP cash) and the multiple: the quarter changes earnings, not the evidence on what the market pays. Higher Sep-28E EBITDA (+0.6%) lifts the target ₹10 to ₹${n0(V.tp)}, ${Math.abs(Math.round(V.upside))}% below the 29-Oct-2026 close of ₹${n0(M.price.last)} (₹483 on 28-Oct). Brokers are higher (PL Capital ₹613 on 28-Oct, Buy): they pay more for the renewables pipeline; we stay with the stock's own history. The DCF cross-check stays negative: heavy capex to FY30 is not yet matched by the cash flows it later earns.`,
    scen: [['Bear', SC.bear.tp, '9.5x: additions slip to ~2 GW a year, merchant falls back to FY26 prices'], ['Base', V.tp, '11.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '14x: ~4 GW a year towards 30 GW, firm merchant and hydro']],
  },
  risks: [
    'Execution: 1.6 GW of RE due in H2 (30 projects); any slip moves EBITDA into FY28.',
    'Interest rates: ~75% of debt floats on MCLR; each 25 bp is ~₹200 cr a year of finance cost at ~₹85,000 cr of gross debt.',
    'Merchant and fuel: merchant prices (~7% of energy) and imported coal (API4 ~US$115/t) can turn; Q2\'s ₹6.9/kWh is not guaranteed beyond Q3.',
    'Hydrology and curtailment: hydro swings ±25% a quarter; RE curtailment if GNA upgrades lag.',
    'Leverage: net debt ₹65,576 cr (5.5x TTM EBITDA incl. CWIP debt) rises with ₹20,000 cr+ of annual capex; promoter warrants (₹525) dilute above that price.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results, results presentation and earnings call, results-day news, and the 29-Oct closing price (Screener.in). The broker target cited (PL Capital, 28-Oct) was published by 29-Oct.',
  sources: Object.values(SRC).concat([{ t: 'PL Capital, JSW Energy Q2FY27 note, 28-Oct-2026 (Buy, ₹613)', url: 'https://plindia.com/ResReport/JSW-28-10-26-PL.pdf' }]),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JSWENERGY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${ne.map((v, i) => r1((v / oe[i] - 1) * 100)).join('/')}`);
