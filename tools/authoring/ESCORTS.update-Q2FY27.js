// Escorts Kubota Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 results, declared
// 20:24 IST after market hours). Writes data/raw/ESCORTS/research/updates/Q2FY27.json, read by public/update.html.
// New estimates/target/scenarios come from data/models/ESCORTS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js ESCORTS && node tools/authoring/ESCORTS.update-Q2FY27.js && node src/model.js ESCORTS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ESCORTS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ESCORTS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`ESCORTS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 3-Nov-2026 close). Results were declared on 2-Nov-2026 at 20:24 IST; the call was held the same day.
const SRC = {
  res: { t: 'Escorts Kubota Q2FY27 results (consolidated and standalone) and segment data, 2-Nov-2026, as reported by The Machine Maker (3-Nov-2026)', url: 'https://themachinemaker.com/news/escorts-kubota-reports-16-3-revenue-growth-in-q2-fy27/' },
  acp: { t: 'Autocar Professional, 2-Nov-2026 (results, cost lines, management statement)', url: 'https://www.autocarpro.in/news/escorts-kubota-q2-net-profit-drops-21-percent-to-rs-255-crore-as-raw-material-costs-rise-135650' },
  call: { t: 'Escorts Kubota Q2FY27 earnings call, 2-Nov-2026 (summaries: Quartr event page; Sovrenn results page, declared 2-Nov-2026 20:24 IST)', url: 'https://quartr.com/events/escorts-kubota-ltd-escorts-q2-26-27_FVCYSUNX' },
  sov: { t: 'Sovrenn results page: Q2FY27 consolidated figures and call notes (industry trend, price increase, costs, capex)', url: 'https://www.sovrenn.com/financial-results/escorts-kubota' },
  scr: { t: 'Screener.in quarterly results (consolidated, continuing operations) and daily price series (3-Nov-2026 close)', url: 'https://www.screener.in/company/ESCORTS/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions.volume._why, _marginWhy, as of 30-Sep-2026):
// tractors = Jul-Aug 2026 actual (Apr-Aug 55,665 less Q1 36,862 = 18,803) + September at -3% YoY (the initiation's Sep-Mar
// assumption; Sep-2025 18,244 = Q2FY26 33,881 less Jul-Aug 2025 15,637) = ~36,500; revenue = tractors x FY27E revenue per
// tractor (Rs12,607 cr / 1,40,354 = Rs8.98 lakh); EBITDA margin 12.3% (Q2-Q4 path); other income and depreciation = FY27E
// less Q1, spread evenly (Rs139 cr, Rs72 cr); interest Rs5 cr; tax 24% (FY27E effective rate).
const est = { trac: 18803 + Math.round(18244 * 0.97) };
est.rev = est.trac * 12607 / 140354;
est.ebitda = est.rev * 0.123; est.oi = (626 - 208) / 3; est.dep = (285 - 68) / 3;
est.pat = (est.ebitda + est.oi - est.dep - 5) * 0.76; est.eps = est.pat / sh;
const act = { rev: 3243.41, ebitda: 288, pat: 250.22, eps: 250.22 / sh, trac: 34017, oi: 123 };
const q1 = { rev: 3208, ebitda: 354, pat: 385.93, eps: 34.5, trac: 70879 - 34017, oi: 208 };
const ly = { rev: 2791.56, ebitda: 360, pat: 318.11, eps: 28.44, trac: Math.round(34017 / 1.004), oi: 134 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Tractors sold (units)', a: act.trac, e: est.trac, c: null, y: ly.trac, q: q1.trac, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Continuing operations; no exceptional items in Q2' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: ~${n0(est.trac)} tractors (Jul-Aug actual + September −3% YoY) × FY27E revenue per tractor ₹8.98 lakh, EBITDA margin 12.3%, other income and depreciation at the FY27E run-rate after Q1, 24% tax. Consolidated, continuing operations (Screener basis: EBITDA before other income). No pre-results consensus was found in public sources by the update date. Q2FY26 tractors derived from the reported +0.4% YoY.`,
  src: [SRC.res, SRC.acp, SRC.scr],
};

const ops = {
  // Page columns are labelled "QoQ CC / YoY CC" (TCS layout): here QoQ / YoY growth in rupees or units (first KPI row says so).
  verticals: [['Agri machinery revenue', -2.8, 10.6], ['Construction equipment revenue', 27.8, 58.6], ['Consolidated revenue', 1.1, 16.2]],
  geos: [['Tractor volumes', -7.7, 0.4], ['CE volumes', 31.3, 53.9], ['Agri machinery EBIT', -29.5, -32.6], ['CE EBIT', 87.6, 231], ['Consolidated EBITDA', -18.6, -20]],
  kpis: [
    ['Growth columns above', 'QoQ / YoY', '', 'Left: segment revenue; right: volumes and profit. Growth in ₹ or units (not constant currency); segment EBIT derived from reported margins'],
    ['Agri machinery revenue (₹ cr)', '2,690', '2,766', '+10.6% YoY; H1 ₹5,457 cr (+18.3%)'],
    ['Agri machinery EBIT margin (%)', '7.8', '10.8', '12.8% in Q2FY26; H1 9.3%'],
    ['Construction equipment revenue (₹ cr)', '536', '420', '+58.6% YoY; H1 ₹956 cr (+49.4%)'],
    ['CE EBIT margin (%)', '7.9', '5.4', '3.8% in Q2FY26: operating leverage'],
    ['CE volumes (units)', '1,764', '1,344', '+53.9% YoY'],
    ['Stock-in-trade purchases (₹ cr, standalone)', '574', '', '+274% YoY: traded Kubota-brand products'],
    ['Raw material cost (₹ cr, standalone)', '2,161', '', '+21.4% YoY vs revenue +16.3%'],
    ['Tractor industry trend', 'Sep ~−18%, Oct ~−16-17%', 'Apr-Aug ~+17%', 'Per management on the call'],
    ['Price increase', '3-3.5%', '', 'From mid-November (after the festive season)'],
  ],
  src: [SRC.res, SRC.acp, SRC.sov],
};

const quotes = [
  ['Company (results statement)', 'Profitability during the quarter was impacted by elevated commodity costs and changes in product mix.', 'acp'],
  ['Company (results statement)', 'Expects margins to improve gradually from Q4 and move closer to normal levels in FY28 (as reported).', 'res'],
  ['Management, earnings call (summary)', 'FY27 domestic tractor industry outlook was revised to marginal low-single-digit degrowth; H2 to decline by double digits on a high base.', 'call'],
  ['Management, earnings call (summary)', 'Tractor margins may remain pressured in Q3; recent price increases are expected to contribute more fully in Q4.', 'call'],
  ['Management, earnings call (summary)', 'Incremental cost pressure of ~2-3% expected in Q3 (steel, rubber, manpower); a ~3-3.5% price increase from mid-November.', 'sov'],
  ['Management, earnings call (summary)', 'CE industry growth of 15-16% expected in H2 FY27 after ~20% in H1; exports flattish in FY27, recovery possible next year.', 'call'],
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
    ['Tractor volume growth (%)', [5, 5, 7], [-1.5, 6, 7]],
    ['Revenue per tractor growth (%)', [4.0, 3.8, 3.2], [10.0, 3.8, 3.2]],
    ['EBITDA margin (%)', [12.0, 12.6, 13.0], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};
const pct = (a, b) => Math.round((a / b - 1) * 100);
const cut = i => pct(ne[i], oe[i]);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'ESCORTS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin hit harder than we feared and the tractor cycle has turned; FY27E EPS cut 12%, BUY retained on a cheaper stock',
  verdict: `A clear miss: EBITDA ${-pct(act.ebitda, est.ebitda)}% and PAT ${-pct(act.pat, est.pat)}% below our path as the margin fell to 8.9%. We cut FY27-29E EPS by ${-cut(0)}%, ${-cut(1)}% and ${-cut(2)}% and the target by ${-pct(V.tp, prev.tp)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} (10% below our initiation price) the stock offers ${Math.round(V.upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+16% YoY, +1% QoQ), close to our ₹${n0(est.rev)} cr despite ${n0(act.trac)} tractors (+0.4% YoY) against our ~${n0(est.trac)}: construction equipment revenue +59% (1,764 units) and traded Kubota-brand products made up for a September in which the tractor industry fell ~18%.`,
    `EBITDA margin 8.9% (Q2FY26 12.9%, Q1 11.0%, our 12.3%): commodity costs (steel, rubber, freight), labour and mix. Agri machinery EBIT margin fell to 7.8% from 12.8%; construction equipment improved to 7.9% from 3.8%. PAT ₹${n0(act.pat)} cr (−21% YoY) vs our ₹${n0(est.pat)} cr.`,
    'The cycle has turned faster than we assumed: the industry fell ~18% in September and 16-17% in October, and management now expects the FY27 domestic industry to decline by low single digits (double-digit H2 decline). Q3 brings another 2-3% of cost pressure; a 3-3.5% price increase from mid-November helps mainly in Q4.',
    `What changed: FY27E tractors −1.5% (was +5%), FY27E EBITDA margin 10.3% (was 12.0%), FY28-29E margins 12.0% / 12.6% (were 12.6% / 13.0%). The 23.5x Sep-28E P/E is unchanged; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    'We initiated on a thesis of share gains, a growing construction-equipment business and a large net-cash balance carrying the stock through a slower tractor year. The non-tractor parts held up better than expected (CE revenue +59% with margins doubling; revenue per tractor +11% in H1). The tractor part did not: the weak monsoon and the GST-cut base have turned industry volumes down earlier and harder, and commodity inflation has taken more margin than we modelled.',
    'Margins are the main change. We had assumed 12.3% for Q2-Q4; the quarter printed 8.9% and management guides to more pressure in Q3. We now model ~9.5% in Q3 and ~11.5% in Q4 as the price increase lands (FY27E 10.3%), and a recovery to 12.0% in FY28E, not back to the FY26 13.0% because volumes are off the peak. Each 50 bp of FY28E margin is worth ~₹5 of EPS (~3% of the target).',
    'Volumes: H1 tractors 70,879 (+10%); we assume H2 −12% (60,900), FY27E 1,31,800 (−1.5%), then +6% in FY28E off the lower base and +7% in FY29E (YEIDA capacity, exports through Kubota). Treasury of ~₹9,800 cr (about ₹880 a share) and other income of ~₹125-140 cr a quarter cushion earnings.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (23.5x P/E on Sep-28E EPS, derived at initiation from Escorts Kubota's own forward-P/E history and the auto OEMs' de-rating): a cyclical downturn was already in the bear case, and the quarter changes the earnings path, not the evidence behind the multiple. Five weeks on, nothing is rolled forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 3-Nov-2026 close of ₹${n0(M.price.last)}. The stock had already fallen ~11% from the initiation by 2-Nov (October tractor sales) and rose 0.7% on 3-Nov. The DCF (₹${n0(dcf.value)}) sits near the price: the upside rests on margins recovering in FY28.`,
    scen: [['Bear', SC.bear.tp, '19x: the downturn runs into FY28, margins stay ~10.5-11%'], ['Base', V.tp, '23.5x Sep-28E'], ['Bull', SC.bull.tp, '25.5x: quick volume recovery, commodity relief, margins ~13-14%']],
  },
  risks: [
    'A deeper or longer tractor downturn: the industry fell 16-18% in September-October; a weak rabi season would extend it into FY28.',
    'Commodity costs (steel, rubber) and the rupee: Q3 carries another 2-3% of cost pressure; the mid-November price increase may not stick in a falling market.',
    'Market share: competitive discounting in a down-cycle (Mahindra, TAFE, Sonalika) could hit realisations.',
    'Construction equipment is now a bigger part of profit growth; an infrastructure slowdown would remove the offset.',
    'Execution of the ~₹2,000 cr YEIDA greenfield plant and Kubota export ramp-up.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results (declared 20:24 IST), the earnings call the same day, results-day news, and the 3-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ESCORTS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS cuts ${cut(0)}/${cut(1)}/${cut(2)}%`);
