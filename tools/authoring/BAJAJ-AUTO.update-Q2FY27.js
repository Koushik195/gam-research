// Bajaj Auto Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results and call).
// Writes data/raw/BAJAJ-AUTO/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/BAJAJ-AUTO.json and the SOTP context (BAJAJ-AUTO.ctx.js); old estimates are the
// initiation's, from history.json. Usage:
//   node tools/authoring/BAJAJ-AUTO.update-Q2FY27.assump.js && node src/model.js BAJAJ-AUTO
//   && node tools/authoring/BAJAJ-AUTO.sotp.js && node src/model.js BAJAJ-AUTO
//   && node tools/authoring/BAJAJ-AUTO.update-Q2FY27.js && node src/model.js BAJAJ-AUTO
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BAJAJ-AUTO', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BAJAJ-AUTO.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`BAJAJ-AUTO model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const CTX = require('./BAJAJ-AUTO.ctx');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, AS = M.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the 28-Oct-2026 close). The results were filed and the call held on 27-Oct-2026; the call
// transcript was later posted on bajajauto.com (its PDF could not be text-extracted here, so call figures and the
// short quotes are as reported by results-day call summaries).
const SRC = {
  call: { t: 'Bajaj Auto Q2FY27 earnings call, 27-Oct-2026 (transcript posted on bajajauto.com)', url: 'https://www.bajajauto.com/-/media/images/bajajauto/media-kit/press-release/financial-quarterly/2026-2027/bajaj-auto-earnings-call-q2-fy27.pdf' },
  sov: { t: 'Sovrenn, Bajaj Auto Q2FY27 concall summary (call of 27-Oct-2026)', url: 'https://www.sovrenn.com/knowledge/bajaj-auto-q2-fy27-concall-34-revenue-growth-ev-pli-rate-hike-to-18-outlook' },
  cai: { t: 'CompoundingAI, Bajaj Auto Q2FY27 earnings call summary (call of 27-Oct-2026)', url: 'https://compoundingai.in/market-news/bajaj-auto-q2-fy27-earnings-call' },
  fpj: { t: 'Free Press Journal, 27-Oct-2026 16:22 IST (standalone results; Informist poll of 20 analysts)', url: 'https://www.freepressjournal.in/business/bajaj-auto-q2-results-net-profit-jumps-35-to-3354-crore-as-revenue-beats-street-estimates' },
  lv: { t: 'Lapaas Voice, results day (consolidated results, volumes, EV)', url: 'https://lapaasvoice.com/bajaj-auto-q2-fy27-results-consolidated-net-profit-rises-62-to-%E2%82%B93436-crore-on-exports-and-ev-sales' },
  scr: { t: 'Screener.in quarterly results (standalone and consolidated) and daily closes', url: 'https://www.screener.in/company/BAJAJ-AUTO/consolidated/' },
};

