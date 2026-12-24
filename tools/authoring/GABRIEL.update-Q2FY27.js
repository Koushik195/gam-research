// Gabriel India Q2FY27 results update (dated 2-Nov-2026: the board approved the results on Saturday 31-Oct-2026,
// so the first trading day after them is Monday 2-Nov-2026, the day of the 11:00 IST earnings call).
// Writes data/raw/GABRIEL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/GABRIEL.json; the old estimates are the initiation's (history.json).
// Usage: node src/model.js GABRIEL && node tools/authoring/GABRIEL.update-Q2FY27.js && node src/model.js GABRIEL
// Does NOT touch initiation.json (the initiation authoring script tools/authoring/GABRIEL.js must not be re-run).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GABRIEL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GABRIEL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`GABRIEL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 2-Nov-2026).
const SRC = {
  deck: { t: 'Gabriel India Q2 & H1 FY27 investor presentation, filed with BSE/NSE 31-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/092102fd-f8d9-4640-8572-52090d75d024.pdf' },
  call: { t: 'Gabriel India Q2FY27 earnings call, 2-Nov-2026 (audio filed with the exchanges the same day; transcript on anandgroupindia.com)', url: 'https://www.anandgroupindia.com/wp-content/uploads/2026/11/Gabriel-India_Q2FY27-Earnings-Call-Transcript.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series', url: 'https://www.screener.in/company/GABRIEL/consolidated/' },
};

