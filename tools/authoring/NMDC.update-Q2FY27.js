// NMDC Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 board meeting and results).
// Writes data/raw/NMDC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/NMDC.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js NMDC && node tools/authoring/NMDC.update-Q2FY27.js && node src/model.js NMDC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NMDC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NMDC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`NMDC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, BL = M.forecast.assumptions.build;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 13-Nov-2026 close). NMDC's BSE presentation PDF refused our automated fetch (HTTP 403), so
// filing figures are taken as reported on results day. No Q2FY27 earnings-call transcript or call commentary was found.
const SRC = {
  pres: { t: 'NMDC Q2/H1FY27 results and investor presentation (BSE filing, 12-Nov-2026), as reported by InvestyWise (12-Nov-2026)', url: 'https://www.investywise.com/nmdc-limited-investors-presentation-on-q2-fy27-performance/' },
  mb: { t: 'Multibagg Market Pulse, 12-Nov-2026 (cost lines, sales volume, realisation, other sales)', url: 'https://www.multibagg.ai/market-pulse/articles/nmdc-q2-profit-margin-ppt-cmwdo3gh500p12dqp4emn0ypg' },
  cai: { t: 'CompoundingAI results analysis, 12-Nov-2026 (ECL provisions, capex, cash, NSL receivable, Sep/Oct sales, Q4FY26-call guidance)', url: 'https://compoundingai.in/market-news/nmdc-q2-fy27-results-analysis' },
  mosl: { t: 'Motilal Oswal, NMDC 2QFY27 results update, 12-Nov-2026 (BUY, TP ₹85), via DSIJ summary', url: 'https://insights.dsij.in/markets/reports/report-details/nmdc-ltd/46179' },
  im: { t: 'Indian Masterminds, 13-Nov-2026 (October 2026 production 5.04 MT, +18%)', url: 'https://indianmasterminds.com/news/nmdc-iron-ore-production-growth-q2-h1-fy27-turnover-250137/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, before other income) and daily closes', url: 'https://www.screener.in/company/NMDC/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's path: sales = Jul+Aug actual (Apr-Aug 18.72 MT less Q1 11.73 MT = 6.99 MT,
// known at 30-Sep) + Sep at +11% YoY (the rate the initiation said Sep-Mar needed; Sep-25 ~3.86 MT, backed out of the
// reported -9.5% YoY for Sep-26); ore realisation Q1's ₹5,548 less 3% (initiation: "Q2-Q4 about 3% below Q1"); EBITDA ₹2,000/t
// of ore (initiation: "Q2-Q4 at ~Rs2,000/t"); pellets, coal and other at a quarter of FY27E; other income, D&A and finance
// cost at a quarter of FY27E (₹1,370 / 463 / 130 cr), tax 25.5%.
const est = { qty: 6.99 + 3.86 * 1.11 };
const pel = 2.8 / 4, coal = 0.6 / 4;
est.rev = est.qty * 5548 * 0.97 / 10 + pel * 9800 / 10 + coal * 5500 / 10 + 100 / 4;
est.ebitda = est.qty * 2000 / 10 + pel * 750 / 10 + coal * 1650 / 10;
est.pbt = est.ebitda + 1370 / 4 - 463 / 4 - 130 / 4; est.pat = est.pbt * 0.745; est.eps = est.pat / sh;
const act = { qty: 10.483, real: 5488, rev: 6638, ebitda: 1940, pbt: 2258, pat: 1668, eps: 1.90 };
const q1 = { qty: 11.730, real: 5548, rev: 6795, ebitda: 2468, pbt: 2691, pat: 1976, eps: 2.25 };
const yq = { qty: 10.716, real: 4973, rev: 6378, ebitda: 1993, pbt: 2259, pat: 1698, eps: 1.93 };
const mg = o => o.ebitda / o.rev * 100, pt = o => o.ebitda / o.qty * 10;
est.real = 5548 * 0.97;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Iron ore sales (MT)', a: act.qty, e: est.qty, c: null, y: yq.qty, q: q1.qty, f: 'n1' },
    { k: 'Ore realisation (₹/t)', a: act.real, e: est.real, c: null, y: yq.real, q: q1.real, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 6000, y: yq.rev, q: q1.rev, f: 'n0', note: 'Consensus = MOSL estimate' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0', note: 'MOSL: in line' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA per tonne of ore (₹)', a: pt(act), e: pt(est), c: null, y: pt(yq), q: pt(q1), f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 1500, y: yq.pat, q: q1.pat, f: 'n0', note: 'Consensus = MOSL estimate' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: sales ${r1(est.qty)} MT (Jul-Aug actual 6.99 MT + Sep at +11% YoY), realisation Q1's ₹5,548/t less 3%, EBITDA ₹2,000/t of ore plus a quarter of FY27E pellets and coal, a quarter of FY27E other income, D&A and finance cost, tax 25.5%. Figures are Screener consolidated: EBITDA excludes other income (NMDC's own EBITDA, incl. other income, was ₹2,436 cr, 37%). EBITDA per tonne = all-in EBITDA / ore tonnes sold. Consensus = Motilal Oswal's pre-results estimate (revenue ~₹6,000 cr, PAT ~₹1,500 cr, EBITDA "in line"); no poll was found.`,
  src: [SRC.pres, SRC.mb, SRC.mosl, SRC.scr],
};

const ops = {
  // Rows are [label, QoQ %, YoY %] (the page's column headers read "vertical / geography / CC": engine gap).
  verticals: [['Iron ore production (12.16 MT, "best ever" Q2)', -19.6, 19.1], ['Iron ore sales (10.48 MT)', -10.6, -2.2], ['Ore transferred for pellets (1.15 MT)', 40, null], ['September sales', null, -9.5], ['October production (5.04 MT)', null, 18], ['October sales', null, -11.6]],
  geos: [['Ore realisation (₹5,488/t)', -1.1, 10.4], ['Iron ore sales revenue (₹5,754 cr)', -11.6, 8], ['Other sales incl. pellets (₹884 cr)', 208, 40], ['Royalty and levies (₹2,830 cr)', -19, 30]],
  kpis: [
    ['EBITDA per tonne of ore (₹, Screener basis)', n0(pt(act)), n0(pt(q1)), 'MOSL ₹1,887/t; our initiation path ~₹2,000'],
    ['Company EBITDA incl. other income (₹ cr)', '2,436 (37%)', '2,817 (41%)', 'Q4FY26-call guide 42-43% for FY27; H1 39%'],
    ['Operating expenses (₹ cr)', '1,948', '1,800', '+48% YoY'],
    ['Pellet job-work expenses (₹ cr)', '430', '249', '+73% QoQ; Nagarnar maiden pellets 27-Sep'],
    ['Stock adjustment (₹ cr)', '(336)', '(1,094)', 'Inventory ₹4,056 cr, +61% since March'],
    ['Other income (₹ cr)', '494', '347', 'Interest income ₹254 cr'],
    ['Expected-credit-loss provisions, H1 (₹ cr)', '554', '52 (H1FY26)', '₹474 cr on RINL dues'],
    ['Capex, H1 consolidated (₹ cr)', '958', '', '16% of the ₹6,000 cr FY27 guide'],
    ['Cash and bank (₹ cr, 30-Sep)', '14,917', '', 'NSL demerger receivable ₹1,501 cr (₹1,601 cr at 30-Jun)'],
  ],
  src: [SRC.pres, SRC.mb, SRC.cai, SRC.im],
};

// No Q2FY27 call commentary was found; the company's words are from the filing and the Q4FY26 call, the rest is the street.
const quotes = [
  ['NMDC, Q2FY27 investor presentation (12-Nov-2026)', 'Best Ever Q2 production: 121.55 LT, up 19% YoY.', 'pres'],
  ['NMDC management, Q4FY26 call (reported 12-Nov-2026)', 'Steel trading activities were temporary and have ceased.', 'cai'],
  ['NMDC management, Q4FY26 call (reported 12-Nov-2026)', 'Iron ore prices fairly range-bound.', 'cai'],
  ['Motilal Oswal (12-Nov-2026), summary', 'Earnings broadly in line, with healthy iron ore prices offsetting seasonally weak volumes; sales hit by monsoon-related evacuation disruption.', 'mosl'],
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
    ['Iron ore sold (MT)', [54, 59, 64], BL.qty],
    ['Ore realisation (₹/t)', [5400, 5400, 5450], BL.realisation],
    ['EBITDA per tonne of ore (₹)', [1975, 1975, 2000], BL.ebitdaPerT],
    ['Capex (₹ cr)', [6000, 9000, 10000], M.forecast.assumptions.capex],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'NMDC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record output, but the ore cannot leave the hills: sales flat, costs up. Target ₹${n0(V.tp)}, HOLD retained`,
  verdict: `A miss on our path: price held up, volume and cost did not. EBITDA ₹${n0(act.ebitda)} cr was ${Math.abs(Math.round((act.ebitda / est.ebitda - 1) * 100))}% below our ₹${n0(est.ebitda)} cr. We cut FY27E EPS by ${Math.abs(ch(0))}% and FY28-29E by ${Math.abs(ch(1))}-${Math.abs(ch(2))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${r1(M.price.last)} the upside is ${r1(up)}%: HOLD.`,
  takeaways: [
    `Production a record 12.16 MT (+19% YoY) but sales only 10.48 MT (−2% YoY, −11% QoQ) against our ~${r1(est.qty)} MT: monsoon evacuation, not mining, is the bottleneck. Inventory rose to ₹4,056 cr (+61% since March) and October sales fell another 11.6% YoY.`,
    `Price beat: realisation ₹5,488/t (−1% QoQ, +10% YoY) against our ₹${n0(est.real)} path; the September lump hike held. Revenue ₹${n0(act.rev)} cr (+4% YoY), helped by ₹884 cr of other sales (pellets from Nagarnar).`,
    `Cost miss: EBITDA ₹${n0(act.ebitda)} cr (29.2% margin, ~₹${n0(pt(act))}/t) vs our ₹${n0(est.ebitda)} cr: operating expenses +48% YoY, pellet job-work +73% QoQ, levies ~43% of revenue, and H1 credit-loss provisions of ₹554 cr (₹474 cr on RINL). Higher other income (₹494 cr) cushioned PAT: ₹${n0(act.pat)} cr, −2% YoY, 11% below our path but above MOSL's ~₹1,500 cr.`,
    `What changed: FY27E sales 51.5 MT (was 54), EBITDA per tonne ₹1,925 (₹1,975), realisation ₹5,450 (₹5,400); FY27E capex cut to ₹4,500 cr (H1 ₹958 cr). EPS −${Math.abs(ch(0))}% / −${Math.abs(ch(1))}% / −${Math.abs(ch(2))}%. The 5x Sep-28E EV/EBITDA is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'Our initiation argued that NMDC\'s growth depends on evacuation (rail doubling, slurry pipeline), not on mining. Q2 proved it the hard way: production ran 19% ahead of last year while sales fell, and October repeated the pattern. Until the new rail and pipeline capacity carries ore, the 60 MT production goal adds inventory, not revenue. We now assume H2 sales of ~29.3 MT (+4.5% YoY), for 51.5 MT in FY27E, and 57 / 62 MT in FY28-29E (was 59 / 64).',
    'Price is the good news: Q2 realisation of ₹5,488/t was barely below Q1 despite two list-price cuts, so we raise FY27E realisation to ₹5,450/t. Costs are the bad news: unit EBITDA fell to ~₹1,850/t of ore, from ₹2,104 in Q1. Part is the monsoon (fixed costs on fewer tonnes) and part is new: pellet job-work as Nagarnar starts, and provisions against RINL dues, which we had flagged as a balance-sheet risk. We cut EBITDA per tonne by ₹25-50 to ₹1,925 / 1,950 / 1,975.',
    `Net: FY27E revenue −${Math.abs(r1((F.sales[0] / old.sales[0] - 1) * 100))}%, EBITDA −${Math.abs(r1((F.ebitda[0] / old.ebitda[0] - 1) * 100))}%, and smaller cuts in later years. Lower FY27E capex (H1 was 16% of the guide) keeps more cash on the balance sheet, which supports the target. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); the stock fell ~9% since initiation to ₹${r1(M.price.last)}, so the upside is now ${r1(up)}%: HOLD.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (5x Sep-28E EV/EBITDA, derived at initiation from NMDC's own forward-multiple history since the 2022 demerger, moved with peers). Six weeks on, only the earnings change and nothing rolls forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(up)}% above the 13-Nov-2026 close of ₹${r1(M.price.last)}. The one post-results broker target we found, Motilal Oswal's ₹85 (BUY, 5.5x FY28E on 57.3 MT and ₹2,106/t), is above ours: we use a lower multiple and ~₹150/t less EBITDA per tonne.`,
    scen: [['Bear', SC.bear.tp, '4x: evacuation slips (sales ~52-58 MT), price back to ~₹4,900/t, ~₹1,700/t, more RINL provisions'], ['Base', V.tp, '5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '5.5x: rail and pipeline lift sales to ~60/70 MT in FY28/29, price ~₹5,550/t, ~₹2,150/t']],
  },
  risks: [
    'Evacuation: rail doubling or the slurry pipeline slip, leaving production in inventory (each 1 MT ≈ ₹190 cr EBITDA).',
    'Iron ore prices: Odisha supply and captive mines cap domestic prices; NMDC cut list prices twice in Jul-Aug 2026.',
    'Counterparty: RINL dues (₹474 cr provided in H1) and the NSL receivable (₹1,501 cr) stretch further.',
    'Costs: levies (~43% of revenue) rise with prices; pellet and coal start-ups run at low margins.',
    'Policy and litigation: Karnataka mineral-rights tax (contingent ₹16,189 cr), royalty changes, government sell-down.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results and investor presentation (as reported on results day), results-day news and analysis, Motilal Oswal\'s 12-Nov-2026 result note, NMDC\'s October production release, and the 13-Nov closing price (Screener.in). No Q2FY27 earnings-call commentary was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NMDC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} qty ${r1(est.qty)} vs act ${act.ebitda}/${act.pat}`);
