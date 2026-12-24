// OneSource Specialty Pharma Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results; the
// results were out in the morning and the earnings call was held at 18:30 IST the same day). Financial year to March.
// Writes data/raw/ONESOURCE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/ONESOURCE.json; old estimates from history.json (initiation, 30-Sep-2026); the implied quarter
// from the frozen initiation model (public/frozen/ONESOURCE.json). Does NOT run the initiation scripts.
// Usage: node src/model.js ONESOURCE && node tools/authoring/ONESOURCE.update-Q2FY27.js && node src/model.js ONESOURCE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ONESOURCE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ONESOURCE.json'), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ONESOURCE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`ONESOURCE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = M0.forecast.F, A0 = M0.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// 28-Oct close from Screener's daily series (NSE); the engine's series is weekly and no exchange-close file holds ONESOURCE.
const CLOSE = 1577.6, PREV_CLOSE = 1589.8, PRE_RESULT = 1397.3; // 28-Oct, 27-Oct (results day) and 26-Oct closes
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;

// Sources (all public by the 28-Oct-2026 close).
const SRC = {
  ppt: { t: 'OneSource Q2FY27 investor presentation, 27-Oct-2026', url: 'https://www.onesourcecdmo.com/wp-content/uploads/2026/10/Q2FY27_Earnings-Presentation.pdf' },
  call: { t: 'OneSource Q2FY27 earnings call, 27-Oct-2026 18:30 IST (transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7a83ecba-d3c9-4d7e-af48-733ad2504208.pdf' },
  jm: { t: 'JM Financial Services market news, 27-Oct-2026 12:10 IST (results, PBT, share move)', url: 'https://www.jmfinancialservices.in/market-news-and-insights/1740012' },
  cai: { t: 'Compounding AI, "OneSource Q2 FY27 results analysis", 27-Oct-2026 (PAT, EPS, tax rate, H1 cash flow, borrowings)', url: 'https://compoundingai.in/market-news/onesource-q2-fy27-results-analysis' },
  scr: { t: 'Screener.in quarterly results and Sep-2026 balance sheet (consolidated; EBITDA before other income), daily price series (28-Oct-2026 close ₹1,577.60)', url: 'https://www.screener.in/company/ONESOURCE/consolidated/' },
};

