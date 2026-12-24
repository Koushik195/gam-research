// TECHNOE Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 results; the board met
// 4:00-6:30 pm, after market hours, and the call was held at 3:30 pm on 13-Nov-2026). Writes
// data/raw/TECHNOE/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/TECHNOE.json; old estimates are the initiation's (history.json; other income from public/frozen/TECHNOE.json).
// Usage: node src/model.js TECHNOE && node tools/authoring/TECHNOE.update-Q2FY27.js && node src/model.js TECHNOE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TECHNOE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TECHNOE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'TECHNOE.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`TECHNOE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
// 13-Nov-2026 close: NSE bhavcopy ClsPric (the house price). Upside and rating use it whatever the engine holds.
const PX = 958.75;
if (M.price.lastDate !== DATE || M.price.last !== PX) console.warn(`note: engine price is ₹${M.price.last} on ${M.price.lastDate}; the update uses the ${DATE} close ₹${PX}`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pcg = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 13-Nov-2026).
const SRC = {
  ppt: { t: 'Techno Electric investor presentation, Q2 FY27 (consolidated and standalone P&L, balance sheet, order book), filed with BSE 13-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=37a15aed-3cbe-4446-bbc4-14e92240ac67.pdf' },
  call: { t: 'Techno Electric Q2 FY27 earnings call, 13-Nov-2026, 3:30 pm IST (hosted by Asian Markets Securities; transcript later posted on the company website)', url: 'https://www.techno.co.in/public/uploads/2/2026-11/amsec_technoelectric_nov13_2026.pdf' },
  bm: { t: 'Board meeting outcome, 12-Nov-2026 (4:00-6:30 pm): unaudited Q2 and H1 FY27 results approved, as reported by Investywise (12-Nov-2026)', url: 'https://www.investywise.com/?p=135631' },
  news: { t: 'Multibagg, "Techno Electric & Engineering Company PAT rises 52.3% to ₹158 crore", 13-Nov-2026 (results filing figures)', url: 'https://www.multibagg.ai/market-pulse/articles/techno-electric-q2-fy27-results-cmweqiwtm007a2npijk0dke8d' },
  scr: { t: 'Screener.in quarterly results, consolidated (EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/TECHNOE/consolidated/' },
  bhav: { t: 'NSE bhavcopy (closing prices), 12-Nov-2026 and 13-Nov-2026', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261113_F_0000.csv.zip' },
};

// GAM's implied Q2 estimate = the initiation's FY27E (revenue ₹4,000 cr, EBITDA margin 14.8% needing 14.6% in the last
// nine months, other income ₹116 cr, depreciation ₹44.9 cr, finance costs ₹18 cr, tax 22.5%; assumptions._revenueWhy /
// _marginWhy) less Q1FY27 actuals, spread over the last nine months in FY26's pattern: nine-month revenue ₹3,370 cr =
// +23.6% on Q2-Q4 FY26 (₹2,725 cr), so Q2 = Q2FY26 ₹843.4 cr x 1.236; EBITDA margin 14.6%; other income, depreciation and
// finance costs (FY27E less Q1) / 3.
const q1 = { rev: 630.3, ebitda: 99.6, oi: 29.1, dep: 6.3, int: 3.8, pbt: 118.5, pat: 93.3, eps: 8.02 };
const ly = { rev: 843.4, ebitda: 111.3, oi: 37.5, dep: 2.4, int: 6.8, pbt: 139.6, pat: 104.0, eps: 8.94 };
const act = { rev: 1107.9, ebitda: 181.4, oi: 28.5, dep: 6.3, int: 5.7, pbt: 197.9, pat: 158.4, eps: 13.62 };
const g9 = (4000 - q1.rev) / (843.4 + 872 + 1010);
const est = { rev: ly.rev * g9, oi: (116 - q1.oi) / 3, dep: (44.92 - q1.dep) / 3, int: (18 - q1.int) / 3 };
est.ebitda = est.rev * 0.146; est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - 0.225); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation's FY27E after Q1 (nine-month revenue +${r1((g9 - 1) * 100)}% YoY applied to Q2FY26; EBITDA margin 14.6%, the stated nine-month need; other income, depreciation and finance costs spread evenly; tax 22.5%). Consolidated, continuing operations (no discontinued items in any of the three quarters). Standalone: revenue ₹1,097 cr (+31%), EBITDA ₹148 cr (13.45%), PAT ₹136 cr (+10%, tax 23.2% against 14.4%). No pre-results consensus was found.`,
  src: [SRC.ppt, SRC.news, SRC.scr],
};

