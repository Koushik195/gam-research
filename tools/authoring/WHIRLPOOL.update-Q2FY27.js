// Whirlpool of India Q2FY27 (Jul-Sep 2026; March year-end) results update, dated Friday 20-Nov-2026. The board approved the
// results on Monday 9-Nov-2026 (meeting 09:00-16:05 IST, after the market close; 10-Nov was a market holiday). The earnings
// call was held ten days later, on Thursday 19-Nov-2026 at 16:30 IST, with the investor presentation filed that day, so the
// note is dated the trading day after the call (as AEGISLOG's and ACC's). Close ₹819.50 on 20-Nov (NSE bhavcopy, ClsPric).
// Writes data/raw/WHIRLPOOL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/WHIRLPOOL.json; the old (initiation) figures from the frozen initiation model public/frozen/WHIRLPOOL.json.
// Usage: node src/model.js WHIRLPOOL && node tools/authoring/WHIRLPOOL.update-Q2FY27.js && node src/model.js WHIRLPOOL
// tools/authoring/WHIRLPOOL.js exits without writing once assumptions.asOf has moved past 30-Sep-2026 (frozen initiation text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'WHIRLPOOL';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-20';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, V0 = M0.forecast.dcf, A0 = M0.research.assumptions;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const CLOSE = 819.50, PRE = 837.70, POST = 830.20; // NSE bhavcopy ClsPric: 20-Nov, 9-Nov (results after the close), 11-Nov (first session after)
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
const sg = v => (v < 0 ? '−' : '+') + Math.abs(v);
const SH = 12.687; // crore shares (paid-up capital ₹126.87 cr of ₹10 shares, results filing)

const SRC = {
  res: { t: 'Whirlpool of India, outcome of board meeting and unaudited standalone and consolidated results for the quarter and half year to 30-Sep-2026 (incl. balance sheet and cash flow), filed with BSE/NSE 9-Nov-2026', url: 'https://corporate.whirlpool.in/wp-content/uploads/2026/11/SEIntimation_signed.pdf' },
  pr: { t: 'Company results release, as carried by Equity Bulls, 9-Nov-2026 19:55 IST (Elica revenue +12%, PBT +22%; ~5% price increase from 1-Nov-2026)', url: 'https://www.equitybulls.com/news/378775/whirlpool-of-india-ltd-delivers-double-digit-revenue-growth-in-q2-fy27' },
  ppt: { t: 'Whirlpool of India Q2FY27 investor presentation, filed with BSE/NSE 19-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=22f14653-3e8e-451e-b32a-f8f77bb85d70.pdf' },
  call: { t: 'Whirlpool of India Q2FY27 analyst call, 19-Nov-2026 16:30 IST (hosted by Axis Capital; audio on the company website the same day, transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4a2ced1f-e156-4ef9-bc61-f4d1bc8b0dc1.pdf' },
  fpj: { t: 'Free Press Journal (PTI), 9-Nov-2026 18:22 IST: results-day report and BSE close', url: 'https://www.freepressjournal.in/business/whirlpool-india-q2-earnings-disappoint-as-net-profit-drops-40-despite-double-digit-revenue-growth' },
  isec: { t: 'ICICI Securities, Whirlpool of India Q2FY27 result update (REDUCE, TP ₹758 on 22x FY28E EPS; FY27E EBITDA cut 13.8%), 10-Nov-2026, via DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/whirlpool-of-india-ltd/46152' },
  nse: { t: 'NSE bhavcopies, 9-Nov to 20-Nov-2026 (WHIRLPOOL close ₹837.70 on 9-Nov, ₹830.20 on 11-Nov, ₹819.50 on 20-Nov)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261120_F_0000.csv.zip' },
  scr: { t: 'Screener.in quarterly results (consolidated; Q3-Q4FY26 revenue) and price series', url: 'https://www.screener.in/company/WHIRLPOOL/consolidated/' },
};