// GAM's implied Q2 (initiation path): FY27E revenue ₹2,150 cr less Q1 ₹449 cr = ₹1,701 cr for Q2-Q4, a straight ramp to the
// ~₹640 cr Q4 exit the initiation stated (Q2 ₹494 cr, Q3 ₹567 cr); FY27E EBITDA ₹677 cr less Q1 ₹123.3 cr = ₹554 cr, with
// margins stepping evenly to ~36% in Q4 (Q2 28.5%). Depreciation, finance cost and other income = (FY27E less Q1) / 3;
// tax 10% (FY27E); no exceptional items. Adjusted PAT (company basis) adds back the ₹34.45 cr quarterly scheme amortisation.
const q1 = { rev: 449.02, ebitda: 123.3, dep: 72, int: 31, oi: 3.8, pbt: 20.29, pat: 25.0, adj: 63.7, eps: 2.18 };
const R24 = F0.sales[0] - q1.rev, Q4X = 640, step = Q4X - R24 / 3, E24 = F0.ebitda[0] - q1.ebitda;
const est = { rev: R24 / 3 - step };
const m2 = (E24 - Q4X * 0.36 - (R24 / 3) * 0.18) / (est.rev + (R24 / 3) / 2); // Q2 margin a, Q3 (a+36%)/2, Q4 36%
est.ebitda = est.rev * m2; est.dep = (F0.dep[0] - q1.dep) / 3; est.int = (A0.interest[0] - q1.int) / 3; est.oi = (A0.otherIncome[0] - q1.oi) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.adj = est.pat + 34.45; est.eps = est.pat / sh;
const act = { rev: 516.24, ebitda: 163.3, dep: 75, int: 35, oi: 0.95, pbt: 52.87, pat: 57.48, adj: 93.7, eps: 5.01 };
const yago = { rev: 375.76, ebitda: 106.5, dep: 70, int: 34, pbt: 5.74, pat: 10.49, adj: 44.9, eps: 0.92 };
const mg = o => o.ebitda / o.rev * 100;
const row = (k, key, f, x = {}) => ({ k, a: act[key], e: est[key], c: null, y: yago[key], q: q1[key], f, ...x });
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    row('Revenue (₹ cr)', 'rev', 'n0'), row('EBITDA (₹ cr)', 'ebitda', 'n0'),
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yago), q: mg(q1), f: 'pct', bp: true },
    row('Depreciation & amortisation (₹ cr)', 'dep', 'n0'), row('Finance cost (₹ cr)', 'int', 'n0'),
    row('PBT, reported (₹ cr)', 'pbt', 'n1'), row('PAT, reported (₹ cr)', 'pat', 'n1'),
    row('Adjusted PAT, company basis (₹ cr)', 'adj', 'n1', { note: 'Before scheme amortisation and exceptional items' }), row('EPS, reported (₹)', 'eps', 'n2'),
  ],
  note: `EBITDA before other income (company and Screener agree). GAM est. = the quarterly path implied by the initiation: Q2-Q4 revenue ₹${n0(R24)} cr ramping evenly to a ~₹640 cr Q4 (Q2 ₹${n0(est.rev)} cr), margins stepping to ~36% by Q4 (Q2 ${r1(m2 * 100)}%), tax 10%. Q2 PBT is after a ₹1.8 cr exceptional charge (Q1 ₹4.3 cr) and a ~US$350k currency loss; both quarters carried tax credits. Adjusted PAT adds back ₹34.4 cr of scheme amortisation a quarter. Depreciation and finance cost are Screener's rounded figures. No pre-results consensus or broker preview with quarterly numbers was found, so the consensus columns are blank.`,
  src: [SRC.ppt, SRC.jm, SRC.cai, SRC.scr],
};

// Costs from Screener's % of revenue (Q2FY27 / Q1FY27 / Q2FY26): material 28.56 / 31.70 / 29.57; employee 15.03 / 15.30 / 15.79; other 24.78 / 25.54 / 26.30.
const cost = (p2, p1, p0) => [p2 * act.rev / 100, (p2 * act.rev / p1 / q1.rev - 1) * 100, (p2 * act.rev / p0 / yago.rev - 1) * 100];
const g = (a, q, y) => [(a / q - 1) * 100, (a / y - 1) * 100];
const [mat, emp, oth] = [cost(28.56, 31.70, 29.57), cost(15.03, 15.30, 15.79), cost(24.78, 25.54, 26.30)];
const ops = {
  verticalsHead: 'Revenue and operating costs, Q2FY27 (₹ cr)', geosHead: 'Below EBITDA, Q2FY27 (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [[`Revenue (${n0(act.rev)})`, ...g(act.rev, q1.rev, yago.rev)], [`Materials (${n0(mat[0])})`, mat[1], mat[2]], [`Employee cost (${n0(emp[0])})`, emp[1], emp[2]], [`Other expenses (${n0(oth[0])})`, oth[1], oth[2]], [`EBITDA (${n0(act.ebitda)})`, ...g(act.ebitda, q1.ebitda, yago.ebitda)]],
  geos: [[`Depreciation & amortisation (${act.dep})`, ...g(act.dep, q1.dep, yago.dep)], [`Finance cost (${act.int})`, ...g(act.int, q1.int, yago.int)], [`PBT (${r1(act.pbt)})`, ...g(act.pbt, q1.pbt, yago.pbt)], [`Reported PAT (${r1(act.pat)})`, ...g(act.pat, q1.pat, yago.pat)], [`Adjusted PAT (${r1(act.adj)})`, ...g(act.adj, q1.adj, yago.adj)]],
  kpis: [
    ['Revenue (US$ m)', '54.2', '47.2', 'At ₹95.17/US$; +37% YoY'],
    ['Cartridge lines commercial', '2', '1', 'Line 2 since September at 500-litre batches (line 1: 200 litres); sterile production days doubled'],
    ['Line 3', 'FAT done, on site', '', 'In qualification; commercial in Q4FY27 or at the start of FY28 (CEO)'],
    ['New wins / new logos', '6 / 2', '', 'Two biologics wins; 82+ customers in all; 75+ active RFPs'],
    ['New launches', '12', '', 'Incl. the first generic semaglutide in Saudi Arabia (Hikma)'],
    ['Regulatory inspections and customer audits', '11', '', 'All completed in the quarter'],
    ['Trade receivables (₹ cr)', '1,033', '690 (Mar-26)', 'H1 +₹343 cr; CFO: shipping delays add 45-60 days, "temporary"'],
    ['Borrowings excl. leases / cash (₹ cr)', '1,484 / 33', '1,276 / 98 (Mar-26)', 'H1 operating cash flow ₹(19) cr; capex ₹171 cr'],
    ['Effective tax rate (%)', '(8.7)', `(${r1((q1.pat / q1.pbt - 1) * 100)})`, 'Tax credits; current ETR guided to last till ~Q3FY28'],
  ],
  src: [SRC.ppt, SRC.call, SRC.cai, SRC.scr],
};

