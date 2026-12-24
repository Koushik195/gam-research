// Meesho Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results, released after
// market hours). Writes data/raw/MEESHO/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/MEESHO.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js MEESHO && node tools/authoring/MEESHO.update-Q2FY27.js && node src/model.js MEESHO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MEESHO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MEESHO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const OLD = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'MEESHO.json'), 'utf8')); // the 30-Sep initiation model
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`MEESHO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, A = M.forecast.assumptions;
const OF = OLD.forecast.F, OA = OLD.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 29-Oct-2026). Meesho's shareholders' letter is filed with BSE/NSE; figures
// below are as reported on results day by Upstox, Inc42 and IndMoney, cross-checked with Screener's quarterly table.
const SRC = {
  up: { t: 'Meesho Q2FY27 results and statement of Vidit Aatrey, as reported by Upstox (28-Oct-2026, 17:53 IST)', url: 'https://upstox.com/news/market-news/earnings/meesho-q2-fy-27-results-net-loss-narrows-to-132-crore-yo-y-net-merchandise-value-grows-23/article-202569/' },
  inc: { t: 'Inc42, Meesho Q2 results (28-Oct-2026): segment results, P&L lines', url: 'https://inc42.com/buzz/meesho-q2-loss-narrows-68-yoy-to-%e2%82%b9132-cr-revenue-jumps-34-yoy/' },
  ind: { t: 'IndMoney, Meesho Q2 results (29-Oct-2026): orders, contribution, cost lines as % of NMV', url: 'https://www.indmoney.com/blog/stocks/meesho-loss-narrows-growth-slows' },
  call: { t: 'Meesho Q2FY27 earnings call, 28-Oct-2026 (summary by Quartr)', url: 'https://quartr.com/events/meesho-limited-meesho-q2-26-27_FRtXpLfV' },
  mosl: { t: 'Motilal Oswal results review, 28-Oct-2026 (via DSIJ): estimates, BUY, TP ₹265', url: 'https://insights.dsij.in/markets/reports/report-details/meesho-ltd/45911' },
  scr: { t: 'Screener.in quarterly results (consolidated); price 29-Oct-2026', url: 'https://www.screener.in/company/MEESHO/consolidated/' },
};

// GAM's implied Q2 estimate, from the initiation (assumptions of 30-Sep-2026): FY27E NMV +30% needs +29% over Q2-Q4
// after Q1's +34%; the initiation flagged Q2 as soft because the Mega Blockbuster Sale moved into Q3, so we take
// Q2 at +22% YoY (the Q2-Q4 requirement less ~7 pp of sale shift, recovered in Q3). Marketplace revenue 31.8% of NMV,
// marketplace adjusted EBITDA −1.5% of NMV (FY27E), new initiatives ¼ of FY27E revenue (₹50 cr) and loss (₹180 cr),
// ESOP ¼ of ₹170 cr; other income 6.5% on the ₹6,521 cr Jun-26 cash, depreciation and finance cost ¼ of FY27E; no tax.
const est = { nmv: 10515 * 1.22 };
est.mpRev = est.nmv * OA.segments[0].revPct[0] / 100; est.rev = est.mpRev + 50.02 / 4;
est.mpAe = est.nmv * OA.segments[0].marginPct[0] / 100; est.niAe = -180.07 / 4;
est.ebitda = est.mpAe + est.niAe - OA.esop[0] / 4; est.oi = 6521 * 0.065 / 4;
est.pat = est.ebitda + est.oi - OF.dep[0] / 4 - OA.interest[0] / 4;
const act = { nmv: 12911, orders: 819, rev: 4132, mpAe: -130.5, niAe: -41.6, ebitda: -229, cm: 6.0, pat: -132.4, oi: 127.4 };
const q1 = { nmv: 11614, orders: 725, rev: 3713, mpAe: -139, niAe: -39, ebitda: -225, cm: 4.6, pat: -132.8 };
const ly = { nmv: 10515, orders: 699, rev: 3074, mpAe: -371, niAe: -13.5, ebitda: -456, cm: 3.3, pat: -411.4 };
const pn = o => o.mpAe / o.nmv * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'NMV (₹ cr)', a: act.nmv, e: est.nmv, c: null, y: ly.nmv, q: q1.nmv, f: 'n0', note: '' },
    { k: 'Placed orders (mn)', a: act.orders, e: null, c: null, y: ly.orders, q: q1.orders, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Contribution margin (% NMV)', a: act.cm, e: null, c: 5.3, y: ly.cm, q: q1.cm, f: 'pct', bp: true },
    { k: 'Marketplace adj. EBITDA (₹ cr)', a: act.mpAe, e: null, c: null, y: ly.mpAe, q: q1.mpAe, f: 'n0' },
    { k: 'Marketplace adj. EBITDA (% NMV)', a: pn(act), e: pn(est), c: null, y: pn(ly), q: pn(q1), f: 'n1', bp: true },
    { k: 'New initiatives adj. EBITDA (₹ cr)', a: act.niAe, e: null, c: null, y: ly.niAe, q: q1.niAe, f: 'n0' },
    { k: 'Reported EBITDA (₹ cr)', a: act.ebitda, e: null, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Reported EBITDA margin (%)', a: act.ebitda / act.rev * 100, e: est.ebitda / est.rev * 100, c: null, y: ly.ebitda / ly.rev * 100, q: q1.ebitda / q1.rev * 100, f: 'n1', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: null, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT margin (%)', a: act.pat / act.rev * 100, e: est.pat / est.rev * 100, c: -150 / act.rev * 100, y: ly.pat / ly.rev * 100, q: q1.pat / q1.rev * 100, f: 'n1', bp: true },
  ],
  note: `GAM est. = the path implied by the initiation: NMV +22% YoY (FY27E +30%, less ~7 pp as the Mega Blockbuster Sale moved into Q3), marketplace revenue 31.8% and adjusted EBITDA −1.5% of NMV, new-initiative loss and ESOP at a quarter of FY27E, other income 6.5% on Jun-26 cash. In ₹ that is marketplace adj. EBITDA (${n0(-est.mpAe)}), new initiatives (${n0(-est.niAe)}), reported EBITDA (${n0(-est.ebitda)}) and PAT (${n0(-est.pat)}): losses are compared as margins so that a smaller loss reads as a beat. Consensus = Motilal Oswal's estimates (contribution margin 5.3%, loss ₹150 cr). On a festive-aligned basis (90 days to Dussehra) NMV grew 33%. Losses in brackets; YoY/QoQ on a loss show the change in the loss.`,
  src: [SRC.up, SRC.inc, SRC.mosl, SRC.scr],
};

