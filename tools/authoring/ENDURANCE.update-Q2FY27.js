// ENDURANCE Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 board meeting; results were
// filed on the evening of 3-Nov and the earnings call was held on the morning of 4-Nov).
// Writes data/raw/ENDURANCE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/ENDURANCE.json; the old estimates are the initiation's (history.json).
// Usage: node src/model.js ENDURANCE && node tools/authoring/ENDURANCE.update-Q2FY27.js && node src/model.js ENDURANCE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ENDURANCE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ENDURANCE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`ENDURANCE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 4-Nov-2026).
const SRC = {
  ppt: { t: 'Endurance Technologies Q2FY27 results presentation, filed with BSE/NSE 3-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/7db536e1-8af1-4922-a687-3191e96c7e61.pdf' },
  call: { t: 'Endurance Technologies Q2FY27 earnings call, 4-Nov-2026 (hosted by Axis Capital; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/f18b9b3b-0093-401f-9c8a-af137c413b3c.pdf' },
  acp: { t: 'Autocar Professional, "Endurance Technologies Q2 net profit rises 21 percent to Rs 274 crore" (results day)', url: 'https://www.autocarpro.in/news/endurance-technologies-q2-net-profit-rises-21-percent-to-rs-274-crore-135695' },
  scr: { t: 'Screener.in quarterly results (consolidated; revenue and operating profit exclude other income) and NSE daily closes', url: 'https://www.screener.in/company/ENDURANCE/consolidated/' },
};

// Entity figures (company basis: total income and EBITDA both include the entity's other income), Rs crore.
// Q1FY27 Europe = consolidated Q1 total income less standalone (H1 less Q2), Maxwell and the -Rs49 cr Q1 elimination.
const ent = {
  india: { n: 'India (ETL standalone)', q2: [3761, 395], q1: [6955 - 3761, 752 - 395], y: [2692, 336] },
  europe: { n: 'Europe (incl. Stöferle, Fondalpress)', q2: [1029, 183], q1: [4348 - 3194 - 56 + 49, 209], y: [908, 161] },
  maxwell: { n: 'Maxwell (BMS electronics)', q2: [85, 6], q1: [56, 4], y: [44, -1] },
};

// GAM's implied Q2FY27 estimate = the initiation path (assumptions.json at 30-Sep-2026):
//  entity total income: Q2FY26 x the stated growth (India Q2-Q4 ~+19% YoY; Europe +9.5% in rupees; Maxwell +50%;
//  eliminations +25%); EBITDA at the stated margins (India Q2-Q4 ~12.3%, Europe 18.0%, Maxwell 6%, eliminations 2%);
//  revenue and EBITDA then exclude other income at (FY27E Rs115 cr - Q1 Rs33 cr)/3; depreciation (FY27E ~Rs900 cr - Q1
//  Rs222 cr)/3, finance cost (Rs70 cr - Q1 Rs17 cr)/3, tax 25.5%.
const eTI = 2692 * 1.19 + 908 * 1.095 + 44 * 1.5 - 40 * 1.25;
const eEB = 2692 * 1.19 * 0.123 + 908 * 1.095 * 0.18 + 44 * 1.5 * 0.06 - 40 * 1.25 * 0.02;
const eOI = (115 - 33) / 3;
const est = { rev: eTI - eOI, ebitda: eEB - eOI, oi: eOI };
est.pbt = est.ebitda + eOI - (900 - 222) / 3 - (70 - 17) / 3; est.pat = est.pbt * 0.745; est.eps = est.pat / sh;
// Actuals (Screener / company): revenue and EBITDA ex other income; Q2 other income includes the Rs36 cr Stöferle gain.
const act = { rev: 4786, ebitda: 559, oi: 61, pbt: 356, pat: 274, eps: 19.5 };
const q1 = { rev: 4315, ebitda: 536, oi: 33, pbt: 330, pat: 245, eps: 17.38 };
const yq = { rev: 3583, ebitda: 477, oi: 21, pbt: 304, pat: 227, eps: 16.16 };
const adjPat = 274 - 36;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Standalone EBITDA margin incl. OI (%)', a: 395 / 3761 * 100, e: 12.3, c: null, y: 336 / 2692 * 100, q: 357 / 3194 * 100, f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n0', note: 'Q2 includes a ₹36 cr gain on the early Stöferle buy-out' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT ex Stöferle gain (₹ cr)', a: adjPat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0', note: 'Still after ₹31 cr of accelerated depreciation in Europe' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Revenue and EBITDA exclude other income (Screener basis); the company reports total income ₹4,811 cr and EBITDA incl. other income ₹584 cr (12.1%). GAM est. = the initiation path: Q2FY26 entity income grown at the stated rates (India ~+19%, Europe +9.5% in rupees, Maxwell +50%) at the stated margins (India ~12.3%, Europe 18.0%, Maxwell 6%), less other income of ~₹27 cr; depreciation, finance cost at (FY27E − Q1)/3; tax 25.5%. No pre-results consensus was found on public sources (gap). The ₹36 cr Stöferle gain is not taxed: PAT ex the gain ₹238 cr.',
  src: [SRC.ppt, SRC.call, SRC.scr, SRC.acp],
};

