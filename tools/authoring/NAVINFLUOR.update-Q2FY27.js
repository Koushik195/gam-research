// Navin Fluorine International Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results and call).
// Writes data/raw/NAVINFLUOR/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/NAVINFLUOR.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js NAVINFLUOR && node tools/authoring/NAVINFLUOR.update-Q2FY27.js && node src/model.js NAVINFLUOR
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NAVINFLUOR', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NAVINFLUOR.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`NAVINFLUOR model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 2-Nov-2026 close). Results were filed during trading on Fri 30-Oct-2026; the call was held the
// same day (transcript filed with NSE on 6-Nov-2026: cite the call). The company site and exchange PDFs were not fetched;
// figures are as reported on results day and cross-checked with Screener's quarterly table.
const SRC = {
  icn: { t: 'Indian Chemical News, "Navin Fluorine Q2 PAT soars 82% YoY to Rs. 269 Cr", 30-Oct-2026 (results filing)', url: 'https://www.indianchemicalnews.com/general/navin-fluorine-q2-pat-soars-82-yoy-to-rs-269-cr-32459' },
  ipo: { t: 'IndiaIPO, 30-Oct-2026 (results, ₹8 interim dividend, share-price move)', url: 'https://www.indiaipo.in/news/detail/navin-fluorine-shares-jump-55-after-q2-profit-soars-82-yoy-to-269-crore-dividend-declared' },
  cai: { t: 'Cofacto/CompoundingAI results analysis of the Q2FY27 filing, 30-Oct-2026 (cost lines, H1 cash flow, net cash)', url: 'https://compoundingai.in/market-news/navinfluor-q2-fy27-results-analysis' },
  call: { t: 'Navin Fluorine Q2 and H1 FY27 earnings call, 30-Oct-2026 (call summaries: CompoundingAI, Sovrenn 31-Oct-2026; transcript filed with NSE 6-Nov-2026)', url: 'https://compoundingai.in/market-news/navinfluor-q2-fy27-earnings-call' },
  pl: { t: 'PL Capital Q2FY27 result update, 30-Oct-2026 (Accumulate, TP ₹9,554; segment commentary)', url: 'https://www.plindia.com/pl-research/navin-fluorine-international-nfil-in-q2fy27-result-update-strong-order-visibility-supports-sustained-growth-outlook-accumulate/' },
  tl: { t: 'Trendlyne broker reports list (MOFSL 31-Oct, Anand Rathi 1-Nov, IDBI Capital 2-Nov-2026)', url: 'https://trendlyne.com/research-reports/stock/914/NAVINFLUOR/navin-fluorine-international-ltd/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit excl. other income) and daily prices', url: 'https://www.screener.in/company/NAVINFLUOR/consolidated/' },
};

