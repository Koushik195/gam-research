// AMBER Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 board meeting and results).
// Writes data/raw/AMBER/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/AMBER.json; old estimates are the initiation's (history.json events[0]).
// Usage: node src/model.js AMBER && node tools/authoring/AMBER.update-Q2FY27.js && node src/model.js AMBER
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AMBER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AMBER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`AMBER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close of 13-Nov-2026; the call was held 13-Nov-2026 at 17:30 IST, after the close,
// and its transcript was filed with BSE on 19-Nov-2026: we cite the call date).
const SRC = {
  ppt: { t: 'Amber Q2 & H1FY27 results presentation, filed with BSE/NSE 12-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a29fefe8-e916-477f-9553-aa083b05585f.pdf' },
  call: { t: 'Amber Q2FY27 earnings call, 13-Nov-2026 17:30 IST (audio on the exchanges the same day; transcript filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=763ae268-601a-4263-b86c-60140f7f39d1.pdf' },
  cai: { t: 'CompoundingAI Q2FY27 results analysis, 12-Nov-2026 (loss attributable to owners Rs80.16 cr, EPS -Rs22.76)', url: 'https://compoundingai.in/market-news/amber-q2-fy27-results-analysis' },
  fpj: { t: 'Free Press Journal, 13-Nov-2026 10:27 IST (results-day report)', url: 'https://www.freepressjournal.in/business/amber-enterprises-reports-rs-2627-cr-q2-revenue-with-60-growth-posts-rs-57-cr-adjusted-loss' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit after ESOP, PPA and forex items) and weekly closes', url: 'https://www.screener.in/company/AMBER/consolidated/' },
};

// GAM's implied Q2FY27 estimate = each division's Q2FY26 base grown at the initiation's FY27E rate (CD +14%,
// Electronics +35%, Railway +30%), with Q2FY26 divisional margins moved by the initiation's FY27E-vs-FY26 change
// (CD -10 bp, Electronics +120 bp, Railway -180 bp). Screener-basis EBITDA deducts the rest of the FY27E
// unallocated line (Rs55 cr less Q1's Rs25 cr, over three quarters); depreciation, finance cost and other income
// are the FY27E totals less Q1 actuals, spread evenly; PAT to owners = PBT x (1 - 38.5% tax and minorities).
const seg = { cd: [873, 37, 0.14, -0.10], el: [642, 39, 0.35, 1.20], rl: [132, 21.4, 0.30, -1.80] };
const est = { rev: 0, op: 0 };
for (const k in seg) { const [r, e, g, dm] = seg[k]; const rv = r * (1 + g), m = e / r * 100 + dm; est[k] = { rev: rv, op: rv * m / 100 }; est.rev += rv; est.op += rv * m / 100; }
est.ebitda = est.op - (55 - 25) / 3;
est.pbt = est.ebitda - (452 - 108) / 3 - (330 - 85) / 3 + (120 - 47.5) / 3;
est.pat = est.pbt * (1 - 0.385); est.eps = est.pat / 3.526;
// Actuals: PPT (company operating EBITDA, before ESOP/forex, after adding back the Rs13.5 cr PPA charge), Screener
// (EBITDA, PBT) and CompoundingAI/exchange filing (loss to owners Rs80.2 cr, EPS -22.76). PBT and PAT before the
// Rs9.5 cr exceptional loss (Ascent share purchase Rs3.2 cr, fire-loss true-up Rs6.3 cr), shown pre-tax for PBT and
// added back in full for PAT (approximation: part of it sits with IL JIN's minorities).
const act = { rev: 2627, op: 127, ebitda: 98, pbt: -87 + 9.5, pat: -80.2 + 9.5, eps: -22.76 + 9.5 / 3.526 };
const q1 = { rev: 3888, op: 337, ebitda: 312, pbt: 43 + 122.7, pat: null, eps: null };
const q2fy26 = { rev: 1647, op: 98, ebitda: 84, pbt: -48, pat: -31.6, eps: -9.35 };
const mg = (o, k) => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Consumer Durables revenue (₹ cr)', a: 1227, e: est.cd.rev, c: null, y: 873, q: 2758, f: 'n0' },
    { k: 'Electronics revenue (₹ cr)', a: 1248, e: est.el.rev, c: null, y: 642, q: 985, f: 'n0' },
    { k: 'Railway & Defence revenue (₹ cr)', a: 152, e: est.rl.rev, c: null, y: 132, q: 144, f: 'n0' },
    { k: 'Operating EBITDA, company (₹ cr)', a: act.op, e: est.op, c: null, y: q2fy26.op, q: q1.op, f: 'n0' },
    { k: 'Operating EBITDA margin (%)', a: mg(act, 'op'), e: mg(est, 'op'), c: null, y: mg(q2fy26, 'op'), q: mg(q1, 'op'), f: 'pct', bp: true },
    { k: 'EBITDA, Screener basis (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act, 'ebitda'), e: mg(est, 'ebitda'), c: null, y: mg(q2fy26, 'ebitda'), q: mg(q1, 'ebitda'), f: 'pct', bp: true },
    { k: `PBT pre-exceptional (₹ cr); GAM est. (${n0(-est.pbt)}), Q2FY26 (48), Q1 ${n0(q1.pbt)}`, a: act.pbt, e: null, c: null, y: null, q: null, f: 'n0' },
    { k: `PAT to owners, adj. (₹ cr); GAM est. (${n0(-est.pat)}), Q2FY26 (32)`, a: act.pat, e: null, c: null, y: null, q: null, f: 'n0' },
    { k: `EPS, adj. (₹); GAM est. (${Math.abs(est.eps).toFixed(2)}), Q2FY26 (9.35)`, a: act.eps, e: null, c: null, y: null, q: null, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: Q2FY26 divisional revenue grown at our FY27E rates (CD +14%, Electronics +35%, Railway +30%), Q2FY26 divisional margins moved by our FY27E change (CD −10 bp, Electronics +120 bp, Railway −180 bp), the rest of FY27E's unallocated costs, depreciation, interest and other income spread evenly over Q2-Q4, 38.5% tax plus minorities. Q2 is Amber's seasonally weakest quarter and loss-making on both sides, so PBT/PAT/EPS are shown without % variances or tags (a larger loss would read as a "beat"); the loss was ~2x our estimate, a miss. No consensus was collected. Operating EBITDA is the company's (before ESOP and forex, PPA inventory charge of ₹13.5 cr added back); Screener EBITDA is after them. PBT/PAT before the ₹9.5 cr exceptional loss (Q1: ₹122.7 cr); Q1 PAT to owners not shown (minorities' share of the Q1 exceptional distorts it).`,
  src: [SRC.ppt, SRC.scr, SRC.cai],
};