const ops = {
  verticals: [['NMV (festive-aligned, 90 days to Dussehra)', null, 33], ['NMV (reported)', r1((act.nmv / q1.nmv - 1) * 100), 23], ['Placed orders', r1((act.orders / q1.orders - 1) * 100), 17], ['Marketplace revenue', 11.1, 34], ['Meesho Mall NMV', null, 81], ['Content-commerce NMV', null, 160]],
  geos: [['Annual transacting users (284 mn)', r1((284 / 274 - 1) * 100), 21], ['Annual transacting sellers (1.13 mn)', r1((1.13 / 1.04 - 1) * 100), 60], ['Order frequency (10.4 a year)', r1((10.4 / 10.33 - 1) * 100), 7], ['First-time buyers', 16, null], ['New initiatives revenue (₹11.7 cr; Kirana Club from Q2)', r1((11.7 / 6 - 1) * 100), r1((11.7 / 2.3 - 1) * 100)]],
  kpis: [
    ['Contribution margin (% NMV)', '6.0', '4.6', 'Q2FY26 3.3%; lower returns (RTO) and Valmo network gains'],
    ['Advertising and promotion (% NMV)', '2.9', '2.1', 'Festive customer acquisition'],
    ['Server cost (% NMV)', '2.3', '1.9', 'Back to baseline by Q4FY27 (call); GPU capacity tight'],
    ['Marketplace contribution (₹ cr)', '775', '531', 'Q2FY26 ₹349 cr'],
    ['Share-based pay (₹ cr, derived)', '~57', '40', 'Reported EBITDA less segment adjusted EBITDA'],
    ['Free cash flow (₹ cr)', '345', '(226)', 'Quarterly; trailing twelve months still negative'],
    ['Cash and treasury (₹ cr)', '7,048', '6,521', 'Kirana Club (₹202 cr) to close in Q3; ₹75 cr more into Meesho Grocery'],
    ['Average order value (₹, NMV/orders)', `${n0(act.nmv * 1e7 / (act.orders * 1e6))}`, `${n0(q1.nmv * 1e7 / (q1.orders * 1e6))}`, `Q2FY26 ₹${n0(ly.nmv * 1e7 / (ly.orders * 1e6))}: value now leads growth`],
  ],
  src: [SRC.up, SRC.inc, SRC.ind, SRC.call],
};