// Q2FY27 actual (consolidated, ₹ crore, from the filing in ₹ lakh). Materials = raw materials + traded goods + change in
// inventories; EBITDA = revenue less materials, employee cost and other expenses (= PBT + depreciation + finance cost - other
// income; company: ₹40 cr, 2.1%). Q2FY26 PBT before a ₹9.9 cr insurance receipt (exceptional); PAT to owners.
const act = { rev: 1873.12, mat: 1246.07 + 153.55 - 123.79, emp: 235.28, oth: 322.11, oi: 57.84, fin: 9.51, dep: 53.93, tax: 9.22, pat: 25.08, eps: 1.98 };
const q1 = { rev: 2726.75, mat: 1427.02 + 343.16 + 135.28, emp: 242.92, oth: 439.26, oi: 68.89, fin: 14.77, dep: 54.48, tax: 35.87, pat: 102.88, eps: 8.11 };
const ly = { rev: 1647.27, mat: 936.12 + 135.18 - 20.98, emp: 214.58, oth: 324.55, oi: 49.83, fin: 8.23, dep: 51.83, tax: 15.70, pat: 41.33, eps: 3.26 };
for (const o of [act, q1, ly]) { o.gp = o.rev - o.mat; o.ebitda = o.gp - o.emp - o.oth; o.pbt = o.ebitda + o.oi - o.fin - o.dep; }
// Standalone (Whirlpool of India without Elica): revenue and EBITDA (PBT + depreciation + finance cost - other income).
const sa = { rev: 1711.24, ebitda: 9.38 + 47.81 + 8.37 - 50.99, pbt: 9.38 }, saQ1 = { rev: 2582.42, ebitda: 119.97 + 48.49 + 13.64 - 62.35 }, saLy = { rev: 1502.15, ebitda: 27.82 + 45.81 + 7.36 - 45.19 };
const el = { rev: act.rev - sa.rev, ebitda: act.ebitda - sa.ebitda }, elQ1 = { rev: q1.rev - saQ1.rev, ebitda: q1.ebitda - saQ1.ebitda }, elLy = { rev: ly.rev - saLy.rev, ebitda: ly.ebitda - saLy.ebitda };