const quotes = [
  ['Neeraj Sharma, CEO & MD', 'Our second cartridge line is now running commercial batches, even though the geopolitics actually impacted its start by almost 6 months ... it has immediately doubled our total sterile production days.', 'call'],
  ['Neeraj Sharma, CEO & MD', 'While we are making every effort for it to start in Q4, but the commercialization might get pushed to the start of FY28. However ... we\'ll have all 3 lines fully operational and available for FY28.', 'call'],
  ['Neeraj Sharma, CEO & MD', 'We expect second half to be stronger than the first. And basis that, we are also reaffirming our FY28 outlook ... of $400 million revenue and $160 million EBITDA.', 'call'],
  ['Neeraj Sharma, CEO & MD', 'The supply of API has ... already commenced. And within this current ongoing quarter, we expect the supplies to start. Supplies to start first, obviously, to the Canadian market.', 'call'],
  ['Anurag Bhagania, CFO', 'The delayed deliveries to the customer does impact at least 45 to 60 days in terms of the overall cycle time. I do believe that it is not structural. It is temporary.', 'call'],
  ['Anurag Bhagania, CFO', 'We should assume that the current level of ETRs will continue through till FY28, at least till the third quarter of FY28.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), AS = M.forecast.assumptions;
const chEps = ne.map((v, i) => (v / oe[i] - 1) * 100);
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
    ['DDC & biologics growth (%)', A0.businessLines.growth.ddc, AS.businessLines.growth.ddc],
    ['Base business growth (%)', A0.businessLines.growth.core, AS.businessLines.growth.core],
    ['Finance cost (₹ cr)', A0.interest, AS.interest],
    ['Tax rate (%)', A0.taxRate, AS.taxRate],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const nd0 = -(F0.treasury[1] + F0.treasury[2]) / 2, nd1 = -(F.treasury[1] + F.treasury[2]) / 2, perCr = 100 / sh; // Sep-28E net debt; ₹/share per ₹100 cr
const ebSep = (F.ebitda[1] + F.ebitda[2]) / 2, rec = 343, tpRec = Math.round((ev.mult * ebSep - nd1 - rec) / sh / 10) * 10;
const pc = (a, b) => (a / b - 1) * 100, sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}%`;
const out = {
  symbol: 'ONESOURCE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Line 2 arrives and the margin jumps to 31.6%; cash is the soft spot. EPS raised, target ₹${n0(V.tp)}, ${rating === prev.rating ? `${rating} retained` : rating}`,
  verdict: `A beat: revenue ${sg(pc(act.rev, est.rev))} and EBITDA ${sg(pc(act.ebitda, est.ebitda))} against our path, on the second cartridge line. We raise FY27E EPS ${sg(chEps[0])} and FY28E ${sg(chEps[1])} (higher margin, a longer tax shield), leave FY29E almost unchanged (${sg(chEps[2])}) and move the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(price)} the upside is ${Math.round(upside)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+37% YoY, +15% QoQ), ${r1(pc(act.rev, est.rev))}% above the ₹${n0(est.rev)} cr our initiation path implied; EBITDA ₹${n0(act.ebitda)} cr (+53% YoY), margin ${r1(mg(act))}% against our ${r1(mg(est))}%. Line 2 started commercial batches in September at 500-litre batch size and doubled sterile production days; EBITDA rose 32% QoQ on 15% more revenue. Part of the revenue beat is timing: the injectables shutdown started only at the end of Q2 and runs through Q3.`,
    `Reported PAT ₹${r1(act.pat)} cr (EPS ₹${act.eps}) against our ₹${r1(est.pat)} cr, helped by a tax credit; adjusted PAT (before ₹34.4 cr of scheme amortisation and a ₹1.8 cr exceptional charge) ₹${r1(act.adj)} cr, +109% YoY. We found no pre-results consensus.`,
    'The pieces of the FY27-28 ramp are moving: Dr Reddy\'s API supply has resumed (Canada relaunch from Q3), Hikma launched the first generic semaglutide in Saudi Arabia, and two biologics wins came in. Line 3 has passed its factory test and is on site, but may be commercial only at the start of FY28. FY28 guidance (US$400m revenue, US$160m EBITDA) is reaffirmed.',
    `The weak spot is cash: receivables rose ₹${rec} cr in H1 to ₹1,033 cr, H1 operating cash flow was ₹(19) cr and borrowings rose ₹207 cr. What changed: FY27E revenue +1.4%, margin +60 bp to 32.1%, tax 0% / 7.5% in FY27-28E (was 10% / 15%); FY28-29E revenue and margins unchanged; 16.5x Sep-28E EV/EBITDA unchanged.`,
  ],
  results, ops, quotes,
};
const taxFy28 = (F.pbt[1] * (A0.taxRate[1] - AS.taxRate[1]) / 100), full28 = (F.pbt[1] * (1 - 0.2517) / F.pat[1] - 1) * 100;
const ndSep26 = 1484 - 33 - 17, ltm = 17 + 92 + 123.3 + 163.3; // engine definition (leases as other liabilities); LTM EBITDA Dec-25 to Sep-26
Object.assign(out, {
  view: [
    `The quarter was the first test of the initiation's thesis, that new DDC capacity turns two flat years into a steep ramp, and it passed: line 2 is commercial at 2.5x line 1's batch size, Dr Reddy's is coming back and the ~60% incremental margin shows the operating leverage we modelled. It does not settle the bigger questions. FY28 still rests on line 3 (a bespoke German line, now in qualification), on Brazil and Turkey approvals expected "in the next 2 quarters" and on customers' volumes, and FY26 showed how far such dates can slip. We stay ~18% below the US$400m FY28 guidance.`,
    `Estimates: FY27E revenue +1.4% to ₹${n0(F.sales[0])} cr (H2 ₹${n0(F.sales[0] - act.rev - q1.rev)} cr, +26% on H1, with Q3 carrying the injectables shutdown) and margin 32.1% (H2 ~34%). FY28-29E revenue and margins are unchanged: FY28 is set by capacity, not by FY27's run-rate. Most of the EPS change is tax: the CFO expects the current rate (a credit in H1) to last until at least Q3FY28, so FY27-28E tax falls to 0% / 7.5%. About ₹${n0(taxFy28)} cr of the ₹${n0(F.pat[1] - old.pat[1])} cr rise in FY28E PAT is tax, not operations; a full 25% rate in FY28 would cut FY28E EPS by ~${Math.abs(Math.round(full28))}%.`,
    `Cash is the part to watch. Receivables rose ₹${rec} cr in H1 and operating cash flow was negative, so net debt (engine basis) is already ~₹${n0(ndSep26)} cr at Sep-26 against the ₹${n0(-F.treasury[0])} cr we model for Mar-27E: ~${r1(ndSep26 / ltm)}x trailing EBITDA (~${r1(ndSep26 / (act.ebitda * 4))}x Q2 annualised), against the CFO's aim of under 1.5x. He blames longer shipping cycles and calls it temporary; we keep our working-capital assumption, but if none of the H1 build reverses the target is ~₹${n0(tpRec)} (${Math.round(pc(tpRec, price))}% upside, still BUY).`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt ₹${n0(nd1)} cr`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (16.5x EV/EBITDA on Sep-28E, the street's method; OneSource's own one-year-forward median since 13-May-2026 times the pharma factor, set at initiation) and roll nothing forward. Sep-28E EBITDA is unchanged; Sep-28E net debt falls to ₹${n0(nd1)} cr (was ₹${n0(nd0)} cr) on higher FY27E EBITDA and lower tax, worth ~₹${Math.round((nd0 - nd1) / sh)} a share. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 28-Oct close of ₹${CLOSE.toFixed(2)}. The stock rose ${r1(pc(PREV_CLOSE, PRE_RESULT))}% on results day (₹${PRE_RESULT.toFixed(2)} to ₹${PREV_CLOSE.toFixed(2)}) and is ${r1(pc(price, prev.price))}% above our initiation price.`,
    scen: [['Bear', SC.bear.tp, '16x: approvals slip again, growth ~12 pts a year slower, margin ~3 pts lower'], ['Base', V.tp, '16.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '17x: the ramp runs to plan, FY28 ~US$360-370m, margin ~39.5%']],
  },
  risks: [
    `Working capital and debt: receivables ₹1,033 cr after +₹${rec} cr in H1; each ₹100 cr of net debt that does not come back costs ~₹${Math.round(perCr)} a share, and ~${r1(ndSep26 / ltm)}x trailing leverage leaves little room for another slip.`,
    'Line 3 (bespoke German isolator and filling line) qualifies later than the start of FY28, or line 2 fills slower than the "fairly quick" ramp management expects.',
    'Customer approvals and launches slip again (Brazil, Turkey, Dr Reddy\'s Canada relaunch), as Canadian approvals did in FY26; a few large partners drive DDC volumes.',
    'Pricing: OneSource prices on volume and shares batch-size savings with customers; generic semaglutide prices and new fill-finish capacity could squeeze rates.',
    `Tax: the near-zero rate rests on brought-forward losses; a full 25% rate in FY28 would cut FY28E EPS ~${Math.abs(Math.round(full28))}%.`,
  ],
  estimates,
  keyFinNote: 'EBITDA before other income; FY25 growth is against Stelis alone (pre-merger FY24) and FY27E EPS growth is from a loss (not meaningful); PAT is after ₹137.8 cr a year of scheme amortisation, and estimates assume no further tax credits.',
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results and investor presentation, the earnings call held at 18:30 IST that day, results-day news, and the 28-Oct closing price (Screener.in daily series). Later filings, broker notes and prices are not used.',
  sources: Object.values(SRC),
});
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ONESOURCE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} ebitda ${r1(est.ebitda)} (${r1(mg(est))}%) pbt ${r1(est.pbt)} pat ${r1(est.pat)} eps ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pbt}/${act.pat}; EPS chg ${chEps.map(r1).join('/')}; nd Sep28 ${r1(nd0)} -> ${r1(nd1)}; tpRec ${tpRec}; tax28 ${r1(taxFy28)}, full28 ${r1(full28)}`);
