// Balkrishna Industries (BKT) Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 board meeting;
// the earnings call was held at 10:00 IST on 5-Nov). Writes data/raw/BALKRISIND/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/BALKRISIND.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js BALKRISIND && node tools/authoring/BALKRISIND.update-Q2FY27.js && node src/model.js BALKRISIND
const fs = require('fs');
const path = require('path');
const SYM = 'BALKRISIND';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const FROZEN = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const yoy = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the close on 5-Nov-2026).
const SRC = {
  ppt: { t: 'BKT investor presentation, Q2 & H1FY27 (standalone), filed with BSE/NSE 4/5-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=780cf3b4-2d2f-4db3-be0b-ccfba9fc211c.pdf' },
  call: { t: 'BKT Q2 & H1FY27 earnings call, 5-Nov-2026 10:00 IST (audio filed 5-Nov; transcript filed with BSE/NSE 11-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=04f0e86b-ff91-4559-99ff-f059aca34ce2.pdf' },
  news: { t: 'Autocar Professional, results-day report (consolidated PAT Rs293 cr, +7% YoY), 4/5-Nov-2026', url: 'https://www.autocarpro.in/news/balkrishna-industries-q2-net-profit-rises-7-percent-to-rs-293-crore-135731' },
  scr: { t: 'Screener.in quarterly results and daily prices (consolidated; EBITDA = operating profit, FX inside expenses)', url: 'https://www.screener.in/company/BALKRISIND/consolidated/' },
};

// GAM's Q2 estimate = the initiation path: FY27E revenue Rs13,265 cr spread with FY25's quarterly shape (the initiation
// checked Q1 at 26% of FY27E, the same share as in FY25; Q2 was 23.2% of FY25), EBITDA margin 19.5% (Q1's 21.5% less the
// ~2 pp raw-material hit the initiation took from the Q1 call), and the rest of FY27E other income, interest and
// depreciation after Q1 spread evenly; tax 25%. No pre-results consensus was found.
const fy25 = [2714, 2420, 2560, 2752], q2Share = fy25[1] / fy25.reduce((s, x) => s + x, 0);
const FO = FROZEN.forecast.F;
const est = { rev: init.estimates.sales[0] * q2Share };
est.ebitda = est.rev * 0.195; est.oi = (FO.otherIncome[0] - 100) / 3; est.int = (FO.interest[0] - 37) / 3; est.dep = (FO.dep[0] - 206) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
const act = { rev: 3472, ebitda: 634, oi: 44, int: 67, dep: 220, pbt: 389, pat: 293, eps: 15.14 };
const ly = { rev: 2393, ebitda: 511, oi: 71, int: 33, dep: 193, pbt: 357, pat: 273, eps: 14.13 };
const q1 = { rev: 3455, ebitda: 744, oi: 100, int: 37, dep: 206, pbt: 601, pat: 451, eps: 23.32 };
const mg = o => o.ebitda / o.rev * 100;
const sa = { rev: 3450, ebitda: 629, pat: 291, vol: 91397, ly: { rev: 2320, ebitda: 500, pat: 265, vol: 91397 / 1.30 }, q1: { rev: 6859 - 3450, ebitda: 1332 - 629, pat: 723 - 291, vol: 185167 - 91397 } };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
    { k: 'Tyre volume (MT, standalone)', a: sa.vol, e: null, c: null, y: sa.ly.vol, q: sa.q1.vol, f: 'n0' },
  ],
  note: `GAM est. = the initiation path: FY27E revenue ₹${n0(init.estimates.sales[0])} cr with FY25's quarterly shape (Q2 = ${r1(q2Share * 100)}%), EBITDA margin 19.5% (Q1's 21.5% less the ~2 pp raw-material hit flagged on the Q1 call), the rest of FY27E other income, interest and depreciation after Q1 spread evenly, tax 25%. Consolidated, Screener basis (FX gains and losses in expenses). Below EBITDA: other income ₹44 cr (est. ₹${n0(est.oi)} cr), interest ₹67 cr (est. ₹${n0(est.int)} cr), depreciation ₹220 cr (est. ₹${n0(est.dep)} cr). No pre-results consensus found. Q2FY26 volume derived from the reported +30% YoY.`,
  src: [SRC.scr, SRC.ppt, SRC.news],
};

