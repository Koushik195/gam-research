// Hexaware Technologies Q3CY26 (Jul-Sep 2026) results update, dated 29-Oct-2026: the trading day after the 28-Oct-2026
// results (board meeting; presentation and fact sheet filed 28-Oct 22:22 IST; earnings call 29-Oct 08:00 IST, before the
// market opened). Writes data/raw/HEXT/research/updates/Q3CY26.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/HEXT.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js HEXT && node tools/authoring/HEXT.update-Q3CY26.js && node src/model.js HEXT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HEXT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HEXT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`HEXT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 29-Oct-2026 close). The call was held at 08:00 IST on 29-Oct (transcript filed 5-Nov-2026;
// quotes are cited to the call). No pre-results consensus was collected (web search unavailable to us at writing).
const SRC = {
  ppt: { t: 'Hexaware Q3CY26 investor presentation and fact sheet, filed with NSE/BSE 28-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/852e83db-a2fb-475e-b253-6ab8b7a56610.pdf' },
  call: { t: 'Hexaware Q3CY26 earnings call, 29-Oct-2026 08:00 IST (transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f12e78ea-d988-4b4f-b0f3-dcea273677db.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBIT = operating profit less depreciation) and daily NSE price (29-Oct-2026 close)', url: 'https://www.screener.in/company/HEXT/consolidated/' },
};

