// Cupid Q2FY27 results update (dated 12-Nov-2026, the trading day after the 11-Nov-2026 board meeting and results).
// Writes data/raw/CUPID/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/CUPID.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js CUPID && node tools/authoring/CUPID.update-Q2FY27.js && node src/model.js CUPID
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CUPID', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CUPID.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-12';
if (M.meta.asOf !== DATE) throw new Error(`CUPID model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sg = v => (v > 0 ? '+' : '') + v;
const pc = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 12-Nov-2026). Cupid held no earnings call for the quarter (none filed or announced);
// management commentary is from the investor presentation filed on 11-Nov-2026 (20:33 IST).
const SRC = {
  ppt: { t: 'Cupid Investor Presentation Q2 & H1 FY27, filed with BSE/NSE 11-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=fbfcaea1-3711-4f63-9acb-4a0284662ab0.pdf' },
  res: { t: 'Cupid unaudited standalone and consolidated results for the quarter ended 30-Sep-2026, board meeting 11-Nov-2026 (BSE 530843 / NSE CUPID)', url: 'https://www.bseindia.com/stock-share-price/cupid-ltd/cupid/530843/corp-announcements/' },
  angel: { t: 'Angel One news, 12-Nov-2026: share price up over 8% after Q2FY27 results', url: 'https://www.angelone.in/news/stocks/cupid-share-price-gains-over-8-post-q2-fy27-earnings-result-total-income-up-131-6-yoy' },
  scr: { t: 'Screener.in quarterly results and daily price series (12-Nov-2026 close ₹384.80)', url: 'https://www.screener.in/company/CUPID/' },
};

// GAM's Q2 estimate = the path implied by the initiation (assumptions of 30-Sep-2026): FY27E revenue ₹703 cr less Q1's
// ₹154.72 cr leaves ₹548.3 cr for Q2-Q4; with a constant QoQ ramp r from Q1 (154.72 x (r + r^2 + r^3) = 548.3) r = 1.0855,
// so Q2E revenue = ₹168.0 cr. EBITDA margin for Q2-Q4 = (FY27E EBITDA ₹253 cr - Q1 ₹60.06 cr) / ₹548.3 cr = 35.2%.
// Other income ₹2.0 cr (4% on treasury, ~Q1's ₹2.27 cr, no fair-value gains), finance cost and depreciation at Q1's
// ₹1.11 cr / ₹1.29 cr, tax 25%. EPS on 134.47 cr shares.
const q1 = { rev: 154.72, ebitda: 60.06, oi: 2.27, int: 1.11, dep: 1.29, pbt: 59.92, pat: 44.15, eps: 0.33 };
const est = {};
{ const rest = 703 - q1.rev; let r = 1; for (let i = 0; i < 60; i++) r += (rest / q1.rev - (r + r * r + r * r * r)) / (1 + 2 * r + 3 * r * r);
  est.rev = q1.rev * r; est.ebitda = est.rev * (253 - q1.ebitda) / rest; est.oi = 2.0;
  est.pbt = est.ebitda + est.oi - q1.int - q1.dep; est.pat = est.pbt * 0.75; est.eps = est.pat / 134.47; est.r = r; }
const act = { rev: 187.86, ebitda: 54.77, oi: 21.11, fv: 20.03, int: 1.65, dep: 1.35, pbt: 72.89, pat: 56.22, eps: 0.42 };
act.patx = act.pat - act.fv * 0.75; // PAT before the fair-value gain (taxed at 25%)
const y = { rev: 84.45, ebitda: 28.41, oi: 5.78, pbt: 32.19, pat: 24.13, eps: 0.18 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n1' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n1', note: 'Q2FY27 includes a ₹20.03 cr fair-value gain on investments' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n1' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n1' },
    { k: 'PAT before fair-value gain (₹ cr)', a: act.patx, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n1', note: 'Fair-value gain taxed at 25%' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue ₹703 cr less Q1 leaves ₹548 cr for Q2-Q4, a constant ${r1((est.r - 1) * 100)}% QoQ ramp from Q1; EBITDA margin 35.2% (FY27E EBITDA ₹253 cr less Q1, over the same revenue); other income ₹2 cr; Q1 finance cost and depreciation; 25% tax. No consensus: no broker publishes estimates on Cupid. Consolidated figures (the UAE subsidiary is immaterial).`,
  src: [SRC.ppt, SRC.res, SRC.scr],
};

