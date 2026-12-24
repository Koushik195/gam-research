// Apollo Hospitals Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 board meeting; the
// earnings call was held on 5-Nov-2026 at 15:00 IST, before the close). Writes data/raw/APOLLOHOSP/research/updates/Q2FY27.json,
// read by public/update.html. New estimates, target and scenarios come from data/models/APOLLOHOSP.json; old estimates
// are the initiation's (history.json). Usage: node src/model.js APOLLOHOSP && node tools/authoring/APOLLOHOSP.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'APOLLOHOSP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'APOLLOHOSP.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`APOLLOHOSP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 5-Nov-2026). Figures are the company's Q2FY27 results and investor presentation
// (board meeting 4-Nov-2026) as reported on results day; the call quotes are from the 5-Nov-2026 call.
const SRC = {
  call: { t: 'Apollo Hospitals Q2FY27 earnings call, 5-Nov-2026 15:00 IST (call summary and transcript excerpts: multibagg.ai concall monitor)', url: 'https://www.multibagg.ai/deep-dive/concall-monitor/apollo-hospitals-enterprise-ltd-MBEQU2465/q2-fy27' },
  ppt: { t: 'Apollo Hospitals Q2FY27 results and investor presentation, 4-Nov-2026, segment and KPI tables as reported by multibagg.ai (5-Nov-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/apollo-hospitals-q2-segment-growth-ppt-cmw3fjyxf00cf2mphs69r3l53' },
  afaqs: { t: 'afaqs!, 5-Nov-2026 08:58 IST (press release: consolidated, segments, occupancy, 24/7 GMV)', url: 'https://www.afaqs.com/news/mktg/apollo-hospitals-q2-fy27-revenue-up-23-to-rs-7615-crore-net-profit-jumps-32-12784802' },
  nt: { t: 'NiftyTrader results preview, 3-Nov-2026 (unattributed revenue and EBITDA markers; call time)', url: 'https://www.niftytrader.in/markets/apollo-hospitals-q2-fy27-results/' },
  scr: { t: 'Screener.in quarterly results (consolidated; continuing operations, Cradle and Fertility restated out)', url: 'https://www.screener.in/company/APOLLOHOSP/consolidated/' },
};

