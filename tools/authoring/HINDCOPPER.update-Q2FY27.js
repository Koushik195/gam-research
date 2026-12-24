// HINDCOPPER Q2FY27 results update (dated 12-Nov-2026, the trading day after the 11-Nov-2026 results; the board met
// 16:00-20:00 IST, after the close). Writes data/raw/HINDCOPPER/research/updates/Q2FY27.json, read by public/update.html.
// New estimates/target/scenarios come from data/models/HINDCOPPER.json; old estimates from history.json (initiation).
// Usage: node src/model.js HINDCOPPER && node tools/authoring/HINDCOPPER.update-Q2FY27.js && node src/model.js HINDCOPPER
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HINDCOPPER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HINDCOPPER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-12';
if (M.meta.asOf !== DATE) throw new Error(`HINDCOPPER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 12-Nov-2026). No earnings call was held for Q2FY27 (none filed or announced).
const SRC = {
  bse: { t: 'HCL, outcome of board meeting and unaudited results for the quarter ended 30-Sep-2026, BSE filing 11-Nov-2026 (board met 16:00-20:00 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5e59a001-cb6d-4388-b13b-fa5e0d6cede7.pdf' },
  ind: { t: 'INDmoney, "Hindustan Copper Q2 Results", 12-Nov-2026 (EBITDA, royalty & cess, LME average)', url: 'https://www.indmoney.com/blog/stocks/hindustan-copper-q2-results' },
  uni: { t: 'Univest, 12-Nov-2026 10:55 IST (cash, H1 operating cash flow, ore target, July ore output, results-day price)', url: 'https://univest.in/blogs/hindustan-copper-share-price-rises-6-percent-q2-profit-up-182-percent-target-stop-loss-12-november-2026' },
  lme: { t: 'Westmetall LME cash averages (Sep-2026; 1-14 Oct-2026), via web search', url: 'https://www.westmetall.com/en/markdaten.php' },
  im: { t: 'HCL investor meet transcript, 18-Sep-2025 (NSE)', url: 'https://nsearchives.nseindia.com/corporate/HINDCOPPERMKD_24092025194040_BSENSE_InvestorMeet_Transcript_18092025.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily prices', url: 'https://www.screener.in/company/HINDCOPPER/consolidated/' },
};

// GAM's Q2 estimate = the initiation path (assumptions build._why): LME ~$14,100 in Q2, ₹95/US$, realisation 103% of
// LME, FY27E MIC 31,000 t with Q1 at ~7,231 t (Anand Rathi) and the rest spread evenly over Q2-Q4 (7,923 t a quarter),
// royalty 9% of MIC revenue, cash cost ₹4.85 lakh/t, other revenue ₹25 cr a year; below EBITDA Q1's D&A (₹50 cr),
// FY27E other income ₹72 cr / 4, Q1 finance cost ₹3 cr, tax 25.5%.
const I = { micT: (31000 - 7231) / 3, lme: 14100, fx: 95, real: 1.03, roy: 0.09, cc: 4.85 };
const est = { micRev: I.micT * I.lme * I.fx * I.real / 1e7 };
est.rev = est.micRev + 25 / 4; est.roy = est.micRev * I.roy; est.ebitda = est.rev - est.roy - I.micT * I.cc / 100;
est.pat = (est.ebitda + 72 / 4 - 50 - 3) * (1 - 0.255); est.eps = est.pat / 96.70;
const act = { rev: 1175.24, ebitda: 702.81, oi: 40.57, pbt: 695.43, pat: 518.13, eps: 5.36, roy: 99 };
const q1 = { rev: 936.50, ebitda: 508, oi: 17.10, pbt: 472, pat: 352.61, eps: 3.64 };
const q2fy26 = { rev: 718.04, ebitda: 282.12, oi: 10.91, pbt: 248.63, pat: 183.79, eps: 1.90, roy: 99 / 1.87 };
// Implied Q2 MIC on our realisation method (HCL does not disclose quarterly volumes)
const impT = (act.rev - 25 / 4) / (14120 * 95 * 1.03 / 1e7), impCc = (act.rev - act.ebitda - act.roy) / impT * 100;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Royalty & cess (₹ cr)', a: act.roy, e: est.roy, c: null, y: q2fy26.roy, q: null, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 18, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.ebitda + 18 - 53, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: ${n0(I.micT)} t of MIC (FY27E 31,000 t less Q1's ~7,231 t, spread evenly), LME $14,100, ₹95/US$, 103% of LME, royalty 9%, cash cost ₹4.85 lakh/t, D&A ₹50 cr. No consensus poll found for this quarter. Q2FY26 royalty derived from the reported +87% YoY; Q1FY27 royalty not reported separately.`,
  src: [SRC.bse, SRC.ind, SRC.scr],
};

