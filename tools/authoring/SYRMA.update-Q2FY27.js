// SYRMA (Syrma SGS Technology) Q2FY27 results update, dated 2-Nov-2026: results were filed after market hours on Fri
// 30-Oct-2026 (presentation filed 17:14 IST), so the next trading day is Mon 2-Nov-2026, which is also the day of the
// earnings call (10:30 IST). Writes data/raw/SYRMA/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/SYRMA.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js SYRMA && node tools/authoring/SYRMA.update-Q2FY27.js && node src/model.js SYRMA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SYRMA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SYRMA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`SYRMA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 2-Nov-2026).
const SRC = {
  ppt: { t: 'Syrma SGS Q2FY27 investor presentation, filed with NSE/BSE 30-Oct-2026 (17:14 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c2f0bfeb-6675-4440-881b-4da2bc4d4f3c.pdf' },
  call: { t: 'Syrma SGS Q2FY27 earnings call, 2-Nov-2026 10:30 IST (hosted by JM Financial; transcript filed with NSE/BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=57d2288c-61ce-4573-b2ea-d6140b9b2eac.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; net profit attributable to owners) and daily closing prices', url: 'https://www.screener.in/company/SYRMA/consolidated/' },
};

// Q2FY27 actual vs the quarterly path implied by the initiation (30-Sep-2026). Initiation FY27E: revenue Rs6,770 cr,
// operating EBITDA Rs704 cr (10.4%), depreciation Rs100 cr, interest Rs60 cr, other income Rs50 cr, tax + minorities
// 30.5% of PBT. Q1FY27 actual: revenue Rs1,589 cr, EBITDA Rs162 cr, D&A Rs22.5 cr, interest Rs13.3 cr, OI Rs15.1 cr.
// The 9M balance (revenue Rs5,181 cr = +33.7% on 9MFY26's Rs3,875 cr) is spread on FY26's Q2-Q4 shape, so Q2E =
// Q2FY26 Rs1,146 cr x 1.337; EBITDA margin = the 9M balance (704 - 162) / 5,181 = 10.5%; D&A, interest and OI are a third
// of the 9M balance each; owners' PAT = PBT x (1 - 30.5%); EPS on 19.30 cr shares.
const q1 = { rev: 1588.6, ebitda: 161.6, dep: 22.5, int: 13.3, oi: 15.1, pbt: 140.8, pat: 100, eps: 5.19, exp: 386.6 };
const est = {}; est.rev = 1145.9 * (6770 - q1.rev) / (1145.9 + 1264 + 1465);
est.ebitda = est.rev * (704 - q1.ebitda) / (6770 - q1.rev);
est.pbt = est.ebitda + (50 - q1.oi) / 3 - (60 - q1.int) / 3 - (100 - q1.dep) / 3; est.pat = est.pbt * (1 - 0.305); est.eps = est.pat / sh;
const act = { rev: 1989.7, ebitda: 193.3, pbt: 165.2, pat: 117, eps: 6.08, exp: 513.8, gm: 21.1 };
const q2fy26 = { rev: 1145.9, ebitda: 115.2, pbt: 89.5, pat: 64, eps: 3.33, exp: 513.8 / 1.91, gm: 23.8 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Export revenue (₹ cr)', a: act.exp, e: null, c: null, y: q2fy26.exp, q: q1.exp, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: q2fy26.gm, q: 24.5, f: 'pct', bp: true },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Operating EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: the FY27E balance after Q1 (revenue +33.7% YoY over 9M) on FY26's quarterly shape, operating EBITDA margin ${r1(mg(est))}%, a third of the 9M balance of D&A, interest and other income, tax plus minorities 30.5% of PBT. Operating EBITDA excludes other income. PAT after minorities (reported PAT including minorities ₹124 cr). No pre-results consensus was found in public sources by 2-Nov-2026.`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  // page columns read "QoQ CC / YoY CC": for Syrma these are reported rupee growth rates (no currency adjustment)
  verticals: [['Automotive (26% of revenue)', 30.9, 90.7], ['Consumer (29%)', 7.5, 56.6], ['Industrial (25%)', 31.0, 86.3], ['IT & railways (14%)', 82.2, 69.4], ['Healthcare (7%)', -0.4, 60.7], ['Total revenue from operations', 25.2, 73.6]],
  geos: [['Exports (26% of revenue)', 32.9, 91.0], ['Domestic (74%)', 22.8, 68.3], ['ODM revenue (₹322 cr)', 19.7, null], ['H1FY27 exports (₹901 cr)', null, 80]],
  kpis: [
    ['Open order book (₹ cr)', '7,420', '6,770', 'Auto ~30%, consumer and industrial ~25% each, healthcare 8%, IT & railways ~12%'],
    ['Net working capital (days)', '63', '71', '73 days a year ago; inventory 71 days (₹1,570 cr) incl. strategic stock'],
    ['Gross margin (%)', '21.1', '24.5', 'Component cost push (3-5% of revenue) passed through at no mark-up, plus mix'],
    ['Net cash (₹ cr)', '258', '~120', 'Treasury ~₹1,000 cr, gross debt ₹746 cr'],
    ['H1 operating cash flow (₹ cr)', '~120', '(negative)', '34% of H1 EBITDA; Q1 OCF was negative'],
    ['Capex in quarter (₹ cr)', '~200', '~90', '~₹140 cr on the PCB plant; >₹200 cr spent on PCB to date'],
    ['Top 10 customers (% of H1 revenue)', '50', '47 (FY26)', 'Top 5: 38%; one customer 12-14%'],
    ['New customers onboarded', '18 (H1)', '32 (FY26)', 'FY25-26 logos ramp to series production in FY28'],
    ['ROCE ex goodwill, LTM (%)', '21.4', '20.1', 'Vertical and geography growth rates are reported (₹), not constant currency'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['J.S. Gujral, Managing Director', 'This gives us the confidence to revise our guidance upwards that we would be able to deliver 40% to 45% growth this year on an annualized basis, which would translate into around INR7,000 crores of revenue.', 'call'],
  ['J.S. Gujral, Managing Director', 'We have pass-through mechanisms with all customers, but we don\'t get a value-add on the cost push and that results in slight dilution in the margin profile.', 'call'],
  ['J.S. Gujral, Managing Director', 'For the year ended March of \'27, we expect the EBITDA margins to be anything between 10% to 10.5%.', 'call'],
  ['J.S. Gujral, Managing Director', 'A 71% growth in first half is because some of the orders of the customers have been front-loaded. So we expect that rationalization should come in.', 'call'],
  ['J.S. Gujral, Managing Director', 'Annualized could be at least INR500 crores to INR1,500 crores to start with.', 'call'],
  ['Bijay Agrawal, CFO', 'Considering 1.5x asset turn, the total revenue can be in the range of INR1,200 crores to INR1,350 crores, assuming a full capacity ramp-up in the year 1, that is FY29.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = { rg: [40.5, 31.2, 27.0], m: [10.4, 10.8, 11.0], capex: [400, 450, 450] };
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
    ['Revenue growth (%)', OA.rg, F.sales.map((s, i) => r1((s / (i ? F.sales[i - 1] : 4819) - 1) * 100))],
    ['EBITDA margin (%)', OA.m, F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Capex (₹ cr)', OA.capex, [550, 550, 450]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'SYRMA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Revenue blows past our path; margins slip under cost push. EPS up 3-6%, target to ₹1,180; still SELL on valuation',
  verdict: `A big beat on revenue (+30% vs our path) and profit (+29%), but the operating margin slipped to 9.7% and management cut its FY27 margin guide to 10-10.5%. We raise FY27-29E EPS by ${ch(0)}-${ch(2)}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock still has ${Math.abs(Math.round(V.upside))}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+74% YoY, +25% QoQ), 30% above our implied ₹${n0(est.rev)} cr, with every vertical up 57-91% YoY: auto +91%, industrial +86%, IT & railways +69%. Exports ₹514 cr (+91%) are 26% of revenue; ODM ₹322 cr. Some of it is pull-forward: management says consumer orders were front-loaded.`,
    `Operating EBITDA ₹${n0(act.ebitda)} cr (+68%) beat our path by ${Math.round((act.ebitda / est.ebitda - 1) * 100)}%, but the margin fell to 9.7% (Q1 10.2%, our 10.5%). Gross margin dropped 340 bp QoQ to 21.1% as component inflation is passed through at no mark-up. PAT to owners ₹${act.pat} cr (+83% YoY), EPS ₹6.08.`,
    'Guidance: FY27 revenue growth raised to 40-45% (~₹7,000 cr plus, from 35%+), FY27 EBITDA margin lowered to 10-10.5% (was 10.5-11%), US$1 bn revenue in FY28; supply constraints to ease only in Apr-Jun 2027. Working capital improved to 63 days (71 in Q1) and H1 operating cash flow turned positive (~₹120 cr).',
    `What changed: revenue up 7% a year (FY27E ₹${n0(F.sales[0])} cr), margins down 40 bp in FY27E and 30 bp in FY28E, FY29E 11% unchanged; capex up for the PCB plant. Net, EPS rises ${ch(0)}-${ch(2)}%. The 33x Sep-28E P/E is unchanged; the stock fell 7% on 2-Nov to ₹${n0(M.price.last)}, but still trades at ~${Math.round(M.price.last / pe.metric)}x our Sep-28E EPS.`,
  ],
  results, ops, quotes,
  view: [
    'The volume story is stronger than we modelled: H1 revenue (₹3,578 cr) already almost matches FY25 for the full year, the order book rose to ₹7,420 cr (₹6,770 cr in Q1), 18 new customers were added in H1, and a US$250 m framework agreement with a global industrial/power customer starts to yield in FY28 (management: ₹500-1,500 cr a year to start). We raise FY27E revenue growth to 50% (was 40%) and FY28E/FY29E revenue by 7% each.',
    'The margin story is weaker. Cost push from component shortages (data-centre demand for memory and passives) is passed through at no mark-up, so each rupee of revenue earns less; gross margin fell from 24.5% to 21.1% in a quarter. Management now sees FY27 at 10-10.5% and FY28 at 10.5-11%, with relief only after Apr-Jun 2027. We cut FY27E to 10.0% and FY28E to 10.5%; FY29E stays at 11.0% as the PCB plant (15-18% steady-state EBITDA, ₹200-300 cr revenue in FY28 and ₹700-800 cr in FY29 per management; we take ₹250 cr and ₹650 cr) and ODM/exports help the mix.',
    'Why we stay SELL after a beat: our case was never about delivery, it was about price. Even with higher earnings the stock trades at ~42x Sep-28E EPS, against a 33x multiple derived from its own history and the EMS peer set. Higher capex (₹550 cr in FY27E and FY28E) and inventory held for supply security keep free cash flow thin, and the DCF (₹703) sits well below the price.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (33x P/E on Sep-28E EPS, derived at initiation from Syrma's own forward-P/E history and the EMS peer set's move against its medians); one month on, only the earnings change, and the quarter's margin slip does not argue for a higher multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 2-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 7.0% on 2-Nov (from ₹1,625 on 30-Oct) after the call cut the margin guide.`,
    scen: [['Bear', SC.bear.tp, '26.5x: shortages cap volumes, margin ~9.5%, PCB start-up losses'], ['Base', V.tp, '33x Sep-28E'], ['Bull', SC.bull.tp, '37x: growth near 35%+, margin back to 11-12%, PCB fills on time']],
  },
  risks: [
    'Upside risk to our SELL: growth keeps beating (H1 +71% vs a 40-45% guide) and the framework agreement and PCB ramp faster, lifting earnings well above our path.',
    'The market keeps paying the street multiples (45-52x FY28E EPS at initiation: PL, BOB Capital, ICICI Direct) for Indian EMS growth; our 33x is well below them.',
    'Downside: component shortages persist beyond Jun-2027, diluting margins further or blocking customers\' shipments.',
    'Pull-forward: front-loaded consumer orders reverse in H2; customer concentration (one customer 12-14%).',
    'PCB execution: approvals take 3-6 months after the Mar-2027 power-on; start-up margins below 10%.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and investor presentation, the 2-Nov-2026 earnings call, and the 2-Nov closing price (Screener.in daily series). No pre-results consensus was found; broker notes published after 2-Nov are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SYRMA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}%`);
