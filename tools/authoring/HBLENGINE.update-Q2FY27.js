// HBL Engineering Q2FY27 results update (dated 8-Nov-2026: results were filed on Saturday 7-Nov-2026 at ~13:45 IST;
// the next session was the Diwali Muhurat session on Sunday 8-Nov-2026, close Rs801.30 per Screener's daily series).
// Writes data/raw/HBLENGINE/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come
// from data/models/HBLENGINE.json; old estimates from history.json (initiation, 30-Sep-2026).
// Usage: node src/model.js HBLENGINE && node tools/authoring/HBLENGINE.update-Q2FY27.js && node src/model.js HBLENGINE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HBLENGINE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HBLENGINE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-08';
if (M.meta.asOf !== DATE) throw new Error(`HBLENGINE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 8-Nov-2026). HBL holds no earnings calls and publishes no presentation: the filing is the source.
const SRC = {
  res: { t: 'HBL Engineering, outcome of board meeting and unaudited standalone and consolidated results for Q2FY27, filed with BSE/NSE 7-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=dcd88d36-cea9-4d56-83d1-5d0174d1c643.pdf' },
  care: { t: 'HBL Engineering, Regulation 30 disclosure: CARE ratings reaffirmed (AA- stable / A1+), 7-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=088d0b7f-ad0a-4d3d-9bdf-ef12f5061c20.pdf' },
  ar: { t: 'HBL Engineering Annual Report FY26 (Chairman\'s letter, MD&A), filed Aug-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/c8bf6097-b18c-4ef5-8e4b-48c7ba0aa719.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (close Rs801.30 on 8-Nov-2026, Muhurat session)', url: 'https://www.screener.in/company/HBLENGINE/consolidated/' },
};

// Q2FY27 actual (consolidated, Rs crore) vs our implied Q2 estimate. GAM's estimate = the initiation's FY27E less
// reported Q1FY27, spread evenly over Q2-Q4 (the initiation gave no quarterly phasing): revenue (3,935 - 638) / 3,
// EBITDA (1,003 - 147) / 3, PAT (741 - 109) / 3; segments likewise from assumptions.businessLines FY27E.
// EBITDA = PBT before exceptional items + finance cost + depreciation - other income. Adj. PAT excludes the
// Rs13.2 cr land-compensation gain (Q2FY27) and the Rs23.9 cr charge (Q2FY26) at a 25.5% tax rate.
const q1 = { rev: 638.03, ebitda: 149.46 + 5.41 + 12.43 - 20.56, pat: 109.08, adj: 109.08, eps: 3.95, el: 227.31, bat: 361.94, def: 37.93 };
const est = { rev: (3935 - q1.rev) / 3, ebitda: (1003 - q1.ebitda) / 3, pat: (741 - q1.pat) / 3, el: (2150 - q1.el) / 3, bat: (1530 - q1.bat) / 3, def: (200 - q1.def) / 3 };
est.adj = est.pat; est.eps = est.pat / 27.72;
const act = { rev: 871.56, ebitda: 232.40 + 6.31 + 13.25 - 22.11, pat: 192.51, eps: 6.95, el: 363.23, bat: 417.69, def: 82.47, oi: 22.11 };
act.adj = act.pat - 13.16 * 0.745;
const ly = { rev: 1222.90, ebitda: 544.21 + 3.46 + 12.16 - 15.78, pat: 387.26, eps: 13.96, el: 793.59, bat: 387.56, def: 29.81 };
ly.adj = ly.pat + 23.85 * 0.745;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: '  Electronics (Kavach etc.)', a: act.el, e: est.el, c: null, y: ly.el, q: q1.el, f: 'n0' },
    { k: '  Industrial batteries', a: act.bat, e: est.bat, c: null, y: ly.bat, q: q1.bat, f: 'n0' },
    { k: '  Defence & aviation batteries', a: act.def, e: est.def, c: null, y: ly.def, q: q1.def, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Adj. PAT (₹ cr)', a: act.adj, e: est.adj, c: null, y: ly.adj, q: q1.adj, f: 'n0', note: 'Before exceptional items, after tax' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = initiation FY27E less reported Q1FY27, spread evenly over Q2-Q4 (FY27E revenue ₹3,935 cr, EBITDA ₹1,003 cr, PAT ₹741 cr; electronics ₹2,150 cr). No consensus: no broker covers HBL and no results poll was found. Q2FY26 carried the high-margin 2024 CLW Kavach order (EBITDA margin 44.5%).',
  src: [SRC.res, SRC.scr],
};

const segPct = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['Electronics revenue', segPct(363.23, 227.31), segPct(363.23, 793.59)], ['Industrial batteries revenue', segPct(417.69, 361.94), segPct(417.69, 387.56)], ['Defence & aviation batteries revenue', segPct(82.47, 37.93), segPct(82.47, 29.81)], ['Total revenue', segPct(871.56, 638.03), segPct(871.56, 1222.90)]],
  geos: [['Electronics segment result', segPct(145.67, 70.73), segPct(145.67, 461.49)], ['Industrial batteries segment result', segPct(88.87, 82.71), segPct(88.87, 110.24)], ['Defence batteries segment result', segPct(22.14, 9.10), segPct(22.14, 1.45)], ['Segment results, total', segPct(234.46, 145.08), segPct(234.46, 558.49)]],
  kpis: [
    ['Electronics segment margin (%)', '40.1', '31.1', 'Q2FY26 58.2%; H1 36.6% vs ~33% assumed at initiation'],
    ['Industrial batteries margin (%)', '21.3', '22.9', 'Revenue +7.8% YoY; H1 ₹780 cr, +7.5%'],
    ['Defence batteries margin (%)', '26.8', '24.0', 'Revenue ₹82 cr, best quarter since FY25: lumpy'],
    ['Inventories (₹ cr, consolidated)', '901', '562 (Mar-26)', '+₹339 cr in H1: kits built for H2 deliveries'],
    ['Other current liabilities (₹ cr)', '322', '172 (Mar-26)', 'Largely customer advances: +₹150 cr in H1'],
    ['Operating cash flow, H1 (₹ cr)', '(3)', '738 (FY26)', 'Working capital absorbed ₹279 cr'],
    ['Net cash and investments (₹ cr)', '~724', '~780 (Mar-26)', 'Cash, bank, current and non-current investments less ₹36 cr debt'],
    ['Exceptional item (₹ cr)', '+13.2', '0.0', 'Telangana land-acquisition compensation'],
    ['Associates and JV (₹ cr)', '+7.2', '(1.8)', 'Tonbo Imaging listed 23-Oct-2026: impact from Q3'],
  ],
  src: [SRC.res],
};

const quotes = [
  ['Board, notes to the results', 'The equity shares of Tonbo Imaging India Limited have been listed on main board of both the exchanges effective October 23, 2026. The impact on the investment on account of such listing will be reflected from next quarter\'s financial results onwards.', 'res'],
  ['Board, notes to the results', 'Exceptional items include compensation of ₹13.66 cr received from the Government of Telangana towards compulsory acquisition of a portion of the land owned by the Company.', 'res'],
  ['Annual Report FY26, MD&A (background, paraphrased except the quoted words; no call was held for Q2)', 'Kavach sales stay good in FY27-28; as competition increases, "both sales and PBT could decline from FY29 onwards".', 'ar'],
  ['CARE Ratings, reaffirmation disclosed 7-Nov-2026 (summary)', 'Ratings reaffirmed at CARE AA- (Stable) on ₹149 crore of long-term facilities and CARE A1+ on ₹846 crore of short-term facilities.', 'care'],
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
    ['Electronics revenue (₹ cr)', [2150, 1900, 1550], [1700, 2050, 1550]],
    ['Industrial batteries revenue (₹ cr)', [1530, 1650, 1780], [1530, 1650, 1780]],
    ['Defence batteries revenue (₹ cr)', [200, 250, 320], [230, 250, 320]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'HBLENGINE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-07', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Kavach deliveries slip into H2 but margins hold at 40%; FY27E cut, FY28E raised, SELL retained',
  verdict: `A revenue miss (₹872 cr, 21% below our path) with better margins. We cut FY27E EPS by ${Math.round((1 - ne[0] / oe[0]) * 100)}%, raise FY28E by ${Math.round((ne[1] / oe[1] - 1) * 100)}% and lift the target ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock is ${-up}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−29% YoY, +37% QoQ) against our ~₹1,100 cr path. Electronics (Kavach) ₹363 cr against the ~₹640 cr a quarter our FY27E needed; H1 electronics ₹591 cr is 27% of our ₹2,150 cr full year.`,
    `Quality was better than the top line: EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q1 23.0%), electronics segment margin 40% (our ~33%). Adj. PAT ₹${n0(act.adj)} cr, 13% below our path; reported PAT ₹193 cr includes a ₹13 cr land-compensation gain.`,
    'H2 set-up: inventory rose ₹339 cr in H1 to ₹901 cr and customer advances by ~₹150 cr, so kits are built and paid for; H1 operating cash flow was nil. Industrial batteries +7.8% YoY, defence batteries ₹82 cr (lumpy).',
    'What changed: FY27E revenue ₹3,505 cr (was ₹3,935 cr) as ~₹450 cr of Kavach moves out; ~₹150 cr of it lands in FY28E with the CLW order running to May-2027, and FY28E margin rises 100 bp. The 22x Sep-28E P/E is unchanged; the stock still prices in Kavach margins that competition should erode.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the two things the initiation argued: Kavach revenue is lumpy and timed by railway deliveries, and the 2024-25 era of 50%+ Kavach margins has passed (electronics 40% in Q2 vs 58% a year ago). It also shows that the newer, competitively won orders still earn more than we had assumed: 37% in H1 against our ~33%.',
    `Revenue: H1 is ₹1,510 cr. To reach our new FY27E of ₹3,505 cr HBL must bill ~₹2,000 cr in H2, about ₹1,110 cr of it in electronics (~₹555 cr a quarter, vs ₹363 cr in Q2). The inventory and advance build supports this, but HBL gives no order book and holds no calls, so the H2 path is our judgement. We move ~₹150 cr of electronics into FY28E (₹2,050 cr) and leave FY29E unchanged, where management itself expects Kavach sales and profit to fall.`,
    `Earnings: FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr), FY28E ₹${n0(F.pat[1])} cr (was ₹${n0(old.pat[1])} cr), FY29E ₹${n0(F.pat[2])} cr. The Tonbo Imaging listing (23-Oct) may bring a revaluation gain on the associate stake in Q3; we do not forecast it and would treat it as exceptional.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (22x P/E on Sep-28E EPS, set at initiation from HBL's own forward-P/E history and the defence sector's re-rating): the quarter changes timing, not the evidence on what Kavach is worth once competition sets in. The higher FY28E lifts Sep-28E EPS and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${-up}% below the 8-Nov-2026 Muhurat-session close of ₹${n0(M.price.last)}. The stock was ₹839 on 6-Nov, before the results; it fell ~4.5% on 8-Nov.`,
    scen: [['Bear', SC.bear.tp, '15x: Kavach prices fall to battery-like margins, more tenders lost, fuzes and e-trucks slip'], ['Base', V.tp, '22x Sep-28E'], ['Bull', SC.bull.tp, '32x: Kavach share and ~35-40% margins hold into FY29, fuzes scale, e-trucks on time']],
  },
  risks: [
    'Upside: H2 Kavach deliveries come in above ~₹555 cr a quarter, or new loco/station tenders are won at Q2-like 40% margins.',
    'Upside: Tonbo Imaging revaluation and other associates; fuze approvals in 2027.',
    'Downside: deliveries slip again (H1 operating cash flow was nil while inventory rose ₹339 cr).',
    'Disclosure: no order book, no calls or presentations, so quarterly surprises are large in both directions.',
    'Customer concentration: Indian Railways drives about half of sales through lumpy tenders.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 8-Nov-2026: the 7-Nov-2026 results filing (no call or presentation was held), the CARE ratings disclosure, the FY26 Annual Report, and the 8-Nov Muhurat-session close (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HBLENGINE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs act ${act.rev}; est PAT ${Math.round(est.pat)} vs adj ${Math.round(act.adj)}; EPS old ${oe.map(r1)} new ${ne.map(r1)}`);
