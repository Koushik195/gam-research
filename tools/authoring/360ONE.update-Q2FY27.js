// 360 ONE WAM Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026 results and call).
// Writes data/raw/360ONE/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/360ONE.json; old estimates from history.json (initiation). The company reports on a net
// (deck) basis; the model forecasts that basis through assumptions.bridge and converts it to Screener's gross lines.
// Usage: node src/model.js 360ONE && node tools/authoring/360ONE.update-Q2FY27.js && node src/model.js 360ONE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', '360ONE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', '360ONE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`360ONE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 16-Oct-2026). The call was held on 15-Oct-2026 at 17:30 IST (transcript later filed with BSE/NSE).
const SRC = {
  pr: { t: '360 ONE WAM Q2FY27 results update and investor presentation, filed with BSE/NSE 15-Oct-2026 (16:22 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=35750efd-7f60-4538-9db8-73989fff9482.pdf' },
  call: { t: '360 ONE WAM Q2FY27 earnings call, 15-Oct-2026 17:30 IST (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8f2076b5-bfcf-41d6-a215-abae55aacba1.pdf' },
  news: { t: 'Accord Fintech via InvestmentGuruIndia, 16-Oct-2026 13:12 IST (consolidated net profit ₹300.11 cr, share price)', url: 'https://investmentguruindia.com/newsdetail/360-one-wam-rises-despite-reporting-5-fall-in-q2-consolidated-net-profit490856' },
  scr: { t: 'Screener.in quarterly results (consolidated, gross basis) and price series', url: 'https://www.screener.in/company/360ONE/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's quarterly path (assumptions.bridge._why, 30-Sep-2026): average ARR AUM
// ~₹3.52 lakh cr x 0.67% fee rate ex-carry / 4; carry ₹240 cr / 4; TBR = (FY27E ₹840 cr - Q1 ₹208 cr) / 3; other income =
// (FY27E ₹170 cr - Q1 ₹47 cr) / 3; costs at the FY27E cost-to-income of 50.3% of total revenue; tax 24%; 40.62 cr shares.
const est = { arrEx: 352000 * 0.0067 / 4, carry: 240 / 4, tbr: (840 - 208) / 3, oi: (170 - 47) / 3 };
est.arr = est.arrEx + est.carry; est.revOps = est.arr + est.tbr; est.tot = est.revOps + est.oi; est.costs = est.tot * 0.503;
est.opPbt = est.revOps - est.costs; est.pbt = est.tot - est.costs; est.pat = est.pbt * 0.76; est.eps = est.pat / 40.62;
// Actuals: company results update (net basis; PAT here = Screener's consolidated net profit ₹300 cr; the company's headline
// ₹302 cr includes OCI). Q2FY26 and Q1FY27 from the same release; EPS from Screener.
const act = { revOps: 896, arr: 706, tbr: 190, oi: -44, tot: 853, costs: 462, opPbt: 434, pbt: 391, pat: 300, eps: 7.36, gross: 1144, arrAum: 353382, flows: 12482 };
const q1 = { revOps: 822, arr: 614, tbr: 208, oi: 47, tot: 870, costs: 446, opPbt: 376, pbt: 424, pat: 331, eps: 8.13, gross: 1223, arrAum: 342035, flows: 10815 };
const yo = { revOps: 763, arr: 554, tbr: 209, oi: 51, tot: 813, costs: 400, opPbt: 363, pbt: 413, pat: 315, eps: 7.79, gross: 1098, arrAum: 353382 / 1.197 };
const cti = o => o.costs / o.revOps * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'ARR revenue (₹ cr)', a: act.arr, e: est.arr, c: null, y: yo.arr, q: q1.arr, f: 'n0', note: 'Incl. carry ~₹94 cr (Q1 ~₹55 cr)' },
    { k: 'Transactional & brokerage (₹ cr)', a: act.tbr, e: est.tbr, c: null, y: yo.tbr, q: q1.tbr, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.revOps, e: est.revOps, c: null, y: yo.revOps, q: q1.revOps, f: 'n0' },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yo.oi, q: q1.oi, f: 'n0' },
    { k: 'Total revenue, net (₹ cr)', a: act.tot, e: est.tot, c: null, y: yo.tot, q: q1.tot, f: 'n0' },
    { k: 'Operating PBT (₹ cr)', a: act.opPbt, e: est.opPbt, c: null, y: yo.opPbt, q: q1.opPbt, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yo.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
    { k: 'Revenue, gross (Screener, ₹ cr)', a: act.gross, e: null, c: null, y: yo.gross, q: q1.gross, f: 'n0' },
    { k: 'ARR AUM, closing (₹ cr)', a: act.arrAum, e: null, c: null, y: yo.arrAum, q: q1.arrAum, f: 'n0' },
  ],
  note: `Company (net) basis: revenue is net of the lending book's finance cost. GAM est. = the quarterly path implied by the initiation (average ARR AUM ~₹3.52 lakh cr at 0.67% ex-carry, carry ₹60 cr, TBR ₹211 cr, other income ₹41 cr, cost-to-income 50.3% of total revenue, tax 24%). Costs ₹${act.costs} cr vs our ₹${n0(est.costs)} cr; cost-to-operating income ${r1(cti(act))}% (Q1 ${r1(cti(q1))}%). PAT is consolidated net profit (company headline ₹302 cr incl. OCI). No pre-results consensus found on a free source.`,
  src: [SRC.pr, SRC.call, SRC.scr, SRC.news],
};