const E = Object.values(ent);
const ops = {
  // The page labels these columns for TCS ("QoQ CC" / "YoY CC"): here they are QoQ / YoY rupee total-income growth by
  // entity, and YoY volume growth for the industry (SIAM, EU registrations; no QoQ figure used).
  verticals: E.map(d => [d.n, g(d.q2[0], d.q1[0]), g(d.q2[0], d.y[0])]),
  geos: [['India 2W (SIAM)', null, 18.3], ['India motorcycles', null, 12.8], ['India scooters', null, 29.8], ['India 3W', null, 27.2], ['India 4W', null, 25.9], ['EU new cars', null, 5.6], ['EU new cars ex Chinese OEMs', null, 0.7]],
  kpis: [
    ['Growth columns above', 'Reported', '–', 'Entities: ₹ total-income growth QoQ / YoY (not constant currency). Industry: Q2 volumes YoY (SIAM; national associations)'],
    ['Standalone EBITDA margin incl. OI (%)', r1(395 / 3761 * 100) + '', r1(357 / 3194 * 100) + '', 'RMC 70% of sales (Q2FY26 66%); would be +120 bp at last year\'s metal prices'],
    ['Europe revenue (EUR mn)', '93.9', '104.3', '+5.9% YoY; EBITDA EUR16.7 mn (+5.9%); cash flow EUR17.7 mn'],
    ['Europe EBITDA margin (%)', r1(183 / 1029 * 100) + '', '18.2', 'Italian electricity +314% vs FY21; Fondalpress consolidated from Q2'],
    ['Maxwell EBITDA margin (%)', r1(6 / 85 * 100) + '', '7.0', 'Second PAT-positive quarter; income +94% YoY, +50% QoQ'],
    ['EV sales, standalone (₹ cr)', '229', '–', '+185% YoY; 5% of standalone net sales'],
    ['India aftermarket growth YoY (%)', '36', '–', '4% of consolidated income; margin-accretive'],
    ['PSI incentive booked (₹ cr)', '40', '35', 'H1 ₹75 cr; ~₹50 cr expected in H2. Scheme raised to ₹858 cr (from ₹600 cr)'],
    ['Order wins, India H1 (₹ cr, ex Bajaj)', '801', '–', 'Incl. Maxwell ₹53 cr; ₹3,650 cr of RFQs; ₹3,798 cr of won business still to ramp'],
    ['Order wins, Europe H1 (EUR mn)', '28', '14', 'Mercedes hybrid LCV EUR14 mn (SOP 2029)'],
    ['Net cash (₹ cr)', '436', '–', 'After Stöferle 32% (EUR18 mn) and Fondalpress (net < EUR1 mn)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Anurang Jain, Managing Director', 'For Q1 and Q2 FY 27, conversion cost increase of fuels, including diesel, CNG and LPG, and cutting tools were not adjusted by most OEMs, and certain OEM increases have been settled only from Q3 FY 27 or 1st October 2026 onwards.', 'call'],
  ['Anurang Jain, Managing Director', 'Overall, as of now, we see an absolute 0.6% lowering of RMC percentage to sales in Q3.', 'call'],
  ['Aditya Jhawar, Head, Growth and Business Transformation', 'These four facilities drag had a negative PBT margin of about 0.5% in Q2 ... in next financial year, we will have these facilities having a positive contribution.', 'call'],
  ['Aditya Jhawar, Head, Growth and Business Transformation', 'The commodity headwind seems to be largely behind as we stand, and we expect the margin trajectory to improve from here on.', 'call'],
  ['Massimo Venuti, CEO, Endurance Overseas', 'More than 90% of the increase compared to the previous year has been done by the Chinese OEM ... despite this situation, Endurance grew more than 3-4 times compared to the market.', 'call'],
  ['Anurang Jain, Managing Director', 'We expect capital expenditure in FY 27 to be around 1,100 crores. Our consolidated capex is expected to be 1,250 crores.', 'call'],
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
    ['India total income growth (%)', [23, 14, 12], [32, 12, 12]],
    ['India EBITDA margin incl. OI (%)', [12, 12.6, 12.8], [11.1, 12, 12.4]],
    ['Europe total income growth, ₹ (%)', [9.5, 5, 4], [10.5, 6, 4]],
    ['Maxwell growth (%)', [50, 30, 25], [100, 35, 25]],
    ['Other income (₹ cr)', [115, 120, 125], [150, 115, 120]],
    ['Finance cost (₹ cr)', [70, 65, 60], [85, 75, 65]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chg = i => r1((ne[i] / oe[i] - 1) * 100);
const sg = v => (v >= 0 ? '+' : '') + v;
const out = {
  symbol: 'ENDURANCE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Revenue races ahead on pass-through; India margin hits a low. Rupee EBITDA intact, HOLD retained',
  verdict: `Revenue ${r1((act.rev / est.rev - 1) * 100)}% above our path, EBITDA in line, margin ${Math.round((mg(est) - mg(act)) * 100)} bp short as metal costs ran ahead of OEM price settlements. We lift revenue, cut margins and leave earnings almost unchanged (FY27E EPS ${sg(chg(0))}%, FY28E ${sg(chg(1))}%); target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${g(act.rev, yq.rev)}% YoY, +${g(act.rev, q1.rev)}% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path: standalone +40% on 2W industry volumes +18% and raw-material pass-through (RMC 70% of sales vs 66%); Europe +5.9% in euros against a flat non-Chinese market; Maxwell +94%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+${g(act.ebitda, yq.ebitda)}% YoY) was in line with our ₹${n0(est.ebitda)} cr, but the margin fell to ${r1(mg(act))}% (our ${r1(mg(est))}%). Standalone 10.5% (Q2FY26 12.5%): fuel and tooling costs not reimbursed, four greenfield plants (-0.5 pt of PBT margin), only ₹40 cr of PSI incentive. Management: +0.5 pt from 1-Oct price increases and +0.5-0.6 pt from cheaper commodities in Q3.`,
    `PAT ₹${n0(act.pat)} cr (+21% YoY) includes a ₹36 cr untaxed gain on buying the last 32% of Stöferle early and absorbs ₹31 cr of accelerated depreciation in Europe; ex the gain ₹${n0(adjPat)} cr, ${Math.abs(r1((adjPat / est.pat - 1) * 100))}% ${adjPat < est.pat ? 'below' : 'above'} our ₹${n0(est.pat)} cr. Finance cost ₹25 cr (Q1 ₹17 cr); net cash down to ₹436 cr after Stöferle and Fondalpress.`,
    `What changed: India FY27E growth to +32% (was +23%) and margin to 11.1% (was 12.0%); FY28-29E margins -40-60 bp; Maxwell and Europe a little higher; capex ₹1,250 cr. Net: EBITDA FY27E ${sg(r1((F.ebitda[0] / old.ebitda[0] - 1) * 100))}%, FY28E ${sg(r1((F.ebitda[1] / old.ebitda[1] - 1) * 100))}%; EPS FY29E ${sg(chg(2))}%. 29x Sep-28E P/E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter sharpens the initiation debate rather than changing it. Volumes and content are working: standalone income +40%, EV sales +185%, Shendra 4W castings, battery packs, dual-channel ABS and Bidkin alloy wheels all started on time, and H1 India order wins of ₹801 cr ex Bajaj. What is not working is conversion: standalone margin fell to 10.5% (12.5% a year ago, 11.2% in Q1) because metal and conversion costs are recovered a quarter or two late and the greenfield plants are still in start-up.',
    'We take management at its word on direction but not fully on speed. Price increases from 1-Oct and a cheaper aluminium basket should add ~1 pt in Q3, but PSI incentives fall in H2 (~₹50 cr vs ₹75 cr in H1), some OEMs will only settle in Q4 or FY28, and steel is rising. We model H2 standalone margin ~11.4% and FY27E 11.1%, then 12.0% / 12.4% in FY28-29E as the greenfields turn profitable. The higher revenue (pass-through) and lower margin largely cancel: India EBITDA is within ~1% of the initiation in every year.',
    'Europe is better than we feared: +5.9% in euros with the market up 0.7% ex Chinese OEMs, EUR28 mn of H1 orders, and a near-free acquisition (Fondalpress) that brings Stöferle castings in-house. EU caps on Chinese hybrid imports and the proposed local-content rule are optional upside we do not model. Below EBITDA, more depreciation (ICE write-offs, new plants) and finance cost offset the higher other income.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (29x Sep-28E EPS, derived at initiation from Endurance's own forward-P/E history and the street's 30-32x FY28E) and roll nothing forward: five weeks on, only the earnings change, and Sep-28E EPS is almost unchanged. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 4-Nov-2026 close of ₹${n0(M.price.last)}. The stock had fallen to ₹2,237 (23-Oct) and rallied into and after the results (₹2,410 on 3-Nov, +4% on 4-Nov). Pre-results street targets: MOSL BUY ₹3,350 (Aug-2026, 32x FY28E); no post-results broker target was found on public sources.`,
    scen: [['Bear', SC.bear.tp, '25.5x: 2W volumes stall on the GST base, pass-through lags persist, Europe loses ICE programmes; India margin ~11%'], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, '31.5x: price settlements and cheaper metals restore India margin to ~13%, battery packs, 4W and non-auto scale, Europe wins on EU local-content rules']],
  },
  risks: [
    'Margin recovery slips: OEMs delay conversion-cost settlements, steel keeps rising, or the greenfield plants take longer to break even.',
    'Customer concentration: Bajaj Auto is ~35% of group income; share loss or in-sourcing would hit volumes and the ABS ramp.',
    '2W demand normalises against the GST-cut base from Q3FY27; EV transition shifts share among OEMs.',
    'Europe: energy prices (Italian electricity and gas), faster ICE programme endings, integration of Stöferle and Fondalpress.',
    'Upside: faster margin rebound (+1 pt guided for Q3), EU protection for local suppliers, and new verticals (4W proprietary, solar, railways) scaling to the FY31 targets.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results and presentation, the 4-Nov-2026 earnings call, results-day news and the 4-Nov closing price (NSE, via Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ENDURANCE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}%`);
