// Embassy Developments Q2FY27 results update (dated 4-Nov-2026: results and investor update filed Tue 3-Nov-2026 after
// market (20:31 IST); earnings call Wed 4-Nov-2026 11:00 IST). Writes data/raw/EMBDL/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target come from data/models/EMBDL.json; the old estimates are the initiation's
// (history.json). Modelled on TCS.update-Q2FY27.js and LODHA.update-Q2FY27.js.
// Usage: node src/model.js EMBDL && node tools/authoring/EMBDL.update-Q2FY27.js && node src/model.js EMBDL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EMBDL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EMBDL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`EMBDL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const br = v => (v < 0 ? `(${n0(-v)})` : n0(v));

// Sources (all public by the close on 4-Nov-2026).
const SRC = {
  ppt: { t: 'Embassy Developments, Investor Presentation Q2FY27 (BSE/NSE filing, 3-Nov-2026, 20:31 IST), incl. MD\'s letter and P&L, balance-sheet and project-surplus tables', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=03b0ac2c-ce82-4b71-aaf7-2bc260dda21d.pdf' },
  call: { t: 'Embassy Developments Q2FY27 earnings call, 4-Nov-2026 11:00 IST (audio recording posted on embassyindia.com the same day)', url: 'https://embassyindia.com/wp-content/uploads/2026/11/Embassy-Development-Limited-Q2FY27-Earnings-Call-Audio.mp3' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/EMBDL/consolidated/' },
};

// GAM's implied Q2 estimate. The initiation forecast FY27E revenue ₹1,275 cr, EBITDA -₹361 cr and PAT -₹800 cr, with no
// handover schedule by quarter (the company does not give one). Our path = FY27E less Q1 actual (revenue ₹217 cr, EBITDA
// -₹131 cr, PAT -₹234 cr), spread evenly over Q2-Q4. Pre-sales and collections paths = FY27 guidance (₹8,000 cr incl.
// ₹2,000 cr DM; ₹3,000 cr) less Q1 (₹868 cr; ₹496 cr), spread evenly.
const q1 = { rev: 217, ebitda: -131, pat: -234, eps: -1.68, pre: 868, coll: 496 };
const est = { rev: (init.estimates.sales[0] - q1.rev) / 3, ebitda: (init.estimates.ebitda[0] - q1.ebitda) / 3, pat: (init.estimates.pat[0] - q1.pat) / 3, pre: (8000 - q1.pre) / 3, coll: (3000 - q1.coll) / 3 };
est.eps = est.pat / sh;
const act = { rev: 292, ebitda: -150, pat: -271, eps: -1.95, pre: 3225, coll: 546 };
const ly = { rev: 494, ebitda: -51, pat: -153, eps: -1.11, pre: 409, coll: 359 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0', note: 'Booked only on handover' },
    { k: 'EBITDA (₹ cr; chg in brackets = wider loss)', a: act.ebitda, e: null, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0', note: 'Before other income; company figure incl. other income -₹131 cr' },
    { k: 'PAT (₹ cr; chg in brackets = wider loss)', a: act.pat, e: null, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹; chg in brackets = wider loss)', a: act.eps, e: null, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
    { k: 'Pre-sales (₹ cr)', a: act.pre, e: est.pre, c: null, y: ly.pre, q: q1.pre, f: 'n0', note: 'Incl. ₹758 cr of Terazza (DM project); GAM est. = guidance path' },
    { k: 'Collections (₹ cr)', a: act.coll, e: est.coll, c: null, y: ly.coll, q: q1.coll, f: 'n0', note: 'GAM est. = guidance path' },
  ],
  note: `GAM est. = the quarter implied by the initiation: FY27E (revenue ₹1,275 cr, EBITDA -₹361 cr, PAT -₹800 cr) less Q1FY27 actual, spread evenly over Q2-Q4 (no handover schedule is disclosed); pre-sales and collections = FY27 guidance (₹8,000 cr, ₹3,000 cr) less Q1, spread evenly. Loss rows: our path was EBITDA -₹${n0(-est.ebitda)} cr, PAT -₹${n0(-est.pat)} cr and EPS -₹${(-est.eps).toFixed(2)} (138.85 cr shares); the actual loss is ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% / ${Math.round((act.pat / est.pat - 1) * 100)}% wider, a miss (loss rows carry no beat/miss tag, as the page reads a larger number as a beat). No broker covers the stock: no consensus.`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [['Pre-sales (₹3,225 cr)', 271.5, 688.5], ['Collections (₹546 cr)', 10.1, 52.1], ['Area sold (1.43 msf)', 195.0, 250.9], ['Revenue (₹292 cr)', 34.6, -40.9], ['Project spend (₹461 cr)', 67.0, null]],
  geos: [['H1 pre-sales (₹4,093 cr)', null, 574], ['H1 collections (₹1,041 cr)', null, 53], ['Gross institutional debt (₹5,240 cr)', 14.8, null], ['Net institutional debt (₹3,982 cr)', 18.4, null]],
  kpis: [
    ['Tables above', 'Q2 lines', 'H1 and balance sheet', 'Left: Q2 with QoQ / YoY growth (%); right: H1 YoY and 30-Sep balance-sheet lines vs 30-Jun'],
    ['Launches (GDV ₹ cr)', '8,397 (3 projects)', '0', 'Riverine ₹3,155 cr and South Reserve ₹1,957 cr (Bengaluru), Terazza ₹3,285 cr (Juhu, DM); pre-launch estimate was ₹7,500 cr. ₹11,900 cr left for H2, Q4-weighted'],
    ['Launch sales', 'Origins ₹1,813 cr in two weeks', 'n.a.', '93% of expressions of interest converted; Terazza ₹758 cr incl. one ₹711 cr residence; Citadel (Worli) >₹1,300 cr in six months'],
    ['Collections / spend', 'Spend 84% of collections', 'Q1 56%; H1 71%', 'H1 collections ₹1,041 cr = 35% of the ₹3,000 cr guidance; H1 operating cash flow -₹94 cr'],
    ['Net debt / equity (x)', '0.42', 'n.a.', 'Net institutional debt ₹3,982 cr (₹3,363 cr at 30-Jun); cash ₹1,258 cr; equity ₹9,465 cr; shareholder debt ₹1,103 cr before the Oct repayment'],
    ['Project surplus (₹ cr)', '30,149', '30,294', 'Mgmt estimate: sold receivables ₹8,290 cr + unsold stock less pending cost, incl. DM fees; own projects ₹29,515 cr (~53% margin)'],
    ['Warrants', '3.26 cr shares at ₹111.51', 'Allotted Oct-2026', '₹363 cr received in full, used to repay promoter-group debt; Blackstone ₹700 cr not to be converted at today\'s price'],
    ['FY27 guidance', 'Unchanged', '', 'Launches ₹19,400 cr GDV; pre-sales ₹8,000 cr (own ₹6,000 cr + DM ₹2,000 cr); collections ₹3,000 cr; operating cash surplus by March'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Aditya Virwani, MD (investor update)', 'Q2 FY27 was the strongest quarter in Embassy Developments\' history.', 'ppt'],
  ['Aditya Virwani, MD (call), on collections', 'Most of what we have sold has been launched in the last 12 months. So those projects are at foundation stage.', 'call'],
  ['Aditya Virwani, MD (call), on debt', 'Once collection starts exceeding the CAPEX spends and the overall spends of the company is when you will see debt come down and we predict that is going to be somewhere this time next year.', 'call'],
  ['Rajesh Kaimal, CFO (call)', 'By March, we will have a positive operating cash flow.', 'call'],
  ['Aditya Virwani, MD (call), on Blackstone\'s ₹700 cr', 'For us to convert that debt today at this price makes zero sense.', 'call'],
  ['Aditya Virwani, MD (call), on losses', 'We are early on in the cycle and that is just something that we have to live with.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).segments[0];
const segGross = () => { let r = A.base; return A.growth.map((g, i) => { r *= 1 + g / 100; return r * A.marginPct[i] / 100; }); };
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Handover gross profit (₹ cr)', old: [1150 * 0.12, 1897.5 * 0.28, 2694.5 * 0.32], neu: F.seg ? segGross() : [60, 475, 809.5], f: 'n0' },
    { k: 'EBITDA (₹ cr; chg across zero not meaningful)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'PAT (₹ cr; chg in brackets = wider loss)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹; chg in brackets = wider loss)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Handover revenue (₹ hundred cr)', [11.5, 19, 27], [10, 19, 27]],
    ['Gross margin on handovers (%)', [12, 28, 32], [6, 25, 30]],
    ['Interest (₹ cr)', [480, 440, 400], [510, 470, 420]],
    ['Other income (₹ cr)', [95, 90, 90], [80, 90, 90]],
  ],
};

const P = V.blend.methods.find(m => m.key === 'pb');
const parts = (V.sotp || {}).parts || [];
const up = Math.round(V.upside);
const val = n => { const p = parts.find(x => x.name.startsWith(n)); return p ? Math.round(p.value) : null; };
const navBase = 6122;
const out = {
  symbol: 'EMBDL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record pre-sales, losses wider; NAV intact. BUY (from HOLD) on the price, target ₹' + n0(V.tp),
  verdict: `A split quarter: pre-sales of ₹3,225 cr were 36% above the guidance path, but handovers and margins missed and the loss (₹${n0(-act.pat)} cr) was wider than our ₹${n0(-est.pat)} cr. Our NAV is little changed and the target eases to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after an 11% fall since initiation the target is ${up}% above the ₹${M.price.last} close, so the rating moves to BUY, by a narrow margin.`,
  takeaways: [
    `P&L miss: revenue ₹${act.rev} cr (-41% YoY), EBITDA -₹${-act.ebitda} cr, PAT -₹${-act.pat} cr against our path of ₹${n0(est.rev)} cr / -₹${n0(-est.ebitda)} cr / -₹${n0(-est.pat)} cr. Handovers earned almost no gross margin (H1 ~2%), as the fair-valued Indiabulls stock leaves little profit to book.`,
    'Record sales: pre-sales ₹3,225 cr (8x YoY; H1 ₹4,093 cr = 51% of the ₹8,000 cr guidance), led by Embassy Origins (₹1,813 cr in two weeks) and Terazza, Juhu (₹758 cr, incl. a single ₹711 cr home). Launched GDV ₹8,397 cr against a ₹7,500 cr pre-launch estimate.',
    'Cash lags: collections ₹546 cr (H1 ₹1,041 cr, 35% of the ₹3,000 cr target), H1 operating cash flow -₹94 cr; net institutional debt rose to ₹3,982 cr (0.42x equity). Management expects debt to fall only from about Q2-Q3 FY28.',
    `What changed: FY27-29E revenue and margins lower, losses wider (FY27E PAT -₹${n0(-F.pat[0])} cr, was -₹${n0(-old.pat[0])} cr). NAV moves to the 30-Sep surplus and debt; the promoter warrants (₹363 cr) repaid debt and added 3.26 cr shares. Method and 1.40x P/NAV unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms both halves of the case we set out at initiation. The demand half is stronger than we thought: three launches sold ₹2,571 cr in weeks at prices above plan, and H1 pre-sales are close to all of FY26. The accounting half is weaker: revenue comes only at handover, the merged Indiabulls stock was marked up to fair value, so handovers carry almost no profit, and the overheads and 14% debt of a business selling ₹8,000 cr a year sit on revenue of about ₹1,100 cr.',
    `We cut FY27E handover revenue to ₹1,000 cr (H2 needs about ₹545 cr from Golf City, Paradiso and One 09) and the gross margin to 6% / 25% / 30% for FY27-29E (was 12% / 28% / 32%): Park Panvel, also fair-valued, now hands over its first towers from June 2027 alongside Embassy Edge and East Avenue (FY28). Interest is ₹20-30 cr a year higher on the rising debt. FY27E loss widens to ₹${n0(-F.pat[0])} cr; we see no profit before FY30E.`,
    'Value is not in the P&L. The company\'s own project surplus is ₹30,149 cr (₹30,294 cr at 30-Jun): Origins moved from the pipeline into launched projects, and launched surplus rose ₹279 cr after a quarter of collections. Against that, net institutional debt rose ₹619 cr. Collections are the test: H2 must bring in about ₹1,960 cr, nearly twice H1, as FY26 launches reach slab-linked milestones.',
  ],
  valuation: {
    rows: [
      ['NAV (primary)', `Project surplus after selling cost and tax, discounted at 13.5%, less net debt ₹3,982 cr and Blackstone ₹740 cr: ₹${n0(navBase)} cr; x 1.40 P/NAV; 142.32 cr shares`, V.tp],
      ['P/B (cross-check)', `${P.mult}x Sep-28E book ₹${r1(P.metric)} a share`, Math.round(P.value)],
    ],
    text: `We keep the method (NAV x the stock's own 1.40x median price-to-NAV, adjusted for the realty sector's move) and update the inputs to 30-Sep-2026: the company's project-surplus table, net debt and shareholder debt, rolled forward one quarter, and 142.32 cr shares after the warrant allotment. NAV is ₹${n0(navBase)} cr (was ₹6,031 cr): higher launched surplus and the debt repaid from warrants offset ₹619 cr more net debt. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 4-Nov-2026 close of ₹${M.price.last}; the stock closed ₹53.26 on results day and fell 2.3% after the call. The upside clears the 15% BUY threshold by less than half a point: a ₹1 lower target would make it a HOLD.`,
    scen: [['Bear', SC.bear.tp, 'Prices 10% below plan with costs unchanged, no premium to NAV (1.0x)'], ['Base', V.tp, `1.40x NAV of ₹${n0(navBase)} cr`], ['Bull', SC.bull.tp, 'Selling cost 5.3% of sales value, 12% discount rate after refinancing, 1.55x NAV']],
  },
  risks: [
    'Collections: H1 ₹1,041 cr leaves about ₹1,960 cr for H2 to meet the ₹3,000 cr guidance; a shortfall keeps debt rising past FY28.',
    'Debt and cost of funds: net institutional debt ₹3,982 cr at about 14%, Blackstone ₹700 cr accruing at 18%; refinancing is planned for March-April 2027.',
    'Losses and goodwill: reported losses continue to FY29E on our numbers; ₹2,516 cr of goodwill is tested for impairment every six months.',
    'Legal: the Canara Bank matter (Supreme Court, hearing 19-Nov-2026) and the KIADB land resumption (High Court stay) touch ₹3,100 cr of our launched surplus.',
    'Leadership: CEO Sachin Shah steps down on 31-Dec-2026; Aditya Virwani becomes MD & CEO. Launch execution in H2 (₹11,900 cr, Q4-weighted) rests on approvals such as Sky Terraces (GBA).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the Q2FY27 results and investor update filed on 3-Nov-2026, the 4-Nov-2026 earnings call (11:00 IST; audio posted the same day) and the 4-Nov closing price (Screener.in daily series). The project-surplus figures are management estimates.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`EMBDL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}; NAV parts ${parts.length}`);