const ops = {
  verticals: [
    ['Revenue from operations', pc(act.rev, q1.rev), pc(act.rev, y.rev)],
    ['EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, y.ebitda)],
    ['Total expenses incl. finance cost and depreciation', pc(208.97 - act.pbt, 156.98 - q1.pbt), pc(208.97 - act.pbt, 90.23 - y.pbt)],
    ['PAT, reported', pc(act.pat, q1.pat), pc(act.pat, y.pat)],
    ['PAT before fair-value gain', pc(act.patx, q1.pat), pc(act.patx, y.pat)],
  ],
  geos: [
    ['H1FY27 revenue (₹342.6 cr)', null, 137.5],
    ['H1FY27 EBITDA (₹114.8 cr)', null, 155.8],
    ['H1FY27 PAT (₹100.4 cr)', null, 156.5],
    ['H1 domestic (₹224.6 cr, 66.6%)', null, null],
    ['H1 exports (₹112.7 cr, 33.4%)', null, null],
  ],
  kpis: [
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `${Math.round((mg(act) - mg(q1)) * 100)} bp QoQ; H1 33.5% (H1FY26 31.1%)`],
    ['Domestic share of revenue, H1 (%)', '66.6', '34.0 (FY26)', 'Style Baazar and FMCG; exports 33.4% (59.3% in FY26)'],
    ['H1 export mix (₹ cr)', '74.4 / 24.0 / 14.4', '', 'Male condoms / female condoms / lubricants, IVD and FMCG'],
    ['Fair-value gain on investments (₹ cr)', '20.03', '(0.04)', 'Baazar Style Retail warrants and shares; in other income'],
    ['FY27 guidance: revenue / PAT (₹ cr)', '880+ / 275+', '800+ / 250+', 'Raised for the fourth time since Aug-2025 (was 30-Sep-2026)'],
    ['FY28 / FY29 guidance: revenue (₹ cr)', '1,305+ / 1,950+', '', 'PAT ~₹390 cr / ~₹605 cr'],
    ['Retail partners (stores)', '425+ V2 / 290+ Style Baazar', '', 'V2 shop-in-shops live by mid-Dec-2026'],
    ['Palava plant', 'Commissioning Q3FY27', '', '+770 mn male, +75 mn female condoms a year'],
  ],
  src: [SRC.ppt, SRC.res],
};

