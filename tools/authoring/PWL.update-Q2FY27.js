// Physicswallah (PWL) Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results and call).
// Writes data/raw/PWL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/PWL.json; old estimates from history.json (initiation, 30-Sep-2026); the initiation's quarterly
// inputs (other income, D&A, finance cost) from the frozen initiation model public/frozen/PWL.json.
// Usage: node src/model.js PWL && node tools/authoring/PWL.update-Q2FY27.js && node src/model.js PWL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PWL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PWL.json'), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'PWL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`PWL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = M0.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 5-Nov-2026 close). The shareholders' letter was filed at 16:53 IST on 4-Nov-2026 and the
// call held at 18:00 IST the same day (transcript filed with BSE on 9-Nov-2026: cite the call date).
const SRC = {
  letter: { t: 'PW Q2FY27 shareholders\' letter, filed with BSE/NSE 4-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f7a3d79c-b85c-40ff-a869-cf758b771e4f.pdf' },
  call: { t: 'PW Q2FY27 earnings call, 4-Nov-2026 18:00 IST (transcript later filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=aaa166c3-3b08-438e-ae8b-55c735ed3bfe.pdf' },
  pl: { t: 'PL Capital, PWL Q2FY27 result update, 5-Nov-2026 (Accumulate, TP ₹140; Q2 estimates)', url: 'https://www.plindia.com/pl-research/physicswallah-pwl-in-q2fy27-result-update-revenue-guidance-under-scanner-accumulate/' },
  uv: { t: 'Univest, results-day market report, 5-Nov-2026 (stock move; Motilal Oswal Buy, TP ₹200)', url: 'https://univest.in/blogs/physicswallah-q2-results-physicswallah-shares-jump-buy-sell-hold-5-november-2026' },
  scr: { t: 'Screener.in quarterly results and daily closes (consolidated)', url: 'https://www.screener.in/company/PWL/consolidated/' },
};

