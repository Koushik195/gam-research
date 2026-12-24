// LTTS Q2FY27 results update (dated 21-Oct-2026, the trading day after the 19-Oct-2026 results; 20-Oct was a market holiday).
// Writes data/raw/LTTS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/LTTS.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js LTTS && node tools/authoring/LTTS.update-Q2FY27.js && node src/model.js LTTS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LTTS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LTTS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-21';
if (M.meta.asOf !== DATE) throw new Error(`LTTS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 21-Oct-2026 close). The NSE-filed call transcript (25-Oct-2026) is not used: the call was
// held live on 19-Oct-2026 and quotes are taken from results-day/next-day reports of it. NSE archives did not respond to
// an automated download, so the transcript text was not read directly.
const SRC = {
  pr: { t: 'LTTS Q2FY27 press release, 19-Oct-2026, as carried by CXOtoday / UNI-Business Wire India (19-Oct-2026)', url: 'https://cxotoday.com/media-coverage/lt-technology-services-reports-12-1-yoy-revenue-growth-and-66-8-net-profit-growth-in-q2fy27/' },
  call: { t: 'LTTS Q2FY27 earnings call, 19-Oct-2026 (live; summary by CompoundingAI, 19-Oct-2026)', url: 'https://compoundingai.in/market-news/ltts-q2-fy27-earnings-call' },
  dsij: { t: 'DSIJ, "LTTS Q2 profit jumps on SWC sale gain as margins and large deals strengthen", 21-Oct-2026', url: 'https://insights.dsij.in/dsijarticledetail/ltts-q2-profit-jumps-on-swc-sale-gain-as-margins-and-large-deals-strengthen-60100' },
  pl: { t: 'PL Capital, LTTS Q2FY27 result update (HOLD, TP Rs3,390), 20-Oct-2026', url: 'https://www.plindia.com/pl-research/l-conservative-on-margins-hold/' },
  bt: { t: 'Business Today, "LTTS shares rally 15%: should you buy this IT stock after Q2 results?", 21-Oct-2026 11:57 IST (broker targets)', url: 'https://www.businesstoday.in/markets/stocks/story/ltts-shares-rally-15-should-you-buy-this-it-stock-after-q2-results-562734-2026-10-21' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBIT = operating profit less depreciation) and daily price series', url: 'https://www.screener.in/company/LTTS/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation (assumptions.usdBuild._why / _marginWhy / _otherIncomeWhy):
// FY27E US$1,277.1 m with Q1 at US$309.9 m needs ~2.0% QoQ in each of Q2-Q4 (309.9 x (1.02 + 1.02^2 + 1.02^3) = 967),
// INR/USD 95.3 for Q2, EBIT margin 15.6% (Q2-Q4 path 15.6-16.1%), D&A ~Rs90 cr, company-basis other income net of
// finance costs ~Rs17 cr a quarter, tax 26.4%, 10.61 cr shares. PAT and EPS are continuing operations before the SWC gain.
const est = { usd: 309.9 * 1.02 };
est.rev = est.usd * 95.3 / 10; est.ebit = est.rev * 0.156; est.ebitda = est.ebit + 90; est.pat = (est.ebit + 17) * (1 - 0.264); est.eps = est.pat / 10.61;
const act = { rev: 3040.4, usd: 317.1, ebitda: 585.8, ebit: 496.6, pat: 379.6, eps: 379.6 / 10.61 };
const q1 = { rev: 2940.4, usd: 309.9, ebitda: 548, ebit: 548 - 87, pat: 351.8, eps: 351.8 / 10.606 };
const ly = { rev: 2712.3, usd: null, ebitda: 474.4, ebit: 382.6, pat: 317.1, eps: 317.1 / 10.60 };
const mg = (o, k) => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: ly.usd, q: q1.usd, f: 'n1' },
    { k: 'CC growth QoQ (%)', a: 2.7, e: 2.0, c: 1.9, y: null, q: 1.5, f: 'pct', pp: true, note: 'Consensus = PL Capital estimate' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act, 'ebitda'), e: mg(est, 'ebitda'), c: null, y: mg(ly, 'ebitda'), q: mg(q1, 'ebitda'), f: 'pct', bp: true },
    { k: 'EBIT (₹ cr)', a: act.ebit, e: est.ebit, c: null, y: ly.ebit, q: q1.ebit, f: 'n0' },
    { k: 'EBIT margin (%)', a: mg(act, 'ebit'), e: mg(est, 'ebit'), c: 16.0, y: mg(ly, 'ebit'), q: mg(q1, 'ebit'), f: 'pct', bp: true, note: 'Consensus = PL Capital estimate' },
    { k: 'PAT, continuing (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Before the ₹165 cr SWC sale gain; reported PAT ₹548 cr' },
    { k: 'EPS, continuing (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (US$ +2.0% QoQ, ₹95.3/US$, EBIT margin 15.6%, net other income ~₹17 cr, tax 26.4%). Continuing operations: reported PAT ₹548.2 cr (+66.8% YoY) includes a one-time ₹165 cr gain on the sale of the SWC business (completed 1-Sep-2026). No published street poll was found; PL Capital\'s pre-results estimates stand in for consensus on CC growth and EBIT margin.',
  src: [SRC.pr, SRC.dsij, SRC.scr, SRC.pl],
};

const ops = {
  verticals: [['Sustainability (38% of revenue)', 4.9, 13.4], ['Mobility', 2.3, 4.7], ['Tech', -0.9, -8.5]],
  geos: [['North America (60.7% of revenue)', null, 4.4], ['Europe', null, -3.9]],
  kpis: [
    ['Segment growth basis', 'Reported', '', 'Segment and geography growth as reported (DSIJ); LTTS does not split CC by segment in the reports used'],
    ['Large-deal TCV (US$ m)', '203', '~100', 'One US$75 m, one US$30 m+, one US$25 m and six US$10 m+ deals; >50% AI-led'],
    ['Segment EBIT margin: Sustainability (%)', '29.5', '29.1', '+40 bp QoQ'],
    ['Segment EBIT margin: Mobility (%)', '16.9', '15.6', '+130 bp QoQ'],
    ['Segment EBIT margin: Tech (%)', '12.0', '11.5', '+50 bp QoQ'],
    ['Headcount', '24,035', '23,845', 'Net +190'],
    ['Attrition (%)', '14.7', 'n.a.', ''],
    ['Offshore mix / fixed-price mix (%)', '55.9 / 35.6', 'n.a.', ''],
    ['Engineering Intelligence revenue (US$ m, annualised)', '120', 'n.a.', '~9.5% of revenue (PL Capital)'],
    ['Realised INR/US$', '95.9', '94.86', 'Rupee 1.1% weaker QoQ'],
    ['Interim dividend (₹/share)', '20', '', 'Record date 27-Oct-2026'],
  ],
  src: [SRC.call, SRC.dsij, SRC.pr, SRC.pl],
};

const quotes = [
  ['Amit Chadha, CEO & MD', 'Improving order backlog and deal pipeline should support stronger revenue momentum in the second half.', 'dsij'],
  ['Amit Chadha, CEO & MD', 'H2 will be better than H1, sequentially and year on year; no quarter-specific guide given a muted season, with normal Q3 furloughs (paraphrase).', 'call'],
  ['CFO', 'AI-led work is "a lever for margin improvement and will continue to be so".', 'call'],
  ['Management', 'Wage hikes for all employees from Q3, a 50-80 bp margin impact; the mid-16% EBIT margin for FY27 holds after the hikes (paraphrase).', 'call'],
  ['Amit Chadha, CEO & MD', 'On the expected re-baseline of a large client programme clearing: "in the next 6, 9, 12 months".', 'call'],
  ['Management', 'Tech softness reflects programme completion and delayed replacement ramp-ups, not broad-based weakness; MedTech recovery guided for Q4 (paraphrase).', 'dsij'],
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
    ['US$ revenue growth (%)', [3.6, 8.2, 8.2], [3.8, 8.2, 8.2]],
    ['INR/US$', [95.45, 96.9, 98.35], [95.6, 97.05, 98.5]],
    ['EBIT margin (%)', [15.8, 16.0, 16.2], F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'LTTS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-19', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin beat and Sustainability lift the quarter; the stock has run past fair value. Estimates up ~1.5%; downgrade to SELL',
  verdict: `A clean beat: CC +2.7% QoQ and EBIT margin 16.3% (our path: +2.0% and 15.6%). We raise FY27-29E EPS by ~${epsChg(1)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), but the stock is up ${Math.round((M.price.last / prev.price - 1) * 100)}% since our initiation: at ₹${n0(M.price.last)} our target is ${Math.abs(r1(V.upside))}% below the price, just past the SELL line (-5%).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+12.1% YoY, +3.4% QoQ), US$317.1 m, CC +2.7% QoQ / +4.8% YoY: ~1% above our path and PL's 1.9%. Sustainability (+4.9% QoQ, +13.4% YoY) led; Mobility +2.3% QoQ; Tech fell 0.9% QoQ (-8.5% YoY), the turn we expected from Q2 did not come.`,
    `EBIT margin 16.3% (+60 bp QoQ, +220 bp YoY) vs our 15.6%: management's mid-16% aspiration arrived two quarters early, on mix (Sustainability 38% of revenue at 29.5%), AI-led productivity and SG&A. Continuing PAT ₹${n0(act.pat)} cr, 6% above our path; reported PAT ₹548 cr includes the ₹165 cr SWC gain.`,
    'Large-deal TCV US$203 m (Q1 ~US$100 m), more than half AI-led; pipeline +25% YoY. Management expects H2 to beat H1 but flags Q3 furloughs and a 50-80 bp wage-hike hit; it keeps a mid-16% EBIT margin for FY27.',
    `What changed: FY27E EBIT margin 16.0% (was 15.8%), FY28-29E +20 bp; Sustainability up, Tech down, FY27E US$ growth 3.8% (was 3.6%). The 21.5x Sep-28E P/E is unchanged; the rating moves on price (+10.7% on 21-Oct), not on a weaker view.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens two parts of the initiation thesis: Sustainability is compounding at double digits (our FY27E now 13%, was 11%) and margins are moving into the 16-17% Lakshya band faster than we modelled. It weakens one: Tech is still shrinking (programme completion, delayed replacement ramps), so we cut FY27E Tech to -7% (was -4.5%) and rely on the guided Q4 MedTech recovery for FY28E.',
    'Margins: Q3 carries the wage hike (50-80 bp) and furloughs, so we model Q3 ~15.7% and Q4 ~16.2%, giving FY27E EBIT ~16.0%, then 16.2% / 16.4% for FY28-29E. That sits at the low-middle of the 16-17% aspiration; the upside case is that AI-led productivity keeps offsetting pass-backs.',
    'Valuation, not the business, drives the rating. Our target rises 1.6% with earnings; the share price rose 24% between our 30-Sep initiation (₹3,229) and the 21-Oct close. At ₹3,996 the stock trades on ~23x Sep-28E EPS, above the 21.5x we derive from LTTS\'s own history and the sector\'s de-rating. The SELL call is marginal (HOLD above -5%, i.e. at or below ~₹3,980); a further margin beat in H2 would put us back at HOLD.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (21.5x P/E on Sep-28E EPS, derived at initiation from LTTS's five-year forward-P/E median of 32x less the IT peers' 32% de-rating) and roll nothing forward: three weeks on, only the earnings change. One quarter's beat does not change the multiple's evidence; brokers moved theirs (360 ONE 20x to 22x), we do not. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% vs the 21-Oct-2026 close of ₹${n0(M.price.last)} (19-Oct close ₹3,611). Post-results street targets ran from ₹3,115 (Citi) to ₹4,415 (Arihant); Bloomberg consensus ₹3,803.`,
    scen: [['Bear', SC.bear.tp, '19.5x: Tech keeps shrinking, auto ER&D cuts, EBIT stalls near 15%'], ['Base', V.tp, '21.5x Sep-28E'], ['Bull', SC.bull.tp, '27.5x: deals convert faster, Tech returns to growth, EBIT in the 16-17% band by FY28']],
  },
  risks: [
    'Upside risk to a SELL: H2 growth and margin beat again (Sustainability ramps, large-deal TCV conversion), and the market keeps paying for ER&D growth over IT services.',
    'Tech: further programme completions or a slower MedTech recovery in Q4.',
    'Margins: the Q3 wage hike lands at the top of the 50-80 bp range; AI-led pass-backs to clients.',
    'Europe auto ER&D weakness (-3.9% YoY in Europe) spreading to North America.',
    'Rupee moves and hedge losses in other income (hedges taken near ₹92/US$ settling against a ~₹96 spot).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 21-Oct-2026: the 19-Oct-2026 results, press release and earnings call, results-day and next-day news and broker notes, and the 21-Oct closing price (Screener.in daily series; 20-Oct was a market holiday).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LTTS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)} vs ${act.rev}`);
