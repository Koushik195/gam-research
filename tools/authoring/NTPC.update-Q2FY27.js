// NTPC Q2FY27 results update (dated 2-Nov-2026, the trading day after the Saturday 31-Oct-2026 board meeting and call).
// Writes data/raw/NTPC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/NTPC.json; the old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js NTPC && node tools/authoring/NTPC.update-Q2FY27.js && node src/model.js NTPC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NTPC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NTPC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`NTPC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;

// Sources (all public by the close on 2-Nov-2026). NTPC's results and the call were on Saturday 31-Oct-2026.
const SRC = {
  pr: { t: 'NTPC press release, "Robust financial performance in H1 FY27", New Delhi, 31-Oct-2026 (via pv magazine India)', url: 'https://www.pv-magazine-india.com/press-releases/ntpc-announces-robust-financial-performance-in-h1-fy27-standalone-pat-up-by-13-09-group-pat-up-25-71/' },
  ops: { t: 'NTPC press release on Q2FY27 operational performance, 1-Oct-2026 (via pv magazine India)', url: 'https://www.pv-magazine-india.com/press-releases/ntpc-continues-to-deliver-strong-operational-performance-in-q2-fy-2026-27/' },
  call: { t: 'NTPC Q2FY27 earnings call, 31-Oct-2026 (call summary, CompoundingAI; transcript later filed with NSE/BSE)', url: 'https://compoundingai.in/market-news/ntpc-q2-fy27-earnings-call' },
  news: { t: 'Power Peak Digest, 2-Nov-2026 (standalone results, capacity, PLF)', url: 'https://powerpeakdigest.com/ntpc-q2-fy27-results-profit-capacity-growth/' },
  prev: { t: 'NiftyTrader results preview, 30-Oct-2026 (brokerage estimates, broker not named)', url: 'https://www.niftytrader.in/markets/ntpc-q2-fy27-results-oct-31-brokerages/' },
  scr: { t: 'Screener.in quarterly results (consolidated; PAT attributable to owners = "Profit for EPS")', url: 'https://www.screener.in/company/NTPC/consolidated/' },
  tl: { t: 'Trendlyne broker-report listing: Motilal Oswal (1-Nov-2026), ICICI Direct (2-Nov-2026)', url: 'https://trendlyne.com/research-reports/stock/NTPC/' },
};

