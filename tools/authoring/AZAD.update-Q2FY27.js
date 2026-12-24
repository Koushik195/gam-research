// AZAD Q2FY27 results update (dated 9-Nov-2026: results filed after market on Friday 6-Nov-2026; the Sunday 8-Nov
// Muhurat session was a one-hour Diwali session, so 9-Nov is the first full trading day after the results).
// Writes data/raw/AZAD/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/AZAD.json; old estimates are the initiation's (history.json), old drivers from public/frozen/AZAD.json.
// Usage: node src/model.js AZAD && node tools/authoring/AZAD.update-Q2FY27.js && node src/model.js AZAD
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AZAD', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AZAD.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'AZAD.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`AZAD model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// The engine's price series stops at the 8-Nov Muhurat session (₹2,501.3); the 9-Nov close is Screener's daily point.
const PX = 2434.2, PXDATE = '2026-11-09';
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 9-Nov-2026).
const SRC = {
  res: { t: 'Azad Engineering unaudited standalone and consolidated results, quarter ended 30-Sep-2026 (board meeting 6-Nov-2026, 15:10-15:49 IST; NSE integrated filing 6-Nov-2026, 19:29 IST)', url: 'https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_211501_06112026192934_iXBRL_WEB.html' },
  ppt: { t: 'Azad Engineering investor presentation, November 2026 (filed with NSE/BSE for the 7-Nov-2026 call)' },
  call: { t: 'Azad Engineering Q2FY27 earnings call, 7-Nov-2026 12:00 IST (audio filed with the exchanges the same day)' },
  choice: { t: 'Choice Institutional Equities, Q2FY27 result update on AZAD, 9-Nov-2026 (its pre-results estimates used as consensus)' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price series (9-Nov-2026 close)', url: 'https://www.screener.in/company/AZAD/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the path in the initiation (30-Sep-2026). Revenue: FY27E +30% with the new plants
// contributing "from H2FY27", so Q2 grows at Q1's YoY pace (+25.9%: ₹172.60 cr on ₹137.09 cr) on Q2FY26's ₹145.63 cr;
// EBITDA margin 37.0% (FY27E). Below EBITDA: what FY27E left after Q1, split evenly over three quarters (other income
// (18-3.55)/3, depreciation (77.7-18.62)/3, finance cost (45-10.32)/3); tax 28.5% ("Q1 as reported plus 28.5% on the rest").
const est = { rev: 145.63 * 172.60 / 137.09 };
est.ebitda = est.rev * 0.37; est.oi = (18 - 3.55) / 3; est.dep = (OF.dep[0] - 18.62) / 3; est.int = (45 - 10.32) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.tax = 28.5; est.pat = est.pbt * (1 - 0.285); est.eps = est.pat / sh;
// Consolidated, ₹ cr (filing in ₹ mn). EBITDA = revenue less materials, inventory change, employee and other expenses.
// PAT and EPS attributable to owners. Q1FY27 tax includes a ₹4.3 cr one-off deferred-tax credit (CFO).
const act = { rev: 190.935, ebitda: 72.273, oi: 4.170, dep: 22.508, int: 12.443, pbt: 41.492, tax: 10.565, pat: 30.875, eps: 4.79 };
const q1 = { rev: 172.599, ebitda: 64.362, oi: 3.549, dep: 18.623, int: 10.323, pbt: 38.965, tax: 3.805, pat: 35.745, eps: 5.53 };
const ly = { rev: 145.625, ebitda: 52.546, oi: 12.246, dep: 11.656, int: 6.708, pbt: 46.428, tax: 13.819, pat: 32.736, eps: 5.05 };
const cons = { rev: 192.2, ebitda: 75.0, margin: 39.0, pat: 39.0 }; // Choice pre-results (₹1,922 / 750 / 390 mn)
const mg = o => o.ebitda / o.rev * 100, tr = o => o.tax / o.pbt * 100, dc = o => o.dep + o.int;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.margin, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n1' },
    { k: 'Depreciation + finance cost (₹ cr)', a: dc(act), e: dc(est), c: null, y: dc(ly), q: dc(q1), f: 'n1' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n1' },
    { k: 'Tax rate (%)', a: tr(act), e: est.tax, c: null, y: tr(ly), q: tr(q1), f: 'pct', pp: true, lowerBetter: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated; PAT and EPS attributable to owners. GAM est. = the quarterly path implied by the initiation: Q2 revenue at Q1's +25.9% YoY pace (the new plants were to add from H2), EBITDA margin 37.0%, other income ₹${r1(est.oi)} cr, depreciation ₹${r1(est.dep)} cr, finance cost ₹${r1(est.int)} cr, tax 28.5%. Consensus = Choice Institutional Equities' pre-results estimates (no poll found). Q1FY27 tax includes a ₹4.3 cr one-off deferred-tax credit.`,
  src: [SRC.res, SRC.ppt, SRC.choice, SRC.scr],
};