// ---- GAM's implied Q2FY27 estimate: the initiation's volume x realisation build applied to the quarter.
// Units: Jul-Aug 2026 actual (Apr-Aug 2026 less Q1FY27, both on file at initiation) + Sep-2026 at the initiation's
// Sep-Mar growth on Sep-2025 (Q2FY26 less Jul-Aug 2025). Revenue per unit: FY26 x (1 + FY27E realisation growth):
// domestic Rs124,491 x 1.05, exports US$1,001 x 1.01 at Rs97.2; other operating revenue Rs3,150 cr / 4. EBITDA at
// the FY27E standalone margin (20.6%); PAT = EBITDA - depreciation Rs125 cr - interest Rs5 cr + a quarter of FY27E
// treasury income (Rs1,707 cr), taxed at 25.2%. Consolidated: + a third of the initiation's FY27E BACL and KTM
// revenue after Q1, and + a third of its FY27E non-standalone profit after Q1 (Rs682 cr).
const IA = JSON.parse(fs.readFileSync(path.join(__dirname, 'BAJAJ-AUTO.update-Q2FY27.init-assumptions.json'), 'utf8'));
const BL = IA.businessLines, SQ = CTX.SQ, q = k => SQ.find(x => x.q === k);
const q1 = q('Q1FY26'), q2 = q('Q2FY26'), q1n = q('Q1FY27');
const keys = ['dom2w', 'exp2w', 'dom3w', 'exp3w'];
const estU = Object.fromEntries(keys.map(k => { const julAug26 = BL.apAug26[k] - q1n[k]; const sep25 = q2[k] - (BL.apAug25[k] - q1[k]); return [k, julAug26 + sep25 * (1 + BL.sepMarGrowthPct[k] / 100)]; }));
const dpu = BL.fy26.domRevCr * 1e7 / (BL.fy26.dom2w + BL.fy26.dom3w) * (1 + BL.domRealGrowthPct[0] / 100);
const upu = BL.fy26.expUsdM * 1e6 / (BL.fy26.exp2w + BL.fy26.exp3w) * (1 + BL.expUsdRealGrowthPct[0] / 100);
const est = { units: keys.reduce((s, k) => s + estU[k], 0), dom: estU.dom2w + estU.dom3w, exp: estU.exp2w + estU.exp3w };
est.rev = est.dom * dpu / 1e7 + est.exp * upu / 1e6 * BL.rsPerExportUsd[0] / 10 + BL.otherOpRevCr[0] / 4;
est.ebitda = est.rev * 0.206; est.pat = (est.ebitda - 125 - 5 + 1707 / 4) * (1 - 0.252); est.eps = est.pat / 27.4804;
est.consRev = est.rev + (5031 - 1109) / 3 + (14000 - 3336) / 3; est.consPat = est.pat + (13028 - 12103 - (3226 - 2983)) / 3;