// GAM's Q2 estimate: the initiation gave annual forecasts only, so the implied quarter is FY27E less Q1FY27 actual,
// spread over Q2-Q4 in FY26's revenue pattern (Q2 = 31.9% of Q2-Q4 revenue: 44,784 / 1,40,316).
// Revenue (1,99,565 - 50,741) x 31.9%; EBITDA (65,058 - 16,231) x 31.9%; PAT (25,016 - 6,721) x 31.9%; finance cost (14,400 - 3,386) / 3.
const s2 = 44784 / (44784 + 45846 + 49686);
const est = { rev: (init.estimates.sales[0] - 50741) * s2, ebitda: (init.estimates.ebitda[0] - 16231) * s2, pat: (init.estimates.pat[0] - 6721) * s2, int: (14400 - 3386) / 3 };
est.eps = est.pat / sh;
const act = { rev: 54270, ebitda: 15627, oi: 3007, int: 4086, dep: 5330, pbt: 9218, pat: 7030, eps: 7.25 };
const q1 = { rev: 50741, ebitda: 16231, oi: 1549, int: 3386, pbt: 9160, pat: 6721, eps: 6.93 };
const yq = { rev: 44784, ebitda: 12814, oi: 2735, int: 3432, pbt: 7301, pat: 5067, eps: 5.23 };
const mg = o => o.ebitda / o.rev * 100;
const cons = { rev: 50339.7, pat: 5877.7 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: null, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: null, c: null, y: yq.int, q: q1.int, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: null, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. GAM est. = FY27E less Q1FY27, spread over Q2-Q4 in FY26's revenue pattern (Q2 = ${(s2 * 100).toFixed(1)}%); finance cost ran ahead of our path (FY27E balance over three quarters: ₹${n0(est.int)} cr). Consensus = brokerage estimates in a 30-Oct-2026 preview (revenue; adjusted PAT). PAT is after minorities (₹321 cr; reported PAT ₹7,351 cr). Screener's quarterly other income is not on the annual basis, so we show no estimate for it. Tax was 20% of PBT (Q1 25%, Q2FY26 28%).`,
  src: [SRC.scr, SRC.pr, SRC.prev],
};

const ops = {
  verticals: [['Group generation (117.9 BU)', null, 12.9], ['Coal dispatch, captive mines (11.9 MMT)', null, 28.5], ['Power trading (15.1 BU)', null, 22.0], ['Group installed capacity (91,506 MW)', null, r1(pct(91506, 83893))]],
  geos: [['Standalone revenue (₹45,752 cr)', null, r1(pct(45752, 39167))], ['Standalone EBITDA (₹11,980 cr)', null, r1(pct(11980, 11542))], ['Standalone PAT (₹5,320 cr)', null, r1(pct(5320, 4653))], ['Profit from subsidiaries (₹1,990 cr)', null, r1(pct(1990, 1149))], ['Consolidated PAT to owners (₹7,030 cr)', r1(pct(7030, 6721)), r1(pct(7030, 5067))]],
  kpis: [
    ['Standalone coal PLF (%)', '73.53', 'Q2FY26: 66.01', 'H1FY27 NTPC coal 75.11% vs 68.35% for the rest of India'],
    ['Commercial capacity added (MW)', '602', '1,796', 'H1FY27 2,398 MW; group installed 91,506 MW'],
    ['FY27 group capacity addition guide (GW)', '~8', '9.5', 'Cut; now all renewable, no further thermal units in FY27'],
    ['NGEL RE added to end-Oct (MW)', '~1,300', '', 'Another 3-3.5 GW expected in FY27; ~1.5 GW may lack transmission'],
    ['Group capex, H1FY27 (₹ cr)', '23,932', '', 'Standalone ₹14,398 cr; our FY27E consolidated ₹58,000 cr'],
    ['Regulated equity, consolidated (₹ cr)', '1,21,786', '1,16,022', 'Standalone ₹92,926 cr (coal mining moved to NTPC Mining)'],
    ['Fixed-cost disincentive (₹ cr)', '332', '625', 'Halved, per the call'],
    ['Borrowings, Sep-26 (₹ cr)', '2,79,526', '', 'CWIP ₹91,394 cr'],
    ['Interim dividend (₹/share)', '3.00', '', 'First interim for FY27; record date 6-Nov-2026'],
  ],
  src: [SRC.ops, SRC.pr, SRC.call, SRC.news],
};

const quotes = [
  ['Jayakumar Srinivasan, Director (Finance)', 'The FY32 target does not presuppose the entire 17 GW under construction becomes operational.', 'call'],
  ['Management (paraphrase in call summary)', 'FY27 group capacity addition is now expected at about 8 GW, all renewable, against 9.5 GW earlier; about 9.6 GW in FY28 and 10.9 GW in FY29.', 'call'],
  ['Sarit Maheshwari, CEO, NTPC Green Energy (paraphrase)', 'About 8 GW of renewable additions a year reaffirmed for FY27-29; ~1.3 GW added by end-October, another 3-3.5 GW in the rest of FY27, of which ~1.5 GW may lack transmission.', 'call'],
  ['Management (paraphrase)', 'BRBCL profit is expected to improve year on year in FY27, but the H1 gain (lower finance cost, extra billing for fly-ash transport) may not repeat in H2.', 'call'],
  ['Management (paraphrase)', 'Standalone other income fell ₹432 cr, mainly on ₹481 cr lower dividends from JVs.', 'call'],
  ['Company press release', 'Group PAT up 40.68% to ₹7,351 crore in Q2; profit from subsidiaries ₹1,990 crore, up 73%.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = ne.map((v, i) => pct(v, oe[i]));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [6.5, 7.0, 7.5], AS.revenueGrowth],
    ['Finance cost (₹ \'000 cr)', [14.4, 15.9, 17.5], AS.interest.map(v => v / 1000)],
    ['Other income incl. JV share (₹ \'000 cr)', [4.77, 4.97, 5.32], F.otherIncome.map(v => v / 1000)],
    ['Tax + minorities (% of PBT)', [26.71, 26.46, 26.11], AS.taxRate],
  ],
};

const BM = V.blend.methods, pb = BM.find(m => m.key === 'pb'), pe = BM.find(m => m.key === 'pe'), dcf = BM.find(m => m.key === 'dcf');
const price = M.price.last, preClose = 316.25;
const out = {
  symbol: 'NTPC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-31', price, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Generation-led beat; higher earnings offset a cheaper NGEL stake. EPS up 3.5-5%, HOLD and ₹360 kept',
  verdict: `A beat: PAT to owners ₹${n0(act.pat)} cr was ${Math.round(pct(act.pat, est.pat))}% above our path and ${Math.round(pct(act.pat, cons.pat))}% above the street, on volume and a 20% tax rate rather than margin. We raise FY27-29E EPS by ${epsChg[2].toFixed(1)}-${epsChg[0].toFixed(1)}%; the target stays ₹${n0(V.tp)} as NGEL's lower price offsets higher book. At ₹${n0(price)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${Math.round(pct(act.rev, yq.rev))}% YoY, +${Math.round(pct(act.rev, q1.rev))}% QoQ), ${Math.round(pct(act.rev, est.rev))}% above our path and ${Math.round(pct(act.rev, cons.rev))}% above the street: group generation +12.9% to 117.9 BU, standalone coal PLF 73.5% (66.0%), captive coal dispatch +28%, trading +22%. Fuel is passed through, so most of the top-line beat carries no margin.`,
    `EBITDA ₹${n0(act.ebitda)} cr was in line with our path (margin ${mg(act).toFixed(1)}% vs our ${mg(est).toFixed(1)}%, Q1 ${mg(q1).toFixed(1)}%). The PAT beat came below EBITDA: other income ₹${n0(act.oi)} cr (subsidiary profit +73%) and tax at 20% of PBT, partly offset by finance cost of ₹${n0(act.int)} cr (+21% QoQ) and minorities of ₹321 cr.`,
    'Capacity: FY27 group additions cut to ~8 GW, all renewable (was 9.5 GW incl. thermal); only 602 MW was commercialised in Q2 (H1 2,398 MW). NGEL had added ~1.3 GW by end-October and ~1.5 GW of what it builds may lack transmission. Regulated equity ₹1.22 lakh cr (consolidated).',
    `What changed: FY27E revenue +${AS.revenueGrowth[0]}% (was 6.5%), margins down 60-100 bp on the larger pass-through base, finance cost +₹1,000 cr a year, other income and tax rate revised; EPS +${epsChg[0].toFixed(1)}% / +${epsChg[1].toFixed(1)}% / +${epsChg[2].toFixed(1)}% for FY27-29E. Method and core multiple unchanged; NGEL re-marked to ₹83.42 (₹93.37).`,
  ],
  results, ops, quotes,
  view: [
    `The quarter supports the volume side of the initiation thesis: NTPC ran its coal fleet well above the rest of India (H1 PLF 75.1% vs 68.4%) and its captive mines and subsidiaries grew fast. H1 PAT to owners is ₹${n0(q1.pat + act.pat)} cr, ${Math.round((q1.pat + act.pat) / old.pat[0] * 100)}% of our old FY27E; in FY25 H1 was 46% of the year. We raise FY27E PAT to ₹${n0(F.pat[0])} cr (+${pct(F.pat[0], old.pat[0]).toFixed(1)}%) but do not annualise Q2's 20% tax rate or other income.`,
    'The growth side is weaker. FY27 additions are now ~8 GW, all renewable, and the thermal units we had for FY27 move into FY28-29; NGEL is transmission-constrained. We cut FY28E revenue growth to 6% (from 7%) on the higher FY27 base and slower commissioning. Regulated equity, which drives the fixed charge, grows more slowly than the capex.',
    `Finance cost is the main negative: ₹${n0(act.int)} cr in Q2 (₹3,386 cr in Q1) as borrowings reach ₹2.80 lakh cr and less interest is capitalised. We add ₹1,000 cr a year to FY27-29E. Net, EPS rises ${epsChg[2].toFixed(1)}-${epsChg[0].toFixed(1)}% and Sep-28E book per share by under 1%.`,
  ],
  valuation: {
    rows: [
      ['SOTP, P/B-led (primary)', `Core at 1.3x owners' book ex-NGEL plus NGEL stake at ₹83.42 less 20% = ${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; excludes JVs, NGEL at its share of cash flows`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the core multiple (1.3x owners' book less NGEL's book, from NTPC's own forward-P/B history and the power peers' de-rating, derived at initiation). The composite moves from 1.425x to ${pb.mult}x only because the NGEL stake is re-marked to its 2-Nov-2026 close (₹83.42, from ₹93.37: −₹6 a share) while higher earnings lift Sep-28E book. SOTP ₹${Math.round(pb.value)}, rounded to ₹${n0(V.tp)} (unchanged), ${Math.round(V.upside)}% above the 2-Nov-2026 close of ₹${n0(price)}: HOLD. The stock rose ${sg(pct(price, preClose))} on 2-Nov from ₹${preClose} on 30-Oct. Post-results calls: Motilal Oswal Neutral ₹360 (from ₹378), ICICI Direct Buy ₹390 (from ₹405).`,
    scen: [['Bear', SC.bear.tp, 'Core 0.85x: thermal PLF near 70%, units slip, CERC trims returns in the 2029-34 regulations'], ['Base', V.tp, `${pb.mult}x Sep-28E book (core 1.3x + NGEL)`], ['Bull', SC.bull.tp, 'Core 1.5x: thermal on time, PLF >75%, NGEL delivers 8 GW a year']],
  },
  risks: [
    'Commissioning slips further: FY27 guidance already cut to ~8 GW; NGEL capacity stranded without transmission (Khavda connectivity moved to Nov-2027 per the call).',
    'Finance cost keeps rising faster than regulated equity as debt funds capex and capitalisation of interest falls.',
    'Thermal PLF: solar-hour demand and a lower technical minimum could cut coal PLF and incentives from H1\'s 75%.',
    'Q2\'s low tax rate (20%) and subsidiary/JV profits (BRBCL) may not repeat.',
    'Regulatory: CERC tariff regulations for 2029-34 (allowed return on equity, tax gross-up); NGEL valuation de-rating.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 31-Oct-2026 results, press release and earnings call (Saturday), the 1-Oct-2026 operational release, results-day news, the 30-Oct-2026 preview, post-results broker calls of 1-2 Nov and the 2-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NTPC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)}; EPS chg ${epsChg.map(v => v.toFixed(1)).join('/')}`);
