// VEDL Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results).
// Writes data/raw/VEDL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/VEDL.json; old estimates are the initiation's (history.json). Assumptions are revised by
// VEDL.update-Q2FY27.assump.js. Usage: node src/model.js VEDL && node tools/authoring/VEDL.update-Q2FY27.js && node src/model.js VEDL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'VEDL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'VEDL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`VEDL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, S = F.seg;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 29-Oct-2026). Results: board meeting 28-Oct-2026, 1:00-2:00 pm IST (filing); the call was held
// 28-Oct 4:30 pm IST, but its recording was posted on 29-Oct and no transcript was public by the update date, so we did not
// use it: quotes are from the press release.
const SRC = {
  pr: { t: 'Vedanta Ltd Q2FY27 press release and investor presentation (outcome of board meeting), filed with BSE/NSE 28-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/49dc0908-347a-4af4-ab1c-0d0cfac26c4b.pdf' },
  pti: { t: 'PTI, "Vedanta Q2 profit jumps 2-fold to Rs 3,650 cr on higher commodity prices", 29-Oct-2026 10:32 IST (via HDFC Sky)', url: 'https://hdfcsky.com/news/vedanta-q2-profit-jumps-2-fold-to-rs-3650-cr-on-higher-commodity-prices' },
  isec: { t: 'ICICI Securities Q2 preview (Vedanta EBITDA ₹9,140 cr, +9% QoQ), via Business Today, 8-Oct-2026', url: 'https://www.businesstoday.in/markets/stocks/story/vedanta-vaml-tata-steel-nmdc-jspl-gravita-q2-results-preview-share-price-targets-560352-2026-10-08' },
  q1call: { t: 'Vedanta Q1FY27 earnings call transcript, 30-Jul-2026 (Vedanta Resources debt US$5 bn to US$3 bn over two years)', url: 'https://www.vedantalimited.com/uploads/investor-overview/financial-results/2027/CallTranscript_Jul30_2026.pdf' },
  q4: { t: 'Vedanta Q4FY26 press release and presentation, 29-Apr-2026 (FY27 guidance: Gamsberg 280-300 kt, BMM 35-40 kt)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/918fc405-534d-492a-9def-a386f80ba291.pdf' },
  hz: { t: 'GAM Research, Hindustan Zinc Q2FY27 results update, 21-Oct-2026 (HOLD, TP ₹580)', url: '' },
  scr: { t: 'Screener.in consolidated quarterly results and daily closes (VEDL 29-Oct-2026 ₹234.55; HINDZINC ₹516.50)', url: 'https://www.screener.in/company/VEDL/consolidated/' },
};