// GAM's implied Q2FY27 estimate: each segment's FY27E revenue from the initiation x its FY26 Q2 share (hospitals 3,169 /
// 12,555 = 25.2%; HealthCo 2,661 / 10,808 = 24.6%), at the FY27E segment margins (23.8%, 6.0%); AHLL on a continuing basis
// (Q2FY26 continuing Rs359 cr x 1.18, the initiation's continuing growth, at 12.2%). PAT = EBITDA less a quarter of FY27E
// depreciation (Rs974 cr) and interest (Rs490 cr) plus a quarter of other income (Rs225 cr), after 27.7% tax and minorities.
const est = { hcs: 15007 * 3169 / 12555, hco: 12862 * 2661 / 10808, ahll: 359.2 * 1.18 };
est.hcsE = est.hcs * 0.238; est.hcoE = est.hco * 0.06; est.ahllE = est.ahll * 0.122;
est.rev = est.hcs + est.hco + est.ahll; est.ebitda = est.hcsE + est.hcoE + est.ahllE;
est.pat = (est.ebitda - 973.8 / 4 - 490 / 4 + 225 / 4) * (1 - 0.277); est.eps = est.pat / sh;
// Actual Q2FY27 (continuing operations; PAT attributable, including the discontinued Cradle/Fertility profit).
const act = { rev: 7614.9, ebitda: 1191, pat: 630.1, hcs: 3899.8, hcsE: 936.5, hco: 3285.7, hcoE: 193, ahll: 429.4, ahllE: 61.5, occ: 73 };
act.eps = act.pat / sh;
// Q2FY26 and Q1FY27 restated to continuing operations (Screener; segment splits from the presentations; Q1 AHLL = H1 less Q2).
const y = { rev: 6188.8, ebitda: 924.4, pat: 477.3, eps: 33.19, hcs: 3169, hcsE: 780, hco: 2661, hcoE: 110.2, ahll: 359.2, ahllE: 34.3, occ: 69 };
const q = { rev: 6932, ebitda: 1077, pat: 1210.6 - 630.1, eps: 40.39, hcs: 3567, hcsE: 862, hco: 2977, hcoE: 171, ahll: 387.8, ahllE: 44, occ: 70 };
const mg = (o, r, e) => o[e] / o[r] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Street marker', 'Var. vs street', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 7488 - 120, y: y.rev, q: q.rev, f: 'n0', note: 'Street = NiftyTrader marker ₹7,488 cr less ~₹120 cr of Cradle' },
    { k: 'Hospitals revenue (₹ cr)', a: act.hcs, e: est.hcs, c: null, y: y.hcs, q: q.hcs, f: 'n0' },
    { k: 'HealthCo revenue (₹ cr)', a: act.hco, e: est.hco, c: null, y: y.hco, q: q.hco, f: 'n0' },
    { k: 'AHLL revenue, continuing (₹ cr)', a: act.ahll, e: est.ahll, c: null, y: y.ahll, q: q.ahll, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: 1120, y: y.ebitda, q: q.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act, 'rev', 'ebitda'), e: mg(est, 'rev', 'ebitda'), c: null, y: mg(y, 'rev', 'ebitda'), q: mg(q, 'rev', 'ebitda'), f: 'pct', bp: true },
    { k: 'Hospitals EBITDA margin (%)', a: mg(act, 'hcs', 'hcsE'), e: 23.8, c: null, y: mg(y, 'hcs', 'hcsE'), q: mg(q, 'hcs', 'hcsE'), f: 'pct', bp: true },
    { k: 'HealthCo EBITDA margin (%)', a: mg(act, 'hco', 'hcoE'), e: 6.0, c: null, y: mg(y, 'hco', 'hcoE'), q: mg(q, 'hco', 'hcoE'), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarter implied by the initiation: FY27E segment revenue x each segment\'s FY26 Q2 share, at FY27E margins (hospitals 23.8%, HealthCo 6.0%, AHLL 12.2%); AHLL continuing (Q2FY26 ₹359 cr +18%). Apollo Cradle and Fertility moved to Cloudnine on 12-Oct-2026 and are now discontinued operations: Q2FY26 and Q1FY27 are restated to continuing revenue and EBITDA (Q1 as first filed: revenue ₹7,044 cr, EBITDA ₹1,092 cr). PAT includes the discontinued profit. Street markers (NiftyTrader preview) are unattributed, not a poll.',
  src: [SRC.ppt, SRC.afaqs, SRC.scr, SRC.nt],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page labels these columns "QoQ CC / YoY CC" (IT template); for Apollo they are plain QoQ / YoY growth in %.
  verticals: [
    [`Hospitals revenue (₹${n0(act.hcs)} cr)`, pc(act.hcs, q.hcs), pc(act.hcs, y.hcs)],
    ['Established hospitals (₹3,765 cr)', null, 19],
    ['New hospitals (₹135 cr)', pc(135, 92), null],
    [`HealthCo revenue (₹${n0(act.hco)} cr)`, pc(act.hco, q.hco), pc(act.hco, y.hco)],
    [`AHLL, continuing (₹${n0(act.ahll)} cr)`, pc(act.ahll, q.ahll), pc(act.ahll, y.ahll)],
    ['AHLL diagnostics (₹227 cr)', null, 24],
    ['Apollo 24/7 GMV (₹615 cr)', pc(615, 535), 20],
  ],
  geos: [
    ['In-patient discharges (185,980)', pc(185980, 171662), pc(185980, 162928)],
    ['Revenue per in-patient (₹1,86,880)', pc(186880, 186630), pc(186880, 173318)],
    ['Average length of stay (3.07 days)', pc(3.07, 3.09), pc(3.07, 3.14)],
    ['Operating beds (8,522)', pc(8522, 8352), pc(8522, 8050)],
    ['International patient revenue', null, 37],
    ['Oncology / gastro volumes', null, 28],
  ],
  kpis: [
    ['Occupancy (%)', '73', '70', 'Q2FY26: 69%; our FY27E path was 69%'],
    ['Hospitals EBITDA margin (%)', '24.0', '24.2', 'EBITDA ₹937 cr, +20% YoY'],
    ['Established hospitals EBITDA margin (%)', '25.8', '25.9', '+61 bp YoY; EBITDA ₹971 cr'],
    ['New hospitals EBITDA (₹ cr)', '(35)', '(38)', 'One Hyderabad unit at breakeven; three more expected by year-end'],
    ['HealthCo EBITDA margin (%)', '5.9', '5.7', 'Before 24/7 cost and ESOP: 8.6% (Q1 8.8%)'],
    ['Apollo 24/7 operating cost (₹ cr)', '77', '81', 'Q2FY26 ₹94 cr; 24/7 "cash positive" for the first time'],
    ['AHLL EBITDA margin, continuing (%)', '14.3', '~11.3', 'Q2FY26 9.5%; diagnostics scaling'],
    ['Net debt (₹ cr)', '629', '–', 'Gross debt ₹3,132 cr; liquid funds ₹1,915 cr; excl. leases and CCPS'],
    ['Census beds planned FY26-27', '1,395', '1,395', '520 commissioned; Gurugram before the next quarter'],
  ],
  src: [SRC.ppt, SRC.call, SRC.afaqs],
};