// GAM's implied Q3CY26 estimate: the initiation's H2 path (assumptions.usdBuild._why / _marginWhy / _otherIncomeWhy):
// US$ revenue +2.0% QoQ on Q2's US$405.4 m, Rs95.0/US$, EBIT margin 13.7%; other income = half of H2 interest (Rs13.0 cr)
// + Rs1.25 cr misc - the US$5 m Q3 hedge loss guided on 30-Jul (Rs47.5 cr); finance cost = half of the H2 remainder
// (Rs125 cr - H1 Rs61.8 cr); tax 25.5%.
const est = { usd: 405.4 * 1.02 };
est.rev = est.usd * 95.0 / 10; est.ebit = est.rev * 0.137;
est.pat = (est.ebit + 13.0 + 1.25 - 47.5 - (125 - 61.8) / 2) * (1 - 0.255); est.eps = est.pat / sh;
const BASIC = 429.4 / 7.06; // basic weighted shares (cr) implied by reported PAT and EPS
const act = { rev: 3933.1, usd: 411.9, ebit: 479.1, ebitAdj: 3933.1 * 0.138, pat: 429.4, patAdj: 3933.1 * 0.094, eps: 7.06 };
act.epsAdj = act.patAdj / BASIC;
const q2 = { rev: 3845.2, usd: 405.4, ebit: 523.6, pat: 330.2, eps: 5.41 };
const q3ly = { rev: 3483.6, usd: 394.8, ebit: 512.4, pat: 369.9, eps: 6.09 };
const mg = (o, k = 'ebit') => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q3CY26A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q3CY25', 'YoY', 'Q2CY26', 'QoQ'],
  rows: [
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: q3ly.usd, q: q2.usd, f: 'n1' },
    { k: 'CC growth QoQ (%)', a: 1.7, e: 2.0, c: null, y: null, q: 4.4, f: 'pct', pp: true, note: 'Q2CY26 = reported US$ growth' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q3ly.rev, q: q2.rev, f: 'n0' },
    { k: 'EBIT, adjusted (₹ cr)', a: act.ebitAdj, e: est.ebit, c: null, y: q3ly.ebit, q: q2.ebit, f: 'n0' },
    { k: 'EBIT margin, adjusted (%)', a: 13.8, e: mg(est), c: null, y: mg(q3ly), q: mg(q2), f: 'pct', bp: true },
    { k: 'EBIT margin, reported (%)', a: mg(act), e: mg(est), c: null, y: mg(q3ly), q: mg(q2), f: 'pct', bp: true },
    { k: 'PAT, adjusted (₹ cr)', a: act.patAdj, e: est.pat, c: null, y: q3ly.pat, q: q2.pat, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: q3ly.pat, q: q2.pat, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: q3ly.eps, q: q2.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (US$ +2.0% QoQ, ₹95.0/US$, EBIT margin 13.7%, US$5 m hedge loss, 25.5% tax). Adjusted EBIT (13.8%) excludes ₹64 cr of one-offs: impairment and amortisation of acquired customer contracts (1.4% of revenue) and CEO-exit costs (0.2%). Adjusted PAT (9.4%) also excludes a net earn-out reversal (+4.2%: SMC Squared +5.3%, CyberSolve -1.1%) and ~US$6 m of Netherlands restructuring (1.5%), after tax. No consensus was on file for this note.`,
  src: [SRC.ppt, SRC.scr],
};

// Verticals and geographies: US$ growth (%), QoQ and YoY, from the presentation and the call.
const ops = {
  verticals: [['Financial Services', 3.0, 2.4], ['Healthcare & Insurance', -0.4, 6.3], ['Manufacturing & Consumer', 1.8, 3.0], ['Professional Services', 0.3, 7.8], ['Banking', 6.6, 13.5], ['Travel & Transportation', -3.5, -8.5], ['Technology, Products & Platforms', 7.2, 9.7]],
  geos: [['Americas (73.5%)', 1.5, 1.1], ['Europe (20.2%)', 3.1, 12.8], ['Asia Pacific (6.3%)', -1.6, 20.0], ['BPS services (11.8%)', 4.7, 5.3]],
  kpis: [
    ['Headcount', '35,887', '34,506', 'Net +1,381; IT +386, the rest BPS for seasonal demand'],
    ['IT voluntary attrition, LTM (%)', '11.1', '11.2', ''],
    ['IT utilisation (%)', '84.9', '84.8', 'Excludes platform staff from Q2CY26'],
    ['Onshore share of IT revenue (%)', '53.1', '52.0', 'Rebadge-led engagements and ramps'],
    ['Top-5 / top-10 clients, LTM (%)', '24.7 / 35.4', '25.3 / 35.7', ''],
    ['US$20 m+ / US$10 m+ clients', '17 / 32', '16 / 34', 'Year ago 15 / 30'],
    ['DSO (days)', '77', '78', ''],
    ['LTM OCF / reported PAT (%)', '109.6', '124.7', ''],
    ['Cash and investments (US$ m)', '199', '176', 'Debt-free'],
    ['Effective tax rate (%)', '21.0', '25.1', 'Earn-out reversal not taxable'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Vivek Jetley, CEO (first call)', 'Revenue for the quarter was $412 million. It was up 1.6% sequentially. Now, this was below our expectations, and it reflects the softness in one of our GSE clients and slower than anticipated progress in selected large deals.', 'call'],
  ['Vivek Jetley, CEO', 'As I\'m starting off this quarter, we will not be providing an outlook for the current quarter, Q4CY26. We will ensure that our team and I can confidently stand behind our next outlook.', 'call'],
  ['Vivek Jetley, CEO', 'We\'d actually expected some of those deals to have already closed ... We can actually see all of those close in Q4. We can see some of them close in Q1.', 'call'],
  ['Vikash Jain, CFO', 'We expect Q4 to follow the seasonal pattern you have seen from us in previous years ... the usual effect of furloughs and fewer working days leading to a sequential decline.', 'call'],
  ['Vikash Jain, CFO', 'The merit increase impact is close to 100 bps ... we are narrowing the full year margin range to be in the range of 13 to 13.5%.', 'call'],
  ['Vikash Jain, CFO', 'On a go forward basis, we expect this [Netherlands restructuring] to improve our annual operating margins by 40 bps every year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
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
    ['US$ revenue growth (%)', [5.6, 6.7, 7.7], [5.0, 5.5, 7.5]],
    ['INR/US$', [94.5, 96.4, 97.8], [94.9, 96.4, 97.8]],
    ['EBIT margin, reported (%)', [13.6, 13.9, 14.1], F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
  note: 'CY26E is reported: 9M actuals (incl. Q3\'s ₹165 cr earn-out credit, ₹59 cr Netherlands restructuring and ₹64 cr of EBIT one-offs) plus Q4E. Before those items CY26E EBIT is ~13.3%.',
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ch = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'HEXT', quarter: 'Q3CY26', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A new CEO pulls the outlook and Q4 will dip: estimates cut 4-5%, target ₹500, SELL after the October rally',
  verdict: `In line on revenue and adjusted margin, but the guidance is gone and the exit rate is lower. We cut CY27-28E EPS by ${Math.abs(ch(1))}% / ${Math.abs(ch(2))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL (was HOLD).`,
  takeaways: [
    `Revenue US$${act.usd} m (+1.6% QoQ, CC +1.7%; +4.3% YoY), a shade below our +2.0% and, by management's own account, "below our expectations": a GSE client is cutting costs and large deals in H&I and Travel are closing late. Banking (+6.6% QoQ), TPP (+7.2%) and Financial Services (+3.0%) grew; H&I (−0.4%, lower asset revenue) and Travel (−3.5%, Middle East) did not.`,
    `Adjusted EBIT margin 13.8% (+17 bp QoQ; our 13.7%); reported 12.2% after ₹64 cr of acquisition and CEO-exit one-offs. Reported PAT ₹${n0(act.pat)} cr (+16% YoY) is flattered by a net ₹165 cr earn-out reversal; adjusted PAT ~₹${n0(act.patAdj)} cr, ~5% above our path (lower hedge losses and finance cost).`,
    'The new CEO (Vivek Jetley, from 28-Oct) gave no Q4 outlook, said Q4 will follow the usual seasonal decline (the 6-7% CC guide needed ~4-5% QoQ) and will set out a strategy with the CY26 results. A ~100 bp merit increase from 1-Oct; CY26 adjusted EBIT guide narrowed to 13-13.5% (from 13-14%). Netherlands restructuring: ~US$6 m now, +40 bp a year from CY27.',
    `What changed: Q4CY26E US$ revenue −1% QoQ cuts the carry-over into CY27; we lower CY27E US$ growth to 5.5% (was 6.7%) and EBIT margin to 13.6% / 13.9% for CY27-28E (−30 / −20 bp). The 17x Sep-28E P/E is unchanged; the stock had run up ~16% into results (to ₹${n0(572.25)}) and fell 5.9% on 29-Oct.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that the 6-7% CC guidance was too high (four large ramps had slipped, Q4 is seasonally weak, Travel is shrinking) and that margins would stay in the 13.5-14% band. Q3 confirms both: growth of 1.7% CC left Q4 needing 4-5%, which management has now declined to promise, and adjusted EBIT of 13.8% came with a merit hike that will take ~100 bp off Q4. The quarter itself was close to our numbers; the outlook is weaker.',
    'Revenue: we model Q4CY26 at US$407.8 m (−1.0% QoQ, against −1.5% in Q4CY25), giving CY26E US$1,613.6 m (+5.0%, was +5.6%). That lowers the exit rate and so the carry-over into CY27 (~1.1%, was ~2.5%). Delayed deals are "not lost" and vendor consolidations have mostly gone Hexaware\'s way, so we assume a normal in-year build: CY27E +5.5%, CY28E +7.5%. A new CEO resetting forecasting after several guidance misses argues for a conservative base.',
    'Margins: CY26E reported EBIT 12.9% (~13.3% adjusted, mid-guide) with Q4E at 12.5%. CY27-28E edge up to 13.6% / 13.9% (Netherlands +40 bp, utilisation ~85%), but stay below the initiation path because the merit cycle moved forward and a new CEO\'s 90-day review is more likely to add investment than cut it. Reported CY26E PAT rises to ₹' + n0(F.pat[0]) + ' cr on the non-cash earn-out credit; it does not enter the valuation.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (17x P/E on Sep-28E EPS: Hexaware's own 20.4x median one-year-forward P/E since Aug-2025, adjusted for the IT peers' 16.6% de-rating) and roll nothing forward: a month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 29-Oct-2026 close of ₹${n0(M.price.last)}. The rating moves to SELL because the price rose (+9% since our initiation at ₹${n0(prev.price)}, after an October rally that took it to ₹605 on 21-Oct) while the target fell 4%: at ${r1(M.price.last / ne[1])}x CY27E EPS the stock prices a faster recovery than the company is now willing to guide to.`,
    scen: [['Bear', SC.bear.tp, '15x: the strategy review resets growth to 3-5%, AI deflation reprices renewals, EBIT near 13%'], ['Base', V.tp, '17x Sep-28E'], ['Bull', SC.bull.tp, '25.5x: delayed deals close in Q4-Q1, the new CEO\'s plan restores ~10% growth, EBIT ~15%']],
  },
  risks: [
    'Upside: delayed large deals close in Q4CY26-Q1CY27 and the CY27 outlook (with the CY26 results) is stronger than we model; the Anthropic partnership turns into priced work.',
    'Upside: the new CEO accelerates cost actions beyond the Netherlands; earn-out reversals and lower hedge losses lift reported EPS.',
    'Downside: the GSE client\'s cost cuts deepen (two GSEs are among the top-3 clients); Travel and Middle East weakness persists.',
    'Downside: a strategy reset brings investment and a lower margin path; further acquisition write-downs (SMC Squared GCC business).',
    'Rupee: appreciation hurts revenue and margin; the hedge book adds ~US$4 m / US$3 m of losses in Q4CY26 / Q1CY27. The promoter\'s fully pledged 74.3% stake is an overhang.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results, investor presentation and fact sheet, the 29-Oct earnings call (08:00 IST), and the 29-Oct closing price (Screener.in, NSE). No pre-results consensus and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q3CY26.json'), JSON.stringify(out, null, 1));
console.log(`HEXT Q3CY26 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est US$ ${r1(est.usd)} rev ${Math.round(est.rev)} EBIT ${Math.round(est.ebit)} PAT ${Math.round(est.pat)} vs act ${act.usd}/${act.rev}/${Math.round(act.ebitAdj)} adj/${Math.round(act.patAdj)} adj`);