// Q2FY27 implied by the initiation (30-Sep-2026): FY27E business lines HPP ₹2,050 cr, Specialty ₹1,435 cr, CDMO ₹820 cr,
// less Q1FY27 actuals (₹540 / 325 / 180 cr), spread evenly over Q2-Q4: ₹503 / 370 / 213 cr. EBITDA margin 33% (FY27E).
// Below EBITDA: other income (₹100 - 35)/3, interest (₹120 - 32)/3, depreciation at the Q1 run-rate (~₹42 cr), tax 24.5%.
const seg = { hpp: [540, 2050], specialty: [325, 1435], cdmo: [180, 820] };
const est = { hpp: (2050 - 540) / 3, specialty: (1435 - 325) / 3, cdmo: (820 - 180) / 3 };
est.rev = est.hpp + est.specialty + est.cdmo; est.ebitda = est.rev * 0.33; est.oi = (100 - 35) / 3;
est.pat = (est.ebitda + est.oi - (120 - 32) / 3 - 42) * (1 - 0.245); est.eps = est.pat / sh;
const act = { hpp: 604, specialty: 348, cdmo: 239, rev: 1190.7, ebitda: 407.5, oi: 16, pat: 269.2, eps: 52.47 };
const q1 = { hpp: 540, specialty: 325, cdmo: 180, rev: 1045, ebitda: 357, oi: 35, pat: 243, eps: 47.43 };
const ly = { hpp: 404, specialty: 220, cdmo: 134, rev: 758, ebitda: 246, oi: 18, pat: 148, eps: 28.96 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'High-performance products (₹ cr)', a: act.hpp, e: est.hpp, c: null, y: ly.hpp, q: q1.hpp, f: 'n0', note: 'Refrigerants (R32), HF/AHF, HFO for Honeywell, inorganics' },
    { k: 'Specialty chemicals (₹ cr)', a: act.specialty, e: est.specialty, c: null, y: ly.specialty, q: q1.specialty, f: 'n0' },
    { k: 'CDMO (₹ cr)', a: act.cdmo, e: est.cdmo, c: null, y: ly.cdmo, q: q1.cdmo, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the rest-of-year path implied by the initiation's FY27E business lines (HPP ₹2,050 cr, Specialty ₹1,435 cr, CDMO ₹820 cr) after Q1FY27 actuals, spread evenly over Q2-Q4, at the FY27E 33% EBITDA margin; other income and interest at the FY27E remainder over three quarters, depreciation at the Q1 run-rate, 24.5% tax. No pre-results consensus was found on public sources. Q2 PAT excludes nothing material (a ₹6.75 cr Labour Code charge relates to FY26).`,
  src: [SRC.icn, SRC.ipo, SRC.scr],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['High-performance products', g(act.hpp, q1.hpp), g(act.hpp, ly.hpp)], ['Specialty chemicals', g(act.specialty, q1.specialty), g(act.specialty, ly.specialty)], ['CDMO', g(act.cdmo, q1.cdmo), g(act.cdmo, ly.cdmo)], ['Total revenue', g(act.rev, q1.rev), g(act.rev, ly.rev)]],
  geos: [['EBITDA', g(act.ebitda, q1.ebitda), g(act.ebitda, ly.ebitda)], ['PAT', g(act.pat, q1.pat), g(act.pat, ly.pat)], ['Depreciation', g(43, 42), g(43, 37)], ['Interest', g(29, 32), g(29, 30)]],
  kpis: [
    ['Materials cost (% of revenue)', '44.9', '42.3', 'Q2FY26 39.2%: sulphur, gas, power up; offset by pricing and forex'],
    ['Standalone EBITDA margin (%)', '32.3', '35.3', 'Consolidated held at 34.2% on CDMO and subsidiary mix'],
    ['H1 revenue mix (HPP / Spec. / CDMO, %)', '51 / 30 / 19', '', 'H1 ₹2,236 cr (+51% YoY); CDMO +80%, Specialty +53%, HPP +41%'],
    ['Free cash flow, H1 (₹ cr)', '776', '', 'Net cash ₹202 cr at Sep-26 (net-debt-free since Q1)'],
    ['Capex, H1 (₹ cr)', '~310', '', 'FY27 guided ~₹700 cr (lower end of ₹700-1,000 cr)'],
    ['HFO contract (Solstice/Honeywell)', 'Extended', '', '+4 years to Dec-2032; up to US$180 mn of revenue potential'],
    ['New R32 plant (15,000 t)', 'Q3FY27', 'Q3FY27', 'Ramp from end-Q3, full in Q4; on track'],
    ['Interim dividend (₹/share)', '8', '', 'Record date 5-Nov-2026'],
  ],
  src: [SRC.cai, SRC.call, SRC.pl],
};
// The page labels these tables "Industry vertical" / "Geography" and "QoQ CC / YoY CC": here they are segments and P&L lines, QoQ / YoY %.

