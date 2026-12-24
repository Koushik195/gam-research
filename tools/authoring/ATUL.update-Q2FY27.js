// Atul Ltd Q2FY27 (Jul-Sep 2026; financial year ends 31-Mar) results update, dated 26-Oct-2026: the trading day after the
// Friday 23-Oct-2026 board meeting (results filed during market hours; the stock traded 5.4% lower at 2:33 pm, IANS).
// Writes data/raw/ATUL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/ATUL.json; old estimates from history.json (initiation) and the old segment path from the frozen
// initiation model (public/frozen/ATUL.json). Modelled on TCS.update-Q2FY27.js and DEEPAKNTR.update-Q2FY27.js.
// Usage: node src/model.js ATUL && node tools/authoring/ATUL.update-Q2FY27.js && node src/model.js ATUL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ATUL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ATUL.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ATUL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`ATUL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const ab = v => Math.abs(Math.round(v));

// Close on 26-Oct-2026 (Screener.in daily series, NSE): ₹5,354.00 (23-Oct ₹5,576.00, 22-Oct ₹5,999.50). The engine has no
// exchange close for ATUL on this date and falls back to Screener's weekly point (23-Oct), so price and upside are set here.
const PRICE = 5354, UP = (V.tp / PRICE - 1) * 100;
if (Math.abs(M.price.last - PRICE) > 0.01) console.warn(`NOTE: engine price ${M.price.last} (${M.price.lastDate}) is not the 26-Oct close ${PRICE}; add it to data/market/closes/${DATE}.json before publishing`);

