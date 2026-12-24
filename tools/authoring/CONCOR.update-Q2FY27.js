// CONCOR Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 board meeting; earnings call 3-Nov-2026).
// Writes data/raw/CONCOR/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/CONCOR.json; old estimates are the initiation's, from history.json.
// Usage: node src/model.js CONCOR && node tools/authoring/CONCOR.update-Q2FY27.js && node src/model.js CONCOR
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CONCOR', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CONCOR.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`CONCOR model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 3-Nov-2026). No pre-results consensus was found.
const SRC = {
  bse: { t: 'CONCOR, financial results for the quarter ended 30-Sep-2026 and second interim dividend, board meeting 2-Nov-2026 (BSE/NSE filing), as reported by PSU Connect (2-Nov-2026)', url: 'https://www.psuconnect.in/financial/concor-declares-2nd-interim-dividend-of-1-90-per-share' },
  mb: { t: 'Multibagg, CONCOR Q2 consolidated results summary (2-Nov-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/concor-q2-profit-falls-announcement-cmvzlrqrc00312vpeqcxwffaq' },
  im: { t: 'Indian Masterminds, CONCOR Q2FY27 results, volumes and dividend (2-Nov-2026)', url: 'https://indianmasterminds.com/news/concor-q2-fy27-results-net-profit-353-crore-1-90-interim-dividend-247644/' },
  call: { t: 'CONCOR Q2FY27 earnings call, 3-Nov-2026 (transcript later filed with BSE; summaries by Cofacto/CompoundingAI and Multibagg)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0b53f182-e78d-4873-9add-813c78f9c892.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/CONCOR/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E path applied to Q2FY26: revenue +4.68% YoY (FY27E growth); EBITDA margin =
// Q2FY26's 24.5% less the 0.3 pt FY27E margin decline (21.5% FY26 to 21.2%); other income, finance cost and depreciation
// = a quarter of FY27E (Rs350 / 82 / 642 cr); tax 24.8%; 76.16 cr shares.
const est = { rev: 2354.5 * 1.0468 };
est.ebitda = est.rev * (576 / 2354.5 - 0.0028); est.oi = 350 / 4; est.int = 82 / 4; est.dep = 642 / 4;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - 0.248); est.eps = est.pat / 76.16;
const act = { rev: 2378.6, ebitda: 550, oi: 85, int: 22, dep: 158, pbt: 454.1, pat: 353.7, eps: 4.64 };
const q1 = { rev: 2160, ebitda: 444, oi: 86, int: 20, dep: 150, pbt: 360, pat: 269, eps: 3.50 };
const ly = { rev: 2354.5, ebitda: 576, oi: 88, int: 19, dep: 147, pbt: 497.6, pat: 380.0, eps: 4.97 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated, Screener basis (EBITDA after the railway land licence fee, before other income; other income includes the JV share). GAM est. = the initiation\'s FY27E path applied to Q2FY26: revenue +4.7% YoY, EBITDA margin 24.2% (Q2FY26 24.5% less the 30 bp FY27E decline), a quarter of FY27E other income, finance cost and depreciation, tax 24.8%. No pre-results consensus was found. Standalone: revenue ₹2,373 cr (+0.9% YoY), PBT ₹462 cr, PAT ₹347 cr (−7.9%).',
  src: [SRC.bse, SRC.mb, SRC.scr],
};

// Handling volumes (TEUs, YoY %). QoQ is not disclosed by segment. Page headers read "QoQ CC / YoY CC" (TCS template): here plain % growth.
const ops = {
  verticals: [
    ['EXIM handling, Q2 (TEUs)', null, -0.1],
    ['Domestic handling, Q2 (TEUs)', null, 2.4],
    ['Total handling, Q2: 14,48,379 TEUs', null, 0.5],
    ['Revenue, Q2 (consolidated)', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / ly.rev - 1) * 100)],
  ],
  geos: [
    ['EXIM handling, H1FY27', null, 4.6],
    ['Domestic handling, H1FY27', null, 4.2],
    ['Total handling, H1FY27', null, 4.5],
    ['Average lead, Q2 (817 km)', null, 4.9],
  ],
  kpis: [
    ['JNPT rail market share (%)', '63.75', '–', '+3.5 pt YoY; DFC to JNPT open since Jun-2026'],
    ['Mundra rail market share (%)', '34.65', '–', '−1.8 pt YoY: share loss continues'],
    ['EXIM / domestic lead (km)', '722 / 1,315', '–', 'Q2FY26: 686 / 1,298 km'],
    ['Double-stack trains (Q2)', '1,661', '–', 'Upper-deck 40-ft EXIM rates cut 10-20% (Dadri-JNPT and others)'],
    ['Empty running cost (₹ cr)', '98.8', '–', 'EXIM ₹21.7 cr, domestic ₹77.1 cr'],
    ['Bulk cement (TEUs)', '~12,000', '–', 'FY26 full year ~14,000; tank containers ~1,100 (+195), ~2,000 on order'],
    ['Rakes owned', '456', '443', '+13 in Q2, +32 in H1'],
    ['Capex (₹ cr)', '300', '118', 'H1 ₹418 cr; FY27 guided at ₹900+ cr (budget ₹945 cr)'],
    ['Interim dividend (₹/share)', '1.90', '1.60', 'Record date 11-Nov-2026; H1 ₹3.50'],
  ],
  src: [SRC.im, SRC.call],
};

