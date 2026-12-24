// MCX Q2FY27 results update (dated 5-Nov-2026: results were filed after market on 3-Nov-2026, the investor
// presentation on 4-Nov and the earnings call held on 4-Nov-2026 at 16:00 IST, after the close; 5-Nov is the
// first trading day with everything public). Writes data/raw/MCX/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target come from data/models/MCX.json; old ones from history.json (initiation).
// Usage: node src/model.js MCX && node tools/authoring/MCX.update-Q2FY27.js && node src/model.js MCX
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MCX', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MCX.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`MCX model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'MCX Q2FY27 investor presentation, filed with BSE 4-Nov-2026 (consolidated P&L, ADT, participation)', url: 'https://www.mcxindia.com/investor-relations' },
  call: { t: 'MCX Q2FY27 earnings call, 4-Nov-2026 16:00 IST (transcript later filed with BSE)', url: 'https://www.mcxindia.com/investor-relations/shareholder-information#ir-meeting' },
  bt: { t: 'Business Today, 4-Nov-2026 10:19 IST: "MCX shares tumble despite 130% YoY growth in PAT" (Motilal Oswal estimates)', url: 'https://www.businesstoday.in/markets/stocks/story/mcx-shares-tumble-despite-130-yoy-growth-in-pat-heres-why-565564-2026-11-04' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = revenue from operations less operating costs, before other income)', url: 'https://www.screener.in/company/MCX/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation
// assumed volumes near Q1's run-rate and costs of ~Rs205 cr a quarter, assumptions._marginWhy):
// revenue (2,760 - 702) / 3; EBITDA (1,946 - 494) / 3; other income (171 - 50) / 3; depreciation (90 - 21) / 3; tax 21.5%.
const est = { rev: (2760 - 702) / 3, ebitda: (1946 - 494) / 3, oi: (171 - 50) / 3, dep: (90.2 - 21) / 3 };
est.pbt = est.ebitda + est.oi - est.dep; est.pat = est.pbt * (1 - 0.215); est.eps = est.pat / sh;
const act = { rev: 800, ebitda: 611, oi: 52, pbt: 639, pat: 455, eps: 17.83, tax: 28.9 };
const q1 = { rev: 702, ebitda: 494, oi: 50, pbt: 523, pat: 413, eps: 16.21, tax: 21.0 };
const q2fy26 = { rev: 374, ebitda: 242, oi: 27, pbt: 249, pat: 197, eps: 7.74, tax: 20.5 };
const mos = { rev: 800, ebitda: 611 / 0.94, pat: 455 / 0.86 }; // Motilal Oswal: revenue in line, EBITDA 6% and PAT 14% below its estimates
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: mos.rev, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Consensus = Motilal Oswal estimate (revenue "in line")' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: mos.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 80.4, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: mos.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation\'s FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (revenue ₹686 cr, EBITDA ₹484 cr, other income ₹40 cr, depreciation ₹23 cr, tax 21.5%). Consensus = Motilal Oswal\'s estimates as implied by its results-day comments (EBITDA 6% and PAT 14% above actual, margin 80.4%); no poll found. EBITDA on Screener\'s basis (before other income); the company\'s own EBITDA (₹664 cr, 78.0%) includes other income. Tax rate 28.9% (Q1 21.0%, our 21.5%) includes a Q1 catch-up (H1 ~25%).',
  src: [SRC.ppt, SRC.scr, SRC.bt],
};

