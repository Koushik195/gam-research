// Schaeffler India Q3CY26 results update (dated 30-Oct-2026: results filed 27-Oct-2026, analyst call 29-Oct-2026;
// the update is dated the trading day after the call so the call can be cited). December year-end: Q3CY26 = Jul-Sep 2026.
// Writes data/raw/SCHAEFFLER/research/updates/Q3CY26.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SCHAEFFLER.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js SCHAEFFLER && node tools/authoring/SCHAEFFLER.update-Q3CY26.js && node src/model.js SCHAEFFLER
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SCHAEFFLER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SCHAEFFLER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`SCHAEFFLER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  call: { t: 'Schaeffler India Q3CY26 analyst/investor call, 29-Oct-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=2716d187-24a9-44f6-b3b9-69607de00d33.pdf' },
  acp: { t: 'Autocar Professional, 27-Oct-2026: Q3CY26 consolidated and standalone results, KRSV (Koovers) loss', url: 'https://www.autocarpro.in/news/schaeffler-india-q3-2026-net-profit-rises-21-percent-to-rs-349-crore-as-revenues-expand-135509' },
  iw: { t: 'Investywise, 27-Oct-2026: Q3CY26 and 9M CY26 standalone results', url: 'https://www.investywise.com/schaeffler-india-q3-2026-financial-results-announced/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, excludes other income) and weekly closes', url: 'https://www.screener.in/company/SCHAEFFLER/consolidated/' },
};

// Q3CY26 actual (consolidated, Screener basis) and GAM's implied estimate. The initiation's CY26E (revenue Rs11,144 cr,
// EBITDA Rs2,028 cr) less H1 CY26 actuals (Rs5,347 cr / Rs977 cr) leaves H2 revenue Rs5,797 cr (+12.4% on H2 CY25
// Rs5,159 cr) at an 18.13% margin. Q3 estimate = Q3CY25 revenue x 1.124 at 18.13%; PAT = (EBITDA - depreciation
// Rs92 cr + other income Rs37 cr (Q2) - finance cost Rs1 cr) x (1 - 26% tax).
const init26 = { sales: init.estimates.sales[0], ebitda: init.estimates.ebitda[0] }, h1 = { sales: 2586 + 2761, ebitda: 478 + 499 }, h2cy25 = 2435 + 2724;
const h2g = (init26.sales - h1.sales) / h2cy25, h2m = (init26.ebitda - h1.ebitda) / (init26.sales - h1.sales);
const est = { rev: 2434.65 * h2g }; est.ebitda = est.rev * h2m; est.pat = (est.ebitda - 92 + 37 - 1) * 0.74; est.eps = est.pat / sh;
const act = { rev: 3089.42, ebitda: 537, pbt: 475, pat: 349.06, eps: 22.33, oi: 32.92 };
const q3cy25 = { rev: 2434.65, ebitda: 456, pbt: 395, pat: 289, eps: 18.51 };
const q2cy26 = { rev: 2761, ebitda: 499, pbt: 443, pat: 326, eps: 20.84 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q3CY26A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q3CY25', 'YoY', 'Q2CY26', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q3cy25.rev, q: q2cy26.rev, f: 'n0' },
    { k: 'Standalone revenue (₹ cr)', a: 3005.79, e: null, c: null, y: 2360.14, q: 3005.79 / 1.121, f: 'n0', note: 'Q2 derived from the reported +12.1% QoQ' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q3cy25.ebitda, q: q2cy26.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q3cy25), q: mg(q2cy26), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: (est.ebitda - 92 + 37 - 1), c: null, y: q3cy25.pbt, q: q2cy26.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q3cy25.pat, q: q2cy26.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q3cy25.eps, q: q2cy26.eps, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation: H2 CY26 revenue +${r1((h2g - 1) * 100)}% YoY at a ${r1(h2m * 100)}% EBITDA margin (CY26E less H1 actuals). Consolidated, Screener basis (EBITDA excludes other income; the company's own 18.7% standalone EBITDA margin includes it). No pre-results consensus found.`,
  src: [SRC.acp, SRC.iw, SRC.scr],
};