// The call summaries carry few verbatim lines; quotes are short phrases from the call plus the company's own words in the filing.
const quotes = [
  ['Chairman and Managing Director, on volumes at Dadri', 'increased very significantly', 'call'],
  ['Management, on the bulk cement tank-container stream', 'has taken off', 'call'],
  ['Management (paraphrase)', 'FY27 volume guidance (18% total, 15% EXIM, 25% domestic) is not withdrawn but will be reviewed in December, depending on whether the West Asia crisis deepens and trade routes normalise.', 'call'],
  ['Management (paraphrase)', 'Domestic margins fell on rate cuts to defend share and higher fuel, staff and land costs; margins should recover as volumes rise because much of the cost base is fixed.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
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
    ['EXIM volume growth (%)', [10, 10, 9], [6, 9, 9]],
    ['EXIM realisation growth (%)', [-4.5, 1, 1], [-3.5, 0, 1]],
    ['Domestic volume growth (%)', [10, 12, 11], [6, 11, 11]],
    ['Domestic realisation growth (%)', [-5.5, 0, 0], [-4, -1, 0]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100));
const out = {
  symbol: 'CONCOR', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'West Asia stalls EXIM and price cuts squeeze domestic: a miss. EPS cut 4-7%, target to ₹' + n0(V.tp) + ', HOLD',
  verdict: `A miss: revenue 3.5% and EBITDA 8% below our path as EXIM volume stalled and domestic margins fell. We cut FY27-29E EPS by ${Math.abs(Math.max(...epsChg))}-${Math.abs(Math.min(...epsChg))}% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; at ₹${r1(M.price.last)} the stock offers ${Math.round(upside)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+1.0% YoY, +10.1% QoQ) on record handling of 14.48 lakh TEUs, but volume grew only 0.5% YoY: EXIM −0.1% (West Asia disruption: the Strait of Hormuz closed to container traffic), domestic +2.4%. H1 volume +4.5% against FY27 guidance of 18%.`,
    `EBITDA ₹${n0(act.ebitda)} cr (−4.5% YoY), margin ${r1(mg(act))}% vs our ${r1(mg(est))}% and 24.5% a year ago: domestic EBIT margin fell to ~2% on rate cuts and higher fuel, staff and land costs. PAT ₹${n0(act.pat)} cr (−6.9% YoY) was ${Math.abs(Math.round((act.pat / est.pat - 1) * 100))}% below our path; depreciation (+7% YoY) and finance cost added to the drag.`,
    'Positives: JNPT rail share up 3.5 pt to 63.75% as the DFC link beds in, average lead +4.9% to 817 km, 1,661 double-stack trains, bulk cement ~12,000 TEUs in one quarter (FY26: ~14,000). Mundra share fell another 1.8 pt to 34.65%.',
    'What changed: CONCOR has cut upper-deck EXIM tariffs and Tughlakabad handling charges by 10-20% to hold share, and guidance is up for review in December. We cut FY27E volume growth to 6% (was 10%) and margins by 20-30 bp; the 13.5x Sep-28E EV/EBITDA multiple is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The initiation was a HOLD because realisation decline and share loss offset the DFC volume story, and we already modelled growth well below management\'s 15% / 25% guidance. Q2 shows the gap is wider still: an external shock (West Asia) took EXIM growth from +9.8% in Q1 to −0.1%, and CONCOR is now buying volume with price (10-20% cuts on upper-deck 40-ft boxes and handling charges) before the double-stack savings show in its costs.',
    `Revenue: H1 is ₹4,538 cr (+0.7% YoY). We assume H2 +3.6% YoY (lead gains, DFC traffic, bulk cement, a partial normalisation of Gulf routes), giving FY27E revenue ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr). For FY28-29E we keep volume near +9% EXIM / +11% domestic but take EXIM realisation to flat in FY28E (was +1%) and domestic to −1% (was flat) as the price cuts annualise.`,
    `Margins: H1 EBITDA margin was 21.9%, above our FY27E 21.2%, but H2 is seasonally weaker (H2FY26 20.6%) and the tariff cuts land from Q3. We take FY27E to 21.0%, FY28E to 21.5% and FY29E to 22.0% (each 20-30 bp lower). Capex is trimmed to ₹1,050 cr (cash ₹900+ cr guided, plus leases). PAT falls ${Math.abs(epsChg[0])}% / ${Math.abs(epsChg[1])}% / ${Math.abs(epsChg[2])}% across FY27-29E.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (13.5x Sep-28E EV/EBITDA: CONCOR's own forward-multiple median since Apr-2021, adjusted for the logistics peers' de-rating). A month on, the quarter changes earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 3-Nov-2026 close of ₹${r1(M.price.last)}: HOLD. The stock barely moved on the results (₹417.85 on 2-Nov, ₹419.15 on 3-Nov) and is down 6% since our initiation at ₹${r1(prev.price)}. The DCF (₹${n0(dcf.value)}) remains well below the multiple-based values: the market prices a margin recovery the cash flows do not yet show.`,
    scen: [['Bear', SC.bear.tp, '12x: price war with private operators, share loss at Mundra, margin below 20%'], ['Base', V.tp, '13.5x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '19.5x: DFC shift to rail, JNPT rail share to 25-30%, realisations stabilise, margin towards 24%']],
  },
  risks: [
    'West Asia: a longer closure of Gulf routes keeps EXIM volume flat; downside to our +6% FY27E.',
    'Pricing: further tariff cuts to defend share against private operators; realisation keeps falling faster than lead gains.',
    'Railways raises haulage charges or the land licence fee (the fee is not final).',
    'Upside risk: faster DFC-led modal shift at JNPT, bulk-cement contracts ramp up, or guidance is met in H2.',
    'Capex execution and new terminals ramp slower; depreciation rises ahead of volume.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results and dividend filing, results-day news, the 3-Nov-2026 earnings call, and the 3-Nov closing price (Screener.in). Figures consolidated unless stated. No pre-results consensus or post-results broker target was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CONCOR Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);
