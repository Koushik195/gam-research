// PGHH Q2FY27 results update, dated 13-Nov-2026: the trading day after the 12-Nov-2026 results (board meeting 13:14-13:27 IST,
// filed with BSE/NSE 13:29 and 13:40 IST, i.e. during trading; 10-Nov was a market holiday, 13-Nov a normal session).
// FINANCIAL YEAR: PGHH moved from July-June to April-March in Jan-2025 (FY2024-25 was nine months), so the engine's Q2FY27
// (July-September 2026) is also the company's own second quarter of FY2026-27; the initiation's Q1FY27 basis was its first.
// Team B drafted this file on 22-Dec-2026; Team A rewrote it on 23-Dec-2026 (figures re-read from the filing, consensus added).
// Writes data/raw/PGHH/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/PGHH.json; old estimates from history.json (initiation); the initiation's FY27E lines from public/frozen/PGHH.json.
// Usage: node src/model.js PGHH && node tools/authoring/PGHH.update-Q2FY27.js && node src/model.js PGHH
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PGHH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PGHH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'PGHH.json'), 'utf8')).forecast.F; // initiation model
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const A1 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`PGHH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 13-Nov-2026 close). PGHH holds one analyst call a year (after the annual results; last on
// 16-Jun-2026) and none for this quarter, so management commentary is the press release.
const SRC = {
  res: { t: 'PGHH unaudited financial results for the quarter and half year ended 30-Sep-2026, with balance sheet and cash flow (board meeting 12-Nov-2026, 13:14-13:27 IST; BSE/NSE filing, scanned)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/038350d7-5649-4573-a582-a2a7055be4a6.pdf' },
  pr: { t: 'PGHH press release, "results for the second quarter ended September 30, 2026", 12-Nov-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/75385407-2c67-4829-af48-74aa8e1c6028.pdf' },
  fpj: { t: 'Free Press Journal, 12-Nov-2026 14:14 IST (results-day report of the filing: cost lines, H1)', url: 'https://www.freepressjournal.in/business/pg-hygiene-q2-profit-falls-67-to-196-crore-revenue-slips-04' },
  mosl: { t: 'Motilal Oswal, Consumer 2QFY27 results preview (prices as of 1-Oct-2026; Oct-2026), PGHH quarterly estimates', url: 'https://investmentguruindia.com/editorial/uploads/news-pdf/156d6ea5_CONSUMER-20261005-MOFSL-PR-PG034.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit before other income) and daily closes (11-Nov ₹7,202.5, 12-Nov ₹7,190.5, 13-Nov ₹7,030)', url: 'https://www.screener.in/company/PGHH/' },
  agm: { t: 'PGHH 62nd annual general meeting transcript, 8-Sep-2026 (as cited in the initiation)', url: 'https://assets.ctfassets.net/oe48y40ukei6/34Bt72gdC8YnaiH0g8QKws/b9ae55c66aea954454e32ed9473eb85d/Transcript_of_62nd_Annual_General_Meeting_held_on_September_8__2026.pdf' },
};

// Quarters from the filing (₹ cr; ₹ lakh / 100). mat = raw and packing materials + traded goods + inventory change.
// EBITDA = revenue less expenses before depreciation and finance cost (Screener's operating-profit basis).
const q = (rev, mat, emp, ap, oth, fin, dep, oi, pbt, tax, pat, eps) => ({ rev, mat, emp, ap, oth, fin, dep, oi, pbt, tax, pat, eps, ebitda: rev - mat - emp - ap - oth });
const act = q(1145.08, 237.87 + 237.52 - 5.31, 54.86, 166.62, 193.40, 3.67, 11.44, 17.01, 262.02, 66.18, 195.84, 60.33);
const q1 = q(891.46, 200.24 + 213.23 - 33.22, 54.36, 83.32, 203.47, 0.27, 9.59, 9.43, 169.63, 43.36, 126.27, 38.90);
const yy = q(1150.17, 197.49 + 211.64 + 36.07, 48.59, 175.97, 195.65, 3.60, 9.28, 9.90, 281.78, 71.92, 209.86, 64.65);
const h1 = { rev: 2036.54, mat: 438.11 + 450.75 - 38.53, ap: 249.94, ebitda: act.ebitda + q1.ebitda, pat: 322.11, eps: 99.23, cfo: 373.87 };
const h1y = { rev: 2087.20, mat: 361.89 + 414.12 + 10.36, ap: 244.70, ebitda: 2087.20 - (1558.31 - 3.67 - 18.37), pat: 401.92, eps: 123.82, cfo: 518.40 };
const gm = o => (1 - o.mat / o.rev) * 100, mg = o => o.ebitda / o.rev * 100, pr = (o, k) => o[k] / o.rev * 100;

// GAM's implied Q2 estimate = the path the initiation stated (_revenueWhy, _marginWhy): FY27E revenue (₹4,339 cr) needed
// +2.8% YoY over Q2-Q4 after Q1's ₹891 cr, and FY27E EBITDA (₹1,063 cr) a Q2-Q4 margin 4% below the year-earlier quarters
// (~25.9% vs 27.0%). Applied to Q2FY26; plus a quarter of the initiation's FY27E other income, depreciation and finance
// cost, tax 25.8%, EPS on the model's 3.244 cr shares. Q3FY26 / Q4FY26 revenue ₹1,262 / ₹941 cr, EBITDA ₹402 / ₹218 cr (Screener).
const restG = (init.estimates.sales[0] - q1.rev) / (yy.rev + 1262 + 941) - 1;
const restM = ((init.estimates.ebitda[0] - q1.ebitda) / (init.estimates.sales[0] - q1.rev)) / ((yy.ebitda + 402 + 218) / (yy.rev + 1262 + 941));
const est = { rev: yy.rev * (1 + restG), oi: FZ.otherIncome[0] / 4 };
est.ebitda = est.rev * mg(yy) / 100 * restM;
est.pbt = est.ebitda + est.oi - FZ.dep[0] / 4 - FZ.interest[0] / 4; est.pat = est.pbt * (1 - 0.258); est.eps = est.pat / sh;
// Consensus: Motilal Oswal's 2QFY27 preview, the only dated broker estimate we found (its Q2FY26 base equals ours: sales
// ₹1,150.2 cr, EBITDA ₹284.8 cr, gross margin 61.3%). EPS = its PAT on 3.246 cr shares.
const con = { rev: 1224.9, gm: 59.0, ebitda: 316.0, oi: 13.0, pat: 236.0 }; con.eps = con.pat / 3.2461;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: con.rev, y: yy.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: gm(act), e: null, c: con.gm, y: gm(yy), q: gm(q1), f: 'pct', bp: true },
    { k: 'A&P (% of revenue)', a: pr(act, 'ap'), e: null, c: null, y: pr(yy, 'ap'), q: pr(q1, 'ap'), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: con.ebitda, y: yy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(con), y: mg(yy), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: con.oi, y: yy.oi, q: q1.oi, f: 'n1' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: con.pat, y: yy.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: con.eps, y: yy.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Q2FY27 = July-September 2026, which is also PGHH's own second quarter of FY2026-27 (its year has run April-March since FY26; FY2024-25 was nine months). GAM est. = the path implied by the initiation: Q2-Q4 revenue +${r1(restG * 100)}% YoY and EBITDA margins ${r1((1 - restM) * 100)}% below the year-earlier quarters, applied to Q2FY26; a quarter of FY27E other income, depreciation and finance cost; tax 25.8%. Consensus = Motilal Oswal's 2QFY27 preview (the only dated estimate found; EPS from its PAT). Gross margin = revenue less materials, traded goods and inventory change. No exceptional items in any quarter shown.`,
  src: [SRC.res, SRC.pr, SRC.mosl, SRC.scr],
};