const ops = {
  verticals: [['Consumer Durables revenue', r1((1227 / 2758 - 1) * 100), r1((1227 / 873 - 1) * 100)], ['Electronics revenue', r1((1248 / 985 - 1) * 100), r1((1248 / 642 - 1) * 100)], ['Railway & Defence revenue', r1((152 / 144 - 1) * 100), r1((152 / 132 - 1) * 100)], ['Total revenue', r1((2627 / 3888 - 1) * 100), r1((2627 / 1647 - 1) * 100)]],
  geos: [['CD operating EBITDA', r1((4 / 214 - 1) * 100), r1((4 / 37 - 1) * 100)], ['Electronics operating EBITDA', r1((116 / 106 - 1) * 100), r1((116 / 39 - 1) * 100)], ['Railway operating EBITDA', r1((7 / 17 - 1) * 100), r1((7 / 21 - 1) * 100)], ['Total operating EBITDA', r1((127 / 337 - 1) * 100), r1((127 / 98 - 1) * 100)]],
  kpis: [
    ['CD operating EBITDA (₹ cr / margin)', '4 / 0.3%', '214 / 7.8%', 'Q2FY26 4.3%. Commodities (half passed on in Q2, rest from Q3), rupee, wage rise, Sri City ramp-up'],
    ['Electronics operating EBITDA (₹ cr / margin)', '116 / 9.3%', '106 / 10.8%', 'Q2FY26 6.1%; laminate pass-through started; ₹13.5 cr PPA charge added back'],
    ['Railway operating EBITDA (₹ cr / margin)', '7 / 4.9%', '17 / 11.8%', 'Legacy fixed-price contracts; FY27 margin now 8-10%'],
    ['RAC blended price rise YoY (%)', '8', '', 'Commodities ~+12% less ~4% supplier cost-downs (call)'],
    ['RAC industry growth (%)', 'H1 ~18', '', 'FY27 expected 20-22%; Amber to grow in line'],
    ['Net debt (₹ cr)', '2,582', '1,225', 'Gross debt ~₹4,100-4,200 cr; seasonal peak in Q2-Q3'],
    ['Net working capital (days)', '53', '', 'Capex guidance FY27 ₹1,800-2,000 cr, FY28 similar'],
    ['H1 extra costs (₹ cr)', '~80-85', '', 'Forex/ESOP ₹32-35 cr, wage rise ₹25-30 cr, Sri City ₹15-20 cr (CFO)'],
    ['PPA inventory charge left (₹ cr)', '~32', '', 'Runs off over Q3-Q4FY27'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Jasbir Singh, Executive Chairman & CEO', 'The margin pressure witnessed are temporary in nature, and in line with our earlier guidance, we continue to expect the consumer durable to have a margin impact to the tune of 50-100 basis points, considering the commodities are constant at H1 level.', 'call'],
  ['Sachin Gupta, Whole-Time Director', 'In the quarter 2, whatever increase was there, we have been able to take 50% from the customer, while 50% is the lag. From quarter 3, that will also be recovered.', 'call'],
  ['Sachin Gupta, Whole-Time Director', 'On an annual basis, we are expecting industry to grow by somewhere around 20%-22%. We are in line to that.', 'call'],
  ['Daljit Singh, Managing Director', 'This year, we are expecting the range of the EBITDA margin should be around single digit, like 8%-10%.', 'call'],
  ['Jasbir Singh, Executive Chairman & CEO', 'We have decided to house mobile business under Amber, including production for OPPO, OnePlus, and Realme brands.', 'call'],
  ['Sudhir Goyal, Group CFO', 'We are expecting the similar amount of interest cost in the next two quarters as well, in the current financial year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A0 = { cdG: [14, 14, 12], cdM: [7.0, 7.2, 7.4], rlG: [30, 25, 20], rlM: [15, 16, 16] };
const segs = M.forecast.segments || null;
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
    ['CD revenue growth (%)', A0.cdG, [18, 14, 12]],
    ['CD operating margin (%)', A0.cdM, [6.2, 6.9, 7.1]],
    ['Electronics ex-phones growth (%)', [35, 35, 30], [42, 35, 30]],
    ['Railway revenue growth (%)', A0.rlG, [17, 25, 20]],
    ['Railway operating margin (%)', A0.rlM, [9, 12, 15]],
  ],
};
void segs;

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const chgEps = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'AMBER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Revenue +60%, but a bigger seasonal loss: AC margins squeezed, Sidwal guidance cut. FY27E EPS cut a third, FY28-29E barely move; BUY',
  verdict: `Revenue beat by ~29%, profit missed: Q2 loss roughly double our path. We cut FY27E EPS by ${Math.abs(chgEps(0))}% and FY28E by ${Math.abs(chgEps(1))}%; FY29E is unchanged. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the upside is ${Math.round(up)}%: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+60% YoY) against our ~₹${n0(est.rev)} cr. Consumer Durables +41% (light commercial ACs, price rises, volumes; industry ~18% in H1), Electronics +94% (acquisitions in the base from Q3FY26, laminate pass-through), Railway +15%.`,
    `Company operating EBITDA ₹127 cr (4.8% margin, our ~₹${n0(est.op)} cr): Electronics ₹116 cr (9.3%) carried the quarter while Consumer Durables made ₹4 cr (0.3%) and Railway ₹7 cr (4.9%). Loss to owners ₹80 cr reported, ~₹71 cr before the ₹9.5 cr exceptional, vs our ~₹${n0(-est.pat)} cr loss: higher interest (₹95 cr) and minorities in profitable IL JIN.`,
    'Guidance: CD FY27 margin still 50-100 bp below FY26, with half the Q2 commodity rise recovered from Q3; Railway FY27 growth cut to 15-20% (was 30-35%) and margin to 8-10% (was 15-16%); net debt ₹2,582 cr. Phones move into a wholly owned Amber subsidiary (trial Q4FY27).',
    `What changed: FY27E EPS ₹${r1(ne[0])} (was ₹${r1(oe[0])}) on lower CD and Railway margins and higher interest; higher CD and Electronics revenue offsets most of it by FY28E (EPS ₹${r1(ne[1])}, was ₹${r1(oe[1])}). The 55x P/E on Sep-28E EPS is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'Our initiation argued that Amber is a growth story in Electronics (PCBs, phones) with a seasonal, low-margin AC business underneath. Q2 strengthened the first half of that: Electronics revenue nearly doubled at a 9.3% margin even with laminate inflation and the IL JIN fire, and the plant has resumed. The AC and Railway businesses were weaker than we assumed, which costs FY27 more than it costs the valuation year.',
    `Consumer Durables: revenue is running ahead (H1 +16%, industry 20-22% for FY27), so we raise FY27E growth to 18% (was 14%). But Q2 margin was 0.3% and H1 5.5%; with management's 50-100 bp cut on FY26's 7.1%, we model 6.2% for FY27E (H2 ~7.6%, as the Q2 commodity lag is recovered and Sri City fills) and 6.9% / 7.1% for FY28-29E (was 7.2% / 7.4%): price rises lift revenue but not rupee profit.`,
    'Railway & Defence: FY27E growth 17% (was 30%) and margin 9% (was 15%), 12% in FY28E and 15% in FY29E as legacy fixed-price orders are delivered. Electronics: non-phone growth 42% for FY27E (was 35%); FY28-29E and the phone ramp (8 mn / 14 mn units) unchanged. Interest ₹365 cr FY27E (was ₹330 cr), unallocated costs ₹95 cr (was ₹55 cr) as ~₹32 cr of PPA charges run off in H2.',
    'Not in our numbers: lower minority leakage now that phones sit in a wholly owned Amber subsidiary rather than IL JIN (upside to FY28-29E EPS), and the IL JIN IPO (DRHP filed; SEBI approval expected in 3-4 months), which would dilute Amber to ~60% or lower but bring in ~₹2,500 cr of primary money.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (55x P/E on Sep-28E EPS, derived at initiation from Amber's own forward P/E history and the EMS/appliance peer set's move) and roll nothing forward. Sep-28E EPS falls ~2%, so the target falls to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 13-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose ~6.6% in the results week (₹6,354 on 8-Nov to ₹6,772): the market looked through the seasonal loss.`,
    scen: [['Bear', SC.bear.tp, '44x: weak summer, CD margin ~6%, phones slip or go job-work, PCB margins stay low'], ['Base', V.tp, '55x Sep-28E'], ['Bull', SC.bull.tp, '59.5x: hot FY28 summer, Oppo to plan, PCB margins back to 16%, Railway to 17%']],
  },
  risks: [
    'Commodity and rupee: copper, aluminium, steel and resin are ~52% of an AC bill of materials; pass-through lags a quarter.',
    'Consumer Durables margin: the wage rise is permanent and must be negotiated with customers; Sri City ramp-up may slip past Q4.',
    'Railway: more fixed-price legacy orders and delayed customer offtake could push the margin recovery beyond FY28.',
    'Balance sheet: net debt ₹2,582 cr and ₹1,800-2,000 cr capex a year for two years; ECMS incentives arrive only from FY29.',
    'IL JIN IPO and CCPS conversions dilute Amber\'s share of Electronics profits; phones (from Q1FY28) are low-margin and execution-heavy.',
  ],
  estimates,
  asOfNote: 'Written with information public by the end of 13-Nov-2026: the 12-Nov-2026 results and presentation, the earnings call held at 17:30 IST on 13-Nov-2026 (after the close), results-day news, and the 13-Nov closing price (Screener.in weekly series). No pre-results consensus or post-results broker targets were collected.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AMBER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} op ${Math.round(est.op)} PAT ${Math.round(est.pat)} vs act PAT ${Math.round(act.pat)}`);
