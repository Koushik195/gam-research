// LICI Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results and earnings call).
// Writes data/raw/LICI/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/LICI.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js LICI && node tools/authoring/LICI.update-Q2FY27.js && node src/model.js LICI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LICI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LICI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`LICI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 6-Nov-2026 close). The call was held on 5-Nov-2026 (transcript filed with the exchanges later).
const SRC = {
  ppt: { t: 'LIC H1FY27 investor presentation, filed with BSE/NSE 5-Nov-2026 (APE/VNB p. 42, IEV pp. 35-37)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=74a6fdc0-3040-4810-b413-1bbbc832bb3b.pdf' },
  call: { t: 'LIC H1FY27 earnings call, 5-Nov-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9dcdd6d0-0086-4539-97c0-493a8fff5db6.pdf' },
  news: { t: 'The Pioneer, "LIC Q2 profit surges 20% to Rs 12,076 crore", 5-Nov-2026 22:48 IST (standalone Q2 figures, CEO remarks)', url: 'https://dailypioneer.com/india/lic-q2-profit-surges-20-to-rs-12076-crore' },
  q1: { t: 'LIC Q1FY27 press release, 6-Aug-2026 (Q1 figures used to derive Q2 = H1 less Q1)', url: 'https://licindia.in/documents/d/guest/press-release-q1fy27-06-08-2026' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price', url: 'https://www.screener.in/company/LICI/consolidated/' },
};

// Q2 = H1FY27 (presentation, call) less Q1FY27 (press release, 6-Aug-2026); Q2FY26 = H1FY26 less Q1FY26 the same way.
// Q1FY26 individual APE = Q1FY26 total APE Rs12,652 cr less group (Rs6,160 cr / 1.102 = Rs5,590 cr) = Rs7,062 cr.
const act = { prem: 274269 - 127250, ape: 30696 - 13692, ind: 17224 - 7532, grp: 13472 - 6160, vnb: 6846 - 3136, rev: 265322, op: 10884, pat: 12112, patS: 25568 - 13492, ev: 797378, solv: 235 };
const q1 = { prem: 127250, ape: 13692, ind: 7532, grp: 6160, vnb: 3136, rev: 239866, op: 14012, pat: 13584, patS: 13492, ev: 789185, solv: 242 };
const y = { prem: 126479, ape: 29034 - 12652, ind: 17170 - 7062, grp: 11864 - 5590, vnb: 5111 - 1944, rev: 241524, op: 9492, pat: 10096, patS: 21040 - 10986, ev: 813230, solv: 213 };
// GAM Q2 estimate = the path stated at initiation: revenue and premium +8% YoY (assumptions _why), operating margin 5.2%,
// a quarter of FY27E other income (Rs1,250 cr), 12% tax; APE +10% YoY at a 23.5% VNB margin (LICI.ctx.js apeG / vM);
// Sep-26 EV = Mar-26 EV plus half of the 12.1% operating return less the ~Rs12,650 cr FY26 dividend.
const est = { prem: y.prem * 1.08, rev: y.rev * 1.08, ape: y.ape * 1.10 };
est.op = est.rev * 0.052; est.pat = (est.op + 1250) * 0.88; est.vnb = est.ape * 0.235; est.ev = 789185 * (1 + 0.121 / 2) - 12650;
const mg = o => o.vnb / o.ape * 100, om = o => o.op / o.rev * 100, eps = o => o.pat / sh;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Net premium income (₹ cr)', a: act.prem, e: est.prem, c: null, y: y.prem, q: q1.prem, f: 'n0' },
    { k: 'APE, total (₹ cr)', a: act.ape, e: est.ape, c: null, y: y.ape, q: q1.ape, f: 'n0' },
    { k: '  Individual APE (₹ cr)', a: act.ind, e: null, c: null, y: y.ind, q: q1.ind, f: 'n0' },
    { k: '  Group APE (₹ cr)', a: act.grp, e: null, c: null, y: y.grp, q: q1.grp, f: 'n0' },
    { k: 'VNB, net (₹ cr)', a: act.vnb, e: est.vnb, c: null, y: y.vnb, q: q1.vnb, f: 'n0' },
    { k: 'VNB margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Revenue, consolidated (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating margin (%)', a: om(act), e: om(est), c: null, y: om(y), q: om(q1), f: 'pct', bp: true },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: eps(act), e: eps(est), c: null, y: eps(y), q: eps(q1), f: 'n2' },
    { k: 'Embedded value (₹ cr)', a: act.ev, e: est.ev, c: null, y: y.ev, q: q1.ev, f: 'n0' },
    { k: 'Solvency ratio (%)', a: act.solv, e: null, c: null, y: y.solv, q: q1.solv, f: 'pct', bp: true },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: premium and revenue +8% YoY, operating margin 5.2%, tax 12%; APE +10% YoY at a 23.5% VNB margin; EV = Mar-26 EV plus half the 12.1% operating return less the FY26 dividend. Q2 = H1 less Q1 (LIC discloses APE, VNB and EV for the half). Embedded value: the Q1FY27 column is Mar-26 (no June EV is published), the Q2FY26 column Sep-25. Standalone PAT ₹${n0(act.patS)} cr (+${r1((act.patS / y.patS - 1) * 100)}% YoY). No pre-results consensus poll was found for the quarter.`,
  src: [SRC.ppt, SRC.call, SRC.q1, SRC.news, SRC.scr],
};

// Operating metrics. The page's two small tables are labelled for IT services ("vertical", "geography", "CC");
// here they carry APE growth by line: Q2 QoQ and YoY (left) and H1 YoY by product (right, first column blank).
const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Individual par APE (Q2)', pc(11364 - 5085, 5085), pc(11364 - 5085, 10936 - 4920)],
    ['Individual non-par APE (Q2)', pc(5861 - 2447, 2447), pc(5861 - 2447, 6234 - 2142)],
    ['Individual APE (Q2)', pc(act.ind, q1.ind), pc(act.ind, y.ind)],
    ['Group APE (Q2)', pc(act.grp, q1.grp), pc(act.grp, y.grp)],
    ['Total APE (Q2)', pc(act.ape, q1.ape), pc(act.ape, y.ape)],
    ['VNB (Q2)', pc(act.vnb, q1.vnb), pc(act.vnb, y.vnb)],
  ],
  geos: [
    ['Non-par savings APE (H1)', null, 35.0],
    ['Protection APE (H1)', null, 58.6],
    ['Annuity APE (H1)', null, 5.3],
    ['ULIP APE (H1)', null, -40.1],
    ['Group APE (H1)', null, 13.6],
    ['Total APE (H1)', null, 5.7],
    ['VNB (H1)', null, 34.0],
  ],
  kpis: [
    ['VNB margin, H1 (%)', '22.3', '22.9 (Q1)', 'Q2 alone 21.8%; risk-free rate −40 bp cost 1.2 pt, mix +0.5 pt (actuary)'],
    ['Non-par share of individual APE, H1 (%)', '34.0', '32.5 (Q1)', 'H1FY26: 36.3%; ULIP (non-par) APE −40% in H1'],
    ['Embedded value (₹ cr)', '7,97,378', '7,89,185 (Mar-26)', '+1.04% in H1 after the dividend; "mostly MTM" (CEO)'],
    ['Solvency ratio (%)', '235', '242', 'Sep-25: 213%; minimum 150%'],
    ['AUM (₹ cr)', '59,60,941', '59,39,384', '+4.2% YoY'],
    ['Individual new business premium (₹ cr)', n0(32725 - 14351), '14,351', 'H1 ₹32,725 cr, +14.9% YoY'],
    ['Expense ratio, H1 (%)', '10.41', '10.63 (Q1)', 'H1FY26: 11.28%'],
    ['13th / 61st-month persistency, premium (%)', '74.7 / 61.0', '75.3 / 61.1 (Q1)', 'H1FY26: 75.3 / 63.8'],
    ['First-year premium market share, H1 (%)', '58.8', '60.1 (Q1)', 'Individual 37.5%, group 70.5%'],
    ['Agents', '14,52,461', '14,85,325 (Sep-25)', 'Market share by agents 43.7% (45.9%)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.q1],
};

const quotes = [
  ['R Doraiswamy, CEO & MD', 'The strain on APE growth is because of the market conditions affecting our ULIPs performance. ULIPs has seen a de-growth, and I am sure that the market improving will come back.', 'call'],
  ['A K Srivastava, Appointed Actuary', 'The reason for the decline is only the RFR being down by 40 basis points, which has contributed negatively to the extent of 1.2%.', 'call'],
  ['R Doraiswamy, CEO & MD (on the H1 EV movement)', 'It\'s mostly MTM.', 'call'],
  ['A K Srivastava, Appointed Actuary', 'If you look at MTM, etc, there is a marginal impact of that, particularly because we consider debt as well. But from core business, it has contributed positively.', 'call'],
  ['R Doraiswamy, CEO & MD', 'We expect the margins to improve further, and we will be going closer to the other players in the listed space.', 'call'],
  ['R Patnaik, MD', 'Generally, Q3 and Q4 has been our best quarter throughout for last so many years.', 'call'],
  ['R Doraiswamy, CEO & MD (on capital)', 'Based on that, take a final call on the distribution of profits or the engaging the capital in a more profitable way.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldAs = { margin: [5.2, 5.2, 5.2], tax: [12, 12, 12] };
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Operating profit (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'Operating margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [8, 8, 8], AS.segments[0].growth],
    ['Segment operating margin (%)', oldAs.margin, AS.segments[0].marginPct],
    ['Tax rate (%)', oldAs.tax, AS.taxRate],
    ['EV growth to Mar-27E (%)', [10.5, null, null], [AS.evGrowth, null, null]],
  ],
};

const P = V.parts, evMar27 = 789185 * (1 + AS.evGrowth / 100), pevNow = M.price.last * 1265 / act.ev;
const out = {
  symbol: 'LICI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margins hold, volumes and EV do not: embedded value up only 1% in H1. SELL retained, target ₹300',
  verdict: `A miss against our path on APE (−${Math.round((1 - act.ape / est.ape) * 100)}%), VNB (−${Math.round((1 - act.vnb / est.vnb) * 100)}%) and EV (−${r1((1 - act.ev / est.ev) * 100)}%). We cut Mar-27E EV growth to ${AS.evGrowth}% (was 10.5%) and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Volumes soft: total APE ₹${n0(act.ape)} cr (+${pc(act.ape, y.ape)}% YoY), ${Math.round((1 - act.ape / est.ape) * 100)}% below our +10% path. Individual APE fell ${Math.abs(pc(act.ind, y.ind))}% as ULIPs halved (H1 −40%); group APE +${pc(act.grp, y.grp)}%. Net premium income +${pc(act.prem, y.prem)}% to ₹${n0(act.prem)} cr.`,
    `Margin held up better than volume: Q2 VNB margin ${r1(mg(act))}% (Q2FY26 ${r1(mg(y))}%, our 23.5%); H1 22.3%. Mix (non-par savings +35%, protection +59%) added; the 40 bp fall in the risk-free rate took 1.2 pt. VNB ₹${n0(act.vnb)} cr, +${pc(act.vnb, y.vnb)}% YoY.`,
    `Embedded value ₹${n0(act.ev)} cr at Sep-26: +1.04% on Mar-26 and −1.95% YoY, against ~₹${n0(Math.round(est.ev / 100) * 100)} cr on our path. Management calls the gap "mostly MTM" (equities and bonds); the core business added value. Solvency 235% (Q1 242%).`,
    `Profit ₹${n0(act.pat)} cr consolidated (+${pc(act.pat, y.pat)}% YoY), ${Math.round((1 - act.pat / est.pat) * 100)}% below our path on a 4.1% operating margin and lower other income. We trim FY27-29E EPS by 2-4%; profit does not drive the target, EV does.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that LIC\'s value compounds slowly (operating return on EV 11-12%, most of it on a participating book whose surplus belongs largely to policyholders) and that markets, not new business, swing the EV. H1FY27 is that case in miniature: new business worth ₹6,846 cr (VNB) and a positive core contribution were almost cancelled by mark-to-market losses, leaving EV up 1% in six months.',
    `What changed: we no longer assume a clean second half of 10.5% EV growth. From the actual Sep-26 EV we add half a year of operating return (~6%) less a small market allowance: +5.5% in H2, giving Mar-27E EV ₹${n0(789185 * (1 + AS.evGrowth / 100))} cr, +${AS.evGrowth}% on Mar-26 (was ₹8,72,049 cr). The VNB margin is holding in the low 20s as guided; APE growth depends on ULIPs, i.e. on equity markets, so we do not lean on the H2 recovery management expects.`,
    'P&L: H1 revenue grew 8.4% (our 8%); the operating margin was 4.9% (our 5.2%) and other income ran below our ₹5,000 cr. We cut the margin to 5.0-5.1%, other income to ₹4,500-5,100 cr and FY27E tax to 11%. The multiple (0.45x EV, derived at initiation from LIC\'s own P/EV history and the private life insurers\' de-rating) is unchanged: nothing in the quarter changes that evidence.',
  ],
  valuation: {
    rows: [
      ['Mar-26 embedded value', `₹7,89,185 cr × 0.45x`, Math.round(P[0].perShare)],
      ['EV growth to Mar-27E', `${AS.evGrowth}% (was 10.5%) × 0.45x`, Math.round(P[1].perShare)],
      ['Target (P/EV, primary)', `0.45x Mar-27E EV ₹${n0(evMar27)} cr; 1,265 cr shares`, V.tp],
    ],
    text: `Method and multiple unchanged (0.45x P/EV on Mar-27E embedded value, the latest EV the market will know at the 12-month horizon). Only the EV path moves: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 6-Nov-2026 close of ₹${n0(M.price.last)}. At that price the stock trades at ${pevNow.toFixed(2)}x Sep-26 EV. It fell 3.4% on 6-Nov from ₹408 before the results (Screener).`,
    scen: [['Bear', SC.bear.tp, '0.40x (LIC de-rates as HDFC Life has); EV +4.1% to Mar-27 (H2 +3%) on weak markets or a further government sale'], ['Base', V.tp, `0.45x Mar-27E EV (+${AS.evGrowth}%)`], ['Bull', SC.bull.tp, '0.70x (own median since listing); EV +8.1% (H2 +7%) as markets recover and the VNB margin rises to the mid-20s']],
  },
  risks: [
    'Upside: equity and bond markets recover in H2, reversing the MTM loss; EV growth could then match the old 10%+ path.',
    'Upside: capital return. Solvency of 235% is well above the 150% minimum; management will decide on profit distribution after risk-based capital and Ind AS/IFRS.',
    'VNB margin: further falls in the risk-free rate (each −100 bp: −4.4 pt of margin, −0.6% of EV per the H1 sensitivity).',
    'IRDAI distribution/commission reforms (consultation paper, Sep-2026): agent pushback or pricing pressure on non-par products.',
    'Government stake sales towards 25% public float (supply overhang); ULIP-led APE stays weak if markets do not recover.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the H1FY27 results, investor presentation and earnings call of 5-Nov-2026, results-day news, the Q1FY27 press release, and the 6-Nov closing price (Screener.in daily series). No post-results broker notes or pre-results consensus were found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LICI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est APE ${Math.round(est.ape)} vs ${act.ape}, VNB ${Math.round(est.vnb)} vs ${act.vnb}, PAT ${Math.round(est.pat)} vs ${act.pat}, EV ${Math.round(est.ev)} vs ${act.ev}`);