// No segment, volume or price disclosure (one reported segment), so the operating tables show P&L lines.
const g = (a, b) => r1((a / b - 1) * 100), gp = o => o.rev - o.mat, sg = v => (v < 0 ? '−' : '+') + Math.abs(v);
const ops = {
  verticalsHead: 'Q2FY27 P&L line (₹ cr)', geosHead: 'H1FY27 (Apr-Sep 2026) vs H1FY26', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Revenue (₹${n0(act.rev)} cr)`, g(act.rev, q1.rev), g(act.rev, yy.rev)],
    [`Materials incl. traded goods (₹${n0(act.mat)} cr)`, g(act.mat, q1.mat), g(act.mat, yy.mat)],
    [`Gross profit (₹${n0(gp(act))} cr)`, g(gp(act), gp(q1)), g(gp(act), gp(yy))],
    [`Advertising & promotion (₹${n0(act.ap)} cr)`, g(act.ap, q1.ap), g(act.ap, yy.ap)],
    [`Staff + other expenses (₹${n0(act.emp + act.oth)} cr)`, g(act.emp + act.oth, q1.emp + q1.oth), g(act.emp + act.oth, yy.emp + yy.oth)],
    [`EBITDA (₹${n0(act.ebitda)} cr)`, g(act.ebitda, q1.ebitda), g(act.ebitda, yy.ebitda)],
    [`PAT (₹${n0(act.pat)} cr)`, g(act.pat, q1.pat), g(act.pat, yy.pat)],
  ],
  geos: [
    [`Revenue (₹${n0(h1.rev)} cr)`, null, g(h1.rev, h1y.rev)],
    [`Gross profit (₹${n0(gp(h1))} cr; margin ${r1(gm(h1))}% vs ${r1(gm(h1y))}%)`, null, g(gp(h1), gp(h1y))],
    [`Advertising & promotion (₹${n0(h1.ap)} cr)`, null, g(h1.ap, h1y.ap)],
    [`EBITDA (₹${n0(h1.ebitda)} cr; margin ${r1(mg(h1))}% vs ${r1(mg(h1y))}%)`, null, g(h1.ebitda, h1y.ebitda)],
    [`PAT (₹${n0(h1.pat)} cr)`, null, g(h1.pat, h1y.pat)],
    [`Cash from operations (₹${n0(h1.cfo)} cr)`, null, g(h1.cfo, h1y.cfo)],
  ],
  kpis: [
    ['Gross margin (%)', r1(gm(act)).toFixed(1), r1(gm(q1)).toFixed(1), `Q2FY26 ${r1(gm(yy))}%: raw materials consumed +${r1(g(237.87, 197.49))}% YoY on flat sales; raw-material, energy and currency headwinds`],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Q2FY26 ${r1(mg(yy))}% (−${Math.round((mg(yy) - mg(act)) * 100)} bp); H1FY27 ${r1(mg(h1))}% (${r1(mg(h1y))}%)`],
    ['Advertising & promotion (% of revenue)', r1(pr(act, 'ap')).toFixed(1), r1(pr(q1, 'ap')).toFixed(1), `Q2FY26 ${r1(pr(yy, 'ap'))}%: down ${Math.abs(g(act.ap, yy.ap))}% YoY in rupees, double Q1 ("versus past quarter")`],
    ['Employee cost (% of revenue)', r1(pr(act, 'emp')).toFixed(1), r1(pr(q1, 'emp')).toFixed(1), `Q2FY26 ${r1(pr(yy, 'emp'))}%; ₹${r1(act.emp)} cr, +${g(act.emp, yy.emp)}% YoY`],
    ['Other expenses (% of revenue)', r1(pr(act, 'oth')).toFixed(1), r1(pr(q1, 'oth')).toFixed(1), `Q2FY26 ${pr(yy, 'oth').toFixed(1)}%; productivity programme`],
    ['Effective tax rate (%)', r1(act.tax / act.pbt * 100).toFixed(1), r1(q1.tax / q1.pbt * 100).toFixed(1), ''],
    ['Inventories (₹ cr)', '306 (Sep-26)', '218 (Mar-26)', `+40% in six months (H1FY26 build ₹9 cr); H1 cash from operations ₹${n0(h1.cfo)} cr (₹${n0(h1y.cfo)} cr)`],
    ['Cash and equivalents (₹ cr)', '716 (Sep-26)', '557 (Mar-26)', '₹782 cr a year earlier; ₹195 cr of dividend paid in H1; no debt'],
    ['Launches (H1)', 'Vicks ZzzQuil with Ashwagandha, Vicks lozenges', '', 'Whisper Period Pants remains the hygiene focus'],
  ],
  src: [SRC.res, SRC.pr, SRC.fpj],
};