// GAM's Q2 estimate = the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4, except Zinc India, where we
// use the quarter path in our HINDZINC initiation (as its Q2 update states: EBITDA ₹8,489 cr, revenue ₹14,286 cr x the
// 0.95625 segment ratio). ZI EBITDA (1,413 - 250)/3; copper (255 - 11)/3; others (350 - 112)/3; unallocated -100/4.
// Revenue: segments the same way; others + other operating income (4,600 - Q1 1,290)/3. Owners' PAT (12,978 - 3,104)/3.
const est = { zinc: 8489, zi: (1413 - 250) / 3, cu: (255 - 11) / 3, oth: (350 - 112) / 3, un: -25 };
est.ebitda = est.zinc + est.zi + est.cu + est.oth + est.un;
est.rev = 14286 * 0.95625 + (6882 - 1392) / 3 + (34000 - 8538) / 3 + (4600 - 1290) / 3;
est.pat = (init.estimates.pat[0] - 3104) / 3; est.eps = est.pat / 391.04;
// Revenue = Screener (revenue from operations + other operating income); EBITDA = company-reported; PAT = owners' net profit
// (PTI, 29-Oct: Rs3,650 cr; Screener EPS Rs9.33 x 391.04 cr shares = Rs3,648 cr). Q2FY26 owners' PAT/EPS are our split of FY26
// (VEDL.patch.js: continuing EPS for that quarter is not in our documents).
const act = { rev: 26356, ebitda: 9938, zinc: 9243, zi: 550, cu: 80, facor: 77, pat: 3650, eps: 9.33, patAll: 6202 };
const q1 = { rev: 24205, ebitda: 8469, zinc: 8096, zi: 250, cu: 11, facor: 101, pat: 3104, eps: 7.95, patAll: 5294 };
const q2fy26 = { rev: 16736, ebitda: 4817, zinc: 4434, zi: 373, cu: -13, facor: 21, pat: 1334, eps: 3.41, patAll: 2471 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: 9140, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: '  Zinc India EBITDA (₹ cr)', a: act.zinc, e: est.zinc, c: null, y: q2fy26.zinc, q: q1.zinc, f: 'n0' },
    { k: '  Zinc International EBITDA (₹ cr)', a: act.zi, e: est.zi, c: null, y: q2fy26.zi, q: q1.zi, f: 'n0' },
    { k: '  Copper EBITDA (₹ cr)', a: act.cu, e: est.cu, c: null, y: q2fy26.cu, q: q1.cu, f: 'n0' },
    { k: 'PAT, continuing (₹ cr)', a: act.patAll, e: null, c: null, y: q2fy26.patAll, q: q1.patAll, f: 'n0', note: 'Before minorities' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, continuing (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation\'s FY27E less Q1 actual, spread evenly over Q2-Q4; Zinc India = the quarter path of our HINDZINC initiation (EBITDA ₹8,489 cr). Revenue includes other operating income (Screener basis; company revenue from operations ₹25,812 cr). EBITDA as the company reports it (Screener operating profit ₹9,915 cr). PAT to owners as reported (PTI; = EPS ₹9.33 × shares); Q2FY26 owners\' PAT and EPS are our split of FY26 (not disclosed in our documents). Consensus = ICICI Securities\' preview EBITDA (Business Today, 8-Oct-2026); no revenue or PAT poll for Vedanta Ltd was found.',
  src: [SRC.pr, SRC.pti, SRC.isec, SRC.scr, SRC.hz],
};

const pq = (a, b) => (a != null && b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: [
    [`Zinc India EBITDA (₹${n0(act.zinc)} cr)`, pq(act.zinc, q1.zinc), pq(act.zinc, q2fy26.zinc)],
    [`Zinc International EBITDA (₹${act.zi} cr)`, pq(act.zi, q1.zi), pq(act.zi, q2fy26.zi)],
    [`FACOR EBITDA (₹${act.facor} cr)`, pq(act.facor, q1.facor), pq(act.facor, q2fy26.facor)],
    [`Copper EBITDA (₹${act.cu} cr)`, null, null],
    [`Group EBITDA (₹${n0(act.ebitda)} cr)`, pq(act.ebitda, q1.ebitda), pq(act.ebitda, q2fy26.ebitda)],
  ],
  geos: [
    ['Zinc India mined metal (271 kt)', pq(271, 268), 5],
    ['Zinc India refined metal (264 kt)', pq(264, 260), 7],
    ['Zinc India silver (173 t)', pq(173, 149), 20],
    ['Zinc International MIC (53 kt)', 9, -12], // company-stated (+9% QoQ on unrounded tonnes)
    ['Copper India cathode (46 kt)', pq(46, 41), 17],
    ['Copper International rods (6 kt)', pq(6, 10), -73],
    ['Ferrochrome (24 kt)', pq(24, 29), 26],
  ],
  kpis: [
    ['Zinc India CoP ex-royalty (US$/t)', '703', '851', '−29% YoY; FY27 guidance US$825-850/t'],
    ['Zinc International CoP (US$/t)', '1,678', '1,898', 'FY27 guidance US$1,500-1,550/t; Gamsberg Phase 2 commissioned (500 ktpa capacity)'],
    ['ZI EBITDA per tonne (US$)', `~${n0(act.zi * 1e7 / 53e3 / 95.57)}`, `~${n0(250 * 1e7 / 48e3 / 94.58)}`, 'Our FY27E now US$800 (was 650)'],
    ['Copper EBITDA margin (%)', r1(act.cu / 9280 * 100).toFixed(1), r1(11 / 8538 * 100).toFixed(1), 'Fujairah sales −74% YoY (Strait of Hormuz); KSA rod plant Q3FY27'],
    ['LME zinc / silver', 'US$3,825 / 62.6', 'US$3,466 / 73.2', 'Silver is LBMA US$/oz'],
    ['Net debt (₹ cr)', '3,675', '8,299', 'Cash ₹26,622 cr; ND/EBITDA 0.1x'],
    ['Net debt outside HZL (₹ cr)', '14,943', '13,871', 'HZL net cash ₹11,268 cr (Jun: 5,572)'],
    ['FCF pre-capex (₹ cr)', '5,803', '4,412', 'Growth capex ₹1,135 cr (H1 ₹2,283 cr)'],
    ['Interim dividend (₹/share)', '5', '–', '1st interim dividend of FY27'],
  ],
  src: [SRC.pr],
};

const quotes = [
  ['Ajay Goel, Group CFO', 'Strong cash generation of ₹5,803 crore during the quarter enabled us to reduce net debt by ₹4,624 crore to ₹3,675 crore, with Net Debt/EBITDA improving further from 0.3x to 0.1x.', 'pr'],
  ['Ajay Goel, Group CFO', 'With multiple growth engines across Hindustan Zinc, Zinc International, FACOR, Copper and Ports and with a rich portfolio of critical mineral blocks, Vedanta Limited is well positioned to charter the next phase of growth while maintaining financial discipline and creating long-term value.', 'pr'],
  ['Arun Misra, Executive Director', 'Vedanta delivered another quarter of strong operational performance, marked by record mined metal production of 271 kt ... the successful commissioning of Gamsberg Phase II at Zinc International, record chrome ore production and 100% ore procurement at FACOR, and the highest quarterly cathode production at Copper India.', 'pr'],
  ['Company (press release)', 'EBITDA ... increased 17% QoQ primarily driven by favourable market and regulatory factors, along with volume and marketing & other benefits, partly offset by higher costs.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / 391.04), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: old.eps, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Zinc India EBITDA (₹ 000 cr)', [33.0, 29.4, 29.5], S.zinc.adjEbitda.map(v => r1(v / 1000))],
    ['ZI mined metal (kt)', [230, 330, 400], [245, 330, 400]],
    ['ZI EBITDA (US$/t)', [650, 850, 950], [800, 850, 950]],
    ['Copper revenue (₹ 000 cr)', [34, 35, 36], S.cu.revenue.map(v => r1(v / 1000))],
    ['LME zinc (US$/t)', [3725, 3300, 3150], [3675, 3300, 3150]],
  ],
};
void oe;