// Division growth (standalone, as presented on the call). The page's columns read QoQ / YoY.
const ops = {
  verticals: [['Automotive Technologies (37% of sales)', 17.3, 35.0], ['Vehicle Lifetime Solutions (11%)', 2.0, 22.0], ['Bearings & Industrial Solutions (35%)', 10.2, 14.7], ['Exports / intercompany (17%)', 12.7, 46.3], ['Standalone revenue', 12.1, 27.4]],
  geos: [['Consolidated revenue', r1((act.rev / q2cy26.rev - 1) * 100), r1((act.rev / q3cy25.rev - 1) * 100)], ['EBITDA (Screener basis)', r1((act.ebitda / q2cy26.ebitda - 1) * 100), r1((act.ebitda / q3cy25.ebitda - 1) * 100)], ['Consolidated PAT', r1((act.pat / q2cy26.pat - 1) * 100), r1((act.pat / q3cy25.pat - 1) * 100)], ['9M CY26 standalone revenue (YoY)', null, 21.4], ['9M CY26 standalone PBT (YoY)', null, 17.9]],
  kpis: [
    ['Standalone EBITDA margin, company basis (%)', '18.7', '19.1', 'Input costs (fuel, freight, West Asia), e-mobility mix'],
    ['Consolidated EBITDA margin, company basis (%)', '17.7', '–', 'After Koovers (KRSV) at −17.6% EBITDA'],
    ['Koovers (KRSV) revenue (₹ cr)', '83.7', '–', 'Net loss ₹19.6 cr in the quarter'],
    ['Raw-material inflation (% of sales)', '~1.1', '–', 'Half recovered; 80-85% usually recovered, retrospectively, over 4-6 months'],
    ['Working capital (% of sales)', '~19', '–', 'E-mobility inventory build for Q4 demand; receivables'],
    ['Free cash flow (₹ cr)', '41', '–', '9M CY26: ₹274 cr'],
    ['Capex (₹ cr)', '182', '–', '9M ₹357 cr; CY26 ₹500 cr "surely"'],
    ['Exports by destination', 'Europe 45%', '', 'Asia Pacific 35%; rest China and Americas'],
    ['Traded goods (% of sales)', '<20', '', 'Localisation target raised from 80% to 85%'],
  ],
  src: [SRC.call, SRC.acp],
};