const quotes = [
  ['Dr Sunita Reddy, Managing Director', 'Inpatient volumes overall saw [a] growth of 14% year on year and occupancy at 73%.', 'call'],
  ['Dr Sunita Reddy, Managing Director', 'You will see an improvement in the established as well as looking at new hospitals ... I don\'t want to make forward-looking statements.', 'call'],
  ['Dr Sunita Reddy, Managing Director', 'An important milestone this quarter was 24/7 running cash positive.', 'call'],
  ['Dr Sunita Reddy, Managing Director', 'We expect the [demerger] to be completed in quarter four of FY27.', 'call'],
  ['Madhu Sasidhar, President & CEO, Hospitals Division', 'Gurugram will get commission[ed] before the next quarter.', 'call'],
  ['Sanjeev Gupta, Apollo HealthCo management', '[We are] guiding near 1500 crores of EBITDA [for the integrated HealthCo and Keimed business this year].', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const seg = k => F.seg ? F.seg[k] : null;
const oldA = { occ: [69, 69.5, 70.5], arpp: [192.0, 205.4, 218.8], hcoM: [6.0, 6.8, 7.2], hcsM: [23.8, 24.1, 24.7] };
const bl = A.businessLines.hcs;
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
    ['Hospital occupancy (%)', oldA.occ, bl.occupancyPct],
    ['Revenue per in-patient (₹ \'000)', oldA.arpp, bl.arpp.map(v => v / 1000)],
    ['Hospitals EBITDA margin (%)', oldA.hcsM, A.segments.find(s => s.key === 'hcs').marginPct],
    ['HealthCo EBITDA margin (%)', oldA.hcoM, A.segments.find(s => s.key === 'hco').marginPct],
  ],
};

