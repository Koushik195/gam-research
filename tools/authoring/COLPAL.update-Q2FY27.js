// COLPAL Q2FY27 results update (dated 23-Oct-2026, the trading day after the 22-Oct-2026 results, released after market hours).
// Writes data/raw/COLPAL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/COLPAL.json; old estimates are the initiation's (history.json). Usage:
//   node src/model.js COLPAL && node tools/authoring/COLPAL.update-Q2FY27.js && node src/model.js COLPAL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'COLPAL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'COLPAL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`COLPAL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ch = (a, b) => r1((a / b - 1) * 100);

// Sources (all public by the 23-Oct-2026 close). Colgate released Q2FY27 results after market hours on 22-Oct-2026 and,
// as usual for its September quarter, held no earnings call; management commentary is the press release.
const SRC = {
  pr: { t: 'Colgate-Palmolive (India) Q2FY27 results and press release (Manish Anandani, MD & CEO), 22-Oct-2026, as carried by Equitybulls (22-Oct-2026, 21:22 IST)', url: 'https://www.equitybulls.com/news/377493' },
  bw: { t: 'BW Retail World, 23-Oct-2026 (net sales ₹1,691.57 cr, PAT ₹341.57 cr, gross margin, dividend)', url: 'https://bwretailworld.com/fmcg/colgate-palmolive-india-q2-net-profit-rises-4-3-to-rs-342-cr' },
  hsie: { t: 'HDFC Securities (HSIE) Q2FY27 results review, 23-Oct-2026 (cost lines, A&P, its pre-results estimate; REDUCE, TP ₹1,575)', url: 'https://www.hdfcsec.com/hsl.docs//Colgate - Q2FY27 - HSIE-202610230724577268691.pdf' },
  pl: { t: 'PL Capital Q2FY27 result update, 22-Oct-2026 (HOLD, TP ₹1,837 from ₹2,114; 30x Sep-28E)', url: 'https://www.plindia.com/pl-research/colgate-palmolive-clgt-in-q2fy27-result-update-beaten-down-valuations-but-lag-near-term-triggers-hold/' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit before other income) and price series (23-Oct-2026 close ₹1,605)', url: 'https://www.screener.in/company/COLPAL/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E less the reported Q1FY27, spread over Q2-Q4 on the FY26 quarterly shape.
// Revenue: (₹6,641 − 1,603) cr = ₹5,038 cr for Q2-Q4 vs ₹4,601 cr in Q2-Q4FY26 (+9.5%), so Q2 = Q2FY26 ₹1,519.5 cr x 1.095.
// EBITDA margin: (₹1,959 − 483) / ₹5,038 = 29.3% for Q2-Q4 (FY26: 30.8%), scaled to Q2's FY26 margin (30.6%) = 29.1%.
// PAT: (₹1,402 − 343) cr for Q2-Q4 vs ₹1,005 cr in FY26 (+5.4%), applied to Q2FY26 ₹327.5 cr.
const q2fy26 = { rev: 1519.5, ebitda: 465.4, pat: 327.51, eps: 12.04, oi: 15.0 };
const q1 = { rev: 1603.3, ebitda: 483.0, pat: 346.4, eps: 12.74, oi: 22.8 };
const act = { rev: 1705.8, ebitda: 473.5, pat: 341.57, eps: 12.56, oi: 21.7 };
const rem = { sales: init.estimates.sales[0] - q1.rev, ebitda: init.estimates.ebitda[0] - q1.ebitda, pat: init.estimates.pat[0] - 343 };
const base = { sales: 1519.5 + 1486 + 1595, ebitda: 465.4 + 442 + 510, pat: 327.51 + 324 + 353 };
const est = { rev: q2fy26.rev * rem.sales / base.sales };
est.ebitda = est.rev * (q2fy26.ebitda / q2fy26.rev) * (rem.ebitda / rem.sales) / (base.ebitda / base.sales);
est.pat = q2fy26.pat * rem.pat / base.pat; est.eps = est.pat / 27.19;
const hs = { rev: 1763.4, ebitda: 556.9, pat: 397.4 }; // HSIE pre-results estimate (its review, exhibit 1)
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: hs.rev, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Consensus column = HSIE pre-results estimate' },
    { k: 'Gross margin (%)', a: 69.6, e: 70.0, c: null, y: 69.2, q: 70.0, f: 'pct', bp: true, note: 'GAM est. = 69-70% guided range' },
    { k: 'A&P (% of revenue)', a: 18.5, e: null, c: null, y: 14.8, q: 15.7, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: hs.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(hs), y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: null, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: hs.pat, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Q1FY27 before a ₹3.3 cr exceptional charge' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less reported Q1, spread over Q2-Q4 on the FY26 quarterly shape (Q2-Q4 revenue +9.5%, Q2 EBITDA margin ${r1(mg(est))}%, PAT +5.4%); we had assumed A&P of ~16% of revenue. Consensus column = HDFC Securities' pre-results estimate (no published poll found); Emkay says EBITDA and PAT missed its and consensus estimates by up to 7-8%. Revenue from operations includes other operating revenue (net sales ₹1,691.6 cr, +12.2%). Q1FY27 PAT before a ₹3.3 cr exceptional item (reported ₹343.1 cr).`,
  src: [SRC.pr, SRC.hsie, SRC.scr],
};

const ops = {
  verticals: [['Revenue from operations, % growth', ch(act.rev, q1.rev), ch(act.rev, q2fy26.rev)], ['Toothpaste volume: high single digit (HSIE ~8%)', null, null], ['Base: Q2FY26 volume about −8% (GST transition)', null, null], ['H1FY27 revenue ₹3,309 cr', null, 12.0]],
  geos: [['Cost of goods', 6.6, 10.6], ['Employee costs', 5.2, 15.1], ['Advertising & promotion', 25.0, 39.9], ['Other expenses', 4.0, 8.6], ['EBITDA', -2.0, 1.7], ['PAT', -1.4, 4.3]],
  kpis: [
    ['Gross margin (%)', '69.6', '70.0', '+40 bp YoY; stable for four quarters (Funding the Growth savings, calibrated pricing)'],
    ['A&P (₹ cr; % of revenue)', '315; 18.5', '252; 15.7', '+40% YoY, +365 bp of revenue; H1 A&P +37%'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), '−290 bp YoY: all of it advertising'],
    ['Depreciation (₹ cr)', '34', '39', '−8% YoY'],
    ['PAT growth ex one-offs (%)', '5.5', '', 'Adjusts for the GST inverted-duty charge (company)'],
    ['Interim dividend (₹/share)', '24', '', '₹653 cr; record date 2-Nov-2026, paid from 19-Nov-2026'],
    ['MD & CEO', 'Manish Anandani', 'Prabha Narasimhan', 'Took over 28-Sep-2026; first quarter under the new CEO'],
    ['Earnings call', 'None', '', 'Colgate does not hold a September-quarter call; commentary is the press release'],
  ],
  src: [SRC.pr, SRC.hsie, SRC.bw],
};

const quotes = [
  ['Manish Anandani, MD & CEO', 'We are delighted to report double-digit topline growth for the second consecutive quarter.', 'pr'],
  ['Manish Anandani, MD & CEO', 'The Toothpaste portfolio delivered high-single digit volume expansion, led by our Premium Toothpaste range and strong performance in Colgate MaxFresh.', 'pr'],
  ['Manish Anandani, MD & CEO', 'We remain committed to navigating commodity cost fluctuations through disciplined cost savings and calibrated pricing actions.', 'pr'],
  ['Manish Anandani, MD & CEO', 'Capitalising on this healthy and competitive margin profile, we further stepped up investments in brand building & premiumisation throughout the quarter.', 'pr'],
  ['Manish Anandani, MD & CEO', 'Looking ahead, we expect to deliver robust growth, anchored by a best-in-class science-backed product portfolio tailored across consumer benefits and reinforced by strategic advertising investments.', 'pr'],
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
    ['Domestic volume growth (%)', [6, 4, 4], [6.5, 4, 4]],
    ['Revenue growth (%)', [10.04, 8.06, 8.07], F.sales.map((s, i) => r1(((i ? s / F.sales[i - 1] : s / 6035.04) - 1) * 100))],
    ['EBITDA margin (%)', [29.5, 29.8, 30.1], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'COLPAL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes are back, but advertising eats the operating leverage. Margins trimmed; HOLD retained',
  verdict: `Revenue beat our path by ${ch(act.rev, est.rev)}%, EBITDA missed by ${Math.abs(ch(act.ebitda, est.ebitda))}% and PAT was in line. We raise FY27E revenue ${ch(F.sales[0], old.sales[0])}% but cut EBITDA margins by 50 bp a year; EPS falls ${Math.abs(ch(ne[2], oe[2]))}-${Math.abs(ch(ne[0], oe[0]))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). After a ~5% fall on 23-Oct, the stock at ₹${n0(M.price.last)} offers ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${ch(act.rev, q2fy26.rev)}% YoY, +${ch(act.rev, q1.rev)}% QoQ), ${ch(act.rev, est.rev)}% above our path: toothpaste volume up high single digits (HSIE ~8%) against a ~8% decline in the GST-hit base, led by premium toothpaste and MaxFresh. H1FY27 +12%: the volume recovery we built the initiation on is happening.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+1.7% YoY), margin ${r1(mg(act))}% (−290 bp YoY) vs our ${r1(mg(est))}%: gross margin rose 40 bp to 69.6%, but A&P rose 40% to 18.5% of revenue (HSIE), well above the ~16% we assumed. Employee costs +15%.`,
    `PAT ₹${n0(act.pat)} cr (+4.3%; +5.5% ex one-offs), in line with our ₹${n0(est.pat)} cr on other income of ₹22 cr and lower depreciation; ~14% below HSIE's estimate. Interim dividend ₹24 (₹653 cr).`,
    `What changed: a faster top line (FY27E domestic volume 6.5% from 6%) bought with structurally higher advertising under the new CEO. We cut EBITDA margins by 50 bp in FY27-29E; the 29x Sep-28E P/E is unchanged. Target ₹${n0(V.tp)}, ${Math.round(V.upside)}% upside: HOLD.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the volume half of our thesis: high-single-digit toothpaste volume growth for a second quarter, broad-based across brands and channels, with premium (Visible White Purple, Total, the Harry Potter and Bluey kids\' ranges) and MaxFresh leading. On a ~8% volume decline in the base, though, two-year growth is only ~3% a year (HSIE), so the recovery is still a base effect plus advertising, not yet a step-up in the category.',
    `Margins are the debate. At initiation we took the CFO's "upward bias" on advertising to mean ~16% of revenue; Q2 ran at 18.5% and the new CEO says growth will be "reinforced by strategic advertising investments". Gross margin is holding at ~70%, so the squeeze is a choice, not cost inflation. We now model EBITDA margin of ${r1(F.ebitda[0] / F.sales[0] * 100)}% for FY27E (was ${r1(old.ebitda[0] / old.sales[0] * 100)}%), ${r1(F.ebitda[1] / F.sales[1] * 100)}% and ${r1(F.ebitda[2] / F.sales[2] * 100)}% in FY28-29E (each −50 bp), with H2FY27 at ~29% against 30.9% a year ago.`,
    `Revenue: H1 is ₹3,309 cr (+12.0%). H2 faces a harder base (Q3FY26 volume −2%, Q4FY26 +4%), so we assume ~9% growth in H2 and raise FY27E revenue to ₹${n0(F.sales[0])} cr (+${r1((F.sales[0] / 6035.04 - 1) * 100)}%); FY28-29E growth stays at ~8%. Net: EPS ${r1(ne[0])} / ${r1(ne[1])} / ${r1(ne[2])} for FY27-29E, ${Math.abs(ch(ne[2], oe[2]))}-${Math.abs(ch(ne[0], oe[0]))}% lower.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA + net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 29x P/E on Sep-28E EPS (Colgate's 40.9x median forward P/E since Apr-2021 times the FMCG sector de-rating factor, set at initiation). The street has moved down to us (PL 35x to 30x, HSIE 31x to 28x, Emkay 30x), but the quarter changes earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 23-Oct-2026 close of ₹${n0(M.price.last)}; the stock fell ~5% on 23-Oct from ₹1,685 on 22-Oct. Post-results targets range from ₹1,575 (HSIE, Reduce) to ₹2,100 (Axis, Buy); ours sits inside.`,
    scen: [['Bear', SC.bear.tp, '23.5x: competition and weak rural demand cut volume to 1-2%, advertising stays high, margin towards 28%'], ['Base', V.tp, '29x Sep-28E'], ['Bull', SC.bull.tp, '34x: premiumisation compounds, volume 6%+, advertising earns operating leverage']],
  },
  risks: [
    'Advertising keeps rising without lifting growth: each 100 bp of revenue in A&P is ~3.5% of EPS.',
    'Volume recovery fades as the GST base effect ends in H2FY27 (Q3FY26 −2%, Q4FY26 +4%).',
    'Competition in whitening, sensitivity and naturals (Haleon, HUL, Dabur, D2C brands) and in Strong Teeth / Vedshakti (PL).',
    'Crude-linked packaging and a weak rupee test the 69-70% gross margin.',
    'Strategy shifts under the new CEO (diversification, acquisitions) and the ~100% payout policy.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results and press release, results-day news and broker reviews (HSIE, PL Capital, Emkay, Motilal Oswal), and the 23-Oct closing price (Screener.in). No earnings call was held.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`COLPAL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} (${r1(mg(est))}%) pat ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; eps chg ${oe.map((o, i) => ch(ne[i], o)).join('/')}`);