const quotes = [
  ['Vidit Aatrey, Chairman, MD & CEO', 'More consumers are shopping on Meesho, and they are shopping more frequently, even as first-time buyers grew', 'up'],
  ['Vidit Aatrey, Chairman, MD & CEO', 'This momentum extended into the festive season, with NMV growing 33% year-on-year', 'up'],
  ['Vidit Aatrey, Chairman, MD & CEO', 'Contribution Margin expanded to 6.0% of NMV, driven by logistics efficiencies and improved monetisation.', 'up'],
  ['Vidit Aatrey, Chairman, MD & CEO', 'As we grow, the benefits of scale are increasingly translating into stronger platform economics.', 'up'],
  ['Meesho management, Q2FY27 results', 'As we flagged last quarter, our Mega Blockbuster Sale (MBS) moved from Q2 last year to Q3 this year', 'inc'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const mpOld = OA.segments[0], mpNew = A.segments[0];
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
    ['NMV growth (%)', mpOld.growth, mpNew.growth],
    ['Marketplace revenue (% NMV)', mpOld.revPct, mpNew.revPct],
    ['Marketplace adj. EBITDA margin (% NMV)', mpOld.marginPct, mpNew.marginPct],
    ['Share-based pay (₹ cr)', OA.esop, A.esop],
  ],
};