// Operating metrics. The page's two small tables are labelled for IT services ("Industry vertical", "Geography", "CC"):
// here the left table is business-line ARR AUM growth and the right one revenue lines, reported growth (not CC).
const ops = {
  verticals: [['ARR AUM: Wealth (₹2,52,627 cr)', 4.4, 24.3], ['ARR AUM: Asset mgmt (₹1,00,754 cr)', 0.6, 9.4], ['ARR AUM: total (₹3,53,382 cr)', 3.3, 19.7], ['AIF AUM (₹58,139 cr)', null, 27.9], ['Total AUM (₹8,99,481 cr)', null, 31.0]],
  geos: [['ARR revenue: Wealth (₹503 cr)', r1((503 / 406 - 1) * 100), 40.5], ['ARR revenue: Asset (₹203 cr)', r1((203 / 208 - 1) * 100), null], ['Transactional & brokerage (₹190 cr)', -8.7, -9.1], ['Operating PBT: Wealth (₹326 cr)', r1((326 / 260 - 1) * 100), 30.2], ['Operating PBT: Asset (₹108 cr)', r1((108 / 116 - 1) * 100), null], ['Employee cost (₹342 cr)', null, 19.9]],
  kpis: [
    ['ARR net flows (₹ cr)', '12,482', '10,815', 'Wealth ₹10,990 cr; Asset ₹1,492 cr (Q1 -₹2,564 cr after SMA redemptions)'],
    ['ARR retention, total (bps)', '79', '74', 'Ex-carry 67 bps, stable (management)'],
    ['ARR retention: Wealth / Asset (bps)', '79 / 79', '71 / 83', 'Wealth up on third-party carry; Asset down on a one-off admin fee accrual'],
    ['Carry income (₹ cr, GAM est.)', '~94', '~55', '~₹60 cr third-party funds (call) + ₹34 cr own alternates (deck)'],
    ['Cost to operating income (%)', r1(cti(act)).toFixed(1), r1(cti(q1)).toFixed(1), 'Incl. ~₹9 cr one-off restructuring in employee cost'],
    ['Other income (₹ cr)', '(44)', '47', 'MTM on treasury; NSE fair-value change ~₹110-120 cr (call)'],
    ['Return on tangible equity (%)', '16.9', '', 'Tangible net worth ₹7,268 cr'],
    ['Clients with >₹10 cr AUM', '4,100+', '', '95% of ex-custody wealth AUM'],
    ['Interim dividend (₹/share)', '7.50', '6.00', 'Second interim for FY27'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Sanjay Wadhwa, CFO', 'Other income was negative 44 crores this quarter, primarily on account of mark-to-market impact on our treasury investments.', 'call'],
  ['Karan Bhagat, Founder, MD & CEO', 'So, it\'s largely NSE. So, fair value change on account of NSE is close to about 110 - 120 crores, which is largely invested through our funds.', 'call'],
  ['Sanjay Wadhwa, CFO', 'Excluding carry income, the ARR retentions remained stable at 67 basis points. During Q2, carried interest from third-party funds contributed approximately 60 crores.', 'call'],
  ['Sanjay Wadhwa, CFO', 'We are well on course to achieve that 100 - 150 basis points of improvement over the last year.', 'call'],
  ['Karan Bhagat, Founder, MD & CEO', 'TBR is still in that ZIP code of around about 200 - 225 crores ... it is going to happen in a more late-single digits to early double digits way.', 'call'],
  ['Karan Bhagat, Founder, MD & CEO', 'If we can double our profits over the next 3.5 years and, honestly, don\'t see any need to raise capital. We can ensure that we hit the 20% number.', 'call'],
  ['Karan Bhagat, Founder, MD & CEO', 'Maximum our cost to income ratio might go up by 100 - 150 - 200 basis points, but it\'s not going to be dramatically different.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json + the initiation's bridge, below), new = this build.
const OLDB = { avg: 1.222, g: [1.222, 1.2, 1.19], ret: [0.67, 0.66, 0.65], carry: [240, 260, 280], tbr: [840, 930, 1030], oi: [170, 180, 190], cti: [50.3, 49.3, 48.5] };
const bridge = b => { let avg = AS.bridge.baseFy26.avgArrAum; return b.g.map((g, i) => { avg *= g; const rev = avg * b.ret[i] / 100 + b.carry[i] + b.tbr[i], tot = rev + b.oi[i]; return { rev, pbt: tot * (1 - b.cti[i] / 100) }; }); };
const NB = AS.bridge, oldB = bridge(OLDB), newB = bridge({ g: NB.avgArrGrowthPct.map(g => 1 + g / 100), ret: NB.retExCarryPct, carry: NB.carry, tbr: NB.tbr, oi: NB.otherIncome, cti: NB.costIncomePct });
if (newB.some((b, i) => Math.abs(b.pbt - F.pbt[i]) > 2)) throw new Error(`bridge PBT ${newB.map(b => n0(b.pbt))} vs model ${F.pbt.map(n0)}`);
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue, gross (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Revenue from ops, net (₹ cr)', old: oldB.map(b => b.rev), neu: newB.map(b => b.rev), f: 'n0' },
    { k: 'PBT (₹ cr)', old: oldB.map(b => b.pbt), neu: F.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Avg ARR AUM growth (%)', [22.2, 20, 19], NB.avgArrGrowthPct],
    ['ARR fee rate ex-carry (bps)', OLDB.ret.map(v => v * 100), NB.retExCarryPct.map(v => v * 100)],
    ['Carry (₹ cr)', OLDB.carry, NB.carry],
    ['Transactional & brokerage (₹ cr)', OLDB.tbr, NB.tbr],
    ['Other income, net basis (₹ cr)', OLDB.oi, NB.otherIncome],
    ['Cost-to-income (%)', OLDB.cti, NB.costIncomePct],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), pb = V.blend.methods.find(m => m.key === 'pb'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chgEps = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: '360ONE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Core beat, treasury miss: wealth flows and fees strong, an NSE mark-down hits profit. Estimates cut, BUY retained',
  verdict: `Operating PBT beat our path by ${Math.round((act.opPbt / est.opPbt - 1) * 100)}%, but negative other income left PAT ${Math.round((1 - act.pat / est.pat) * 100)}% below it. We cut FY27E EPS by ${Math.abs(chgEps(0))}% and FY28-29E by ${Math.min(Math.abs(chgEps(1)), Math.abs(chgEps(2)))}-${Math.max(Math.abs(chgEps(1)), Math.abs(chgEps(2)))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue from operations ₹${act.revOps} cr (+17.5% YoY, +9.0% QoQ), ${Math.round((act.revOps / est.revOps - 1) * 100)}% above our path: ARR revenue ₹${act.arr} cr (+27.5% YoY) on ~₹94 cr of carry (incl. ~₹60 cr from third-party funds) and wealth retention up to 79 bps; transactional income soft at ₹${act.tbr} cr (-9% YoY).`,
    `Other income was -₹44 cr (our path +₹41 cr): a mark-to-market loss on treasury holdings, largely the NSE stake held through its funds after listing. PBT ₹${act.pbt} cr and PAT ₹${act.pat} cr (-5% YoY) were ${Math.round((1 - act.pat / est.pat) * 100)}% below our ₹${n0(est.pat)} cr; operating PBT ₹${act.opPbt} cr grew 19.7% YoY.`,
    `Flows were the best part: ARR net flows ₹12,482 cr (Q1 ₹10,815 cr), wealth ₹10,990 cr, asset management back to +₹1,492 cr. ARR AUM ₹3.53 lakh cr (+19.7% YoY), a little below our path as markets fell. Cost to operating income 51.5% (Q1 54.3%).`,
    `What changed: lower other income and TBR for FY27E, a higher cost base (new senior hires; management allows up to 100-200 bps of cost-to-income for build-outs), partly offset by a firmer fee rate. FY27E PAT ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr); the 34.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis that 360 ONE\'s franchise is gaining share in UHNI wealth: ARR flows of ₹12,482 cr were above the run-rate needed for the 12-15% guidance (Q2 alone ~3.7% of opening ARR AUM), wealth ARR AUM grew 24% YoY and the fee rate held (67 bps ex-carry). Half the wealth flows came from deeper wallet share with existing clients, a new high, and the asset business returned to net inflows after Q1\'s SMA redemption.',
    'The miss is in the two lines we called volatile: treasury and transactional income. Other income swung from +₹47 cr to -₹44 cr on the NSE fair-value change (~₹110-120 cr, call) and TBR is now, in management\'s words, a ~₹200-225 cr a quarter brokerage line growing in high single digits. We cut FY27E other income to ₹75 cr (from ₹170 cr) and TBR to ₹810 / 900 / 1,000 cr for FY27-29E (from 840 / 930 / 1,030). Carry was strong in Q2, but part of it is NSE-linked and the P1A fund (₹3,000-3,500 cr, NSE and CIBIL) will be returned over 6-18 months: we keep FY27E carry at ₹230 cr (H1 ~₹149 cr).',
    'Costs: total costs of ₹462 cr (+15.5% YoY) were above our path, and new senior hires (Ashish Agarwal from Jefferies and two others) and the capital-markets build will keep employee cost growth high. We raise FY27-29E cost-to-income by 50-230 bp. Net effect: FY27E EPS -8%, FY28-29E -2 to -3%. The UBS warrants (~₹1,600 cr expected around February) remain outside our share count and book, as at initiation.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['P/B (cross-check)', `${pb.mult}x Sep-28E book ₹${Math.round(pb.metric)}`, Math.round(pb.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; loan book as working capital`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiples (34.5x P/E on Sep-28E EPS, derived at initiation from 360 ONE's own forward-P/E history and the broking-and-wealth set's re-rating; bull 41.5x, bear 26.5x): the quarter changes earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 16-Oct-2026 close of ₹${n0(M.price.last)}. The stock traded at ~₹1,072 before the results and opened higher on 16-Oct.`,
    scen: [['Bear', SC.bear.tp, '26.5x; markets fall, retention slips on the advisory mix, revenue growth 4 pts lower'], ['Base', V.tp, '34.5x Sep-28E'], ['Bull', SC.bull.tp, '41.5x; flows at the top of guidance, UBS referrals, carry and broking surprise']],
  },
  risks: [
    'Markets: ARR AUM, carry and treasury marks all move with equities; Q2 showed how other income can swing by ~₹90 cr in a quarter.',
    'Fee rate: the shift to advisory mandates (20-40 bps) and large mandates could cut retention below 65 bps ex-carry.',
    'Costs: senior hires and the capital-markets build run ahead of revenue (management: up to 100-200 bps on cost-to-income).',
    'Carry and AUM outflows as mature funds (P1A, ₹3,000-3,500 cr) return capital; carry reversals if NSE falls.',
    'Competition for UHNI clients and relationship managers; regulation of distribution fees, AIFs and PMS.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results update, investor presentation and earnings call, results-day news, and the 16-Oct closing price (Screener.in). No post-results broker targets were collected.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`360ONE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est opPBT ${Math.round(est.opPbt)} vs ${act.opPbt}; EPS chg ${[0, 1, 2].map(chgEps)}`);
