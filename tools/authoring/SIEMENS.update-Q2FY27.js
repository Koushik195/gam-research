// Siemens Ltd Q2FY27 results update (dated 26-Nov-2026, the trading day after the 25-Nov-2026 analyst call; the
// board approved the results on 6-Nov-2026). Writes data/raw/SIEMENS/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target/scenarios come from data/models/SIEMENS.json; old ones are the
// initiation's (history.json). Usage: node src/model.js SIEMENS && node tools/authoring/SIEMENS.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SIEMENS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SIEMENS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-26';
if (M.meta.asOf !== DATE) throw new Error(`SIEMENS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 26-Nov-2026). Siemens' press site refuses automated access, so the press
// release is cited by its title only; figures come from the analyst presentation (BSE, 25-Nov), the call and Screener.
const SRC = {
  call: { t: 'Siemens Ltd Q2FY27 analyst & investor call, 25-Nov-2026 (Microsoft Teams; audio on the company site 25-Nov, transcript filed with BSE later)', url: 'https://assets.new.siemens.com/siemens/assets/api/uuid:f04e6e73-9cf7-4bd1-aacf-57a91963e9db/Analyst-Investor-Call-Q2-FY-2027-20261125-051618UTC-Meeting-Recording.mp3' },
  ppt: { t: 'Siemens Ltd Q2 FY2027 analyst presentation, filed with BSE/NSE 25-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/fe816bf4-3c81-4216-8b9f-f5d7ca53cfbe.pdf' },
  pr: { t: 'Siemens Ltd press release "Siemens Limited reports results for Q2 FY 2027: Revenue up 17.0%; PAT at INR 504 crore", 6-Nov-2026', url: 'https://press.siemens.com/in/en/node/335' },
  scr: { t: 'Screener.in quarterly results, consolidated (EBITDA = operating profit, excludes other income); daily close 26-Nov-2026', url: 'https://www.screener.in/company/SIEMENS/consolidated/' },
  bt: { t: 'Business Today, "Siemens share price targets: what Macquarie, JPMorgan, Nomura, others say", 26-Nov-2026 15:29 IST', url: 'https://www.businesstoday.in/markets/stocks/story/siemens-share-price-targets-what-macquarie-jpmorgan-nomura-others-say-569703-2026-11-26' },
  mosl: { t: 'Motilal Oswal (Neutral, TP ₹3,700, 8-Nov-2026) and Emkay Global (Buy, TP ₹4,300, 10-Nov-2026), via investmentguruindia.com', url: 'https://investmentguruindia.com/newsdetail/neutral-siemens-ltd-for-target-rs-3-700-by-motilal-oswal-financial-services-ltd411121' },
};

// GAM's Q2 estimate = the path implied by the initiation: revenue = Q2FY26 x (1 + FY27E growth of 15.9%);
// EBITDA margin = the rate the initiation's FY27E needs for Q2-Q4 after Q1 ((2,158 - 431) / (20,230 - 4,714) = 11.1%);
// other income = treasury at 6.25% plus interest on LVM proceeds plus ~₹10 cr, a quarter (₹122 cr); depreciation
// and finance cost at a quarter of FY27E (₹78 cr, ₹7.5 cr); tax 25.2%; 35.61 cr shares.
const est = { rev: 4900 * (20230 / 17457) };
est.ebitda = est.rev * (2158 - 431) / (20230 - 4714); est.pbt = est.ebitda + 122 - 78 - 7.5; est.pat = est.pbt * 0.748; est.eps = est.pat / 35.61;
const act = { rev: 5734, ebitda: 626, oi: 152, pbt: 676, pat: 504, eps: 14.14 };
const q1 = { rev: 4714, ebitda: 431, pbt: 431 + 117 - 7 - 78, pat: 344, eps: 344 / 35.61 }; // Q1 excluding the LVM sale gain (PBT = EBITDA + other income - interest - depreciation; tax 25.8%)
const q2fy26 = { rev: 4900, ebitda: 609, pbt: 662, pat: 485, eps: 13.62 };
const mg = o => o.ebitda / o.rev * 100;
// Segment revenue (₹ cr, presentation basis = external revenue). GAM est. = Q2FY26 x (1 + FY27E segment growth at initiation).
const seg = { si: [3260, 2670 * 1.13, 2670, 5870 - 3260], di: [1110, 1040 * 1.15, 1040, 2240 - 1110], mo: [1290, 1130 * 1.25, 1130, 2210 - 1290] };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Street: "ahead of estimates" (Business Today)' },
    { k: 'Smart Infrastructure revenue (₹ cr)', a: seg.si[0], e: seg.si[1], c: null, y: seg.si[2], q: seg.si[3], f: 'n0' },
    { k: 'Digital Industries revenue (₹ cr)', a: seg.di[0], e: seg.di[1], c: null, y: seg.di[2], q: seg.di[3], f: 'n0' },
    { k: 'Mobility revenue (₹ cr)', a: seg.mo[0], e: seg.mo[1], c: null, y: seg.mo[2], q: seg.mo[3], f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, continuing (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (revenue +15.9% YoY, EBITDA margin 11.1%, other income ₹122 cr, tax 25.2%; segments at the initiation\'s FY27E growth). EBITDA on Screener\'s basis (company: ₹630 cr, 11.0%). Q1FY27 PBT/PAT exclude the ~₹1,800 cr post-tax gain on the Low Voltage Motors sale (reported ₹2,143 cr). No pre-results consensus poll was found; segment revenue as in the presentation (external revenue, rounded).',
  src: [SRC.pr, SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [
    ['Smart Infrastructure revenue', r1((3260 / 2610 - 1) * 100), 21.9],
    ['Digital Industries revenue', r1((1110 / 1130 - 1) * 100), 7.3],
    ['Mobility revenue', r1((1290 / 920 - 1) * 100), 13.5],
    ['Smart Infrastructure orders', r1((2960 / 4080 - 1) * 100), 5.4],
    ['Digital Industries orders', r1((1140 / 1000 - 1) * 100), 11.4],
    ['Mobility orders (9K HP loco value increase)', r1((2130 / 1240 - 1) * 100), 209.7],
    ['New orders, total', r1((6230 / 6330 - 1) * 100), 37.8],
  ],
  geos: [
    ['H1FY27 revenue (₹10,450 cr)', null, 16.0],
    ['H1FY27 orders (₹12,560 cr)', null, 26.2],
    ['H1 Smart Infrastructure orders', null, 30.4],
    ['H1 Mobility revenue', null, 13.1],
    ['H1 Digital Industries revenue', null, 15.8],
    ['H1FY27 PBT, continuing (₹1,140 cr)', null, -7.3],
  ],
  kpis: [
    ['Order backlog (₹ cr)', '47,030', '46,670', 'Record; +12.0% YoY; ~2.4x FY27E revenue'],
    ['Book-to-bill (x)', '1.09', '1.34', 'SI 0.91, DI 1.02, Mobility 1.65'],
    ['Segment EBITDA margin: Smart Infrastructure (%)', '13.7', '10.0', 'Q2FY26 15.2%; price increases starting to show'],
    ['Segment EBITDA margin: Digital Industries (%)', '6.2', '5.6', 'Q2FY26 7.5%; fourth sequential rise (1.3% in Q3FY26)'],
    ['Segment EBITDA margin: Mobility (%)', '8.1', '~11.2', 'H1 9.4% (+50 bp YoY); R&D and localisation spend'],
    ['Material cost (% of revenue)', '73', 'n.a.', '70% a year earlier: copper/silver, euro and rupee'],
    ['Net cash from operations, H1 (₹ cr)', '1,310', 'n.a.', 'Collections and working capital'],
    ['Revenue mix: domestic / export (%, H1)', '87 / 13', '87 / 13', 'Projects 26%, products and services 74%'],
    ['Locomotives (9,000 HP)', '80 in FY27', '40 in FY26', 'On schedule (CEO)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Wolfgang Wrumnig, CFO', 'My central message is strong growth with margins recovering sequentially, but still below last year.', 'call'],
  ['Wolfgang Wrumnig, CFO', 'Cost passed through has lagged mainly on orders priced before the commodity and FX movements. Prices increases are starting to show in Smart Infrastructure.', 'call'],
  ['Wolfgang Wrumnig, CFO', 'A while ago, we gave you the indication, the range should be somewhere between 6% and 8%. Based on the current environment, I would rather say it\'s between 5% and 7%.', 'call'],
  ['Sunil Mathur, MD & CEO', 'List price increases have been done. Part of them have stuck ... We are not seeing a price war in the market.', 'call'],
  ['Sunil Mathur, MD & CEO', 'We are absolutely on target ... this year we will deliver 80 as well, bang on target.', 'call'],
  ['Sunil Mathur, MD & CEO', 'The data center business is roughly in the range of 8 to 10% of our Smart Infrastructure order income ... we do not see a slowing down of the data center market.', 'call'],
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
    ['Smart Infrastructure revenue growth (%)', [13, 14, 14], [15, 14, 14]],
    ['Smart Infrastructure EBIT margin (%)', [11, 12.5, 13], [10.5, 12.5, 13]],
    ['Mobility revenue growth (%)', [25, 15, 15], [18, 15, 15]],
    ['Digital Industries EBIT margin (%)', [5.5, 7, 7.5], [5.5, 6, 6.5]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const out = {
  symbol: 'SIEMENS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Orders +38%, revenue +17%, margin off the floor; DI corridor cut. Estimates trimmed ~2%, HOLD retained',
  verdict: `In line with our path: revenue 1% ahead, EBITDA and PAT within 1%. We trim FY28-29E EPS by ~2% (lower Digital Industries margins) and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} that is ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+17.0% YoY) vs our ₹${n0(est.rev)} cr; Smart Infrastructure had a record quarter (+21.9%), Mobility +13.5% on loco execution, Digital Industries +7.3%. New orders +37.8% to ₹6,230 cr (Mobility +210% on the 9K HP loco re-pricing); backlog a record ₹47,030 cr.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (our ${r1(mg(est))}%): up ~180 bp QoQ but ~150 bp below Q2FY26, as material cost rose to 73% of revenue (70%). PAT ₹${n0(act.pat)} cr (+4% YoY) vs our ₹${n0(est.pat)} cr, helped by other income of ₹${act.oi} cr.`,
    'Segment margins all improved QoQ except Mobility: SI 13.7% (10.0% in Q1), DI 6.2% (5.6%); Mobility 8.1% in Q2 but 9.4% for H1, up 50 bp. Price increases are "starting to show" in SI.',
    'What changed: the CFO cut the DI EBITDA corridor to 5-7% (from 6-8%), so we lower FY28-29E DI margins by 100 bp. We raise FY27E SI growth to 15% and cut Mobility to 18% (H1 +13%); the 63x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s core view: demand is not the problem, margins are. Orders grew 38% (26% in H1), Smart Infrastructure revenue is growing above 20%, and management sees no slowdown in data centres, utilities or private capex. Against that, EBITDA margin is still ~150 bp below last year, and the recovery depends on commodity prices and the euro, which management says it "cannot predict".',
    'Margins: we keep the shape of the initiation path (FY27E EBITDA margin ~10.4%, rising to ~12% by FY29E) but take out part of the Digital Industries recovery, where the CFO now guides 5-7% EBITDA because most product is imported from Germany and priced in euro. Smart Infrastructure\'s FY27E EBIT margin goes to 10.5% (11.0%): H1 was ~9.6%, and price increases stick only in part; Q2\'s 13.7% EBITDA margin shows the business can recover once commodities settle.',
    `Revenue: FY27E is broadly unchanged (₹${n0(F.sales[0])} cr vs ₹${n0(old.sales[0])} cr). Smart Infrastructure grows faster (15%, H1 +17%), Mobility slower (18%, H1 +13%), as the 80-loco year is weighted to H2 but needs no heroic step-up. The large Mobility order is a re-pricing of the existing loco contract, not new work. FY27E PAT still includes the ~₹1,800 cr LVM sale gain; we value recurring EPS.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (63x P/E on Sep-28E EPS, derived at initiation from Siemens' own forward P/E since the 2025 demerger and the peers' move) and roll nothing forward: the quarter changes earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 26-Nov-2026 close of ₹${n0(M.price.last)}. The DCF (₹${n0(dcf.value)}) still says the price discounts decades of high growth; we show it as a cross-check only. Post-results street targets run from ₹3,396 (JPMorgan, Underweight) to ₹4,300 (Emkay, Buy); ours sits in the upper half.`,
    scen: [['Bear', SC.bear.tp, 'SI EBIT stuck at 9-10%, DI ~4%, loco execution slips'], ['Base', V.tp, '63x Sep-28E'], ['Bull', SC.bull.tp, 'SI back to 13.5-14%, DI margins rebuild, private capex accelerates']],
  },
  risks: [
    'Commodity prices (copper, silver, aluminium) rise again before price increases catch up; mark-to-market swings on hedges.',
    'Euro strength against the rupee: Digital Industries imports most of what it sells from the parent.',
    'Mobility is lumpy: loco deliveries, R&D and localisation spend move quarterly margins by several hundred bp.',
    'Valuation: at ~55x Sep-28E EPS the stock leaves little room for a slower margin recovery (JPMorgan, Kotak are negative).',
    'Upside risks: faster data-centre/utility ordering, EU FTA-led exports, Kavach orders, a metro rolling-stock decision.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Nov-2026: the 6-Nov-2026 results and press release, the analyst presentation and call of 25-Nov-2026, post-results broker notes as reported, and the 26-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SIEMENS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)}`);