const quotes = [
  ['Aditya Kumar Halwasiya, Chairman & MD', 'H1 FY27 reflects strong business momentum: operating income grew 137% to ₹342.58 crore and net profit rose 156% to ₹100.37 crore. Domestic Consumer Healthcare & FMCG contributed 49% of H1 revenue.', 'ppt'],
  ['Aditya Kumar Halwasiya, Chairman & MD', 'Style Baazar is expected to contribute about ₹200 crore in FY27, and V2 Retail offers an estimated ₹400 crore opportunity over the next 12 months.', 'ppt'],
  ['Aditya Kumar Halwasiya, Chairman & MD', 'We expect H2 FY27 to be stronger than H1, as Palava is to be commissioned in Q3 and both partnerships scale up. We have raised FY27 guidance to at least ₹880 crore revenue and ₹275 crore+ net profit.', 'ppt'],
  ['Aditya Kumar Halwasiya, Chairman & MD', 'Multiple associations are being worked upon, and we will make the Company debt-free as we go along.', 'ppt'],
  ['Investor presentation (pricing)', 'Minimum 10% price increase implemented across the export portfolio.', 'ppt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Revenue growth (%)', [96.5, 29.5, 24.2], F.sales.map((s, i) => r1((s / (i ? F.sales[i - 1] : 357.71) - 1) * 100))],
    ['FMCG line growth (%)', [220, 40, 30], [345, 45, 30]],
    ['Male condom growth (%)', [60, 20, 18], [45, 20, 18]],
    ['Female condom growth (%)', [60, 30, 25], [50, 30, 25]],
    ['Other income incl. booked fair-value gain (₹ cr)', [0, 0, 0], [20, 0, 0]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsCh = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const px = M.price.last, upside = r1(V.upside), rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'CUPID', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-11', price: px, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Revenue races ahead on retail partners; margin falls ~970 bp and a fair-value gain flatters profit. SELL, TP ₹21',
  verdict: `Revenue ${pc(act.rev, est.rev)}% above our path, EBITDA ${Math.abs(pc(act.ebitda, est.ebitda))}% below it; reported PAT beat only on a ₹20 cr fair-value gain. We raise FY27E revenue 10% and cut margins 400-500 bp: FY28-29E EPS barely move (${sg(epsCh[1])}% / ${sg(epsCh[2])}%) and the target stays ₹${n0(V.tp)}. At ₹${n0(px)} the stock trades ~${Math.round(px / ne[1])}x FY28E EPS: SELL.`,
  takeaways: [
    `Revenue ₹${act.rev} cr (+${pc(act.rev, y.rev)}% YoY, +${pc(act.rev, q1.rev)}% QoQ), ${pc(act.rev, est.rev)}% above our ₹${r1(est.rev)} cr path. The growth is domestic: two-thirds of H1 revenue (₹224.6 cr) came from the home market, led by sales into Style Baazar stores, an investee (₹331.5 cr committed through warrants); exports were ₹112.7 cr in H1, only ~8% above FY26's run-rate.`,
    `EBITDA ₹${act.ebitda} cr fell ${Math.abs(pc(act.ebitda, q1.ebitda))}% QoQ; margin ${r1(mg(act))}% against ${r1(mg(q1))}% in Q1 and our ${r1(mg(est))}%. The retail mix is diluting margins faster than we assumed at initiation.`,
    `Reported PAT ₹${act.pat} cr (+${pc(act.pat, y.pat)}% YoY) includes a ₹${act.fv} cr fair-value gain on investments; before it, PAT was ~₹${r1(act.patx)} cr, ${Math.abs(pc(act.patx, est.pat))}% below our path and ${Math.abs(pc(act.patx, q1.pat))}% below Q1.`,
    'Guidance raised again: FY27 revenue ₹880 cr+ and PAT ₹275 cr+ (was ₹800 cr+ / ₹250 cr+ on 30-Sep), FY28 ₹1,305 cr+ / ~₹390 cr, FY29 ₹1,950 cr+ / ~₹605 cr, on a new V2 Retail partnership (~₹400 cr in 12 months) and Palava from Q3. We move part of the way: FY27E revenue ₹' + n0(F.sales[0]) + ' cr, still 12% below guidance.',
  ],
  results, ops, quotes,
  view: [
    'The initiation SELL rested on three points: revenue doubling through one retail partner in which Cupid is also an investor, margins at a peak after an export price increase and a weak rupee, and a valuation far above the stock\'s own history. Q2 strengthens the second and third points and complicates the first. Revenue is running ahead of our numbers, but the extra revenue is lower-margin domestic sales into partner retail, and quarterly EBITDA fell even as revenue rose 21%.',
    `Quality of earnings: ₹20 cr of the quarter's ₹72.9 cr PBT (27%) is a mark-to-market gain on the Baazar Style investment, the same company that is now Cupid's largest domestic channel. Revenue, receivables and investment value all depend on one partner's store roll-out; the new V2 Retail arrangement (exclusive shop-in-shops in 425+ stores) adds a second. We would want to see sell-through and receivable days before crediting guidance.`,
    `Estimates: FY27E revenue ₹${n0(F.sales[0])} cr (was ₹703 cr; H2 ~₹431 cr, +26% on H1), FY28E ₹${n0(F.sales[1])} cr, FY29E ₹${n0(F.sales[2])} cr; EBITDA margin 31% / 30% / 29% (was 36% / 34% / 33%). FY27E PAT includes the booked ₹20 cr gain. Net effect on EPS: FY27E ${sg(epsCh[0])}%, FY28E ${sg(epsCh[1])}%, FY29E ${sg(epsCh[2])}%. Management's FY28 PAT guidance (~₹390 cr) is ~75% above our ₹${n0(F.pat[1])} cr.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, r1(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, r1(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, r1(dcf.value)],
    ],
    text: `We keep the method and the multiple (11.5x Sep-28E P/E: Cupid's own one-year-forward P/E median since Apr-2021 adjusted for the FMCG peers' de-rating, set at initiation) and roll nothing forward; one quarter changes the earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (unchanged), ${Math.abs(Math.round(upside))}% below the 12-Nov-2026 close of ₹${n0(px)}. The stock rose 8.7% on the day (₹354.00 on 11-Nov; intraday high ₹389) and is 23% above our initiation price of ₹${n0(prev.price)}. Even the DCF (₹${n0(dcf.value)}, with 15 years of growth fading from ~25% to 8%) and management's own FY29 PAT guidance of ~₹605 cr (~₹4.5 a share, ~85x at today's price) do not reach the price. No broker covers the stock, so there is no street target.`,
    scen: [['Bear', SC.bear.tp, '6.5x: a lost tender or retail sell-through stalls, margins back to 23-26%'], ['Base', V.tp, '11.5x Sep-28E'], ['Bull', SC.bull.tp, '15.5x: guidance delivered, margins hold ~33%']],
  },
  risks: [
    'Upside: management delivers its raised guidance (FY27 ₹880 cr+, FY29 ₹1,950 cr+) and the market keeps paying a growth multiple far above the stock\'s history; momentum and retail ownership can keep the price high for long periods.',
    'Upside: Palava commissioning in Q3FY27 and further export price increases; new large tenders (South Africa programme, IVD state orders).',
    'Downside: partner concentration: Style Baazar is both an investee and the main domestic channel; slower sell-through would hit revenue, receivables and the investment value together.',
    'Downside: margin keeps falling as FMCG/retail rises towards half of revenue; the 10% export price increase may not hold if the rupee firms.',
    'Accounting: fair-value gains on the Baazar Style holding (₹20 cr in Q2) can reverse; reported profit will swing with that share price.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 12-Nov-2026: the 11-Nov-2026 results and investor presentation, results-day news, and the 12-Nov closing price (Screener.in daily series). Cupid held no earnings call for the quarter; commentary is from the presentation.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CUPID Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat} (ex-FV ${r1(act.patx)}); EPS chg ${epsCh}`);