const quotes = [
  ['Harsha Kadam, MD & CEO', 'The margins did come under pressure due to the increased input costs as a result of the volatility that is existing in the market and also the West Asia crisis, which has impacted the energy cost and the fuel prices.', 'call'],
  ['Hardevi Vazirani, CFO', 'As a percentage of quarterly sales, it is around 1.1% approximately. And 50% of it is already recovered. And 50% of it is currently under negotiation stage with several customers.', 'call'],
  ['Hardevi Vazirani, CFO', 'It takes close to 4 to 6 months for the recovery. And mostly, it is retrospective effect.', 'call'],
  ['Hardevi Vazirani, CFO', 'The Q4 that we are looking would be slightly lower than that unless and until some surprise comes ... it\'s not a permanent thing.', 'call'],
  ['Hardevi Vazirani, CFO', 'Looking at our customers ... they are pretty [confident] that this is going to go well into 2027, at least for some quarters of 2027.', 'call'],
  ['Hardevi Vazirani, CFO', 'It is because of an unbudgeted increase in the demand for e-mobility ... very likely, these inventories will be sold out. So, by December, we will see the correction.', 'call'],
  ['Harsha Kadam, MD & CEO', 'The promoter has planned to come down to 2/3 ... close to 67% to 68%. So, it is only minor monetization of shares.', 'call'],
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
    ['Revenue growth (%)', [15.1, 11.7, 11.4], F.sales.map((s, i) => r1((s / (i ? F.sales[i - 1] : 9686) - 1) * 100))],
    ['Automotive Technologies growth (%)', [25.4, 15.0, 13.0], [29.8, 13.0, 13.0]],
    ['Exports (ICX) growth (%)', [21.1, 14.0, 12.0], [31.5, 10.0, 12.0]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ups = r1(V.upside), rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'SCHAEFFLER', quarter: 'Q3CY26', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: ups, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth surprise everywhere, margin squeezed by input costs. Estimates up 1-3%, upgrade to BUY on the price fall',
  verdict: `A big revenue beat (+27% YoY vs our ~+12%) with a 75 bp margin miss; PAT 7% above our path. We raise CY26-28E EPS by ${chgEps(0)}% / ${chgEps(1)}% / ${chgEps(2)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: we move from HOLD to ${rating}.`,
  takeaways: [
    `Consolidated revenue ₹${n0(act.rev)} cr, +26.9% YoY and +11.9% QoQ, against our implied ₹${n0(est.rev)} cr. Every division grew double digits: Automotive Technologies +35% (GST 2.0, e-mobility), exports +46% (Q3 is the seasonal peak for group billing), aftermarket +22%, industrial bearings +14.7%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+17.8% YoY) but margin fell to ${r1(mg(act))}% from ${r1(mg(q2cy26))}% in Q2 (our ${r1(mg(est))}%): raw-material inflation of ~1.1% of sales is only half recovered, fuel and freight costs rose with the West Asia crisis, and e-mobility and exports dilute the mix. Koovers lost ₹19.6 cr.`,
    `PAT ₹${n0(act.pat)} cr (+20.8% YoY), 7% above our path on the revenue beat. Cash conversion was weak: working capital rose to ~19% of sales (e-mobility inventory for Q4), free cash flow only ₹41 cr; capex ₹182 cr, the highest quarter of the year.`,
    `What changed: we lift CY26E revenue growth to 19.7% (was 15.1%) and CY27E/28E revenue by 3%, but cut margins 30 bp (CY26E), 30 bp (CY27E) and 20 bp (CY28E). The 41.5x Sep-28E P/E is unchanged. The stock has fallen 8% since our initiation, so the same thesis now carries ${Math.round(V.upside)}% upside: BUY.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens the growth half of our thesis and weakens the margin half. Revenue growth broadened beyond automotive: industrial bearings returned to double digits (+14.7% YoY, +10.2% QoQ) on two-wheelers, raw materials, wind and distribution, and exports ran far above the 15-20% we had assumed. Management cautions that Q3 is the seasonal export peak and that the Q3 run rate is not a new baseline, so we model a slower Q4 (implied consolidated revenue ₹3,153 cr, +15.7% YoY) and only +10% export growth in CY27E.',
    'Margins are the debate. We had assumed that FX and steel indexation would lift H2; instead input, fuel and freight costs rose faster than prices. Recovery is retrospective and takes 4-6 months, and 80-85% is usually recovered, so part of the squeeze reverses in Q4-Q1. But the mix is shifting to lower-margin e-mobility and exports, and Koovers still loses ~18% at EBITDA. We now model 17.9% / 18.1% / 18.4% for CY26-28E (was 18.2% / 18.4% / 18.6%).',
    'Net effect: CY27E EPS rises ~1% and CY28E ~2%: more revenue, less margin. The other new fact is the promoter: Schaeffler AG has told the exchanges it intends to sell down to about two-thirds (from 74%). That is an overhang on the stock, not on the business; the parent keeps control, and no change to the royalty or export arrangements has been announced.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (41.5x P/E on Sep-28E EPS = 0.25 x CY27E + 0.75 x CY28E, derived at initiation from Schaeffler's own forward-P/E history and the peers' re-rating) and roll nothing forward: one month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 30-Oct-2026 close of ₹${n0(M.price.last)}. The upgrade to BUY comes mostly from the price: the stock fell from ₹${n0(prev.price)} at initiation to a 52-week low of ₹3,473 on 23-Oct, before recovering 3% in results week. The DCF (₹${n0(dcf.value)}) still says the multiple prices in growth well beyond our 15-year path.`,
    scen: [['Bear', SC.bear.tp, '35.5x: auto cycle turns after the GST boost, exports fall back, input costs unrecovered, margin ~16.5%'], ['Base', V.tp, '41.5x Sep-28E'], ['Bull', SC.bull.tp, '46.5x: e-mobility and exports keep compounding, cost recovery lifts margin to ~19.4%']],
  },
  risks: [
    'Input costs: if fuel, freight and steel stay high and customers resist retrospective price increases, margins stay near 17%.',
    'Auto cycle: the GST 2.0 boost enters the base from Q4CY26; management sees strength "well into 2027" only for some quarters.',
    'Exports are allocated quarterly by the parent with 90-120 days of visibility; Q3 was a seasonal peak.',
    'Promoter sell-down to ~67-68% (stated intent) is a supply overhang; Vitesco India stays outside the listed company.',
    'Working capital and cash conversion: Q3 free cash flow ₹41 cr; e-mobility inventory must unwind by December.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 27-Oct-2026 results filing as reported that day, the 29-Oct-2026 analyst call, and the 30-Oct closing price (Screener.in weekly series). The call transcript was filed with the exchanges later; quotes are as spoken on 29-Oct. Estimates are calendar years (December year-end).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q3CY26.json'), JSON.stringify(out, null, 1));
console.log(`SCHAEFFLER Q3CY26 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}, est EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) vs ${act.ebitda}, est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