const ops = {
  // The page labels these tables "Industry vertical" / "Geography" with QoQ / YoY columns (TCS template); HCL has one
  // segment, so they carry the P&L and price/volume drivers (QoQ %, YoY %).
  verticals: [['Revenue from operations (₹1,175 cr)', 25.5, 63.7], ['EBITDA (₹703 cr)', 38.3, 149.1], ['Royalty & cess (₹99 cr)', null, 87], ['Other income (₹41 cr)', 137.3, 271.9], ['PAT (₹518 cr)', 46.9, 181.9]],
  geos: [['LME copper, Q2 average (~$14,120/t)', 5.8, 44.2], ['Implied MIC sold (~' + n0(impT) + ' t, GAM)', r1((impT / 7231 - 1) * 100), null], ['Ore output, July 2026 (320,945 t)', null, 7.5]],
  kpis: [
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `+${Math.round((mg(act) - mg(q1)) * 100)} bp QoQ; Q2FY26 ${r1(mg(q2fy26))}%`],
    ['Royalty & cess / revenue (%)', r1(act.roy / act.rev * 100).toFixed(1), '–', 'FY26 9.0% of MIC revenue; we now use 8.5% for FY27E'],
    ['Implied cash cost (₹ lakh/t of MIC, GAM)', impCc.toFixed(1), '~4.8', 'Revenue − EBITDA − royalty over implied tonnes; total expenses +₹40 cr YoY on +₹457 cr revenue'],
    ['H1 PAT (₹ cr)', '870.5', '318.0 (H1FY26)', '+174% YoY; standalone ₹872 cr'],
    ['H1 operating cash flow (₹ cr)', '843', '428 (H1FY26)', ''],
    ['Cash & equivalents (₹ cr)', '1,274', '262 (Sep-25)', 'Net cash; borrowings ~₹90 cr (Jul-26)'],
    ['FY27 ore target (Mt)', '4.71', '3.67 (FY26 actual)', 'Needs ~28% growth; July ore +7.5% YoY'],
  ],
  src: [SRC.bse, SRC.ind, SRC.uni, SRC.lme],
};

const quotes = [
  ['HCL, results filing', 'The Company is primarily engaged in the business of mining and processing of copper ore into copper concentrate and has manufacturing facilities upto continuous copper wire rods, which has been grouped as a single segment.', 'bse'],
  ['HCL management, investor meet', 'Third and fourth quarters are very good.', 'im'],
  ['GAM note', 'No earnings call or investor presentation was held or filed for Q2FY27 by 12-Nov-2026; HCL does not disclose quarterly ore, MIC or cathode volumes in its results. The latest management guidance on file is ~32,000 t of MIC for FY27 (Aug-2026).', 'bse'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const O = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'HINDCOPPER', 'research', 'versions', '2026-09-30-initiation.json'), 'utf8'));
const ob = (O.assumptions || O.model?.research?.assumptions || {}).build || { micT: [31000, 35000, 39000], lmeUsd: [13100, 12000, 11500], cashCostRsT: [485000, 485000, 490000] };
const b = A.build;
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
    ['MIC sold (000 t)', ob.micT.map(v => v / 1000), b.micT.map(v => v / 1000)],
    ['LME copper (US$ 000/t)', ob.lmeUsd.map(v => v / 1000), b.lmeUsd.map(v => v / 1000)],
    ['Cash cost (₹ 000/t of MIC)', ob.cashCostRsT.map(v => v / 1000), b.cashCostRsT.map(v => v / 1000)],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const pct = (a, b2) => Math.round((a / b2 - 1) * 100);