// GAM's Q2 estimate = the initiation's annual drivers applied to the restated year-ago quarter (the initiation gave no
// quarterly path): standalone revenue +16% and subsidiaries +12% on Q2FY26 (Rs1,140.3 / 168.0 cr), at the FY27E margins
// (8.8% / 12.5%); depreciation FY27E/4; interest Rs6 cr other debt + ~20 days of the Rs1,000 cr 8.15% NCDs; other income
// = recurring Rs4.5 cr + the jvBuild share for the quarter (Dana, Henkel full; HL Mando Anand from 11-Sep, HL Klemove
// from mid-Sep); tax 25.2% on PBT before the JV share plus Rs1 cr minorities.
const est = { sa: 1140.3 * 1.16, sub: 168.0 * 1.12 };
est.rev = est.sa + est.sub; est.saE = est.sa * 0.088; est.subE = est.sub * 0.125; est.ebitda = est.saE + est.subE;
est.jv = 352 * 1.12 * 0.251 / 4 + 142 * 1.08 * 0.49 / 4 - 1.5 + 358 * 1.12 * 0.2899 * (20 / 365) + 71 * 1.25 * 0.2999 * (15 / 365);
est.oi = 4.5 + est.jv; est.dep = 130 / 4; est.int = 6 + 1000 * 0.0815 * 20 / 365;
est.pbt = est.ebitda - est.dep - est.int + est.oi; est.pat = est.pbt - (est.pbt - est.jv) * 0.252 - 1; est.eps = est.pat / sh;
const act = { rev: 1608.0, sa: 1399.2, sub: 208.8, saE: 114.9, subE: 26.0, ebitda: 140.9, oi: 55, jv: 48, pbt: 148.2, pat: 124, eps: 6.42 };
const q1 = { rev: 1425.7, sa: 1274.2, sub: 151.4, saE: 107.2, subE: 17.0, ebitda: 124.2, oi: 47, jv: 42.7, pbt: 133.3, pat: 108, eps: 6.06 };
const q2fy26 = { rev: 1308.3, sa: 1140.3, sub: 168.0, saE: 100.3, subE: 25.6, ebitda: 125.9, oi: 42, jv: 34.5, pbt: 130.1, pat: 107, eps: null };
const mg = o => o.ebitda / o.rev * 100, smg = o => o.saE / o.sa * 100, umg = o => o.subE / o.sub * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: '  Standalone (₹ cr)', a: act.sa, e: est.sa, c: null, y: q2fy26.sa, q: q1.sa, f: 'n0' },
    { k: '  Subsidiaries (₹ cr)', a: act.sub, e: est.sub, c: null, y: q2fy26.sub, q: q1.sub, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: '  Standalone margin (%)', a: smg(act), e: smg(est), c: null, y: smg(q2fy26), q: smg(q1), f: 'pct', bp: true },
    { k: '  Subsidiaries margin (%)', a: umg(act), e: umg(est), c: null, y: umg(q2fy26), q: umg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. JV share (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: null, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated, restated for the scheme (pooling). GAM est. = initiation drivers on the year-ago quarter (standalone +16% at 8.8%, subsidiaries +12% at 12.5%, JV share from the jvBuild, NCD interest from 10-Sep). Subsidiaries = consolidated less standalone. No pre-results consensus found. Q2FY26 EPS is on the pre-scheme share count and is not comparable.',
  src: [SRC.deck, SRC.call, SRC.scr],
};

const ops = {
  verticals: [['Consolidated revenue', 12.8, 22.9], ['Standalone revenue', 9.8, 22.7], ['Subsidiaries revenue', 37.9, 24.3], ['Consolidated EBITDA', 13.5, 11.9], ['Standalone EBITDA', 7.2, 14.6], ['Consolidated PBT', 11.2, 13.9]],
  geos: [['2W production (industry)', null, 16.5], ['PV production (industry)', null, 25.0], ['CV production (industry)', null, 34.0], ['3W production (industry)', null, 24.0], ['GIL 2W/3W sales, H1', null, 25.4], ['GIL PV sales, H1', null, 7.3], ['GIL CV sales, H1', null, 12.8]],
  kpis: [
    ['Standalone segment mix (2W-3W / PV / CV)', '63% / 17% / 12%', '58% / 21% / 12%', 'PV share down: Gabriel is on small-car models that lagged after the GST cut'],
    ['Standalone channel mix (OEM / replacement)', '91% / 9%', '89% / 11%', 'CV aftermarket weaker than a year ago (OEM pull)'],
    ['JV/associate share of profit (₹ cr)', '~48', '~43', '+39% YoY; HL Mando Anand for ~20 days only'],
    ['E2W market share (H1)', '61%', '', 'Bajaj Chetak supplies started in October'],
    ['UV share of PV sales (H1)', '66%', '', ''],
    ['Standalone capex, H1 (₹ cr)', '66.7', '', 'Net working capital 32 days'],
    ['NCDs issued (₹ cr)', '1,000', '–', '8.15%, 3 years, allotted Sep-2026 (Project Jupiter)'],
    ['Interim dividend (₹/share)', '2.15', '–', ''],
  ],
  src: [SRC.deck, SRC.call],
};
// The page labels these tables "Industry vertical" / "Geography" with "QoQ CC / YoY CC" headers (TCS layout): here they
// are entity lines and industry/segment volumes, QoQ % and YoY % as reported (gap reported to Team A).

const quotes = [
  ['Mahendra Goyal, MD & Group CEO', 'Consolidated EBITDA for Q2FY27 stood at INR141 crores, reflecting a year-on-year growth of 12% with an EBITDA margin of 8.8%.', 'call'],
  ['Mahendra Goyal, MD & Group CEO', 'It is just a situation where there is a gap between the price recovery from the customer and the price cost, which we are incurring right now.', 'call'],
  ['Atul Jaggi, MD (Ride Control)', 'Unfortunately, in Q2, while everybody expected that the prices may soften up ... the prices in Q2 also has shot up. So if there was a lag in the recovery, it continues even in the Q2 also.', 'call'],
  ['Atul Jaggi, MD (Ride Control)', 'On the PV side ... the models where we are present, unfortunately, have not done so well ... So it is more of a mix issue ... On the CV, there\'s nothing to worry about.', 'call'],
  ['Mahendra Goyal, MD & Group CEO', 'We are talking primarily with respect to the frame business, and that will be transferred to Gabriel India. So that could be a business size of around INR150 crores or so.', 'call'],
  ['Mahendra Goyal, MD & Group CEO', 'HL Mando is expanding its activities ... definitely, they will be growing ahead of market or better than market.', 'call'],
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
    ['Standalone revenue growth (%)', [16, 11, 10], AS.build.saGrowth],
    ['Subsidiaries revenue growth (%)', [12, 16, 14], AS.build.subGrowth],
    ['Standalone EBITDA margin (%)', [8.8, 9.2, 9.4], AS.build.saMargin],
    ['Subsidiaries EBITDA margin (%)', [12.5, 13.5, 14], AS.build.subMargin],
    ['Interest (₹ cr)', [72, 104, 98], AS.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = i => (ne[i] / oe[i] - 1) * 100;
const out = {
  symbol: 'GABRIEL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-31', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes beat, margins do not: PAT in line as costs outrun recoveries. Target trimmed; the price move takes us to SELL',
  verdict: `Revenue 6% above our path, EBITDA and PAT in line, margin 50 bp light. We cut FY27-29E EPS by ${Math.min(...[0,1,2].map(i => Math.abs(r1(epsChg(i))))).toFixed(1)}-${Math.max(...[0,1,2].map(i => Math.abs(r1(epsChg(i))))).toFixed(1)}% (higher interest, lower margins) and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after an 8% rise since initiation, ₹${n0(M.price.last)} is ${Math.abs(Math.round(V.upside))}% above it: SELL (was HOLD).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+22.9% YoY, +12.8% QoQ), 6% above our ₹${n0(est.rev)} cr: standalone +22.7% on 2W (+25% in H1, E2W share 61%), CV and Anchemco fluids; subsidiaries +24% as sunroofs recovered from Q1's Hyundai supplier fire.`,
    `EBITDA ₹${n0(act.ebitda)} cr matched our ₹${n0(est.ebitda)} cr only because of volume: margin 8.8% vs our 9.3%. Standalone 8.2% (Q1 8.4%, Q2FY26 8.8%): steel and urea costs rose again in Q2 and OEM recoveries lag.`,
    `PAT ₹${n0(act.pat)} cr (+16% YoY) vs our ₹${n0(est.pat)} cr. JV share ~₹48 cr (+39%), in line; finance cost ₹15 cr (Q1 ₹6 cr) is running ahead of our path even before a full quarter of the ₹1,000 cr NCDs.`,
    'New: a 50:50 (less one share) PV seating JV with FORVIA (signed 6-Oct-2026) and ~₹150 cr of Faurecia\'s seat-frame business coming into Gabriel by slump sale (closing targeted end-Dec-2026). Both are outside our numbers until they close.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the volume half of the thesis and weakens the margin half. Industry production was very strong (2W +16.5%, PV +25%, CV +34% YoY) and Gabriel kept pace except in PV, where it sits on small-car models that have not benefited from the GST cut (H1 PV sales +7% vs industry +21%; management: "a mix issue"). We raise FY27E standalone growth to 17.8% (from 16%) on H1 (+21%) and an H2 at +15% against the GST-boosted base.',
    'Margins are the problem. We had assumed standalone EBITDA would recover from 8.4% in Q1 to 8.8% for FY27; it fell to 8.2% as commodity costs rose again. Management describes a timing gap, not a structural one, and recoveries usually come through with a lag, but we now model 8.5% / 9.0% / 9.3% for FY27-29E (cut 30, 20 and 10 bp) and trim subsidiary margins (sunroofs "depressed" in H1). Henkel Anand faces the same squeeze; we cut its FY27E profit growth to 4%.',
    'Below EBITDA, interest is higher than we assumed (₹80 / 112 / 104 cr vs ₹72 / 104 / 98 cr), which costs ~1% of EPS a year. Net, FY27E EPS falls 3% and FY28-29E 1-2%. HL Mando Anand and HL Klemove (consolidated for only a few days in Q2) remain the main earnings driver from Q3; we keep their assumptions. The CEO\'s reference to ₹1,000-1,500 cr of annual capex "on a consolidation basis" looks like the group level (Gabriel\'s standalone H1 capex was ₹67 cr); we keep ₹260-270 cr and will revisit if the company confirms otherwise.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (35x P/E on Sep-28E EPS, derived at initiation from Gabriel's own forward P/E since the scheme was announced, adjusted for the auto-component sector's move); a month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 2-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 8% between our initiation (₹1,342) and the results, ahead of the numbers; at ${r1(M.price.last / ((ne[1] + ne[2]) / 2))}x Sep-28E EPS it prices a faster margin recovery and JV ramp than we model.`,
    scen: [['Bear', SC.bear.tp, '32x: 2W slowdown, further PV share loss, costs not recovered (margin -1 pp)'], ['Base', V.tp, '35x Sep-28E'], ['Bull', SC.bull.tp, '38x: share regained in PV, sunroofs/fasteners and JVs ramp faster, recoveries come through (margin +0.6 pp)']],
  },
  risks: [
    'Upside: commodity recoveries arrive in Q3 and standalone margin returns to ~9%, which would add ~5% to our EPS.',
    'Upside: HL Mando Anand and HL Klemove grow faster than our 12% / 25% (ADAS regulation draft covers PV, CV and 2W); the FORVIA seating JV and the seat-frame transfer add revenue from FY28.',
    'Downside: a 2W slowdown after the GST-cut boost; continued PV share loss.',
    'Leverage after Project Jupiter: ₹1,000 cr NCDs and a deferred HL Klemove payment; capex could exceed our ₹260 cr if the group-level plan falls on Gabriel.',
    'Sunroof (IGSS) dependence on Hyundai/Kia models; the Creta transition in FY28.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 31-Oct-2026 results and investor presentation, the 2-Nov-2026 earnings call, and the 2-Nov-2026 closing price (Screener.in daily series). No pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`GABRIEL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.pat}; EPS chg ${[0, 1, 2].map(i => r1(epsChg(i))).join('/')}`);