const epsChg = ne.map((e, i) => (e / old.eps[i] - 1) * 100), epsLo = Math.floor(Math.min(...epsChg)), epsHi = Math.ceil(Math.max(...epsChg));
const HZ_SH = 256.5271353, HZV = HZ_SH * 516.5, LT = HZV + V.sotp.parts.filter(p => !/discount|^Hindustan Zinc/i.test(p.name)).reduce((x, p) => x + p.value, 0), discNow = (1 - M.price.last * sh / LT) * 100;
const parts = V.sotp.parts, ps = re => parts.find(p => re.test(p.name));
const pe = V.blend.methods.find(m => m.key === 'pe');
const out = {
  symbol: 'VEDL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record quarter and cash piles up, but the value is HZL's and HZL fell: EPS +${epsLo}-${epsHi}%, target cut to ₹${n0(V.tp)}, HOLD`,
  verdict: `A clear beat: EBITDA ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path and ${Math.round((act.ebitda / 9140 - 1) * 100)}% above ICICI Securities' preview; owners' PAT ${Math.round((act.pat / est.pat - 1) * 100)}% above our path. We raise FY27-29E EPS by ${epsLo}-${epsHi}%, but the target falls to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) because the HZL stake we value at market is worth ${Math.round((1 - 516.5 / 566) * 100)}% less; at ₹${n0(M.price.last)} the upside is ${Math.round(V.upside)}%: HOLD.`,
  takeaways: [
    `EBITDA ₹${n0(act.ebitda)} cr (+106% YoY, +17% QoQ) vs our ₹${n0(est.ebitda)} cr and ICICI Securities' ₹9,140 cr: Zinc India ₹${n0(act.zinc)} cr (CoP US$703/t, −29% YoY) and Zinc International ₹${act.zi} cr (Q1 ₹250 cr) did the work. Owners' PAT ₹${n0(act.pat)} cr, EPS ₹${act.eps} (our ₹${est.eps.toFixed(2)}).`,
    'Cash: FCF pre-capex ₹5,803 cr; group net debt down ₹4,624 cr to ₹3,675 cr (0.1x EBITDA). But the cash sits in HZL (net cash ₹11,268 cr): net debt outside HZL, which is what Vedanta\'s own shareholders carry, rose to ₹14,943 cr (Jun: ₹13,871 cr). Interim dividend ₹5.',
    'Zinc International: Gamsberg Phase 2 commissioned (capacity 500 ktpa) and EBITDA more than doubled QoQ, but FY27 volume guidance was lowered (Gamsberg 250-270 kt + BMM 30-35 kt, from 280-300 + 35-40 kt in April) and cost (US$1,678/t) is above the US$1,500-1,550 guidance. Copper stays near break-even (0.9% margin), with Fujairah rod sales −74% YoY on the Strait of Hormuz closure.',
    `What changed: Zinc India follows our HINDZINC update (EBITDA +4%), ZI FY27E to 245 kt at US$800/t (was 230 kt, US$650), copper revenue +4-6%. Method, multiples and the 28% discount are unchanged; HZL is marked at ₹516.50 (₹566 at initiation).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the operating case we set out at initiation: Zinc India is a low-cost, silver-rich cash machine (CoP US$703/t, FY27 cost guidance cut to US$825-850/t), Zinc International is finally turning (Gamsberg Phase 2 running, EBITDA more than doubled QoQ) and FACOR and the port are growing. Two disappointments: copper shows no sign yet of the "at least 5%" margin, and the lower Zinc International volume guidance suggests (our reading) a slower Gamsberg ramp-up than management first planned; our FY27E of 245 kt is still below it.',
    `But Vedanta Ltd is a holding company and ~${Math.round(HZV / LT * 100)}% of our look-through value is the HZL stake at market. HZL's share price fell from ₹566 (30-Sep) to ₹516.50 (29-Oct), which takes ₹${n0(HZ_SH * (566 - 516.5))} cr (₹${Math.round(HZ_SH * (566 - 516.5) / sh)} a share before the discount) off the stake. The better outlook for the other businesses adds less than ₹1 a share at 3.5-5.6x EBITDA, and the higher net debt outside HZL takes off ~₹2. Net, the target falls ${Math.round((1 - V.tp / prev.tp) * 100)}% even as EPS rises.`,
    `Discount: at ₹${M.price.last} the market values Vedanta ${Math.round(discNow)}% below our ₹${n0(LT)} cr look-through value (33% at initiation), near the top of its 17-34% range since the demerger. We keep 28% (base, the median). The case for a narrower discount is cash reaching Vedanta's shareholders (the ₹5 interim dividend, HZL dividends); the case against is the promoter's debt (Vedanta Resources' standalone net debt US$5.2 bn, which management said would fall to US$3 bn over two years) and the governance overhang.`,
  ],
  valuation: {
    rows: [
      ['HZL stake (60.71%) at market', '256.53 cr shares × ₹516.50 (29-Oct)', Math.round(ps(/^Hindustan Zinc/).perShare)],
      ['Zinc International (74%)', `5.55x Sep-28E EBITDA (7.5x × 74%)`, Math.round(ps(/^Zinc International/).perShare)],
      ['Copper, others, unallocated', '3.5x Sep-28E EBITDA', Math.round(ps(/^Copper/).perShare + ps(/^Others/).perShare + ps(/^Unallocated/).perShare)],
      ['Less: net debt outside HZL', '₹14,943 cr (Sep-26)', Math.round(ps(/net debt/).perShare)],
      ['Less: holding-company discount', '28% of look-through value', Math.round(ps(/discount/).perShare)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Sum of the parts, unchanged in method and multiples: HZL at market, the rest at EV/EBITDA, less net debt outside HZL, less a 28% holding-company discount (Vedanta's median discount since the demerger). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 29-Oct-2026 close of ₹${n0(M.price.last)}. The P/E cross-check gives ₹${Math.round(pe.value)}. At our HINDZINC target (₹580) instead of HZL's market price, the target would be ~₹${n0(V.tp + HZ_SH * (580 - 516.5) * 0.72 / sh)}.`,
    scen: [['Bear', SC.bear.tp, '33% discount (the 30-Sep level), slower Gamsberg ramp-up, ZI 6.5x, copper and others 3x'], ['Base', V.tp, 'HZL at market, 28% discount'], ['Bull', SC.bull.tp, '23% discount, faster Gamsberg ramp-up and margin, copper and others 4x']],
  },
  risks: [
    'HZL\'s share price: each ₹50 on HZL is ~₹24 a share on our target (after the discount). HZL is a silver and zinc price call.',
    'Promoter leverage: Vedanta Resources\' standalone net debt (US$5.2 bn) is serviced from dividends and brand fees from Vedanta Ltd and HZL; 4.28 cr HZL shares are pledged, and the governance allegations keep the discount wide.',
    'Zinc International ramp-up: guidance has already been cut once; cost (US$1,678/t) must fall toward guidance for our US$850-950/t FY28-29E.',
    'Copper: Fujairah depends on the Strait of Hormuz; the 5% margin target is unproven.',
    'Regulatory and legal: the ED search (Jun-2026), SEBI observations and short-seller allegations (all as alleged; management calls the last baseless).',
  ],
  estimates,
  keyFinNote: 'FY26 is continuing operations, the only comparable year after the 1-May-2026 demerger; PAT and EPS are the owners\' share. ROE is inflated by the small pro-forma post-demerger equity (₹6,361 cr at Mar-26).',
  asOfNote: `Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results, press release and investor presentation (BSE/NSE), ICICI Securities' Q2 preview (8-Oct), PTI's results-day report (29-Oct), the Q1FY27 call (30-Jul) and Q4FY26 deck (29-Apr), our HINDZINC Q2FY27 update (21-Oct-2026) and the 29-Oct closing prices (Screener.in).`,
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`VEDL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est rev ${Math.round(est.rev)}`);
console.log('EPS old/new', old.eps, ne.map(r1), 'parts', JSON.stringify(parts.map(p => [p.name.slice(0, 20), Math.round(p.perShare)])), 'pe', Math.round(pe.value), 'LT/disc', Math.round(M.price.last * sh));