const P = V.sotp.parts, pp = n => P.find(p => p.name === n);
const mkt = pp('Marketplace'), ni = pp('New initiatives'), nc = P.find(p => /Net cash/.test(p.name));
const dcf = V.blend.methods.find(m => m.key === 'dcf'), ev = V.blend.methods.find(m => m.key === 'ev');
const out = {
  symbol: 'MEESHO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margins beat as logistics costs fall; order growth slows to 17%. Losses trimmed, target unchanged: SELL',
  verdict: `A margin beat on in-line order value. We cut FY27E loss by ${Math.round((1 - F.pat[0] / old.pat[0]) * 100)}% and lift FY28-29E profit, but our target rests on order value (EV/NMV), which we leave unchanged: TP ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock trades ${Math.round(-V.upside)}% above it: SELL retained.`,
  takeaways: [
    `NMV ₹${n0(act.nmv)} cr, +23% YoY and +${r1((act.nmv / q1.nmv - 1) * 100)}% QoQ, in line with our implied path (+0.6%): the festive sale moved into Q3, and on a festive-aligned basis NMV grew 33%. But placed orders rose only 17% (Q1: 29%); value per order did the rest.`,
    `Contribution margin 6.0% of NMV (Q1 4.6%, Motilal Oswal 5.3%) on fewer returns and Valmo network gains, even with ad spend up to 2.9% of NMV. Marketplace adjusted EBITDA −₹131 cr (−1.0% of NMV) against our −1.5%; reported EBITDA −₹229 cr vs our −₹${n0(-est.ebitda)} cr.`,
    `Net loss ₹132 cr (our ₹${n0(-est.pat)} cr, Motilal Oswal ₹150 cr), flat QoQ and 68% below a year ago. Free cash flow +₹345 cr; cash ₹7,048 cr.`,
    `What changed: marketplace margin −1.2% of NMV for FY27E (was −1.5%), +0.4% / +1.4% for FY28-29E (was +0.2% / +1.3%); ESOP up to ₹200 cr. NMV growth and the 1.2x EV/NMV multiple are unchanged, so the target stays at ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the part of our thesis that was in doubt at initiation, that the FY26 logistics squeeze was temporary: contribution margin is back to 6.0%, above the FY25 level (4.9%), and management aims to win back more of the lost logistics spread while keeping room to reinvest (call). Fixed costs, at 6.3-6.5% of NMV in H1 against a long-term aspiration of ~3%, are now the gap to profit.',
    `It does not change the growth debate. Orders grew 17%, the slowest since listing, and the 25% five-year NMV CAGR guidance rests increasingly on order value (Meesho Mall +81%, AOV ~₹${n0(act.nmv * 1e7 / (act.orders * 1e6))} vs ₹${n0(ly.nmv * 1e7 / (ly.orders * 1e6))}). The festive-aligned +33% supports our FY27E +30%; Q3 (with the sale) is the test. We keep 30% / 26% / 23%.`,
    `Estimates: FY27E reported EBITDA loss ₹${n0(-F.ebitda[0])} cr (was ₹${n0(-old.ebitda[0])} cr) and PAT loss ₹${n0(-F.pat[0])} cr (was ₹${n0(-old.pat[0])} cr); FY28E PAT ₹${n0(F.pat[1])} cr (was ₹${n0(old.pat[1])} cr), FY29E ₹${n0(F.pat[2])} cr (was ₹${n0(old.pat[2])} cr). Higher share-based pay (₹57 cr in Q2) offsets part of the margin gain. The street is far more bullish: Motilal Oswal (BUY, ₹265) values 30x FY31E adjusted marketplace EBITDA, ~1.4x Dec-28E NMV; Jefferies (BUY) raised its target to ₹285.`,
  ],
  valuation: {
    rows: [
      ['Marketplace (EV/NMV)', `${mkt.mult}x Sep-28E NMV ₹${n0(mkt.metric)} cr`, Math.round(mkt.perShare)],
      ['New initiatives', `${ni.mult}x FY28E loss (PV of losses to come)`, Math.round(ni.perShare)],
      ['Kirana Club price, net cash', `Mar-27E net cash ₹${n0(nc ? nc.value : 0)} cr less ₹202 cr`, Math.round(P.filter(p => p !== mkt && p !== ni).reduce((s, p) => s + p.perShare, 0))],
      ['Sum of the parts (primary)', 'Rounded to ₹5', V.tp],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x FY29E EBITDA`, Math.round(ev.value)],
    ],
    text: `We keep the method and the multiple (1.2x Sep-28E NMV, from Meesho's own EV/forward-NMV history adjusted for the internet sector's move): the quarter changed margins, not order value, and the multiple already prices a path to profit. Target ₹${n0(V.tp)} (unchanged), ${Math.round(-V.upside)}% below the 29-Oct-2026 close of ₹${n0(M.price.last)}. The DCF rises with the margins to ₹${n0(dcf.value)}. Our target sits below every post-results broker target we found (₹265-285).`,
    scen: [['Bear', SC.bear.tp, 'NMV ~19% a year, margin stalls near break-even, 1.10x NMV, tax demands paid'], ['Base', V.tp, '1.2x Sep-28E NMV'], ['Bull', SC.bull.tp, 'NMV ~30% a year, margin to 2.2% of NMV, 1.25x NMV']],
  },
  risks: [
    'Upside: Q3 with the sale shows NMV growth well above 30%, or ads lift revenue/NMV and margin faster than we model; index inclusion (MSCI) brings flows.',
    'Order growth keeps slowing (17% in Q2) as Amazon Bazaar, Flipkart Shopsy and quick commerce compete for value shoppers.',
    'Management reinvests the logistics savings (contribution margin may moderate near term), delaying break-even.',
    'Share-based pay and fixed costs (people, GPUs) grow faster than NMV.',
    'Contested income-tax demands of ₹2,072 cr; Kirana Club and grocery add start-up losses.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and shareholders\' letter (released after market hours), the 28-Oct earnings call, results-day news and broker notes, and the 29-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MEESHO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est NMV ${Math.round(est.nmv)} rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}`);