// Verticals: standalone, from the 7-Nov call (Q2) and the H1 deck (Q1 = H1 less Q2). Cost lines: consolidated filing.
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'Revenue by vertical, Q2FY27 (standalone unless stated)', geosHead: 'Cost lines and other income, Q2FY27 (consolidated)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Energy & Oil & Gas (₹152.0 cr, 81%)', g(152.0, 290.46 - 152.0), 30.0], ['Aerospace & Defence (₹31.7 cr, 17%)', g(31.7, 60.37 - 31.7), 31.6], ['Standalone revenue (₹187.8 cr)', g(187.80, 170.52), g(187.80, 142.67)], ['Consolidated revenue (₹190.9 cr)', g(190.94, 172.60), g(190.94, 145.63)]],
  geos: [['Employee cost (₹51.7 cr)', g(517.05, 417.43), g(517.05, 336.77)], ['Other expenses (₹58.5 cr)', g(585.30, 568.12), g(585.30, 422.22)], ['Depreciation (₹22.5 cr)', g(225.08, 186.23), g(225.08, 116.56)], ['Finance cost (₹12.4 cr)', g(124.43, 103.23), g(124.43, 67.08)], ['Other income (₹4.2 cr)', g(41.70, 35.49), g(41.70, 122.46)]],
  kpis: [
    ['Gross margin before depreciation, standalone (%)', '45.2', '45.0', 'Q2FY26 43.7%: local sourcing, in-house special processes (CFO)'],
    ['Overheads, standalone (% of revenue)', '7.7', '', '₹14.4 cr; same share as a year ago on a business a third larger'],
    ['Effective tax rate, consolidated (%)', '25.5', '9.8', 'Q1 had a ₹4.3 cr one-off deferred-tax credit (new regime); normal ~25% (CFO)'],
    ['Exports, standalone (% of revenue)', '88', '', 'H1 88% (93.9% in H1FY26); domestic ₹43 cr in H1, 2.6x, on BHEL indigenisation'],
    ['Dedicated OEM plants commissioned', '6', '4', 'Two GE Vernova Gas Power plants opened Sep-2026; 44,800 sq m for four OEMs'],
    ['Inventory / receivables, standalone (₹ cr)', '425 / 402', '327 / 309 (Mar-26)', '₹72 cr of the inventory rise is WIP on new lines awaiting customer approval'],
    ['Operating cash flow H1, standalone (₹ cr)', '(45.8)', '', 'H1FY26 (76.5); H1 capex ₹139.3 cr; QIP money left ₹78.2 cr'],
    ['Net debt, standalone (₹ cr)', '423.8', '', 'Bank debt ₹536.4 cr (term ₹340.6 cr, working capital ₹195.8 cr) less ₹112.6 cr cash; 0.26x equity'],
    ['Contracted demand (₹ cr)', '>6,500', '~6,500', 'A rolling 5-7 year customer schedule, "not an order backlog" (management)'],
  ],
  src: [SRC.res, SRC.ppt, SRC.call],
};