const P = V.sotp.parts, pv = re => P.filter(p => re.test(p.name)).reduce((s, p) => s + p.perShare, 0);
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const hosp = P[0], hco = P[1], ahll = P.find(p => /^AHLL/.test(p.name));
const otherPs = V.sotp.tp ? Math.round(pv(/./) - hosp.perShare - hco.perShare - ahll.perShare - pv(/^Keimed/) - pv(/^Net debt/)) : 0;
const out = {
  symbol: 'APOLLOHOSP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Occupancy at 73% drives a clean beat; HealthCo guidance trimmed. Estimates up 1-3%, HOLD retained',
  verdict: `A beat: revenue 3% and EBITDA 4% above our path, on hospital volumes. We raise FY27-29E EPS by ${r1(Math.min(...ne.map((v, i) => (v / oe[i] - 1) * 100)))}-${r1(Math.max(...ne.map((v, i) => (v / oe[i] - 1) * 100)))}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+23% YoY on continuing operations), EBITDA ₹${n0(act.ebitda)} cr (+29%, margin 15.6%), attributable PAT ₹${n0(act.pat)} cr (+32%): 3%, 4% and ${Math.round((act.pat / est.pat - 1) * 100)}% above our implied quarter. All three segments grew 20-23%.`,
    'Hospitals did the work: occupancy 73% (Q1 70%, our FY27 path 69%), discharges +14%, revenue per in-patient +8%, ALOS down to 3.07 days. Hospital revenue ₹3,900 cr (+23%); margin 24.0% with established units at 25.8% and new-hospital losses down to ₹35 cr.',
    'HealthCo revenue +23% with margin 5.9% (4.1% a year ago); Apollo 24/7 turned cash positive. But management now guides the integrated HealthCo + Keimed business to ~₹1,500 cr of FY27 EBITDA and an exit margin near 6% (was 6.5-7%); the NewCo demerger is expected in Q4FY27.',
    'What changed: we lift hospital occupancy by 50-150 bp and FY27E hospital growth to 21.6% (from 19.5%), restate AHLL for the Cradle exit (margins up), and trim FY28-29E HealthCo margin by 20 bp. The SOTP method and multiples are unchanged; the stock already trades near our target.',
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that hospitals carry the value (about 80% of the SOTP) and that new beds would dilute occupancy and margins through FY27. Q2 says the opposite on volumes: occupancy rose to 73% even as beds grew 6% YoY, and the established hospitals held a 25.8% margin. Revenue per in-patient grew 8% but was flat QoQ, so volume is doing more of the work than price, which is the better mix given the pricing debate.',
    'We now model hospital occupancy of 70.5% / 71% / 71.5% (was 69% / 69.5% / 70.5%) and slightly lower revenue per in-patient (₹1.90 lakh in FY27E). Hospital revenue rises 1.8% / 1.5% / 0.7% for FY27-29E; FY27E margin 23.9% (Gurugram opens in Q3 and adds pre-operating losses; we keep FY28-29E at 24.1% / 24.7%). AHLL is now continuing business only: FY27E revenue ~₹1,700 cr, margins 13.5% / 15% / 16% after Q2\'s 14.3%.',
    'HealthCo is the soft spot. Revenue growth was strong (H1 +22%, we move FY27E to 21%), but the guidance cut to a ~6% exit margin means the NewCo margin story is slower than management said at the time of our initiation. We had already modelled below guidance (6.0% in FY27E), so we trim only FY28-29E (6.6% / 7.0%). Net: group EBITDA +2.0% / +1.5% / +1.0% and EPS +2.7% / +2.0% / +1.3% for FY27-29E.',
  ],
  valuation: {
    rows: [
      ['Hospitals (primary)', `${hosp.mult}x Sep-28E EBITDA ₹${n0(hosp.metric)} cr`, Math.round(hosp.perShare)],
      ['HealthCo, 59.6% of NewCo', `18x Sep-28E EBITDA ₹${n0(hco.metric)} cr x 59.6%`, Math.round(hco.perShare)],
      ['Keimed, 59.6% in NewCo', '18x Sep-28E EBITDA ~₹705 cr x 59.6%', Math.round(pv(/^Keimed/))],
      ['AHLL (continuing)', `${ahll.mult}x Sep-28E EBITDA ₹${n0(ahll.metric)} cr`, Math.round(ahll.perShare)],
      ['Other items and minorities', 'Cloudnine, Delhi hospital, CCPS add-back, less minorities', otherPs],
      ['Net debt, Sep-28E', 'Incl. leases and CCPS', Math.round(pv(/^Net debt/))],
      ['SOTP target (rounded)', 'Primary method', V.tp],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiples set at initiation (hospitals 24x, NewCo 18x, AHLL 18x Sep-28E EV/EBITDA) and roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 5-Nov-2026 close of ₹${n0(M.price.last)}; HOLD. The stock fell 2.7% on results day (₹8,599.50 on 4-Nov), after an 11% rise from ₹7,730 on 23-Oct. The DCF (₹${n0(dcf.value)}) still says the market prices a long runway of growth.`,
    scen: [['Bear', SC.bear.tp, '22x hospitals, 13x NewCo: price caps, slow ramp-up, digital losses persist'], ['Base', V.tp, '24x hospitals, 18x NewCo, Sep-28E'], ['Bull', SC.bull.tp, '28x hospitals, 24x NewCo: new beds fill early, established margin 27%']],
  },
  risks: [
    'Pricing regulation: room-rent or package caps (the Parliamentary panel\'s ideas) would hit revenue per in-patient.',
    'New capacity: ~1,400 beds over 12 months (Gurugram first) could dilute occupancy and margins more than we model.',
    'HealthCo: a second guidance cut, slower NewCo margin gains, or a delayed demerger/listing (expected Q4FY27).',
    'Execution on the ₹7,500 cr capex plan and rising lease and interest costs.',
    'Upside risk: occupancy holds at 72-73% while new beds open; a strong NewCo listing.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and investor presentation, the 5-Nov-2026 earnings call (15:00 IST), results-day news, and the 5-Nov closing price (Screener.in daily series). Brokers\' post-results notes (dated 6-Nov-2026 onwards) are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`APOLLOHOSP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
console.log('EPS chg', ne.map((v, i) => r1((v / oe[i] - 1) * 100)), 'EBITDA chg', F.ebitda.map((v, i) => r1((v / old.ebitda[i] - 1) * 100)), 'other per share', otherPs);