// GAM's implied Q2FY27 estimate. The initiation (30-Sep-2026, after Q1) set FY27E channel revenue of ₹2,655 cr online
// (+32%) and ₹2,287 cr offline (+24%). Taking out the reported Q1, the remaining nine months had to grow 31.8% (online)
// and 26.9% (offline) on FY26; we apply that to Q2FY26 (online ₹549 cr, offline ₹496 cr). Channel margins (Ind AS,
// before ESOP) = Q2FY26's (online 30.4%, offline 9.9%) plus the FY27E-vs-FY26 step in the initiation (+0.5 pt online,
// +6.1 pt offline); others at -40%. Pre-IndAS = that less a quarter of FY27E lease payments (₹290 cr); model EBITDA
// = that less a quarter of FY27E ESOP (₹170 cr). PAT adds a quarter of the initiation's FY27E other income and deducts a
// quarter of D&A and finance cost, taxed at 26%.
const g9 = { on: (2011.11 * 1.32 - 548) / (2011.11 - 412) - 1, off: (1844.11 * 1.24 - 490) / (1844.11 - 428) - 1 };
const est = { on: 549 * (1 + g9.on), off: 496 * (1 + g9.off), oth: 6 };
est.rev = est.on + est.off + est.oth;
est.onInd = est.on * (0.304 + 0.005); est.offInd = est.off * (0.099 + 0.061);
est.ind = est.onInd + est.offInd + est.oth * -0.4;
est.pre = est.ind - 290 / 4; est.onPre = est.onInd - 7; est.ebitda = est.ind - 170 / 4;
est.pbt = est.ebitda + F0.otherIncome[0] / 4 - F0.dep[0] / 4 - F0.interest[0] / 4; est.pat = est.pbt * 0.74;
// Actuals (letter, Appendix A/C). Model EBITDA basis = pre-IndAS + lease payments - ESOP, before the fair-value
// remeasurement (Q2 gain ₹10 cr, Q1 loss ₹44 cr). Adjusted PAT excludes the ₹20 cr goodwill impairment (no tax) and the
// ₹10 cr fair-value gain (taxed at 25%).
const act = { rev: 1242, on: 694, off: 541, pre: 233, onPre: 239, offPre: -8, ebitda: 233 + 73 - 40, pat: 142, patAdj: 142 + 20 - 7.5 };
const q1 = { rev: 1050, on: 548, off: 490, pre: -43, onPre: 67, offPre: -106, ebitda: -43 + 71 - 39, pat: -87, patAdj: -87 + 44 * 0.75 };
const q2fy26 = { rev: 1051, on: 549, off: 496, pre: 161, onPre: 162, offPre: -7, ebitda: 161 + 62 - 41, pat: 70, patAdj: 70 + 0.75 };
const pm = (o, k = 'pre', b = 'rev') => o[k] / o[b] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'PL Capital', 'Var. vs PL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 1261.5, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Online revenue (₹ cr)', a: act.on, e: est.on, c: null, y: q2fy26.on, q: q1.on, f: 'n0' },
    { k: 'Offline revenue (₹ cr)', a: act.off, e: est.off, c: null, y: q2fy26.off, q: q1.off, f: 'n0' },
    { k: 'Pre-IndAS EBITDA (₹ cr)', a: act.pre, e: est.pre, c: 231.1, y: q2fy26.pre, q: null, f: 'n0' },
    { k: 'Pre-IndAS EBITDA margin (%)', a: pm(act), e: pm(est), c: 18.3, y: pm(q2fy26), q: pm(q1), f: 'pct', bp: true },
    { k: 'Online pre-IndAS margin (%)', a: pm(act, 'onPre', 'on'), e: pm(est, 'onPre', 'on'), c: null, y: pm(q2fy26, 'onPre', 'on'), q: pm(q1, 'onPre', 'on'), f: 'pct', bp: true },
    { k: 'EBITDA, Ind AS after ESOP (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: null, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: null, f: 'n0' },
    { k: 'PAT, adjusted (₹ cr)', a: act.patAdj, e: est.pat, c: null, y: q2fy26.patAdj, q: null, f: 'n0' },
    { k: 'EPS, adjusted (₹)', a: act.patAdj / sh, e: est.pat / sh, c: null, y: q2fy26.patAdj / sh, q: null, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation: the nine months after Q1 growing ${r1(g9.on * 100)}% online and ${r1(g9.off * 100)}% offline (what FY27E +32% / +24% required), Q2FY26 channel margins plus the FY27E step-up, a quarter of FY27E lease, ESOP, other income, D&A and finance cost, 26% tax. No consensus poll found: the PL Capital column is that broker's own pre-results estimate. Adjusted PAT excludes the ₹20 cr goodwill impairment and the fair-value remeasurement (Q2 gain ₹10 cr; Q1 loss ₹44 cr). Q1FY27 revenue as restated in the Q2 letter (₹1,050 cr); Q1 was loss-making (pre-IndAS EBITDA (₹43) cr, EBITDA (₹11) cr, PAT (₹87) cr reported, (₹54) cr adjusted), so QoQ is not shown for those lines.`,
  src: [SRC.letter, SRC.pl, SRC.scr],
};

const ops = {
  // The page labels these tables "Industry vertical" / "Geography" with QoQ CC / YoY CC headers (TCS layout):
  // here they are channels (₹ growth) and the H1 view, so the row names say what each figure is.
  verticals: [
    ['Online revenue (₹)', r1((694 / 548 - 1) * 100), 26.4],
    ['Offline revenue (₹)', r1((541 / 490 - 1) * 100), 9.0],
    ['Others revenue (₹)', null, 22.4],
    ['Revenue from operations (₹)', r1((1242 / 1050 - 1) * 100), 18.2],
    ['Online collections (₹550 cr)', null, 24.9],
    ['Online NEET collections', null, 27],
    ['Top-tier premium batch collections', null, 49],
  ],
  geos: [
    ['H1: online revenue (₹1,242 cr)', null, 29.3],
    ['H1: offline revenue (₹1,031 cr)', null, 11.6],
    ['H1: online collections', null, 16.6],
    ['H1: online pre-IndAS EBITDA (₹312 cr)', null, 66.8],
    ['H1: offline enrolments (4.12 lakh)', null, 4.7],
    ['H1: offline ARPU (₹23,162)', null, 5.4],
    ['H1: online ACPU (₹4,280)', null, 9.2],
  ],
  kpis: [
    ['Online pre-IndAS EBITDA margin (%)', '34.4', '12.2', 'Q2FY26: 29.5%; H1 25.1% (+565 bp)'],
    ['Offline pre-IndAS EBITDA margin (%)', '(1.5)', '(21.6)', 'H1 (10.5)% vs (13.0)% a year ago'],
    ['Offline centres', '370', '366', '56 opened in H1 (128 in H1FY26); 25-30 a year planned'],
    ['Vidyapeeth / Pathshala centres', '167 / 72', '165 / 70', 'Vidyapeeth ARPU +9-10% YoY (call)'],
    ['Online unique transacting users, H1 (mn)', '3.44', '2.15', 'H1FY26: 3.22 mn; Q1 is a one-quarter count'],
    ['Categories beyond JEE-NEET (% of H1 enrolments)', '73.8', '–', 'H1FY26: 64.8%'],
    ['Premium top-tier batches, share of collections (%)', '35', '–', 'H1FY26: 31%'],
    ['Daily active users (mn)', '4.1+', '4.03', ''],
    ['Treasury (₹ cr)', '5,268', '5,601', 'Incl. IPO proceeds; FinZ loan book (~₹96 cr) sold 3-Oct-2026'],
    ['Lease payments (₹ cr)', '73', '71', 'Pre-IndAS EBITDA deducts them'],
  ],
  src: [SRC.letter, SRC.call],
};

const quotes = [
  ['Alakh Pandey, CEO', 'The gap has not fully closed. Full cycle online NEET collections are still 7% below last year, with enrollments 13% lower.', 'call'],
  ['Alakh Pandey, CEO', 'In Q3 and Q4, we\'ll be launching crash courses, mega crash courses for NEET, both in online and as well as in offline, and we hope to cover some of this delta.', 'call'],
  ['Management, Q&A', 'No, there is no change in consol revenue guidance at all because the compensation of offline is being done by online.', 'call'],
  ['Prateek Boob, Whole-Time Director', 'There are no aggressive plans to shift those margins into marketing. There is a 100% EBITDA growth, which we will deliver at a group level.', 'call'],
  ['Prateek Boob, Whole-Time Director', 'In terms of offline inching toward profitability, we are on track.', 'call'],
  ['Shareholders\' letter', 'We plan to open 25-30 centres annually for the next two years.', 'letter'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segOld = M0.forecast.F.seg, segNew = F.seg;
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
    ['Online revenue growth (%)', [32, 28, 25], [27, 25, 23]],
    ['Offline revenue growth (%)', [24, 18, 15], [12, 14, 13]],
    ['Online channel margin, Ind AS (%)', segOld.online.adjEbitda.map((e, i) => r1(e / segOld.online.revenue[i] * 100)), segNew.online.adjEbitda.map((e, i) => r1(e / segNew.online.revenue[i] * 100))],
    ['Offline channel margin, Ind AS (%)', segOld.offline.adjEbitda.map((e, i) => r1(e / segOld.offline.revenue[i] * 100)), segNew.offline.adjEbitda.map((e, i) => r1(e / segNew.offline.revenue[i] * 100))],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const preNew = F.ebitda.map((e, i) => e + [170, 180, 190][i] - [290, 325, 365][i]);
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'PWL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margins surprise, revenue does not: we cut FY27E sales 6% and move to HOLD',
  verdict: `Revenue missed our path by ${Math.abs(r1((act.rev / est.rev - 1) * 100))}% (offline +9%), but pre-IndAS EBITDA was within 7% and the online margin hit 34.4%. We cut FY27-29E revenue by 6-10%, raise channel margins and lower the target ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} (+7% since our initiation) that is ${Math.round(up)}% upside: HOLD (from BUY).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +18.2% YoY: online ₹694 cr (+26.4%), offline ₹541 cr (+9.0%). Our path needed ~₹${n0(est.rev)} cr; PL Capital had ₹1,262 cr. The NEET cycle did not fully recover after the month-late result (online NEET collections still -7% over the full cycle, offline NEET enrolments -8%), and Xylem and Utkarsh were weak.`,
    `Operating leverage carried the quarter: pre-IndAS EBITDA ₹233 cr (+45% YoY, 18.8% margin, vs our ~${r1(pm(est))}% and PL 18.3%), with online at 34.4% (+490 bp) and the offline loss cut to ₹8 cr. Reported PAT ₹142 cr after a ₹20 cr goodwill impairment (adjusted ~₹${n0(act.patAdj)} cr, our path ~₹${n0(est.pat)} cr).`,
    'Management kept the ~30% FY27 consolidated revenue guidance (now including acquisitions, with advanced talks on "a couple of online assets") and promised ~100% group EBITDA growth. H1 grew 21%, so H2 would need ~38%: we model 20% for FY27E, organically.',
    'What changed: offline is a slower, smaller-capex story (25-30 centres a year, from 128 in H1FY26) and online margins are structurally higher. We trade ~9% of FY28E revenue for ~350 bp of online margin; EBITDA moves little, the target slips to the bottom of the post-results street range (₹140-200).',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was online-led growth with offline moving to break-even. Q2 confirmed the first half of that more strongly than we expected on profitability, and less on revenue: online revenue +26% and collections +25% are good, but not the 30%+ we had, and the H1 collections growth of 16.6% caps how fast H2 revenue can rise (revenue is booked over the batch).',
    'Offline is now a deliberate slow-down. New centres fall from 128 in H1FY26 to 25-30 a year, enrolments rose only 4.7% in H1 and NEET, the highest-ARPU category, is weak this academic year. We cut offline growth to 12% / 14% / 13% (was 24% / 18% / 15%). The upside is fewer young, loss-making centres: Vidyapeeth is profitable standalone and the offline pre-IndAS loss narrowed to -10.5% in H1.',
    `Margins: online pre-IndAS reached 34.4% in Q2 and 25.1% in H1 (+565 bp), and management will not spend it on marketing. We now model online at 31.5% / 33% / 34% (Ind AS, before ESOP; was 28.5% / 30.5% / 31.5%). Group pre-IndAS EBITDA becomes ~₹${n0(preNew[0])} cr in FY27E, about double FY26's ₹300 cr, matching the guide. Net: FY28E revenue -${Math.abs(r1((F.sales[1] / old.sales[1] - 1) * 100))}%, EBITDA ${r1((F.ebitda[1] / old.ebitda[1] - 1) * 100)}%. FY27E tax rises to 30% (H1 losses in subsidiaries, non-deductible impairment).`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA (Ind AS, after ESOP)`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric ? pe.metric.toFixed(2) : ''}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (28x EV/EBITDA on Sep-28E, derived at initiation from PW's own forward multiple and the internet platforms' move); five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 5-Nov-2026 close of ₹${n0(M.price.last)}: inside our HOLD band (-5% to +15%), so we downgrade from BUY. The stock opened ~10% higher on 5-Nov (from ₹127.41) and closed +3.8%. Post-results targets we found: PL Capital ₹140 (Accumulate), Motilal Oswal ₹200 (Buy).`,
    scen: [['Bear', SC.bear.tp, '24.5x: NEET stays weak, offline losses persist, AI tutors cap pricing'], ['Base', V.tp, '28x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '29x: online >30% growth with 35%+ margin, offline at break-even in FY28']],
  },
  risks: [
    'Upside: management meets the ~30% FY27 growth guide (crash courses, acquisitions) and online margins stay near 34% in Q3.',
    'NEET: a second weak cycle, or the move to a computer-based exam in FY28 favouring rivals.',
    'Offline: slower openings fail to lift utilisation; Xylem and Utkarsh keep shrinking; further goodwill impairments.',
    'Acquisitions: the guide now includes buy-outs (US$20 mn earmarked); price and integration risk.',
    'Regulation of coaching centres; AI tutors (including free ones) compress pricing; ESOP dilution.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 shareholders\' letter and results, the 4-Nov-2026 earnings call, results-day broker notes and news, and the 5-Nov closing price (Screener.in). The 18-Nov-2026 Investor Day and its FY30 targets came later and are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
fs.writeFileSync(path.join(RD, 'updates', 'later-facts.json'), JSON.stringify({
  note: 'Facts published after the 5-Nov-2026 update date, noticed while researching. Not used in the Q2FY27 update.',
  facts: [
    { fact: 'Q2FY27 earnings-call transcript filed with BSE on 9-Nov-2026 (the call itself was on 4-Nov-2026 and is cited by date).', src: 'BSE filing' },
    { fact: 'First Investor Day, Mumbai, 18-Nov-2026: FY30 targets of ₹9,000-10,000 cr revenue, 25%+ CAGR, 20%+ EBITDA margin.', src: 'BSE press release, 18-Nov-2026' },
    { fact: 'Punjab notifies Physicswallah Digital University, Patiala; first session July 2027 (press release 23-Nov-2026).', src: 'BSE announcement' },
    { fact: 'Share price ₹139.76 on 23-Nov-2026.', src: 'Screener.in' },
  ],
}, null, 1));
console.log(`PWL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} pre ${Math.round(est.pre)} pat ${Math.round(est.pat)} vs act ${act.rev} / ${act.pre} / ${Math.round(act.patAdj)}`);