const quotes = [
  ['Management (CDMO)', 'We are within "striking distance" of the US$100 million target by end of FY27; on a run-rate basis that is "on time", not early.', 'call'],
  ['Management (Specialty)', 'The ₹350 crore quarterly run-rate guidance has been maintained for three quarters; order visibility is strong for H2 FY27 and beyond.', 'call'],
  ['Management (margins)', 'The 34% EBITDA margin is "solid" in the current cost environment; full-year FY27 margins should be in the same range.', 'call'],
  ['CFO (long-term margin)', 'Geopolitics is "massively volatile"; we cannot predict margins five to six years out, and the long-term guidance of 30% stays.', 'call'],
  ['CFO (refrigerant gas)', 'Judging our ref-gas upside by industry averages "would not be a fair statement": we placed volumes at better-than-average prices.', 'call'],
  ['Management (Chemours)', 'The commissioning delay is "a conscious choice" to finalise the process route; it is "more a Chemours conversation than a Navin conversation."', 'call'],
].map(([who, text, s]) => ({ who, text: text, src: SRC[s].t + ' (paraphrase with quoted phrases, from call summaries)' }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const L = A.businessLines, yrs = ['FY27E', 'FY28E', 'FY29E'];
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
    ['HPP revenue (₹ cr)', [2050, 2420, 2710], yrs.map(y => L[y].hpp)],
    ['Specialty revenue (₹ cr)', [1435, 1665, 1900], yrs.map(y => L[y].specialty)],
    ['CDMO revenue (₹ cr)', [820, 1025, 1210], yrs.map(y => L[y].cdmo)],
    ['EBITDA margin (%)', [33, 32, 32.5], A.ebitdaMargin],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chg = ne.map((v, i) => (v / oe[i] - 1) * 100);
const out = {
  symbol: 'NAVINFLUOR', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A clean beat on all three engines; EPS up ~10%, but the stock already prices most of it: HOLD',
  verdict: '',
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+57% YoY, +14% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path. All three businesses beat: HPP ₹604 cr (+49% YoY) on firm HFC realisations, HF and HFO volumes; Specialty ₹348 cr (+58%); CDMO ₹239 cr (+78%, +33% QoQ).`,
    `EBITDA ₹${n0(act.ebitda)} cr at a 34.2% margin (our 33%), held flat QoQ even though materials rose to 44.9% of revenue (42.3% in Q1). PAT ₹${n0(act.pat)} cr (+82% YoY) vs our ₹${n0(est.pat)} cr; H1 free cash flow ₹776 cr, net cash ₹202 cr.`,
    'New: the HFO (Solstice/Honeywell) supply contract is extended four years to Dec-2032 (up to US$180 mn), removing a 2029 cliff we flagged. CDMO is within "striking distance" of US$100 mn for FY27; the 15,000 t R32 plant ramps from end-Q3. Chemours liquid-cooling start slips by choice.',
    `What changed: FY27E revenue +8% to ₹${n0(F.sales[0])} cr, margin 33.8% (+80 bp); FY27-29E EPS +${Math.round(Math.min(...chg))}-${Math.round(Math.max(...chg))}%. Same 36x Sep-28E P/E: target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% upside: HOLD maintained.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Navin is executing well but the price already reflects a 25%+ earnings CAGR. Q2 raised the execution bar: every segment beat, and margin held at 34% against rising sulphur, gas and power costs. We raise FY27E revenue to ₹4,640 cr (+40%): HPP ₹2,350 cr (was ₹2,050 cr) on firm R32 prices and the new plant from Q4; CDMO ₹870 cr (US$100 mn) as management now sounds firm on it; Specialty broadly unchanged at ₹1,420 cr, with the ~₹350 cr a quarter run-rate and the MPP debottleneck offsetting a slower Nectar ramp.',
    'Margins: we move FY27E to 33.8% (H2 ~33.4% with R32 start-up costs) and FY28-29E to 32.5% / 32.8%. We still assume R32 prices soften in calendar 2027, India\'s free year before HFC quotas, and management keeps 30% as its long-term anchor; above-34% margins in our numbers would need prices to hold through 2027.',
    'The HFO extension matters for the out-years: it turns a contract we treated as at risk after 2029 into one running to 2032 with pass-through pricing. It is a reason the bull case (₹' + n0(SC.bull.tp) + ') rises, not a reason to change the base multiple.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (36x P/E on Sep-28E EPS: Navin's ~45x forward median less the sector's ~19% de-rating); the quarter changes earnings, not the evidence for the multiple, and nothing is rolled forward a month on. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 2-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose ~5% on 30-Oct (results filed during trading) to ₹8,680 and gave back 3% on 2-Nov. Post-results broker targets are ₹9,460-10,175 (MOFSL Neutral ₹9,460, PL Accumulate ₹9,554, IDBI Capital Buy ₹10,001, Anand Rathi Buy ₹10,175): our target is below all of them because we apply 36x rather than the street's 38-45x and assume softer 2027 R32 prices.`,
    scen: [['Bear', SC.bear.tp, '28x: R32 prices fall in the 2027 free year, a CDMO molecule fails, margin ~29%'], ['Base', V.tp, '36x Sep-28E'], ['Bull', SC.bull.tp, '42x: R32 prices hold, CDMO beats US$100 mn, Chemours and HFO scale, margin ~34%']],
  },
  risks: [
    'R32 pricing: new Indian capacity sells into the calendar-2027 free year before the 2028 HFC quota freeze; prices could fall towards the US$5-6/kg "downside case".',
    'Raw-material and energy costs (sulphur, gas, power) keep rising: materials went from 39% to 45% of revenue in a year.',
    'CDMO concentration on one commercial molecule (Fermion/Nubeqa) and lumpy FDA read-outs (three due in 8-12 months).',
    'Execution of the R32, cGMP4 phase 2 and Chemours projects; Chemours timing now depends on the customer.',
    'Upside risk to our HOLD: R32 prices hold through 2027 and the street\'s 38-45x multiples stick.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results filing, the 30-Oct-2026 earnings call (via call summaries; the transcript was filed on 6-Nov-2026), results-day news, broker targets dated 30-Oct to 2-Nov-2026, and the 2-Nov closing price (Screener.in daily series). Exchange PDFs and the investor presentation were not read directly; segment figures are as reported by news and PL Capital.',
  sources: Object.values(SRC),
};
out.verdict = `A beat: revenue ${r1((act.rev / est.rev - 1) * 100)}% and PAT ${r1((act.pat / est.pat - 1) * 100)}% above our path, with all three segments ahead and margin at 34%. We raise FY27-29E EPS by ${Math.round(Math.min(...chg))}-${Math.round(Math.max(...chg))}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} that is ${Math.round(V.upside)}% upside: HOLD.`;
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NAVINFLUOR Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${chg.map(r1)}`);