const quotes = [
  ['Company statement', 'In the quarter, the Company experienced a double-digit impact on profitability driven by commodity cost fluctuations and headwinds like raw material and energy costs, as well as unfavorable foreign exchange rates. However, a significant portion of this was offset by the robust productivity program.', 'pr'],
  ['Company statement', 'In the quarter, the company also continued to significantly invest back in innovation and advertising & promotion (versus past quarter) - in an endeavor to position the company for long-term competitiveness and value creation.', 'pr'],
  ['Kumar Venkatasubramanian, Managing Director', 'We continue to invest strategically in our brands, innovation and market capabilities, even as the macro-economic landscape remains challenging.', 'pr'],
  ['Company statement', 'The Company continues to focus on, and drive, Whisper Period Pants to delight consumers with 360-degree leakage protection.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the initiation snapshot), new = this build.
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
    ['Revenue growth (%)', A0.revenueGrowth, A1.revenueGrowth],
    ['Hygiene growth (%)', A0.businessLines.growth.hygiene, A1.businessLines.growth.hygiene],
    ['Health care growth (%)', A0.businessLines.growth.healthcare, A1.businessLines.growth.healthcare],
    ['EBITDA margin (%)', A0.ebitdaMargin, A1.ebitdaMargin],
    ['Other income (₹ cr)', FZ.otherIncome, F.otherIncome],
  ],
};
const epsChg = F.years.map((_, i) => Math.round((1 - ne[i] / oe[i]) * 100));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const px = M.price.last, vs = (a, b) => Math.round((1 - a / b) * 100), vs1 = (a, b) => r1((1 - a / b) * 100), at = x => x * pe.metric;
const fy26eps = M.fin.eps[M.fin.labels.indexOf('FY26')], fy26rev = A1.businessLines.base.hygiene + A1.businessLines.base.healthcare;
const out = {
  symbol: 'PGHH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Flat sales and a thinner gross margin: a broad miss. EPS cut 4-5%; BUY kept, on the multiple',
  verdict: `A miss against our path and a wider one against the street: revenue ${vs1(act.rev, est.rev)}% and PAT ${vs1(act.pat, est.pat)}% below our estimate (${vs1(act.rev, con.rev)}% and ${vs1(act.pat, con.pat)}% below Motilal Oswal's preview). We cut FY27-29E EPS by ${Math.min(...epsChg)}-${Math.max(...epsChg)}% and the target by ${vs(V.tp, prev.tp)}% to ₹${n0(V.tp)}; at ₹${n0(px)} the upside is ${Math.round(V.upside)}%: BUY, but the rating rests on the five-year-median multiple, as it did at initiation.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, ${sg(g(act.rev, yy.rev))}% YoY (our path +${r1(restG * 100)}%, Motilal Oswal +${g(con.rev, yy.rev)}%): a third straight quarter of decline, though the smallest (Q4FY26 −5.1%, Q1FY27 −4.9%). H1 ${sg(g(h1.rev, h1y.rev))}%. One reported segment and no volume, price or share data.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (${r1(mg(yy))}% a year ago; our ${r1(mg(est))}%, street ${r1(mg(con))}%). The ${Math.round((mg(yy) - mg(act)) * 100)} bp fall is gross margin (${r1(gm(act))}% vs ${r1(gm(yy))}%: a "double-digit impact on profitability" from materials, energy and the rupee) and staff cost; A&P fell ${Math.abs(g(act.ap, yy.ap))}% YoY to ${r1(pr(act, 'ap'))}% of revenue, though it doubled from Q1.`,
    `PAT ₹${n0(act.pat)} cr (${sg(g(act.pat, yy.pat))}% YoY; our ₹${n0(est.pat)} cr, street ₹${n0(con.pat)} cr), cushioned by other income of ₹17 cr (₹9.9 cr) that includes ~₹7.8 cr of liabilities written back. Inventories rose 40% in six months to ₹306 cr; H1 operating cash flow ${sg(Math.round(g(h1.cfo, h1y.cfo)))}%. The stock fell 2.2% on 13-Nov.`,
    `What changed: FY27E revenue now ${sg(r1(A1.revenueGrowth[0]))}% (was ${sg(r1(A0.revenueGrowth[0]))}%), EBITDA margin ${A1.ebitdaMargin[0]}% (${A0.ebitdaMargin[0]}%), FY28-29E margins −50 bp. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on the unchanged ${pe.mult}x Sep-28E P/E.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation called FY27 a reset year (Whisper losing share, resin and pulp inflation, more brand spending) with growth and margin rebuilding from H2. Q2 shows the reset is not over. The revenue decline narrowed to ${sg(g(act.rev, yy.rev))}%, but against a quarter that had grown only 1%; gross margin was ${Math.round((gm(yy) - gm(act)) * 100)} bp lower YoY and the company says productivity offset only "a significant portion" of the cost hit. The margin held up as well as it did partly because A&P was cut ${Math.abs(g(act.ap, yy.ap))}% YoY in rupees: the "invest back" in the press release is against Q1, the quarter's seasonal low, not against last year. With no call, we cannot tell whether the ₹88 cr inventory build (₹9 cr in H1FY26) is winter stocking for Vicks or slower sell-through.`,
    `We now assume H2 revenue ${sg(g(F.sales[0] - h1.rev, fy26rev - h1y.rev).toFixed(1))}% YoY (Q3 laps a +1% quarter of ₹1,262 cr, Q4 a −5% one) and an H2 EBITDA margin of ~25.5%, about 2.7 points below H2FY26's 28.1%, giving FY27E revenue of ₹${n0(F.sales[0])} cr and EBITDA of ₹${n0(F.ebitda[0])} cr (${sg(g(F.ebitda[0], old.ebitda[0]))}% vs the initiation). FY27E EPS of ₹${r1(ne[0])} is ${Math.abs(g(ne[0], fy26eps))}% below FY26's ₹${r1(fy26eps)}. FY28E hygiene growth is trimmed to 4% (from 4.5%) as Q2 gave no sign that Whisper's share loss has stopped, and FY28-29E margins to 25.0% / 25.5% (input-cost relief later). The Q2 write-back adds ₹8 cr to FY27E other income only.`,
    `Valuation: we keep ${pe.mult}x Sep-28E P/E, the rule-based multiple from the initiation; one quarter does not change the multiple evidence. As we said then, the shorter windows are more believable: on our new Sep-28E EPS of ₹${r1(pe.metric)}, 39x (since Apr-2025) gives ~₹${n0(Math.round(at(39) / 10) * 10)} and 31.5x (last 12 months) ~₹${n0(Math.round(at(31.5) / 10) * 10)}, still ${g(at(31.5), px)}% above ₹${n0(px)}. So even the harshest window clears the BUY line, if only just; the bigger risk to the call is that earnings keep falling.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27 + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged from the 30-Sep initiation (${pe.mult}x Sep-28E P/E: PGHH's five-year median one-year-forward P/E times the FMCG sector's de-rating factor). Only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 13-Nov-2026 close of ₹${n0(px)}. The DCF (₹${n0(dcf.value)}) is below the price: the target is a re-rating case, not a base expectation. The stock closed at ₹7,202.5 on 11-Nov and ₹7,190.5 on 12-Nov (results came out during trading), then fell 2.2% on 13-Nov.`,
    scen: [['Bear', SC.bear.tp, `${A1.valuation.blend.methods[0].multiple.bear}x: share loss continues, revenue flat, margin settles at 21-22%`], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, `${A1.valuation.blend.methods[0].multiple.bull}x: Whisper stabilises, resin eases, margin back above 27%`]],
  },
  risks: [
    'Further share loss in sanitary pads to new-age and private-label brands: revenue flat for longer.',
    'Input costs: resin, pulp and energy stay high or the rupee weakens; gross margin is already 2.3 points lower YoY.',
    'Brand spending: if A&P has to go back above 15% of revenue to defend Whisper, the margin recovers more slowly.',
    'Multiple: the stock de-rated far more than the sector; our 47.5x rests on the five-year history (shorter windows 31.5-39x).',
    'Season and stock: health care depends on cough and cold (Q3 is the biggest quarter); the inventory build may mean slower sell-through.',
  ],
  estimates,
  keyFinNote: 'FY25 = the comparable 12 months April 2024-March 2025 (the company reported nine months for FY2024-25 after moving its year-end from June to March); FY25 growth is against the July-June 2024 year.',
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results statement (with balance sheet and cash flow) and press release filed with BSE/NSE, results-day news, Motilal Oswal\'s Oct-2026 preview, and the 13-Nov close (Screener.in). PGHH held no earnings call for the quarter.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PGHH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%`);
console.log(`act rev ${act.rev} EBITDA ${act.ebitda.toFixed(2)} (${mg(act).toFixed(2)}%) GM ${gm(act).toFixed(2)} PAT ${act.pat} | est rev ${est.rev.toFixed(1)} EBITDA ${est.ebitda.toFixed(1)} (${mg(est).toFixed(2)}%) PAT ${est.pat.toFixed(1)} EPS ${est.eps.toFixed(2)} | con EPS ${con.eps.toFixed(2)} | yy EBITDA ${yy.ebitda.toFixed(2)} q1 ${q1.ebitda.toFixed(2)} h1y ${h1y.ebitda.toFixed(2)}`);
console.log(`EPS old ${oe.map(r1)} new ${ne.map(r1)} chg ${epsChg}`);