const ops = {
  // The page labels these two tables "Industry vertical" / "Geography" with QoQ/YoY columns; row names carry the meaning.
  verticals: [['Futures ADT: Bullion (₹42,705 cr)', 11.4, 32.2], ['Futures ADT: Energy (₹14,530 cr)', -4.3, 103.9], ['Futures ADT: Base metals (₹5,574 cr)', -9.3, 143.8], ['Futures ADT: total (₹62,819 cr)', 5.3, 50.6]],
  geos: [['Options premium ADT: Bullion (₹2,955 cr)', 24.6, 211.0], ['Options premium ADT: Energy (₹7,254 cr)', 9.1, 130.8], ['Options premium ADT: total (₹10,291 cr)', 13.3, 151.2], ['Options notional ADT: total (₹12.0 lakh cr)', 21.3, 224.8]],
  kpis: [
    ['Futures ADT (₹ cr)', '62,819', '59,674', '+50.6% YoY; gold + silver 66% of H1 futures turnover'],
    ['Options premium ADT (₹ cr)', '10,291', '9,086', '+151% YoY; energy 70% of premium'],
    ['Options notional ADT (₹ lakh cr)', '12.0', '9.9', '+225% YoY'],
    ['Traded clients, F&O (lakh)', '15.0', '13.7', 'Options 13.0 lakh (11.7); futures 4.0 lakh (4.1)'],
    ['Client share of turnover (%)', '53.3 / 41.6', '51.0 / 39.3', 'Futures / options; prop share stable after RBI bank-guarantee rules'],
    ['Transaction fees (₹ cr, GAM calc.)', '~751', '~652', '64 days x fee rates of ₹4.35 / ₹87.5 per ₹1 lakh'],
    ['Contribution to statutory funds (₹ cr)', '25', '54', 'No Core SGF contribution after SEBI\'s August 2026 circular'],
    ['Core SGF (₹ cr)', '1,472', 'n.a.', 'H1FY26: ₹1,034 cr'],
    ['Electricity futures ADT (₹ cr)', '77', 'n.a.', 'H1 ₹57 cr; ~75% market share'],
    ['Unique client codes (cr)', '5.37', 'n.a.', 'Members 613; >98% share of commodity F&O turnover'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Praveena Rai, MD & CEO', 'I think this gives us the confidence that there is a new baseline with every step of growth that our business is really seeing here now.', 'call'],
  ['Praveena Rai, MD & CEO', 'These are all commodities which have a baseline volatility, and then there are times of increased volatility. So, I think these 2 will both play a role in terms of what exactly to expect.', 'call'],
  ['MCX management', 'In August 2026, SEBI has come out with a circular where they have rationalized the calculation of SGF ... that has been brought down from 10 to 5, and that has resulted in a significant ... reduction in the requirement of SGF.', 'call'],
  ['Chandresh Shah, CFO', 'At least for a few quarters, we don\'t foresee any further impact coming on this. But we do keep reviewing it every quarter and every year.', 'call'],
  ['MCX management', 'The sharp increase that you see in product license cost is mainly -- it is linked to our turnover ... the product license fee for crude pricing that we are using from CME.', 'call'],
  ['Chandresh Shah, CFO', 'I think going forward, we would be seeing the rate closer to 25%, effective tax rate.', 'call'],
  ['Praveena Rai, MD & CEO', 'We are certainly taking competition seriously. And not much headway has been made till now in terms of the competition for us to lose share.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A0 = require(path.join(RD, 'assumptions.json')).revenueBuild;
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
    ['Futures ADT (₹ \'000 cr)', [58.0, 62.64, 67.65], A0.futuresAdt.map(v => v / 1000)],
    ['Options premium ADT (₹ \'000 cr)', [8.7, 9.918, 11.307], A0.premiumAdt.map(v => v / 1000)],
    ['Effective tax rate (%)', [21.5, 21.5, 21.5], F.tax.map((t, i) => r1(t / F.pbt[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const chg = i => Math.round((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'MCX', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes held up and SEBI cut the SGF bill: EPS up 8-9%, but the price already discounts more. SELL retained',
  verdict: `A clear beat on our numbers (PAT +16% vs our path), a miss on the street's. We raise FY27-29E EPS by ${chg(0)}% / ${chg(1)}% / ${chg(2)}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+114% YoY, +14% QoQ), 17% above our path: futures ADT ₹62,819 cr (+5% QoQ) and options premium ADT ₹10,291 cr (+13% QoQ) did not fade after Q4FY26's bullion spike, as we had assumed. Fee rates were unchanged.`,
    `EBITDA margin 76.4% (Q1 70.4%), a record: SEBI's August 2026 SGF circular removed the Core SGF contribution (statutory funds ₹25 cr vs ₹54 cr in Q1). CME crude licence fees (+10% QoQ) and IT (+25%) rose with volumes. PAT ₹${n0(act.pat)} cr (+130% YoY) was held back by a 28.9% tax rate (Q1 catch-up; ~25% from here).`,
    'Against Motilal Oswal (PAT ~14% below its estimate, margin 80.4% expected) the quarter was a miss and the stock fell 5% on 4-Nov; it recovered to ₹3,366 on 5-Nov, ~2% above the 30-Sep initiation price.',
    `What changed: FY27E volumes up (futures ₹60,600 cr, premium ₹9,850 cr a day), margin up 200-300 bp on the SGF change, tax up to 25%. The 23.5x Sep-28E P/E is unchanged: the stock trades at ${r1(M.price.last / pe.metric)}x the same EPS.`,
  ],
  results, ops, quotes,
  view: [
    'We were wrong on volumes. The initiation assumed futures and options volumes would settle below Q1 after the Q4FY26 bullion spike; instead both rose in Q2, and management talks of "a new baseline" as participation broadens (15 lakh traded clients, +10% QoQ). We now assume H2 near Q2 (futures ₹60,000 cr and premium ₹10,000 cr a day), giving FY27E revenue of ₹3,039 cr (+32%), and keep +8% futures and +14% premium growth a year in FY28-29E on the higher base.',
    'The SGF change is real but partly temporary. SEBI\'s August 2026 circular (Z-score stress multiple cut from 10 to 5) means MCX\'s ₹1,472 cr Core SGF is sufficient "for a few quarters" (CFO); contributions restart as open interest grows. We raise FY27E margin to 73.5% (from 70.5%) and FY28-29E to 72.5% / 73.0%, still below Q2\'s 76.4% because licence and IT costs rise with volumes and SGF top-ups return. Tax goes to 25% (MCXCCL now provides tax).',
    `Net: EPS +${chg(0)}% / +${chg(1)}% / +${chg(2)}% for FY27-29E. Our case was never that MCX is a weak business: it is a near-monopoly earning >70% margins. It is that the price (${r1(M.price.last / F.eps[0])}x FY27E EPS after a 79% one-year rise) capitalises peak bullion volatility. The quarter raised earnings, not the multiple we think durable for an exchange whose volumes track commodity volatility and face NSE/BSE competition.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA; own net cash only`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (23.5x Sep-28E EPS, derived at initiation from MCX's own forward-P/E median times the five-year move in capital-market peers' multiples); five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 5-Nov-2026 close of ₹${n0(M.price.last)}. The cross-checks (EV/EBITDA ₹${n0(ev.value)}, DCF ₹${n0(dcf.value)}) bracket the target; even the bull case (₹${n0(SC.bull.tp)}) is barely above the price.`,
    scen: [['Bear', SC.bear.tp, '16x: volatility fades, NSE/BSE gain share, SGF contributions return'], ['Base', V.tp, '23.5x Sep-28E'], ['Bull', SC.bull.tp, '35.5x: FPI/institutional entry, options scale, margin ~75%']],
  },
  risks: [
    'Upside risk to our SELL: bullion and energy volatility stays high for longer, keeping volumes at the "new baseline" or above.',
    'FPI access to non-cash-settled commodities (approved by SEBI board on 24-Sep-2026) and new index/metal options could add a structural leg of volume.',
    'SGF: contributions stay near zero for longer than "a few quarters", holding margins near 76%.',
    'Downside (supports our view): volatility mean-reverts; competition from NSE/BSE in energy and bullion; SEBI curbs on retail options.',
    'Regulatory fee or transaction-charge changes; technology outages during volatile sessions.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 3-Nov-2026 results, the 4-Nov investor presentation and earnings call, results-day news, and the 5-Nov closing price (Screener.in). No post-results broker targets were found dated by 5-Nov-2026.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MCX Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}`);