const quotes = [
  ['Rakesh Chopdar, Chairman & CEO', 'As we have said on earlier calls, throughput from the new capacity begins in Q3 of FY27. We expect revenue to ramp up Q4 of FY27 onwards, and all the plants will be fully ramped up by Q2 of FY2028.', 'call'],
  ['Rakesh Chopdar, Chairman & CEO', 'Our current installed capacity positions us to reach an annual revenue run rate of over INR 1,300 crores by the end of FY28, more than double of our FY2026 revenue.', 'call'],
  ['Rakesh Chopdar, Chairman & CEO', 'Of course, we saw some two, three weeks delay, and that is, I think, quite normal to see in this large scale.', 'call'],
  ['Rakesh Chopdar, Chairman & CEO, on Rolls-Royce', 'Very soon you will have information that we have delivered our first qualification batch.', 'call'],
  ['Ronak Jajoo, CFO', 'Quarter three and quarter four will carry a full quarter of GE Vernova facility inaugurated in September, so depreciation step up once more before it stabilize.', 'call'],
  ['Ronak Jajoo, CFO', '... one of the OEM has agreed to give 50% advance on each PO, and we are expecting $4.5 million from that particular update.', 'call'],
  ['Vishnu Malpani, Whole-Time Director, on the ₹6,500 cr "order book"', 'This is based on the demand that the customer has given it to us over the next five to seven years ... so we should not be looking at it as an order backlog.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen 30-Sep model), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = FZ.research.assumptions, NA = M.research.assumptions, BL = (a, k) => F.years.map(y => a.businessLines[y][k]);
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
    ['Energy & Oil & Gas revenue (₹ cr)', BL(OA, 'energy'), BL(NA, 'energy')],
    ['Aerospace & Defence revenue (₹ cr)', BL(OA, 'aero'), BL(NA, 'aero')],
    ['Depreciation (₹ cr)', OF.dep, F.dep],
    ['Finance cost (₹ cr)', OF.interest, F.interest],
    ['Other income (₹ cr)', OF.otherIncome, F.otherIncome],
    ['Tax rate (%)', OA.taxRate, NA.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ch = i => Math.round((ne[i] / oe[i] - 1) * 100), up = Math.round(upside);
const out = {
  symbol: 'AZAD', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: PX, priceDate: PXDATE,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Operations beat, profit did not: the new plants\' costs arrive before their revenue, now from Q4. SELL retained',
  verdict: `A record quarter on the operating lines (revenue +31% YoY, EBITDA margin 37.9%), but PBT only matched our path and PAT fell 6% YoY. We cut FY27-29E EPS by ${-ch(0)}% / ${-ch(1)}% / ${-ch(2)}% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(PX)} the stock is ${-up}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${r1(act.rev)} cr (+31.1% YoY, +10.6% QoQ), a record, 4% above our implied ₹${r1(est.rev)} cr and in line with Choice (₹192 cr). Standalone energy +30.0% to ₹152.0 cr, aerospace & defence +31.6% to ₹31.7 cr. EBITDA ₹${r1(act.ebitda)} cr, margin 37.9% (our 37.0%) while employee cost rose 54% YoY.`,
    `Below EBITDA the investment phase showed: depreciation nearly doubled to ₹22.5 cr, finance cost to ₹12.4 cr and other income fell to ₹4.2 cr (₹12.2 cr) as the QIP cash was spent. PBT ₹${r1(act.pbt)} cr matched our path; PAT ₹${r1(act.pat)} cr (−5.7% YoY) beat our ₹${r1(est.pat)} cr only because tax was 25.5% (we had 28.5%), and missed Choice's ₹39 cr by 21%.`,
    'The ramp moved out by about a quarter: throughput "begins in Q3", revenue ramps "from Q4 FY27", all six dedicated plants fully ramped by Q2FY28, and a run-rate of over ₹1,300 cr by end-FY28. The Rolls-Royce qualification batch due in Q2 has not shipped. Inventory rose ₹98 cr in H1; H1 operating cash flow was −₹45.8 cr; one OEM will pay 50% advances.',
    `What changed: revenue unchanged, EBITDA margin +50 bp, tax 25.5% from FY28E (was 28.5%), but depreciation, interest and lower other income cut EPS to ₹${ne[0].toFixed(1)} / ₹${ne[1].toFixed(1)} / ₹${ne[2].toFixed(1)}. The 71.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation\'s SELL rested on two points: the price already assumed the new plants would fill quickly, and profit would lag revenue because the plants bring depreciation, interest and people before they bring sales. Q2 confirmed the second point and pushed out the first. The operating record is good (gross margin 45.2%, overheads flat at 7.7% of revenue, EBITDA margin 37.9%), but PBT fell 11% YoY, and management now dates the revenue ramp from Q4FY27 rather than from H2.',
    `Estimates: revenue stays at ₹${n0(F.sales[0])} / ${n0(F.sales[1])} / ${n0(F.sales[2])} cr. H1 was ₹363.5 cr (+28.6%) and FY27E needs H2 growth of ~31%: the Q2 beat offsets the later ramp, and the "over ₹1,300 cr run-rate by end-FY28" fits our FY29E; we do not go further while the dates are slipping. In the mix we trim aerospace (Rolls-Royce supplies now "from the next fiscal") and the subsidiaries (flat H1) and raise energy (Baker Hughes oil & gas plant from Q4). EBITDA margin rises 50 bp to 37.5% / 37.0% / 36.5%. Depreciation goes to ₹${n0(F.dep[0])} / ${n0(F.dep[1])} / ${n0(F.dep[2])} cr (Q3-Q4 take a full quarter of the GE Vernova plants), finance cost to ₹50 / 54 / 56 cr (bill discounting from Q4) and other income falls to ₹12 / 9 / 9 cr. Tax is 25.5% from FY28E after the move to the new regime (FY27E 21.8% with H1 as reported).`,
    'Cash is still the weak point. Inventory (₹425 cr) and receivables (₹402 cr) rose ₹190 cr in six months, net debt is ₹424 cr (CFO) and rising, and management now expects cash to come in from Q4FY27-Q1FY28. The OEM advance (~US$4.5 m) and bill discounting help, but our forecasts still have negative free cash flow through FY29E and ROE of only ~10-12% in FY28-29E, which is why a 71.5x multiple is already generous.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 71.5x P/E on Sep-28E EPS, derived at initiation from Azad's own one-year-forward P/E since Apr-2024 times the capital-goods peer set's move over the same window; six weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${-up}% below the 9-Nov-2026 close of ₹${n0(PX)}. The stock is down 18% since initiation (₹2,963); it fell 6.2% on 6-Nov before the results came out, rose 3.2% in the 8-Nov Muhurat session and fell 2.7% on 9-Nov. The DCF (₹${n0(dcf.value)}) still says the cash flows do not support the price. Choice raised its target to ₹2,870 (ADD) on 50x FY29E EPS.`,
    scen: [['Bear', SC.bear.tp, '67x: qualification on the new lines drags, OEMs keep work in-house; growth ~18%, margin ~34%'], ['Base', V.tp, '71.5x Sep-28E'], ['Bull', SC.bull.tp, '75.5x: plants fill on time, aero-engine parts and the turbojet reach production; growth high-30s, margin ~38-39%']],
  },
  risks: [
    'Ramp timing: the dates have already moved (H2 to Q4FY27); each quarter of delay carries the full new cost base (employees +54% YoY, depreciation ~2x).',
    'Working capital and debt: inventory and receivables keep rising; the advance and bill-discounting plan has to work before cash turns positive.',
    'Customers and qualification: a few turbine OEMs drive most revenue; Rolls-Royce, Pratt & Whitney and Safran parts and the GTRE turbojet are not yet in production.',
    'Upside risk to our SELL: management calls ₹1,300 cr a "bare minimum" run-rate; a faster fill, a turbojet production order or a dedicated aerospace plant would lift estimates.',
    `Valuation: even after the fall the stock trades at ${r1(PX / pe.metric)}x Sep-28E EPS.`,
  ],
  estimates,
  keyFinNote: 'Net profit attributable to owners; FY26 profit includes ₹46 cr of other income (forex gains and interest on QIP deposits) that has mostly gone.',
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the results filed on 6-Nov-2026, the investor presentation, the 7-Nov-2026 earnings call, Choice Institutional Equities\' 9-Nov results note and the 9-Nov closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AZAD Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PBT ${r1(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev} / ${act.ebitda} / ${act.pbt} / ${act.pat}; EPS old ${oe.map(r1)} new ${ne.map(r1)}`);