const out = {
  symbol: 'HINDCOPPER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-11', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record quarter on $14,000 copper and lower unit costs; we lift FY27-28E EPS ${pct(ne[0], oe[0])}% / ${pct(ne[1], oe[1])}% and the target to ₹${n0(V.tp)}: upgrade to HOLD`,
  verdict: `A clear beat: EBITDA ₹${n0(act.ebitda)} cr was ${pct(act.ebitda, est.ebitda)}% above our path and PAT ₹${n0(act.pat)} cr ${pct(act.pat, est.pat)}% above, on a 60% margin. We raise the target ${pct(V.tp, prev.tp)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} (12-Nov) that is ${r1(V.upside)}% upside, so the rule moves us from SELL to HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+64% YoY, +25% QoQ), ${pct(act.rev, est.rev)}% above our ₹${n0(est.rev)} cr: LME averaged ~$14,120 (+44% YoY), as we assumed, so the extra came from volume: we infer ~${n0(impT)} t of MIC sold vs our ${n0(I.micT)} t (HCL does not disclose quarterly volumes).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q1 ${r1(mg(q1))}%, Q2FY26 ${r1(mg(q2fy26))}%): total expenses rose only ~₹40 cr YoY on ₹457 cr more revenue; royalty & cess ₹99 cr (8.4% of revenue). Implied cash cost ~₹${impCc.toFixed(1)} lakh/t vs our ₹4.85 lakh.`,
    `PAT ₹${n0(act.pat)} cr (+182% YoY), EPS ₹${act.eps}; other income ₹41 cr on ₹1,274 cr of cash. H1 PAT ₹870 cr is already 59% of our old FY27E (₹${n0(old.pat[0])} cr); H1 operating cash flow ₹843 cr.`,
    `What changed: FY27E LME to $13,700 (was $13,100), MIC to 32,000 t (was 31,000 t), cash cost to ₹4.65 lakh/t (was ₹4.85 lakh). FY27-29E EPS +${pct(ne[0], oe[0])}% / +${pct(ne[1], oe[1])}% / +${pct(ne[2], oe[2])}%. The 20.5x Sep-28E EV/EBITDA multiple is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation called HCL a price-taker at a record copper price with volumes that have gone sideways for five years, and set a SELL because the share price already discounted more than our fading LME path. Q2 was better than that view on two counts we can measure: the copper price held at ~$14,100 (and ~$14,500 in October), and costs barely moved while revenue rose 64%, so operating leverage on the fixed cost base is larger than we modelled.',
    `Volume remains the open question. Our ~${n0(impT)} t Q2 estimate is inferred from revenue, not reported; July ore was only +7.5% YoY against the 28% needed for the 4.71 Mt ore target. We raise FY27E MIC to management's ~32,000 t (H1 ~15,600 t, and H2 is usually stronger) but only to 35,500 t in FY28E: the Malanjkhand shaft and the Kolihan and Kendadih ramp-ups have yet to show up in the numbers.`,
    `Price: we still fade the LME, but from a higher base: FY27E $13,700 (H2 ~$13,650), FY28E $12,500, FY29E $11,750 (was $12,000 / $11,500). EBITDA in FY28E (the valuation year with FY29E) rises ${pct(F.ebitda[1], old.ebitda[1])}% to ₹${n0(F.ebitda[1])} cr. At $12,500 copper FY28E EBITDA margin is ${r1(F.ebitda[1] / F.sales[1] * 100)}%, below Q2's 60%: each $1,000 on the LME is roughly ₹300 cr of EBITDA.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%, LME fading to flat nominal`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (20.5x Sep-28E EV/EBITDA, the non-ferrous house method, derived at initiation from HCL's own forward EV/EBITDA history and the peers' move vs their five-year medians): six weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 12-Nov-2026 close of ₹${n0(M.price.last)}, which is HOLD under the house rule (−5% to +15%). The stock closed at ₹436.35 on 11-Nov and gained 2.2% on results day. The DCF (₹${n0(dcf.value)}) remains far below the multiples because it fades copper to ~$11,750 and margins to 40%: the market is paying for today's price.`,
    scen: [['Bear', SC.bear.tp, 'LME back to ~$10,000, TC/RCs turn positive, MIC stuck near 30 kt'], ['Base', V.tp, '20.5x Sep-28E EV/EBITDA; LME $12,500 / $11,750 in FY28-29E'], ['Bull', SC.bull.tp, 'LME holds ~$14,000 into FY28, MIC ~40 kt in FY28']],
  },
  risks: [
    'Copper price: the main driver both ways; each $1,000/t on the LME is ~₹300 cr of EBITDA (~14% of FY28E). A pull-back from record levels would reverse most of this upgrade.',
    'Volume: HCL has historically delivered 73-91% of its MIC targets; July ore output (+7.5% YoY) is behind the pace needed for the 4.71 Mt FY27 ore target.',
    'TC/RCs: negative treatment charges lift realisation above LME; a recovery in concentrate supply cuts realisation by ~4-5%.',
    'Rupee appreciation, and wage or contract-rate revisions at a PSU (costs are mostly rupee and fixed).',
    'Governance and execution: BSE/NSE fines (₹14.43 lakh each) for non-compliance with SEBI LODR corporate-governance requirements (11-Nov-2026); expansion capex has run well below plan.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 12-Nov-2026: the 11-Nov-2026 results filing, results-day coverage, LME prices to mid-October, and the 12-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HINDCOPPER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; implied MIC ${Math.round(impT)} t, cash cost ${impCc.toFixed(2)} lakh/t`);