// Order book by vertical: the company's whole-% split of the ~₹10,100 cr Sep-26 book against the Jun-26 split
// (₹9,596 cr, two decimals), so the other Sep-26 segment values carry rounding error of up to ±₹50 cr. No Sep-25 split on file.
const OB = { s26: 10100, j26: 9596 };
// Transmission EPC (₹6,602 cr) and TBCB (₹424 cr) are given in ₹ on the presentation's transmission page; the rest use the % split.
const seg = (k, s, j, v = OB.s26 * s / 100) => [`${k}: ₹${n0(v)} cr (${s}%)`, j ? pcg(v, OB.j26 * j / 100) : null, null];
// Standalone Q1FY27 = H1 less Q2 (presentation): revenue ₹1,738.5 cr - ₹1,096.8 cr; EBITDA ₹236.6 cr - ₹147.5 cr.
const st = { rev: 1096.8, ebitda: 147.5, oi: 43.4 }, stQ1 = { rev: 1738.5 - 1096.8, ebitda: 236.6 - 147.5 }, stLy = { rev: 838.6, ebitda: 115.4, oi: 47.4 };
const ops = {
  verticalsHead: 'Order book by vertical, 30-Sep-2026 (share)', geosHead: 'Consolidated vs standalone, Q2FY27 (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    seg('Transmission EPC', 65, 64.05, 6602.3), seg('Smart meters (DBFOT/TOTEX)', 14, 15.54), seg('FGD', 7, 7.53), seg('Distribution', 7, 7.75),
    seg('Transmission, TBCB', 4, 5.12, 423.5), [`Data centre: ₹${n0(OB.s26 * 0.03)} cr (3%)`, null, null], [`Total: ~₹${n0(OB.s26)} cr`, pcg(OB.s26, OB.j26), pcg(OB.s26, 9957)],
  ],
  geos: [
    [`Consolidated revenue: ${n0(act.rev)}`, pcg(act.rev, q1.rev), pcg(act.rev, ly.rev)],
    [`Standalone revenue: ${n0(st.rev)}`, pcg(st.rev, stQ1.rev), pcg(st.rev, stLy.rev)],
    [`Consolidated EBITDA: ${n0(act.ebitda)} (${r1(mg(act))}%)`, pcg(act.ebitda, q1.ebitda), pcg(act.ebitda, ly.ebitda)],
    [`Standalone EBITDA: ${n0(st.ebitda)} (13.45%)`, pcg(st.ebitda, stQ1.ebitda), pcg(st.ebitda, stLy.ebitda)],
    [`Gap, mostly smart-meter SPV margin: ${n0(act.ebitda - st.ebitda)}`, pcg(act.ebitda - st.ebitda, q1.ebitda - stQ1.ebitda), null],
    [`Other income, consolidated: ${n0(act.oi)}`, pcg(act.oi, q1.oi), pcg(act.oi, ly.oi)],
  ],
  kpis: [
    ['Order book (₹ cr)', '~10,100', '9,596', '+5% QoQ, +1% YoY (₹9,957 cr); 2.5x our FY27E revenue'],
    ['Order inflow (₹ cr)', '1,528 (Q2); 2,195 (H1)', '667 (Q1)', 'FY27 target ₹4,000 cr; ₹311 cr won since 30-Sep; L1 on ₹1,191 cr (part of Q1\'s ~₹2,100 cr L1 converted)'],
    ['Smart meters installed (% of 2.24 mn)', '85 (30-Oct)', '77', 'MP complete and in O&M; J&K in Q3, Jharkhand and Tripura in Q4FY27; ~₹200 cr capex left'],
    ['Standalone EBITDA margin (%)', '13.45', '13.9', 'Guide 13-14% kept; 13.77% a year ago (materials and long-lead items dearer; Iran-war supply constraints)'],
    ['Data-centre capex to date (₹ cr)', '658', '628 (Mar-26)', 'Chennai ₹565 cr; ~₹30 cr in H1. Management: about ₹1,000 cr for FY27'],
    ['Chennai IT load leased (MW)', '~0.5 of 5', '~0.6 (Aug)', 'Held back for AI customers needing 5 MW+ pods; ~150 MW "in active discussion"; Noida phase 0 (0.5 MW) let'],
    ['Investments and cash (₹ cr)', '2,349', '2,389 (Mar-26)', 'Debt-free; contract assets (other current assets) ₹2,043 cr vs ₹1,705 cr in March'],
    ['TBCB monetisation', 'Ishanagar paid', '', 'Ishanagar ~₹500 cr invoiced, 90% received from IndiGrid in Q3; Dhule (~₹450 cr) by Mar-27'],
    ['Effective tax rate, consolidated (%)', '20.0', '21.2', 'Standalone 23.2% (14.4% a year ago, after a deferred-tax adjustment)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['P.P. Gupta, Chairman & MD', 'I am happy to share with you that the second quarter was strong on every measure that matters.', 'call'],
  ['Shivani Chandok, President Finance & IR', 'Against 40%, which is INR1,600 crores, we have done more than INR1,700 crores. We are in line to achieve our guidance on the revenue.', 'call'],
  ['Shivani Chandok, President Finance & IR', 'For consolidation, while the inter-company adjustment gets knocked off, these margins get built in, especially as we have accelerated the implementation of smart meters.', 'call'],
  ['Ankit Saraiya, Director & CEO', 'During the ramp phase, as we are growing, we will report contracted capacity, rather than guide the segment.', 'call'],
  ['Ankit Saraiya, Director & CEO', 'The commissioned IT load is about 5 megawatt in Chennai, and today it is around 500 kW is leased out.', 'call'],
  ['P.P. Gupta, Chairman & MD', 'As far as data center is concerned, you can take another INR1,000 crores for this year.', 'call'],
  ['P.P. Gupta, Chairman & MD', 'We are expecting, as the whole year, our estimate is INR150 crores plus-minus on other income.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; other income from the frozen initiation model), new = this build.
const OA = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const NA = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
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
    ...[['Revenue growth (%)', 'revenueGrowth'], ['Capex (₹ cr)', 'capex'], ['Tax rate (%)', 'taxRate']].map(([k, key]) => [k, OA[key].map(r1), NA[key].map(r1)]),
    ['Other income (₹ cr)', FZ.forecast.F.otherIncome.map(Math.round), F.otherIncome.map(Math.round)],
    ['Data-centre revenue (₹ cr)', ['FY27E', 'FY28E', 'FY29E'].map(y => OA.businessLines[y].dc), ['FY27E', 'FY28E', 'FY29E'].map(y => NA.businessLines[y].dc)],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const UP = (V.tp / PX - 1) * 100, rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL';
const chg = i => r1((ne[i] / oe[i] - 1) * 100), sg = v => (v >= 0 ? '+' : '−') + Math.abs(v);
const rep = 19 * pe.metric, upInit = (V.tp / prev.price - 1) * 100, pxChg = pcg(PX, 1016.10);
const out = {
  symbol: 'TECHNOE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Smart-meter SPVs lift the margin to 16%; data centres still waiting. FY27E EPS ${sg(chg(0))}%, target ₹${n0(V.tp)}, ${rating === prev.rating ? rating + ' retained' : 'to ' + rating + ' on a lower price'}`,
  verdict: `A clear beat: revenue ${pcg(act.rev, est.rev)}%, EBITDA ${pcg(act.ebitda, est.ebitda)}% and PAT ${pcg(act.pat, est.pat)}% above our path, mostly on margin earned in the smart-meter subsidiaries. We raise FY27E EPS ${chg(0)}% and FY28E ${chg(1)}% (FY29E ${sg(chg(2))}%), and the target ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}. The stock fell ${Math.abs(pxChg)}% on the day to ₹${PX.toFixed(2)}, so the upside is ${Math.round(UP)}%: ${rating}${rating !== prev.rating ? ` (was ${prev.rating}), only ${r1(UP - 15)} pp above the BUY line` : ''}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${pcg(act.rev, ly.rev)}% YoY) against our ₹${n0(est.rev)} cr, on transmission substations (standalone +31%). H1 ₹1,738 cr (+27%) is 43% of the ₹4,000 cr guide, which management reiterated against its usual 40% in H1.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+63%), margin ${r1(mg(act))}% against our ${r1(mg(est))}%. The standalone margin held at 13.45% (13.77% a year ago, inside the 13-14% guide); the other ₹34 cr is margin in the smart-meter SPVs as installation sped up to 85%. PAT ₹${n0(act.pat)} cr (+52%) against our ₹${n0(est.pat)} cr, with other income down 24% YoY as the treasury is spent.`,
    'Order book ~₹10,100 cr (+5% QoQ); H1 inflow ₹2,195 cr against the ₹4,000 cr target, plus ₹311 cr since and L1 on ₹1,191 cr. Data centres: Chennai still has ~0.5 MW of 5 MW leased; management stopped guiding the segment and points to ~150 MW in discussion, none signed. Only ~₹30 cr of data-centre capex in H1.',
    `What changed: FY27E revenue +2.5% (FY26's H1/H2 split), margin 15.5% (was 14.8%), tax 21.5%; FY28-29E revenue and EBITDA unchanged. ₹300 cr of capex moves from FY27E to FY28E, lifting FY28E other income. The 23x Sep-28E P/E is unchanged; the move to ${rating} comes mainly from the price: at the 30-Sep price the new target would be +${Math.round(upInit)}%, a HOLD.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation argued three things: the EPC business is real and growing, reported profit leans on a treasury that is being spent, and data centres will absorb capital before they earn. Q2 supports the first two. Standalone revenue grew 31% at a 13.45% margin despite dearer equipment, and other income fell 24% YoY. The third is unresolved: Chennai\'s leased load is still ~0.5 MW, as six months ago (capacity is being held for AI customers), management no longer gives a data-centre revenue guide, and the large contracts it describes as close are not signed. We keep FY28-29E data-centre revenue at ₹110 / 210 cr and cut FY27E to ₹25 cr.',
    `The beat is mostly in the consolidated margin, and most of that does not recur. The smart-meter SPVs book a construction margin on installation (₹34 cr in Q2, ₹44 cr in H1); installation ends in Q4FY27, after which they earn the smaller annuity income. We therefore lift FY27E only: EBITDA margin 15.5% (H2 15.0%), revenue ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; H2 +25%), PAT ₹${n0(F.pat[0])} cr. FY28-29E margins stay at 15.0% / 15.2% and revenue at ₹4,720 / 5,381 cr: inflow is tracking the ₹4,000 cr target, not beating it, and FY26 revenue missed management's target.`,
    `Cash: investments and cash were ₹2,349 cr at 30-Sep (₹2,389 cr in March) while contract assets rose ₹338 cr; ~₹450 cr for the Ishanagar transmission project (built with IndiGrid, which pays on commissioning) came in during Q3 and Dhule (~₹450 cr) is due by March. We keep the 5% treasury yield (H1 other income ₹57.6 cr matches our ₹116 cr for the year; management's "₹150 cr plus-minus" is on a basis it did not define). Capex of ₹500 / 900 / 600 cr (was 800 / 600 / 600) leaves more cash in FY28E, so FY28E other income rises to ₹${n0(F.otherIncome[1])} cr (was ₹${n0(FZ.forecast.F.otherIncome[1])} cr).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['Flag: rule on reported EPS (sensitivity)', `19x Sep-28E EPS ₹${r1(pe.metric)} (one-offs left in the history)`, Math.round(rep)],
    ],
    text: `We keep the method and the multiple (23x Sep-28E EPS: Techno's own one-year-forward median since Apr-2021 on EPS before one-offs, 23.4x, less 2.45% for the capital-goods set). Sep-28E EPS is ₹${r1(pe.metric)} (was ₹48.1): FY28E rises on other income, FY29E is little changed. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(UP)}% above the 13-Nov-2026 close of ₹${PX.toFixed(2)}. The stock had rallied 23% into the results, from ₹829.30 on 30-Oct (a low of ₹824.60 on 23-Oct) to ₹1,016.10 on 12-Nov, and fell ${Math.abs(pxChg)}% after them. The ${rating} rests on the price as much as on the beat, and on the one-off adjustment: on reported EPS the rule gives 19x and ₹${n0(rep)} (${sg(Math.round((rep / PX - 1) * 100))}%, a HOLD). The DCF (₹${n0(dcf.value)}) still says the price assumes data centres earn well on capital not yet committed.`,
    scen: [['Bear', SC.bear.tp, '15.5x (pre-2024 regime): awards slip, margin ~13%, data centres half-empty'], ['Base', V.tp, '23x Sep-28E'], ['Bull', SC.bull.tp, '26.5x (post-2024 regime): ₹6,000 cr+ inflow, margin 16%, data centres fill']],
  },
  risks: [
    'Data centres: ₹658 cr deployed and ~₹1,000 cr more planned against ~2 MW billed; no revenue guide; the AI demand management describes is not contracted.',
    'Margin: the consolidated margin above the 13-14% standalone guide comes from smart-meter installation, which ends in Q4FY27; equipment and material costs are elevated.',
    'Order intake: H1 ₹2,195 cr against a ₹4,000 cr target; no new FGD tenders; transmission awards can slip on right-of-way.',
    'Cash and other income: the treasury funds data centres and contract assets (₹2,043 cr), so other income keeps falling; smart-meter dues depend on state discoms.',
    'Upside risks: a large data-centre contract (management promises "a very sweet present"), monetisation of a completed smart-meter SPV this year, faster transmission ordering.',
  ],
  estimates,
  keyFinNote: 'FY25-26 PAT and EPS include ₹45 cr and ₹25 cr (after tax) of late-payment surcharge on old wind-power dues (discontinued operations); forecasts assume no one-offs.',
  asOfNote: `Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results (board meeting 4:00-6:30 pm, after market hours), the investor presentation filed on 13-Nov-2026, the 13-Nov-2026 earnings call (3:30 pm; quotes as in the transcript later posted on the company website), results-day news, and the 13-Nov closing price of ₹${PX.toFixed(2)} (NSE bhavcopy). Order book by vertical uses the company's percentage splits. No pre-results consensus and no post-results broker notes dated by 13-Nov were found.`,
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TECHNOE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}`);