// Actuals (standalone unless stated). Q2FY27 standalone EBITDA Rs4,172 cr (Screener 4,171); EPS Rs122.04 (Screener).
const act = { rev: 20003, ebitda: 4172, pat: 3354, eps: 122.04, units: 1548884, dom: 770356, exp: 778528, consRev: 25126, consPat: 3436 };
const pq1 = { rev: 17244, ebitda: 3595, pat: 2983, eps: 106.72, units: q1n.units, dom: q1n.dom2w + q1n.dom3w, exp: q1n.exp2w + q1n.exp3w, consRev: 21689, consPat: 3226 };
const py = { rev: 14922, ebitda: 3052, pat: 2480, eps: 88.80, units: q2.units, dom: q2.dom2w + q2.dom3w, exp: q2.exp2w + q2.exp3w, consRev: 15735, consPat: 2122 };
const cons = { rev: 19085, pat: 3178 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Volumes (units)', a: act.units, e: est.units, c: null, y: py.units, q: pq1.units, f: 'n0' },
    { k: '  Domestic', a: act.dom, e: est.dom, c: null, y: py.dom, q: pq1.dom, f: 'n0' },
    { k: '  Exports', a: act.exp, e: est.exp, c: null, y: py.exp, q: pq1.exp, f: 'n0' },
    { k: 'Revenue, standalone (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: py.rev, q: pq1.rev, f: 'n0' },
    { k: 'EBITDA, standalone (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: py.ebitda, q: pq1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(py), q: mg(pq1), f: 'pct', bp: true },
    { k: 'PAT, standalone (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: py.pat, q: pq1.pat, f: 'n0' },
    { k: 'EPS, standalone (₹)', a: act.eps, e: est.eps, c: null, y: py.eps, q: pq1.eps, f: 'n2' },
    { k: 'Revenue, consolidated (₹ cr)', a: act.consRev, e: est.consRev, c: null, y: py.consRev, q: pq1.consRev, f: 'n0' },
    { k: 'PAT to owners, consolidated (₹ cr)', a: act.consPat, e: est.consPat, c: null, y: py.consPat, q: pq1.consPat, f: 'n0' },
  ],
  note: `GAM est. = the quarter implied by the initiation's volume x realisation build (Jul-Aug actual volumes + September at the Sep-Mar growth path; FY27E realisation; 20.6% margin; treasury income ${n0(1707 / 4)} cr; 25.2% tax). Consensus = Informist poll of 20 analysts (standalone). Consolidated YoY is distorted: KTM (Bajaj Mobility) was an associate in Q2FY26 and is consolidated with a one-quarter lag from Q4FY26. EPS on ~27.5 cr shares after the July-2026 buyback.`,
  src: [SRC.fpj, SRC.lv, SRC.scr],
};

// Operating metrics: volume growth by segment (left) and revenue growth by business (right).
const dom3wQ2 = 162000, dom2wQ2 = act.dom - dom3wQ2, exp2wQ2 = 676545, exp3wQ2 = 101983;
const g = (a, b) => r1(pct(a, b));
const ops = {
  verticals: [
    ['Domestic motorcycles & Chetak (volume)', g(dom2wQ2, q1n.dom2w), g(dom2wQ2, q2.dom2w)],
    ['Export two-wheelers (volume)', g(exp2wQ2, q1n.exp2w), g(exp2wQ2, q2.exp2w)],
    ['Domestic three-wheelers (volume)', g(dom3wQ2, q1n.dom3w), g(dom3wQ2, q2.dom3w)],
    ['Export three-wheelers (volume)', g(exp3wQ2, q1n.exp3w), g(exp3wQ2, q2.exp3w)],
    ['Total volume', g(act.units, pq1.units), g(act.units, py.units)],
  ],
  geos: [
    ['Standalone revenue', g(act.rev, pq1.rev), g(act.rev, py.rev)],
    ['BACL total income (~₹1,200 cr)', g(1200, 1109.07), g(1200, 727.67)],
    ['KTM, other subs & consolidation (₹3,923 cr)', g(act.consRev - act.rev - 1200, 3336), null],
    ['Consolidated revenue', g(act.consRev, pq1.consRev), g(act.consRev, py.consRev)],
    ['Realised ₹/US$ (95.5)', g(95.5, 94.4), g(95.5, 87.1)],
  ],
  kpis: [
    ['Standalone EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(pq1)).toFixed(1), '+40 bp YoY: price, currency, PLI and mix offset ~3-3.5% of revenue in fresh input inflation'],
    ['Export revenue', '~US$800 m', 'n.a.', '~40% of revenue, a record; ~7.8 lakh units (+41% YoY)'],
    ['EV volumes (Chetak + e-3W)', '~2.0 lakh', 'n.a.', 'More than double YoY (~82k); EVs ~34% of H1 domestic revenue; EV portfolio profitable'],
    ['Chetak output vs plan (units/month)', '~40,000', '60,000 plan', 'Supply-chain disruption; capacity to 80,000 a month in Q3; September retail >45,000'],
    ['EV PLI rate (%)', '18', '15', '16% base + 2% booster after cumulative EV revenue crossed ₹10,000 cr; scheme ends Mar-2028'],
    ['Input inflation (% of revenue)', '3-3.5', '~4.5', 'Electronics mid-teens; aluminium, copper, nickel, rubber up; October pricing recovers ~1/3'],
    ['Spares revenue (₹ cr)', '>2,000', 'n.a.', '+15% YoY'],
    ['BACL AUM (₹ cr)', '~21,000', '~20,000', 'PAT ₹243 cr (+85%), CRAR ~19.5%, ROE 26%'],
    ['Bajaj Mobility (KTM), H1 CY26', 'EUR701 m', 'EBITDA EUR38 m', 'Revenue +65%; EBITDA 5.4% vs a loss of >EUR180 m a year earlier; KTM + Triumph 40k units in Q2'],
    ['Free cash flow (₹ cr)', '~4,000', 'n.a.', '>100% of PAT'],
  ],
  src: [SRC.call, SRC.cai, SRC.sov, SRC.lv],
};

const quotes = [
  ['Rakesh Sharma, MD & CEO', 'EV margins are dilutive to the overall enterprise but accretive to the domestic business in this quarter.', 'sov'],
  ['Rakesh Sharma, MD & CEO', 'The EV business is a large future category requiring channel expansion.', 'sov'],
  ['Management', 'The immediate target is to push up to 64,000 units before expanding significantly to 80,000 via a new site.', 'sov'],
  ['Management (GAM paraphrase)', 'On currency: no pricing action to offset it, as the movement is short-term and may reverse; October realisations are below Q2\'s ₹95.5 per dollar.', 'cai'],
  ['Management (GAM paraphrase)', 'On the end of PLI in March 2028: "wait and see", with cost reduction aimed at offsetting "at least a substantial portion" of the benefit.', 'cai'],
  ['Management (GAM paraphrase)', 'On domestic demand: industry growth in double digits for September-December, below the April-August pace; the K-shape may become "even more accentuated", with a weak monsoon in Maharashtra, the South and the North-East.', 'cai'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// ---- Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldSaPat = [12103, 13451, 14848], newSaPat = CTX.SAF.base.map(x => x.pat), SH = CTX.SH;
const seg = k => AS.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS, consolidated (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'Standalone PAT (₹ cr)', old: oldSaPat, neu: newSaPat, f: 'n0' },
    { k: 'Standalone EPS, post-buyback (₹)', old: oldSaPat.map(p => p / SH), neu: newSaPat.map(p => p / SH), f: 'n1' },
  ],
  drivers: [
    ['Standalone revenue growth (%)', [23.92, 11.45, 9.55], seg('sa').growth],
    ['Standalone EBITDA margin (%)', [20.6, 20.7, 20.7], seg('sa').marginPct],
    ['Export realisation (INR/US$)', [97.2, 98.2, 99.2], AS.businessLines.rsPerExportUsd],
    ['BACL income growth (%)', [55, 30, 24], seg('bacl').growth],
    ['KTM & other subs EBITDA margin (%)', [9, 10, 11], seg('ktm').marginPct],
  ],
};

const SO = CTX.SOTP, ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgE = i => r1(pct(ne[i], oe[i])), chgS = i => r1(pct(newSaPat[i], oldSaPat[i]));
const out = {
  symbol: 'BAJAJ-AUTO', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record quarter on exports, EVs and price; KTM still a drag. Target up 3%, upgraded to HOLD',
  verdict: `A beat: standalone revenue ${r1(pct(act.rev, est.rev))}% and PAT ${r1(pct(act.pat, est.pat))}% above our path and ~5% above consensus, on realisation rather than volume. We raise standalone EPS by ${Math.min(chgS(0), chgS(2))}-${Math.max(chgS(0), chgS(2))}% (consolidated ${chgE(0)}-${chgE(2)}%, held back by a weaker KTM) and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(r1(upside))}% ${upside < 0 ? 'above' : 'below'} our target: HOLD (was SELL).`,
  takeaways: [
    `Standalone revenue ₹${n0(act.rev)} cr (+34% YoY, +16% QoQ), first quarter above ₹20,000 cr, vs our ₹${n0(est.rev)} cr and the Informist poll's ₹${n0(cons.rev)} cr. Volumes were slightly below our path (1.55 m, +20%: exports 7.79 lakh, +41%; domestic 7.70 lakh, +4%); the beat is realisation: EVs (~2 lakh units, ~34% of domestic revenue), premium mix, price rises and ₹95.5 per export dollar (₹87.1 a year ago).`,
    `EBITDA margin ${r1(mg(act))}% (Q1 ${r1(mg(pq1))}%, our ${r1(mg(est))}%) despite another 3-3.5% of revenue in input inflation: the EV PLI rate stepped up to 18% and the EV portfolio is now profitable. PAT ₹${n0(act.pat)} cr (+35%) beat consensus (₹${n0(cons.pat)} cr) by ${r1(pct(act.pat, cons.pat))}%.`,
    `Consolidated PAT to owners ₹${n0(act.consPat)} cr was only ₹82 cr above standalone: with BACL earning ₹243 cr, KTM, other subsidiaries and eliminations lost ~₹160 cr (Q1: +₹16 cr). Bajaj Mobility's H1 EBITDA margin is 5.4%: the turnaround is slower than our 9%.`,
    `What changed: FY27E standalone revenue +3.5% (realisation), margin 20.7% (was 20.6%), the export rupee lower (₹95.0, was 97.2); KTM margins cut 50-200 bp, BACL growth trimmed. Standalone EPS +${chgS(0)}% / +${chgS(1)}% / +${chgS(2)}%; the SOTP method and the 18x core multiple are unchanged. The rating moves to HOLD because the target rose 3% while the stock fell ~4% since initiation.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation call was that Bajaj Auto is a high-quality franchise priced for it: exports and EVs were working, the domestic motorcycle business was losing share in the mass segments, and the multiple left little room. Q2 strengthens the first half of that view and does not change the second. Exports now run at ~7.5 lakh units a quarter (48% of India\'s two-wheeler exports in H1, up from 44%), EVs have reached a third of domestic revenue at a profit, and the PLI step-up and the weak rupee have kept margins near 21% through two quarters of heavy inflation.',
    'The domestic motorcycle business remains the weak spot: domestic volumes grew only ~4% YoY in Q2 as Bajaj raised 100cc prices ahead of rivals, and management expects the K-shaped demand to sharpen with a weak monsoon in Maharashtra and the South. Early festive retail was better (Bajaj +32% vs the industry\'s +10% in the first 16 days), helped by the Pulsar refresh. Our domestic volume path is unchanged (+5% in H2); the revenue upgrade is realisation, which we think is more durable than volume because it comes from mix (EVs, premium bikes, 3W) rather than one-off price.',
    'Our H2 margin assumption (~20.6%) is below H1 (20.8%): October pricing recovers only a third of the cumulative inflation, the export rupee is weaker than in Q2, and management will not price for currency. Two items cap the upside: the PLI scheme ends in March 2028 (incentives worth ~9% of FY26 EBITDA, now more at the 18% rate) and KTM needs another year to reach high-single-digit margins. BACL remains a quiet positive (ROE 26%), with loan growth slowing to a sustainable pace.',
  ],
  valuation: {
    rows: [
      ['Core: standalone (P/E)', `${SO.base.coreMult}x Sep-28E standalone EPS ₹${r1(SO.base.eps)}`, Math.round(SO.base.core)],
      ['BACL (P/B)', `${SO.base.pb}x Sep-27E book ₹${n0(SO.base.book)} cr`, Math.round(SO.base.bacl)],
      ['KTM stake (market less 20%)', `74.94% of Bajaj Mobility at EUR31.75 (30-Sep mark)`, Math.round(SO.base.ktm)],
      ['SOTP = target', `${r1(SO.base.implied)}x consolidated Sep-28E EPS`, Math.round(SO.base.ps)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and core multiple unchanged: 18x Sep-28E standalone EPS (Bajaj's own forward-P/E median since 2021 after the auto-sector de-rating) plus BACL at peers' P/B and the KTM stake at market less 20%. BACL's P/B and the KTM mark stay at the initiation's 30-Sep inputs: four weeks on, only earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(upside))}% ${upside < 0 ? 'below' : 'above'} the 28-Oct close of ₹${n0(M.price.last)}: HOLD under the house rule (the SELL line is −5%). The stock rose 3.2% on results day (₹10,071 to ₹10,390) and 0.9% on 28-Oct. The EV/EBITDA cross-check moved to ${ev.mult}x (was 13x) and the bull core multiple to 20.5x (was 21x) mechanically, as the higher EPS path lowers the historical forward multiples they are drawn from.`,
    scen: [['Bear', SC.bear.tp, '15x core: an export market hits a currency crisis, domestic share slips further, standalone margin ~19%, KTM near break-even'], ['Base', V.tp, `18x core, SOTP ${r1(SO.base.implied)}x Sep-28E consolidated EPS`], ['Bull', SC.bull.tp, '20.5x core: exports above 2.5 lakh a month, Pulsar refresh wins share, EV margins hold, KTM to low-teens margins']],
  },
  risks: [
    'Export markets: a currency crisis in Nigeria or another large market (as in 2023-24), or higher freight; exports are ~40% of revenue.',
    'Rupee appreciation: October realisation is already below Q2\'s ₹95.5, and management will not price for currency.',
    'Commodities: steel, copper, aluminium and electronics keep rising faster than pricing (October recovers ~1/3 of the inflation).',
    'PLI ends 31-Mar-2028; the cost-reduction offset is not yet visible.',
    'Domestic share loss in 100-125cc motorcycles; weak monsoon hits rural demand in H2.',
    'KTM turnaround slips further; BACL credit costs rise as the book seasons. Upside: faster EV scale-up after the Chetak supply fix.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results and earnings call, results-day news and call summaries, the pre-results Informist poll, and the 28-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BAJAJ-AUTO Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est units ${Math.round(est.units)} rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} consRev ${Math.round(est.consRev)} consPat ${Math.round(est.consPat)}; EPS chg ${chgE(0)}/${chgE(1)}/${chgE(2)}%, SA ${chgS(0)}/${chgS(1)}/${chgS(2)}%`);