// Sources (all public by the 26-Oct-2026 close). We found no earnings call for the quarter: management commentary is the
// company's own wording in the results presentation and filings.
const SRC = {
  res: { t: 'Atul Ltd, unaudited consolidated and standalone results with segment results for the quarter ended 30-Sep-2026, approved by the board on 23-Oct-2026 (company website; filed with BSE/NSE)', url: 'https://www.atul.co.in/wp-content/uploads/2026/10/Q2%20%E2%80%93%20Unaudited%20results%20for%20the%20quarter%20ended%20September%2030,%202026.pdf' },
  ppt: { t: 'Atul Ltd, investors\' presentation on results for the period ended 30-Sep-2026 (filed 24-Oct-2026)', url: 'https://www.atul.co.in/pdf/investors/information-for-stakeholders/presentations/Investors%20presentation%20on%20results%20for%20period%20ended%20on%20September%2030,%202026.pdf' },
  ians: { t: 'IANS via InvestmentGuruIndia, 23-Oct-2026 17:23 IST (results, ₹90 cr buyback, share price at 2:33 pm)', url: 'https://investmentguruindia.com/newsdetail/atul-s-q2-net-profit-falls-13-pc-to-rs-159-crore615460' },
  eb: { t: 'EquityBulls, 23-Oct-2026 14:59 IST (consolidated and standalone results, H1)', url: 'https://www.equitybulls.com/news/377565' },
  sahi: { t: 'Sahi, 23-Oct-2026 14:28 IST (net profit vs a ₹210 cr consensus; compiler not named)', url: 'https://www.sahi.com/news/atul-reports-q2-net-profit-of-160-crore-down-yoy-missing-estimate' },
  mosl: { t: 'Motilal Oswal 2QFY27 results update, 24-Oct-2026 (BUY, TP ₹7,100 at 23x FY28E EPS; gives its pre-results Q2 estimate)', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/2b056a42_ATLP-20261024-MOFSL-RU-PG010.pdf' },
  eff1: { t: 'Atul Ltd press release "Clarification on treated effluent discharge from Atul site", 16-Oct-2026', url: 'https://www.atul.co.in/wp-content/uploads/2026/10/Intimation-to-stock-exchanges-%E2%80%93-Press-release-effluent-discharge-at-Atul-site.pdf' },
  eff2: { t: 'Atul Ltd, current status of treated effluent discharge (GPCB directions), 19-Oct-2026', url: 'https://www.atul.co.in/wp-content/uploads/2026/10/Intimation-to-stock-exchanges-%E2%80%93-Current-status-of-treated-effluent-discharge-from-Atul-site.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA excludes other income) and daily closing prices', url: 'https://www.screener.in/company/ATUL/consolidated/' },
};

// Actuals (₹ cr) from the results filing. EBITDA = revenue less materials, inventory change, power, employee and other
// expenses (before other income, as Screener and our model). Segment revenue is gross of inter-segment sales; segment
// results are EBIT. Q1FY27 and Q2FY26 from the same filing.
const act = { rev: 1877.04, ebitda: 246.64, pat: 158.71, eps: 52.89, lsc: 427.27, poc: 1503.94, oth: 18.90, lscEbit: 69.68, pocEbit: 127.83, oi: 48.40, dep: 78.14 };
const q1 = { rev: 1847.95, ebitda: 393.54, pat: 253.93, eps: 83.32, lsc: 469.23, poc: 1427.44, oth: 25.98, lscEbit: 92.78, pocEbit: 239.83, oi: 33.31, dep: 78.09 };
const ly = { rev: 1551.85, ebitda: 267.49, pat: 182.37, eps: 60.88, lsc: 439.97, poc: 1145.11, oth: 26.29, lscEbit: 100.93, pocEbit: 103.84, oi: 48.50, dep: 81.00 };
const cons = { rev: 1753.5, ebitda: 295.4, pat: 190.1, margin: 16.8 }; // MOFSL's pre-results Q2 estimate (24-Oct note)

// GAM's implied Q2FY27 estimate = the path stated in the initiation: the rest of FY27E after Q1, split evenly over Q2-Q4
// ("~₹1,250 cr a quarter for Q2-Q4" in P&OC at ~15.5% EBITDA; LSC +6% for the year at 24.5%). Totals: (FY27E less Q1)/3.
// Segment EBITDA in Q1 adds depreciation on the FY26 segment split (LSC 21.1%, P&OC 75.4% of the total).
const a26 = SG.annual.find(a => a.fy === 'FY26'), dT = a26.lscDep + a26.pocDep + a26.othDep + a26.unallocDep;
const dsh = { lsc: a26.lscDep / dT, poc: a26.pocDep / dT };
const OS = FZ.forecast.F.seg, rest = (fy, q) => (fy - q) / 3;
const est = { rev: rest(init.estimates.sales[0], q1.rev), ebitda: rest(init.estimates.ebitda[0], q1.ebitda), pat: rest(init.estimates.pat[0], q1.pat) };
est.eps = est.pat / sh;
for (const k of ['lsc', 'poc']) {
  est[k] = rest(OS[k].revenue[0], q1[k]);
  est[k + 'Ebit'] = rest(OS[k].adjEbitda[0], q1[k + 'Ebit'] + q1.dep * dsh[k]) - act.dep * dsh[k];
}
const mg = (o, k = 'ebitda', r = 'rev') => o[k] / o[r] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: '  Life Science Chemicals', a: act.lsc, e: est.lsc, c: null, y: ly.lsc, q: q1.lsc, f: 'n0' },
    { k: '  Performance & Other Chemicals', a: act.poc, e: est.poc, c: null, y: ly.poc, q: q1.poc, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.margin, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: '  LSC EBIT margin (%)', a: mg(act, 'lscEbit', 'lsc'), e: mg(est, 'lscEbit', 'lsc'), c: null, y: mg(ly, 'lscEbit', 'lsc'), q: mg(q1, 'lscEbit', 'lsc'), f: 'pct', bp: true },
    { k: '  P&OC EBIT margin (%)', a: mg(act, 'pocEbit', 'poc'), e: mg(est, 'pocEbit', 'poc'), c: null, y: mg(ly, 'pocEbit', 'poc'), q: mg(q1, 'pocEbit', 'poc'), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1 actuals, split evenly over Q2-Q4, as stated at initiation (P&OC ~₹1,250 cr a quarter at ~15.5% EBITDA; LSC +6% for the year at 24.5%). Segment EBIT estimates deduct depreciation on the FY26 segment split. EBITDA excludes other income (company-reported EBITDA, which includes it: ₹295 cr). PAT includes minority interest (₹3.0 cr; attributable ₹155.7 cr); EPS is the reported, attributable figure. Consensus = MOFSL's pre-results estimate; a results-day report put consensus PAT at ₹210 cr (Sahi; compiler not named).`,
  src: [SRC.res, SRC.ppt, SRC.mosl, SRC.sahi, SRC.scr],
};
const g = (a, b) => r1(pct(a, b));
const mat = o => o.mat; Object.assign(act, { mat: 1071.97 + 27.19 + 22.23, pfw: 182.19, emp: 127.48, oth2: 199.34 });
Object.assign(q1, { mat: 1103.00 + 31.89 - 187.77, pfw: 183.58, emp: 132.18, oth2: 191.53 }); Object.assign(ly, { mat: 828.62 + 22.68 - 22.94, pfw: 146.69, emp: 121.12, oth2: 188.19 });
const ops = {
  verticalsHead: 'Segments (gross revenue and EBIT)', geosHead: 'Cost and profit lines (consolidated)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Life Science Chemicals revenue', g(act.lsc, q1.lsc), g(act.lsc, ly.lsc)], ['P&OC revenue', g(act.poc, q1.poc), g(act.poc, ly.poc)], ['Others revenue', g(act.oth, q1.oth), g(act.oth, ly.oth)], ['Life Science Chemicals EBIT', g(act.lscEbit, q1.lscEbit), g(act.lscEbit, ly.lscEbit)], ['P&OC EBIT', g(act.pocEbit, q1.pocEbit), g(act.pocEbit, ly.pocEbit)], ['Consolidated revenue', g(act.rev, q1.rev), g(act.rev, ly.rev)]],
  geos: [['Materials (incl. inventory change)', g(mat(act), mat(q1)), g(mat(act), mat(ly))], ['Power, fuel and water', g(act.pfw, q1.pfw), g(act.pfw, ly.pfw)], ['Employee costs', g(act.emp, q1.emp), g(act.emp, ly.emp)], ['Other expenses', g(act.oth2, q1.oth2), g(act.oth2, ly.oth2)], ['EBITDA (excl. other income)', g(act.ebitda, q1.ebitda), g(act.ebitda, ly.ebitda)], ['Other income', g(act.oi, q1.oi), g(act.oi, ly.oi)]],
  kpis: [
    ['Gross margin (%)', r1(100 - mat(act) / act.rev * 100).toFixed(1), r1(100 - mat(q1) / q1.rev * 100).toFixed(1), `Q2FY26 ${r1(100 - mat(ly) / ly.rev * 100).toFixed(1)}%; the lowest in MOFSL's series since Q2FY23`],
    ['Inventory change in P&L (₹ cr)', '22 drawn', '188 built', 'Low-cost stock built in Q1 flattered Q1 margins (company: "lower inventory cost in Q1")'],
    ['LSC EBIT (₹ cr) / margin (%)', `${r1(act.lscEbit)} / ${r1(mg(act, 'lscEbit', 'lsc'))}`, `${r1(q1.lscEbit)} / ${r1(mg(q1, 'lscEbit', 'lsc'))}`, `Q2FY26 ${r1(ly.lscEbit)} / ${r1(mg(ly, 'lscEbit', 'lsc'))}%: lower crop-protection volumes, higher input prices`],
    ['P&OC EBIT (₹ cr) / margin (%)', `${r1(act.pocEbit)} / ${r1(mg(act, 'pocEbit', 'poc'))}`, `${r1(q1.pocEbit)} / ${r1(mg(q1, 'pocEbit', 'poc'))}`, `Q2FY26 ${r1(ly.pocEbit)} / ${r1(mg(ly, 'pocEbit', 'poc'))}%: price-led revenue, margin back in its FY24-26 range`],
    ['Company-reported EBITDA (₹ cr, incl. other income)', '295', '427', 'Margin 16% (Q1 23%, Q2FY26 20%); our tables exclude other income'],
    ['Cash from operations, H1 (₹ cr)', '391', '', 'H1FY26 ₹508 cr: inventories +₹177 cr and receivables +₹119 cr since Mar-26'],
    ['Capex, H1 (₹ cr) / current investments (₹ cr)', '87 / 1,880', '', 'FY27E capex ₹300 cr (unchanged); current investments ₹1,655 cr at Mar-26'],
    ['Buyback (approved 23-Oct)', '₹90 cr', '', 'Open market, maximum price ₹7,500: ~1.2 lakh shares (0.41%) at that price, ~0.6% at ₹5,354'],
    ['Effluent pipeline, Atul site', 'Repaired', '', 'Damage disclosed 16-Oct; GPCB directions (action plan, ₹10 lakh guarantee, compensation to be set); "no material impact" expected'],
  ],
  src: [SRC.res, SRC.ppt, SRC.mosl, SRC.eff1, SRC.eff2],
};
const quotes = [
  ['Atul Ltd (company)', 'Reported PBT margin of 11%, down 6% versus Q1, due to pricing pressure, lower inventory cost in Q1 and volatile macroeconomic factors.', 'ppt', 'Q2 profit and loss'],
  ['Atul Ltd (company)', 'Reported stagnant revenue in the Life Science Chemicals segment due to lower volumes in the crop protection chemicals sub-segment despite better price realisation, while higher input prices impacted profitability.', 'ppt', 'H1 segment commentary'],
  ['Atul Ltd (company)', 'Recorded higher sales and profitability in the Performance and Other Chemicals segment, driven by increased demand and better price realisation across sub-segments in line with higher input prices.', 'ppt', 'H1 segment commentary'],
  ['Atul Ltd (company)', 'Increased working capital as trade receivables grew in line with higher revenue, while inventory levels rose due to higher prices and higher work-in-progress and finished goods stocks.', 'ppt', 'balance sheet'],
  ['Atul Ltd (company)', 'The Company does not expect any material impact due this incident.', 'eff1', 'effluent pipeline'],
].map(([who, text, s, what]) => ({ who, text, src: `${s === 'ppt' ? 'Investors\' presentation, 24-Oct-2026' : 'Press release, 16-Oct-2026'} (${what})` }));