// GAM's implied Q2FY27 estimate = the initiation's stated path (assumptions as of 30-Sep-2026). Revenue: FY27E less Q1 actual,
// spread on Q2-Q4FY26 (₹1,647 / 1,774 / 2,181 cr), i.e. +9.1% on Q2FY26; EBITDA margin 2.5% ("~2.5% in Q2" in _marginWhy);
// a third of the FY27E remainder of other income, depreciation and finance cost after Q1; tax 25.5%; EPS on 12.687 cr shares.
const est = { rev: ly.rev * (F0.sales[0] - q1.rev) / (ly.rev + 1774 + 2181) };
est.ebitda = est.rev * 0.025; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.pbt = est.ebitda + est.oi - (F0.dep[0] - q1.dep) / 3 - (F0.interest[0] - q1.fin) / 3;
est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / SH;
const mg = (o, k = 'ebitda') => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: mg(act, 'gp'), e: null, c: null, y: mg(ly, 'gp'), q: mg(q1, 'gp'), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT before exceptional (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'Q2FY26 includes a ₹9.9 cr insurance receipt (pre-tax)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated (Whirlpool of India plus Elica India, 100% owned). GAM est. = the initiation's path: revenue +${r1((est.rev / ly.rev - 1) * 100)}% YoY (FY27E less Q1, on last year's Q2-Q4 pattern), EBITDA margin 2.5%, a third of the FY27E remainder of other income (₹${r1(est.oi)} cr), depreciation and finance cost, tax 25.5%. Gross margin = revenue less materials and traded goods. No pre-results consensus or broker preview was found; ICICI Securities' 10-Nov result note did not publish its quarterly estimate.`,
  src: [SRC.res, SRC.pr, SRC.scr],
};
// Operating metrics: revenue and profit by entity (Elica India = consolidated less standalone, before inter-company items).
const ops = {
  verticalsHead: 'Revenue by entity', geosHead: 'Profit lines', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Consolidated (₹${n0(act.rev)} cr)`, pc(act.rev, q1.rev), pc(act.rev, ly.rev)],
    [`Whirlpool of India, standalone (₹${n0(sa.rev)} cr)`, pc(sa.rev, saQ1.rev), pc(sa.rev, saLy.rev)],
    [`Elica India, by difference (~₹${n0(el.rev)} cr; company +12%)`, pc(el.rev, elQ1.rev), pc(el.rev, elLy.rev)],
    ['H1FY27 consolidated (₹4,600 cr)', null, pc(4599.87, 4079.59)],
    ['H1FY27 standalone (₹4,294 cr)', null, pc(4293.66, 3819.62)],
  ],
  geos: [
    [`Gross profit (₹${n0(act.gp)} cr)`, pc(act.gp, q1.gp), pc(act.gp, ly.gp)],
    [`EBITDA, consolidated (₹${n0(act.ebitda)} cr)`, pc(act.ebitda, q1.ebitda), pc(act.ebitda, ly.ebitda)],
    [`EBITDA, standalone (₹${n0(sa.ebitda)} cr)`, pc(sa.ebitda, saQ1.ebitda), pc(sa.ebitda, saLy.ebitda)],
    [`EBITDA, Elica by difference (~₹${n0(el.ebitda)} cr)`, pc(el.ebitda, elQ1.ebitda), pc(el.ebitda, elLy.ebitda)],
    [`Other income (₹${n0(act.oi)} cr)`, pc(act.oi, q1.oi), pc(act.oi, ly.oi)],
    [`PBT before exceptional (₹${n0(act.pbt)} cr)`, pc(act.pbt, q1.pbt), pc(act.pbt, ly.pbt)],
    [`PAT to owners (₹${n0(act.pat)} cr)`, pc(act.pat, q1.pat), pc(act.pat, ly.pat)],
  ],
  kpis: [
    ['Gross margin, consolidated (%)', r1(mg(act, 'gp')).toFixed(1), r1(mg(q1, 'gp')).toFixed(1), `Q2FY26 ${r1(mg(ly, 'gp')).toFixed(1)}%: crude-linked plastics (polystyrene, MDI, polyol, PP, ABS), the rupee, and energy-norm upgrades on refrigerators and ACs (~65% of sales)`],
    ['Standalone EBITDA margin (%)', r1(mg(sa)).toFixed(1), r1(mg(saQ1)).toFixed(1), `Q2FY26 ${r1(mg(saLy)).toFixed(1)}%; standalone PBT ₹${r1(sa.pbt)} cr (0.6% of revenue, MD) only after ₹51 cr of other income`],
    ['Volume share, refrigerators + washers (multi-brand outlets)', '#2', '#2', 'Down ~9-10 bp YoY as the industry grew double digits; direct-cool, no-frost (−50 bp+) and top-load (triple-digit bp) lost share at the entry end; semi-automatic and front-load gained'],
    ['Price increases in FY27', '~5% (1-Nov)', '~5% + ~5%', 'April and May rises fully in Q2 revenue; about half of Q2 growth was price, half volume and mix (CFO)'],
    ['Premium categories', 'AC vol. +60%', 'AC vol. +50%', 'Front-load washer volume +30%; Luxuriem four-door refrigerators (650 l+, from Pune) launched in August'],
    ['Elica India (company figures)', 'Rev. +12%, PBT +22%', '', 'Double-digit margins; MD Pralhad Bhutada hands over to Anish Ahuja (moved from Whirlpool in Sep-2026) on 1-Apr-2027'],
    ['Cash and bank balances (₹ cr)', '2,928', '', 'Mar-2026: ₹2,553 cr. H1 operating cash flow ₹431 cr (receivables down ₹352 cr), capex ₹73 cr, dividend ₹63 cr; lease liabilities ₹327 cr'],
    ['Parent (Whirlpool Corp) stake (%)', '39.76', '39.76', 'No update since the September disclosure of a possible "control transaction"; the company is not a party (MD)'],
    ['Use of cash', 'Plan by summer 2027', '', 'Capex, new products, automation, backward integration, margin-accretive acquisitions; a buyback is "an option" (MD, Chairman)'],
  ],
  src: [SRC.res, SRC.ppt, SRC.call, SRC.pr],
};