// Operating metrics. The page's two small tables are headed "Industry vertical" / "Geography" with "QoQ CC / YoY CC"
// columns (built for TCS); here they hold the standalone and consolidated P&L lines, growth in rupees (volume in MT).
const ops = {
  verticals: [
    ['Standalone: tyre volume (MT)', yoy(sa.vol, sa.q1.vol), 30.0],
    [`Standalone: revenue ₹${n0(sa.rev)} cr`, yoy(sa.rev, sa.q1.rev), yoy(sa.rev, sa.ly.rev)],
    [`Standalone: EBITDA ₹${n0(sa.ebitda)} cr`, yoy(sa.ebitda, sa.q1.ebitda), yoy(sa.ebitda, sa.ly.ebitda)],
    [`Standalone: PAT ₹${n0(sa.pat)} cr`, yoy(sa.pat, sa.q1.pat), yoy(sa.pat, sa.ly.pat)],
    ['Standalone: realisation per kg (approx.)', yoy(sa.rev / sa.vol, sa.q1.rev / sa.q1.vol), yoy(sa.rev / sa.vol, sa.ly.rev / sa.ly.vol)],
  ],
  geos: [
    [`Consolidated: revenue ₹${n0(act.rev)} cr`, yoy(act.rev, q1.rev), yoy(act.rev, ly.rev)],
    [`Consolidated: EBITDA ₹${n0(act.ebitda)} cr`, yoy(act.ebitda, q1.ebitda), yoy(act.ebitda, ly.ebitda)],
    [`Consolidated: depreciation ₹${n0(act.dep)} cr`, yoy(act.dep, q1.dep), yoy(act.dep, ly.dep)],
    [`Consolidated: interest ₹${n0(act.int)} cr`, yoy(act.int, q1.int), yoy(act.int, ly.int)],
    [`Consolidated: PAT ₹${n0(act.pat)} cr`, yoy(act.pat, q1.pat), yoy(act.pat, ly.pat)],
  ],
  kpis: [
    ['Standalone EBITDA margin (%)', '18.2', '20.6', '−329 bp YoY; raw material ~57% of revenue (Q1 ~51%)'],
    ['Freight (% of sales)', '6.5', '~5', 'Sea freight to stay at elevated levels; not yet passed on'],
    ['EUR realisation (₹)', '~103', '~102', 'Realised FX loss on sales ₹41 cr (H1 ₹76 cr)'],
    ['Volume mix by geography, H1FY27 (%)', 'India 39.4 / Europe 39.2', 'FY26: 36.3 / 40.0', 'Americas 12.4% (FY26 13.2%), RoW 9.0% (10.5%)'],
    ['Volume mix by segment, H1FY27 (%)', 'Agri 58.4 / OTR 34.6', 'FY26: 58.8 / 37.5', 'Others (incl. on-road) 7.0% (FY26 3.7%)'],
    ['Third-party carbon black (% of revenue)', '~10', '~10', 'Capacity 360,000 MTPA; new line feeds external sales'],
    ['Capex, H1FY27 (₹ cr)', '~1,850', '~1,000 (Q1)', 'On track; rest of the ₹6,800 cr plan over two years'],
    ['Net debt, Sep-26 (₹ cr)', '~2,887', '–', 'Gross debt ~₹5,985 cr, cash and investments ~₹3,100 cr'],
    ['Dividend (₹/share)', '4', '4', 'Second interim'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Rajiv Poddar, Joint MD', 'The profitability was impacted due to the headwinds caused by inflation in raw materials and freight costs. Going forward, we believe these headwinds will continue in the coming few quarters. We did take some price hikes. However, we could not fully pass through the cost price inflation.', 'call'],
  ['Rajiv Poddar, Joint MD', 'We have tried to pass on a price increase of about 2%-3%, mainly from Indian market. Globally ... we use a judicious mix of price and volume ... a tactical play in this.', 'call'],
  ['Rajiv Poddar, Joint MD', 'Our endeavor is to maintain an EBITDA margin between 20% and 25% ... In the long term, if you see an average range would be that.', 'call'],
  ['Rajiv Poddar, Joint MD', 'While I cannot comment on any particular number, it will be our endeavor to hit those numbers [~90,000 MT a quarter].', 'call'],
  ['Rajiv Poddar, Joint MD', 'Phase 1, the production and sales is expected to start in the next calendar year, and we look forward to gradually ramping up the sales volume to 8 lakh tires - in year four, that is year 2030.', 'call'],
  ['Saroj Khuntia, CFO', 'There was a slightly increase in the inventory levels and that is mainly from the supply chain disruption, and we hope that once the supply chain disruption settle down, inventory level will also further come down.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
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
    ['OHT revenue growth (%)', [19, 11, 10], [26, 10, 10]],
    ['OHT volume growth (%)', [11, 8, 7], [15, 8, 7]],
    ['On-highway revenue (₹ cr)', [200, 600, 1100], [250, 600, 1100]],
    ['EBITDA margin (%)', [20.5, 21.5, 22.0], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Interest (₹ cr)', [175, 185, 165], F.interest.map(Math.round)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside), tpChg = r1((V.tp / prev.tp - 1) * 100);
const chg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volumes race ahead, margins fall behind: revenue up, margin down, target ₹${n0(V.tp)}; HOLD after the 7% rally`,
  verdict: `Revenue ${r1((act.rev / est.rev - 1) * 100)}% above our path on 30% volume growth, but EBITDA margin ${r1(mg(act))}% was ${Math.round((mg(est) - mg(act)) * 100)} bp below it as raw material and freight costs outran price increases; PAT ₹${n0(act.pat)} cr was close to our ₹${n0(est.pat)} cr. We raise revenue and cut margins: FY27E EPS ${chg(0)}%, FY28E ${chg(1)}%. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)}, after a 7% rise on results day, the stock is at our value: HOLD.`,
  takeaways: [
    `Volume did the work: tyre volume 91,397 MT (+30% YoY on a tariff-hit base, −2.5% QoQ), consolidated revenue ₹${n0(act.rev)} cr (+${yoy(act.rev, ly.rev)}% YoY), helped by EUR at ~₹103. India is now ~40% of volume; Europe held share in a weather-hit season; the Americas were stable.`,
    `Margin is the problem: EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (−${Math.round((mg(ly) - mg(act)) * 100)} bp YoY, −${Math.round((mg(q1) - mg(act)) * 100)} bp QoQ). Raw material rose to ~57% of standalone revenue (Q1 ~51%), freight to 6.5% of sales; 2-3% price increases (mostly India) did not cover it. Interest nearly doubled QoQ to ₹67 cr on ~₹6,000 cr gross debt.`,
    'Management expects the cost headwinds to "continue in the coming few quarters" and now speaks of a 20-25% long-term EBITDA margin (was 23-25%). The Pirelli deal (BKT to make Pirelli-branded car tyres at Bhuj from 2027, 800,000 tyres a year by 2030, a 50:50 JV envisaged) fills on-road capacity; it is not in our base case.',
    `What changed: FY27E revenue +${r1((F.sales[0] / old.sales[0] - 1) * 100)}% and EBITDA margin ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was ${r1(old.ebitda[0] / old.sales[0] * 100)}%), FY28E margin 20.5% (was 21.5%); higher interest. EPS FY27E ${chg(0)}%, FY28E ${chg(1)}%, FY29E ${chg(2)}%. The 25x Sep-28E P/E is unchanged; target ${tpChg}%.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that volume recovers while margin stays below the old 24-25% band because of raw materials, India mix, carbon black and on-highway. Q2 confirmed both halves, and more strongly than we had: volume growth was faster (H1 +23%) and the margin fell further (18.2% against our 19.5%). Revenue ran ahead of our path, profit did not.',
    'Revenue: we raise FY27E to ₹14,004 cr (+29%): OHT volume +15% with H2 at ~90,000 MT a quarter (management\'s "endeavor"), realisation +10% on the euro and price increases. FY28-29E growth stays ~12-13% on the higher base. Margin: FY27E 19.2% (H1 19.9%, H2 ~18.5%), FY28E 20.5%, FY29E 21.5% as raw materials normalise and price increases catch up; on-highway and third-party carbon black (~15% of revenue by FY29E) cap the recovery. Interest: ₹245 cr / ₹260 cr / ₹230 cr (was ₹175-185 cr) as capex was brought forward and working capital rose ₹1,200 cr in H1.',
    'Net effect: FY27E EPS falls ~5%, FY28E ~4%, FY29E is unchanged, so the target barely moves. What would change the view: evidence of price increases sticking in Europe and the US (upside to margin), or the ~90,000 MT run rate breaking as the US base normalises (downside to revenue).',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (25x P/E on Sep-28E EPS, derived at initiation from the stock's own forward-P/E history and the street's 22-28x): the quarter moves the near-term margin path, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% ${up < 0 ? "below" : "above"} the 5-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 7.1% on 5-Nov (from ₹${n0(2243.7)}) and ~16% from ₹${n0(2072.6)} on 30-Oct, on the volume print and the Pirelli tie-up. EV/EBITDA and DCF cross-checks are below the P/E value, as at initiation: the market pays for growth BKT has yet to convert into margin.`,
    scen: [['Bear', SC.bear.tp, '22x: European farm demand stalls, cost inflation persists, margin ~18%'], ['Base', V.tp, '25x Sep-28E'], ['Bull', SC.bull.tp, '31x: price increases stick, margin back to 23-25%, Pirelli and on-road scale']],
  },
  risks: [
    'Raw materials and freight: crude-linked inputs and sea freight stay high for longer than "a few quarters"; price increases outside India lag.',
    'Volume: the US base effect fades from Q3; a hot, dry European season or weak farm incomes could break the ~90,000 MT run rate.',
    'Currency: a stronger rupee against the euro and dollar (the hedge book is around ₹103-107/EUR).',
    'Balance sheet: gross debt ~₹6,000 cr and a ₹1,200 cr working-capital build in H1; operating cash flow was nil in H1.',
    'New businesses: on-highway and the Pirelli PCR line carry start-up losses and lower margins; the Pirelli JV is subject to conditions.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and investor presentation, the 5-Nov earnings call (the transcript was filed on 11-Nov and is cited for the call held on 5-Nov), results-day news, and the 5-Nov closing price (Screener.in daily series). No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${[0, 1, 2].map(chg)}`);