// Change in estimates: old = initiation (history.json; drivers from the frozen 30-Sep-2026 assumptions), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), chg = ne.map((v, i) => pct(v, oe[i]));
const OA = FZ.research.assumptions, os = k => OA.segments.find(s => s.key === k), ns = k => A.segments.find(s => s.key === k);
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
    ['LSC revenue growth (%)', os('lsc').growth, ns('lsc').growth],
    ['LSC EBITDA margin (%)', os('lsc').marginPct, ns('lsc').marginPct],
    ['P&OC revenue growth (%)', os('poc').growth, ns('poc').growth],
    ['P&OC EBITDA margin (%)', os('poc').marginPct, ns('poc').marginPct],
  ],
};
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL';
const h1 = { ebitda: act.ebitda + q1.ebitda, pat: act.pat + q1.pat };
const lscMiss = (est.lscEbit - act.lscEbit) / (est.ebitda - act.ebitda) * 100;
const moslEps28 = 309.9, nc27 = F.treasury[0], mcap = PRICE * sh;
const vs = (a, b) => Math.round(pct(a, b));
const out = {
  symbol: 'ATUL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Q1's spike fades and Life Science Chemicals stumbles: EPS cut ${ab(chg[2])}-${ab(chg[0])}%, target ₹${n0(V.tp)}. ${rating} retained`,
  verdict: `A miss: revenue ${vs(act.rev, est.rev)}% above our path on P&OC prices, but EBITDA ${ab(vs(act.ebitda, est.ebitda))}% and PAT ${ab(vs(act.pat, est.pat))}% below it, most of it in Life Science Chemicals. We cut FY27-29E EPS by ${ab(chg[2])}-${ab(chg[0])}% and the target ${ab(pct(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${n0(PRICE)} the stock offers ${Math.round(UP)}% upside: ${rating}${rating === prev.rating ? ' retained' : ` (was ${prev.rating})`}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${vs(act.rev, ly.rev)}% YoY, +${vs(act.rev, q1.rev)}% QoQ), ${vs(act.rev, est.rev)}% above our path and ${vs(act.rev, cons.rev)}% above MOFSL's estimate. All of the beat is Performance & Other Chemicals: ₹${n0(act.poc)} cr (+${vs(act.poc, ly.poc)}% YoY) on demand and higher prices. Life Science Chemicals (LSC) fell ${ab(vs(act.lsc, ly.lsc))}% YoY to ₹${n0(act.lsc)} cr on lower crop-protection volumes.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${vs(act.ebitda, ly.ebitda)}% YoY), margin ${r1(mg(act))}% against our ${r1(mg(est))}% and MOFSL's ${cons.margin}%; gross margin 40.3% (46.6% a year ago). PAT ₹${n0(act.pat)} cr (${vs(act.pat, ly.pat)}% YoY) against our ₹${n0(est.pat)} cr, MOFSL's ₹${n0(cons.pat)} cr and a reported ₹210 cr consensus.`,
    `LSC, the segment we called the jewel, made the miss: EBIT ₹${n0(act.lscEbit)} cr (${vs(act.lscEbit, ly.lscEbit)}% YoY), margin ${r1(mg(act, 'lscEbit', 'lsc'))}% (${r1(mg(ly, 'lscEbit', 'lsc'))}% a year ago), about ${Math.round(lscMiss / 5) * 5}% of the EBITDA shortfall against our path. P&OC EBIT ₹${n0(act.pocEbit)} cr was close to our ~₹${n0(est.pocEbit)} cr, but at an 8.5% margin, back in its FY24-26 range after Q1's 16.8%.`,
    `What changed: we cut LSC EBITDA margins by 50-200 bp and P&OC by 150-250 bp, and raise FY27E P&OC revenue for price. EPS FY27-29E ₹${ne[0].toFixed(1)} / ₹${ne[1].toFixed(1)} / ₹${ne[2].toFixed(1)} (was ₹${oe[0].toFixed(1)} / ₹${oe[1].toFixed(1)} / ₹${oe[2].toFixed(1)}). The 21x Sep-28E P/E is unchanged. The board approved a ₹90 cr open-market buyback (maximum ₹7,500 a share).`,
  ],
  results, ops, quotes,
  view: [
    `The initiation called Q1 "a spike" and modelled a return to normal from Q2. That happened faster and lower than we assumed, and in the wrong segment. P&OC behaved as a commodity business does: revenue ran ${vs(act.poc, est.poc)}% above our path because input prices rose and were passed on, but the margin fell back to 8.5% EBIT (company: "pricing pressure, lower inventory cost in Q1"), so its EBIT was only ${ab(vs(act.pocEbit, est.pocEbit))}% short. LSC was the surprise: lower crop-protection volumes and higher input costs took its EBIT margin to ${r1(mg(act, 'lscEbit', 'lsc'))}%, the weakest since Q1FY26 (15.2%). That quarter recovered to 22.9% the next, so we cut LSC margins by only 50-200 bp, not to the Q2 level.`,
    `FY27: H1 EBITDA was ₹${n0(h1.ebitda)} cr and PAT ₹${n0(h1.pat)} cr. We assume H2 EBITDA of ~₹${n0(F.ebitda[0] - h1.ebitda)} cr (P&OC at ~12.5% EBITDA, the Q2 level; LSC back to ~23%), giving FY27E revenue ₹${n0(F.sales[0])} cr (+${vs(F.sales[0], old.sales[0])}% vs our old estimate, on price), EBITDA ₹${n0(F.ebitda[0])} cr (${vs(F.ebitda[0], old.ebitda[0])}%) and EPS ₹${r1(ne[0])} (${Math.round(chg[0])}%). FY28-29: P&OC revenue grows only 2% in FY28 as prices fall back, at a 14.0% / 14.5% EBITDA margin (was 15.5% / 16.0%; FY25-26: 14.4% / 14.3%); LSC 23.5% / 24.0% (was 24.5%).`,
    `Why still ${rating}: at ₹${n0(PRICE)} the stock trades at ${r1(PRICE / pe.metric)}x Sep-28E EPS and ${r1(PRICE / ne[1])}x FY28E, and ~₹${n0(Math.round(nc27 / 100) * 100)} cr of net cash by Mar-27 is ${Math.round(nc27 / mcap * 100)}% of its market value. The fall since initiation (${vs(PRICE, prev.price)}%) is larger than our target cut (${vs(V.tp, prev.tp)}%), so the upside has grown, but not to the 15% a BUY needs (below ~₹${n0(Math.round(V.tp / 1.15 / 10) * 10)}). Our FY28E EPS is ${ab(vs(ne[1], moslEps28))}% below MOFSL's post-results ₹${moslEps28}: we do not assume Q1-type P&OC margins return. What would change our view: LSC back above 22% EBIT in H2, or P&OC holding 10%+ EBIT as prices ease.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: ${pe.mult}x P/E on Sep-28E EPS (the stock's 34.6x one-year-forward P/E median since Apr-2021 excluding the FY24 trough year, less the chemical sector's ~30% de-rating and a ~15% discount for returns that only match the cost of equity; set at initiation and not re-derived). Four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(UP)}% above the 26-Oct-2026 close of ₹${n0(PRICE)}. The stock fell 7.1% on results day (₹5,999.50 to ₹5,576.00) and 4.0% more on 26-Oct. EV/EBITDA (₹${n0(ev.value)}) credits the net cash in full; the DCF (₹${n0(dcf.value)}) sits at the price. MOFSL keeps BUY at ₹7,100 (23x FY28E).`,
    scen: [['Bear', SC.bear.tp, '17x: P&OC margins fall to the FY23-24 trough (~12-13%) as prices normalise; LSC stays near ~21% with Chinese 2,4-D pricing'], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, '24x: war-time spreads and anti-dumping duties hold P&OC near 17%; crop protection recovers with exports and new herbicides']],
  },
  risks: [
    'Upside: LSC margins rebound as fast as in FY26 (Q1FY26 15.2% EBIT, Q2FY26 22.9%) and new herbicides (Halosulfuron, the MCPP-p/MCPA plant) add volume.',
    'Upside: P&OC prices stay at war-time levels into FY28 with margins nearer Q1 than Q2; a larger buyback or a new project puts the cash to work.',
    'Downside: Chinese pricing in 2,4-D and other actives, and weak crop-protection demand at home and abroad, keep LSC margins near 16-20% EBIT.',
    'Downside: P&OC input costs stay high while selling prices ease; the inventory built at higher prices (₹993 cr at Sep-26) is worth less.',
    'Regulatory: the Atul-site effluent pipeline incident (GPCB directions; compensation still to be set); environmental compliance at the main site is a recurring cost.',
  ],
  estimates,
  keyFinNote: 'EBITDA excludes other income (the company\'s reported EBITDA includes it: ₹295 cr in Q2FY27); PAT includes minority interest.',
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results (filed during market hours) and the investors\' presentation filed on 24-Oct-2026, results-day news (IANS, EquityBulls, Sahi), Motilal Oswal\'s 24-Oct-2026 note (for its pre-results estimate), Atul\'s 16-Oct and 19-Oct-2026 effluent disclosures, and the 26-Oct closing price (Screener.in daily series). We found no earnings call for the quarter.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ATUL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${r1(est.eps)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chg.map(r1)}; LSC share of miss ${r1(lscMiss)}%`);