const quotes = [
  ['Narasimhan Eswar, Managing Director', 'In a very tough competitive quarter where we had the full impact of our price up in April and May, we are very happy that we were able to keep our volume share in this tough environment going.', 'call'],
  ['Narasimhan Eswar, Managing Director', 'The gross margins have come down this quarter versus the previous year by about 420 basis points, which is a lot.', 'call'],
  ['Aditya Jain, Executive Director & CFO', 'roughly half of it is coming from the pricing, and the balance half is coming from the volume and mix', 'call'],
  ['Aditya Jain, Executive Director & CFO', 'Since this was just the first quarter of [Luxuriem] investments, we will continue to scale up in the upcoming quarters as well, so those investments are likely to continue.', 'call'],
  ['Narasimhan Eswar, Managing Director', 'especially October, November, December is not going to be easy because the commodity costs are still impacted.', 'call'],
  ['Narasimhan Eswar, Managing Director', 'Of course, the regulatory impact will continue for the year, but the good news is that next year that would anniversary out.', 'call'],
  ['Narasimhan Eswar, Managing Director', 'as far as any stake sale of the parent is concerned from its current holding of 39.7%, we do not have any further updates to provide at this time.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = frozen initiation model, new = this build (EPS on the model's share count in both).
const em = f => f.ebitda.map((v, i) => v / f.sales[i] * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: F0.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: F0.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: em(F0), neu: em(F), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', old: F0.otherIncome, neu: F.otherIncome, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', A0.revenueGrowth, A.revenueGrowth],
    ['Treasury yield on opening cash less leases (%)', A0.treasuryYield, A.treasuryYield],
    ['Finance cost (₹ cr)', A0.interest, A.interest],
    ['Capex (₹ cr)', A0.capex, A.capex],
  ],
};
const mth = (v, k) => v.blend.methods.find(m => m.key === k), pe = mth(V, 'pe'), pe0 = mth(V0, 'pe'), ev = mth(V, 'ev'), dcf = mth(V, 'dcf');
const tx = 1 - A.taxRate[1] / 100, sh = F.shares;
const chgEps = F.eps.map((v, i) => pc(v, F0.eps[i])), chgEb = pc(F.ebitda[0], F0.ebitda[0]), chgRev = pc(F.sales[0], F0.sales[0]);
const tpOi = ((F.otherIncome[1] - F0.otherIncome[1]) + (F.otherIncome[2] - F0.otherIncome[2])) / 2 * tx / sh * pe.mult;
const tpPerPt = (F.sales[1] + F.sales[2]) / 2 * 0.01 * tx / sh * pe.mult; // target per 1 pt of FY28-29E EBITDA margin
const oiShare = F.otherIncome[1] / F.pbt[1] * 100, cashPs = 2927.56 / SH, mktPe = price / pe.metric, sinceInit = pc(CLOSE, prev.price);
const h1Oi = q1.oi + act.oi, epsRange = `${Math.round(Math.min(...chgEps))}-${Math.round(Math.max(...chgEps))}%`;
// Regime-break sensitivity, as at initiation: the same P/E method on the window since the parent's exit plan (48.5x) and on the
// last 12 months (41.5x), applied to the new Sep-28E EPS (initiation: ₹1,545 and ₹1,320 on ₹31.83).
const tpPB = Math.round(48.5 * pe.metric / 5) * 5, tpL12 = Math.round(41.5 * pe.metric / 5) * 5;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-09', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  keyFinNote: 'FY26 PAT and EPS are after a net ₹28.9 cr exceptional charge (₹38.8 cr for the new labour codes less a ₹9.9 cr insurance receipt); FY27E EPS growth is measured against that base.',
  title: `Price carries revenue (+14%), costs sink the margin (2.1%); interest income lifts EPS ${epsRange}. Target ₹${n0(V.tp)}, ${rating}`,
  verdict: `An operating miss with a profit beat for the wrong reason. Revenue was ${pc(act.rev, est.rev)}% above our path, but EBITDA was ${Math.abs(pc(act.ebitda, est.ebitda))}% below it (margin ${mg(act).toFixed(1)}% vs our 2.5%), and the standalone Whirlpool business earned a ${r1(mg(sa))}% EBITDA margin. PAT of ₹${n0(act.pat)} cr beat our ₹${n0(est.pat)} cr path only because other income (₹${n0(act.oi)} cr) ran far ahead of our treasury assumption. We cut FY27E EBITDA by ${Math.abs(chgEb)}%, raise revenue ${chgRev}% and correct interest income; EPS rises ${epsRange} and the target ${Math.round(pc(V.tp, prev.tp))}% to ₹${n0(V.tp)} on the unchanged 56x Sep-28E P/E, about ₹${Math.round(tpOi / 10) * 10} of it from interest income. At ₹${CLOSE.toFixed(2)}: ${Math.round(upside)}% upside, ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +${pc(act.rev, ly.rev)}% YoY and ${pc(act.rev, est.rev)}% above our path: about half price (the April and May rises of ~5% each, fully in the quarter) and half volume and mix (AC volumes +60%, front-load washers +30%, Elica +12%). The industry grew double digits and Whirlpool held #2 in refrigerators plus washers (share −9-10 bp), but lost share at the entry end in direct-cool, no-frost and top-load.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${sg(Math.round(pc(act.ebitda, ly.ebitda)))}% YoY), margin ${mg(act).toFixed(1)}% (${sg(Math.round((mg(act) - mg(ly)) * 100))} bp YoY). Gross margin fell ${Math.round((mg(ly, 'gp') - mg(act, 'gp')) * 100)} bp to ${mg(act, 'gp').toFixed(1)}%; lower other costs (${r1(act.oth / act.rev * 100)}% of revenue vs ${r1(ly.oth / ly.rev * 100)}%) saved part of it despite Luxuriem launch spending. Standalone EBITDA was ₹${n0(sa.ebitda)} cr (${r1(mg(sa))}%): Elica (~₹${n0(el.ebitda)} cr) earned most of the group's operating profit. Other income was ${r1(act.oi / act.pbt)}x PBT; PAT ₹${n0(act.pat)} cr (${sg(Math.round(pc(act.pat, ly.pat)))}% YoY).`,
    `A third ~5% price rise from 1-Nov. Management will not call the bottom ("anybody's guess"), expects Oct-Dec to stay hard while the war lasts, and says the energy-norm cost laps next year. Cash rose to ₹2,928 cr (₹${Math.round(cashPs)} a share) on ₹431 cr of H1 operating cash flow; a plan for it (capex, acquisitions, possibly a buyback) is promised by summer 2027. On the parent's 39.76%: no update.`,
    `What changed: FY27E revenue +${chgRev}% (growth 12%), EBITDA margin ${em(F)[0].toFixed(1)}% (was ${em(F0)[0].toFixed(1)}%), lower finance cost, and interest income corrected: H1 other income (₹${n0(h1Oi)} cr) is already ${Math.round(h1Oi / F0.otherIncome[0] * 100)}% of our old FY27E. FY27-29E EPS ${chgEps.map(v => (v >= 0 ? '+' : '') + Math.round(v) + '%').join(' / ')}. FY28-29E margins (6.0% / 6.5%) and the 56x multiple unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's BUY rests on margins recovering from an FY27 trough (war-led costs, energy-norm upgrades) to 6.0% in FY28 and 6.5% in FY29 as prices catch up and the regulatory cost is lapped. Q2 fits the trough half: we had pencilled in 2.5%, it came in at 2.1%. It gives no evidence yet for the recovery half: gross margin fell another ${Math.round((mg(ly, 'gp') - mg(act, 'gp')) * 100)} bp YoY, a third price rise was needed, the core Whirlpool business earned under 1% at EBITDA, and management will not say when costs turn. Revenue is the better news: the price rises have held so far, with share broadly kept.`,
    `Estimates: H1 revenue grew 12.8%; for H2 we assume +11-12% (the three price rises stay in the base until April 2027, less some volume) and an EBITDA margin of ~3% in Q3 and ~5% in Q4, so FY27E is ${em(F)[0].toFixed(1)}% (H1 3.9%). FY28-29E keep the initiation's 6.0% / 6.5%, on a ${chgRev}% higher revenue base: the energy-norm cost laps from January 2027, three price rises are in the base, and the MD calls the recent fall in the rupee and some commodities "a first good sign"; ICICI Securities models ~7% for FY28. This is where the risk sits: each 1 pt of FY28-29E EBITDA margin is worth about ₹${Math.round(tpPerPt / 10) * 10} on our target.`,
    `Interest income: our initiation applied the deposit yield to opening cash less lease liabilities (₹2,194 cr) and so under-counted it (lease interest is already in finance cost, and cash builds within the year: ₹2,928 cr at September). H1 interest income was ₹104.8 cr, ~7.6% of average cash. We now model ₹${n0(F.otherIncome[0])} cr of other income for FY27E and ₹${n0(F.otherIncome[1])}-${n0(F.otherIncome[2])} cr for FY28-29E (about 7% on gross cash). That is ~${Math.round(oiShare)}% of FY28E PBT, and the P/E method capitalises it at 56x; the EV/EBITDA cross-check (operating business at 19x plus cash) gives ₹${n0(ev.value)} and the DCF ₹${n0(dcf.value)}. Both are well above the price, but far below the target.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)} (½ FY28E + ½ FY29E; was ₹${r1(pe0.metric)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%, plus net cash`, Math.round(dcf.value)],
      ['P/E, post-break window (sensitivity)', `48.5x Sep-28E EPS: the same method since the parent's exit plan`, tpPB],
    ],
    text: `Method and multiple unchanged: 56x P/E on Sep-28E EPS (the street's method), from the stock's own one-year-forward P/E median since April 2021 and the peers' de-rating; only earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 20-Nov-2026 close of ₹${CLOSE.toFixed(2)} (NSE), ${Math.abs(sinceInit)}% below our initiation price; the results barely moved the stock (₹${PRE.toFixed(2)} on 9-Nov, ₹${POST.toFixed(2)} on 11-Nov). As at initiation, we flag the regime break: the same method on the window since the parent's exit plan gives ~₹${n0(tpPB)} (last 12 months ~₹${n0(tpL12)}). The market pays ${r1(mktPe)}x our Sep-28E EPS; ICICI Securities (REDUCE, ₹758, 10-Nov) uses 22x FY28E. Even our bear case (44x) is ₹${n0(SC.bear.tp)}.`,
    scen: [['Bear', SC.bear.tp, '44x on lower earnings: costs stay high into FY28, rivals hold prices, revenue grows mid-single digits, margin ~5%'], ['Base', V.tp, `${pe.mult}x Sep-28E EPS`], ['Bull', SC.bull.tp, '61x: war costs and the rupee reverse, e-waste settled, ACs and front-load scale, margin ~7-7.5% by FY29']],
  },
  risks: [
    `Margin recovery is the case: the core business earned ${r1(mg(sa))}% at EBITDA in Q2; if FY28 looks like FY27, EPS and the target fall sharply (about ₹${Math.round(tpPerPt / 10) * 10} a share per point of margin).`,
    'Price elasticity: a third ~5% rise from 1-Nov; rivals may follow late ("five days ... or six months later", MD), and share is already slipping at the entry end of refrigerators and top-load washers.',
    `Valuation basis: ~${Math.round(oiShare)}% of FY28E PBT is interest income valued at 56x; the cross-checks (₹${n0(dcf.value)}-${n0(ev.value)}) and the street (ICICI Securities ₹758) are far lower than our target.`,
    'Parent exit: a sale of Whirlpool Corp\'s 39.76% could bring an open offer (upside) or an owner with other plans; the 30-year brand licence limits the damage.',
    'Use of cash: ₹2,928 cr could go into acquisitions that earn less than deposits; a buyback would help per-share value.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 20-Nov-2026: the 9-Nov-2026 results (filed after the close) and results release, the 19-Nov-2026 investor presentation and analyst call (as held; the transcript was filed later), results-day news, ICICI Securities\' 10-Nov-2026 result note, and NSE closing prices to 20-Nov-2026.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${price} on ${DATE}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${r1(act.ebitda)}/${act.pat}; EPS chg ${chgEps}; TP from other income ~${Math.round(tpOi)}; per margin pt ~${Math.round(tpPerPt)}`);
