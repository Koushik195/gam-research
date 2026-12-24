// Brigade Enterprises Q2FY27 (Jul-Sep 2026; March year-end) results update, dated 30-Oct-2026: the trading day after the results
// (board meeting 29-Oct-2026, declared 20:40 IST after the close; press release and Q2 & H1 FY27 presentation filed that evening).
// The earnings call was held on the afternoon of 30-Oct-2026 (audio filed with the exchanges the same day). Writes
// data/raw/BRIGADE/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from data/models/BRIGADE.json;
// the old estimates are the initiation's (history.json; book per share from public/frozen/BRIGADE.json). Modelled on
// TCS / GODREJPROP / SIGNATURE.update-Q2FY27.js.
// Usage: node src/model.js BRIGADE && node tools/authoring/BRIGADE.update-Q2FY27.js && node src/model.js BRIGADE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BRIGADE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BRIGADE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'BRIGADE.json'), 'utf8')); // initiation model, 30-Sep-2026
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`BRIGADE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ch = (a, b) => r1((a / b - 1) * 100);
// The 30-Oct-2026 close (Screener.in daily series; NSE). The model carries the same price; the check guards against a stale close.
const CLOSE = 527.10, PREV_CLOSE = 532.00; // 30-Oct and 29-Oct-2026 (results came after the 29-Oct close)
const px = M.price.lastDate === DATE ? M.price.last : CLOSE;
if (Math.abs(px - CLOSE) > 0.01) console.warn(`BRIGADE: model price ₹${px} (${M.price.lastDate}) differs from the 30-Oct close ₹${CLOSE}`);
const upside = (V.tp / px - 1) * 100;

// Sources (all public by the close on 30-Oct-2026).
const SRC = {
  pr: { t: 'Brigade Enterprises press release "Brigade Group Reports Revenue of ₹1250 Cr in Q2 FY27; Profit Before Tax grows 47% YoY", BSE/NSE filing 29-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/c23f18f7-21b3-49f1-99e3-c5e1872ed4be.pdf' },
  ppt: { t: 'Brigade Enterprises investor presentation Q2 & H1 FY27, BSE/NSE filing 29-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=44aae4e9-7e6e-4dd7-93bf-84f98c1235c9.pdf' },
  call: { t: 'Brigade Enterprises Q2FY27 earnings call, 30-Oct-2026, afternoon (audio filed with the exchanges the same day; the transcript filed later is cited for wording only)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=347650a8-41a7-47c6-8fae-3e10ddd30cfe.pdf' },
  pti: { t: 'PTI via HDFC Sky, 30-Oct-2026 09:46 IST (consolidated net profit and total income)', url: 'https://hdfcsky.com/news/brigade-enterprises-q2-profit-rises-28-pc-to-rs-219-cr' },
  pl: { t: 'Prabhudas Lilladher, real estate sector update (pre-sales trend), 28-Sep-2026: Brigade Q2FY27 pre-sales ~₹2,000 cr', url: 'https://investmentguruindia.com/newsdetail/real-estate-sector-update-pre-sales-trend-by-prabhudas-liladher-capital-ltd502356' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income; results declared 29-Oct-2026 20:40 IST) and daily closes', url: 'https://www.screener.in/company/BRIGADE/consolidated/' },
};

// GAM's implied Q2 estimate, from the initiation's FY27E (public/frozen/BRIGADE.json): revenue = FY27E less Q1 (₹1,116 cr),
// phased as in FY26 (Q2 ₹1,383 cr of Q2-Q4 ₹4,416 cr); EBITDA at the margin the rest of FY27E implied after Q1 (₹361 cr);
// other income, interest and depreciation a third of the rest of FY27E after Q1 (₹64 cr + the ₹43 cr one-time gain, ₹109 cr,
// ₹73 cr); tax plus minorities at the initiation's 30.4%. Pre-sales: the initiation expected "something near ₹8,000 cr" for FY27
// (no model forecast): ₹8,000 cr less Q1 (₹1,061 cr), evenly.
const o = { sales: init.estimates.sales[0], ebitda: init.estimates.ebitda[0], oi: F0.otherIncome[0], int: F0.interest[0], dep: F0.dep[0] };
const q2w = 1383 / (1383 + 1575 + 1458);
const est = { rev: (o.sales - 1116) * q2w };
est.ebitda = est.rev * (o.ebitda - 361) / (o.sales - 1116);
est.oi = (o.oi - 64 - 43) / 3; est.pbt = est.ebitda + est.oi - (o.int - 109) / 3 - (o.dep - 73) / 3;
est.pat = est.pbt * (1 - 0.304); est.eps = est.pat / sh; est.ps = (8000 - 1061) / 3;
const act = { ps: 1827, col: 1633, rev: 1196, ebitda: 424, oi: 54, pbt: 288, pat: 194, eps: 5.94 };
const q1 = { ps: 1061, col: 1856, rev: 1116, ebitda: 361, oi: 64, pbt: 242, pat: 200, eps: 6.14 };
const ly = { ps: 2034, col: 2003, rev: 1383, ebitda: 328, oi: 46, pbt: 196, pat: 163, eps: 4.98 };
const mg = x => x.ebitda / x.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Pre-sales (₹ cr)', a: act.ps, e: est.ps, c: 2000, y: ly.ps, q: q1.ps, f: 'n0', note: 'Consensus = Prabhudas Lilladher preview' },
    { k: 'Collections (₹ cr)', a: act.col, e: null, c: null, y: ly.col, q: q1.col, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT for owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation: FY27E revenue less Q1, phased as in FY26 (Q2 = ${r1(q2w * 100)}% of Q2-Q4), EBITDA margin ${r1(mg(est))}% (the rest of FY27E after Q1), other income ₹${n0(est.oi)} cr, tax plus minorities 30.4%; pre-sales = the ~₹8,000 cr for FY27 the initiation thought likely, less Q1, evenly. Consensus: Prabhudas Lilladher's 28-Sep-2026 preview for pre-sales (~₹2,000 cr); no poll for revenue or profit was found. Q1FY27 other income, PBT and PAT exclude/include a one-time ₹43 cr gain (₹36.6 cr after tax) as labelled: other income and PBT before it, PAT for owners as reported (₹163 cr before it). Q2FY26 EPS restated for the June-2026 1:3 bonus. PAT for owners is after minorities (Q2 total PAT ₹219 cr).`,
  src: [SRC.pr, SRC.ppt, SRC.scr, SRC.pl],
};

// Operating lines (management figures: segment revenue includes other income, EBITDA after allocated corporate costs).
// Left: segments, QoQ / YoY change; right: sales, cash and debt. Q1 segment EBITDA = H1 less Q2 (presentation p.22, call).
const ops = {
  verticalsHead: 'Segments, management basis (Q2FY27)', geosHead: 'Sales, cash and debt (Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Homes revenue (₹760 cr)', ch(760, 707), null], ['Homes EBITDA (₹178 cr, 23%)', ch(178, 150), 62], ['Leasing revenue (₹329 cr)', ch(329, 328), -3],
    ['Leasing EBITDA (₹242 cr, 74%)', 6, 9], ['Hospitality revenue (₹161 cr)', ch(161, 144), null], ['Hospitality EBITDA (₹59 cr, 37%)', ch(59, 45), 41], ['Group EBITDA incl. other income (₹478 cr)', ch(478, 425), ch(478, 375)]],
  geos: [['Pre-sales (₹1,827 cr)', ch(1827, 1061), ch(1827, 2034)], ['Area sold (1.32 mn sq ft)', ch(1.32, 0.74), ch(1.32, 1.90)], ['Realisation (₹13,841 a sq ft)', ch(13841, 14256), ch(13841, 10712)],
    ['Collections (₹1,633 cr)', ch(1633, 1856), ch(1633, 2003)], ['Operating cash flow (₹246 cr)', ch(246, 354), ch(246, 433)], ['Hotel RevPAR (₹5,922)', ch(5922, 5479), ch(5922, 5374)], ['Brigade share of net debt (₹2,088 cr)', ch(2088, 1541), ch(2088, 1101)]],
  kpis: [
    ['Tables above', 'Segments; sales and cash', 'n.a.', 'Management figures (segment revenue includes other income; EBITDA after allocated corporate costs). Year-ago homes and hotel revenue not disclosed on this basis. Q2FY26 realisation included plots at ₹5,285 a sq ft (₹12,412 without them)'],
    ['Launches', '2.4 mn sq ft, GDV ~₹3,000 cr', 'No homes launched', 'Brigade Barcelona, Hyderabad (2.07 mn sq ft; ₹450-475 cr sold in the launch quarter, ~₹4 cr a home), Misty Greens, Mysuru (slipped from Q1, almost sold out), Azalea, Bengaluru'],
    ['FY27 pre-sales guidance', '₹9,000 cr, kept', '₹9,000 cr', 'H1 ₹2,888 cr (−8% YoY) = 32%; H2 needs ₹6,112 cr against ₹4,271 cr in H2FY26. H2 launches ~7 mn sq ft, GDV ₹7,600 cr: two Bengaluru townships (~₹3,800 cr; one may slip to Q4), 1 mn sq ft each in Chennai and Hyderabad in Q4'],
    ['Launched projects (Sep-26)', 'Net cash flow ₹9,976 cr', '₹8,483 cr', 'Still to collect on homes sold ₹10,673 cr; unsold stock ₹9,831 cr; cost to complete ₹9,939 cr (presentation p.13). Unsold inventory ~₹9,800 cr (MD)'],
    ['Collections by segment (₹ cr)', 'Homes 1,115', 'n.a.', 'Leasing ₹343 cr, hotels ₹175 cr; a year ago homes ₹1,528 cr. About ₹250-260 cr of a milestone billed in September was collected after the quarter (CFO); receivables rose ~₹200 cr'],
    ['Leasing portfolio', '9.62 mn sq ft, 89.5% leased', '9.36, 88.8%', 'Brigade Square, Trivandrum and Arcadia completed (0.27 mn sq ft). To lease: WTC Bengaluru 0.29, Twin Towers 0.45 mn sq ft. Re-leasing ~15% above old rents. 6.84 mn sq ft under construction, ₹3,352 cr to spend'],
    ['Hotels', 'ARR ₹7,876, occupancy 75%', '₹7,241, 76%', 'ARR +11% YoY; BHVL PAT ₹22 cr, more than double a year ago (lower interest after the IPO)'],
    ['Net debt', 'Consolidated ₹2,765 cr (0.31x)', '₹2,218 cr (0.26x)', 'Q2 cash out: land ₹441 cr, rental buildings ₹286 cr, dividend ₹65 cr. Gross debt ₹5,439 cr at 7.61%; management sees net debt/equity 0.4-0.5x by March 2027'],
    ['Land added', '~10 mn sq ft in Q2', '~2.5-3 mn sq ft', 'H1 12.5-13 mn sq ft, GDV ~₹13,000 cr (call); land cost still payable ₹2,348 cr at Sep-26'],
  ],
  src: [SRC.ppt, SRC.call, SRC.pr],
};

const quotes = [
  ['Pavitra Shankar, Managing Director', 'While presales was 10% lower than Q2 FY26, this is mostly reflective of the launch timing this year and not of the demand on ground.', 'call'],
  ['Pavitra Shankar, Managing Director', 'For now, we reiterate the INR9,000 crores presales guidance.', 'call'],
  ['Yogesh Patel, CFO, on the homes margin', 'So the margin profile of the entire FY27 would -- in real estate would be in that early 20s, between 22% and 24%, which is what was there in H1 as well.', 'call'],
  ['Yogesh Patel, CFO, on FY27 homes revenue', 'It should be INR5,000 crores in rough order of magnitude.', 'call'],
  ['Pavitra Shankar, Managing Director, on Brigade Barcelona', 'But from an absorption standpoint, it\'s not as quickly as we saw it happen for Brigade Gateway Hyderabad.', 'call'],
  ['Yogesh Patel, CFO, on leverage', 'Today, our net debt equity, which rests at 0.31 would be comfortably under 0.5x by end of March.', 'call'],
  ['Nirupa Shankar, Joint Managing Director', 'So we are expecting about INR1,700 crores of overall rental income from -- in FY29.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; book from the frozen initiation model), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const seg = k => A.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT for owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
  ],
  drivers: [
    ['Homes revenue growth (%)', [6, 22, 18], seg('re').growth],
    ['Homes segment margin (%)', [19, 20.5, 21], seg('re').marginPct],
    ['Leasing revenue growth (%)', [9, 10, 13], seg('lease').growth],
    ['Hospitality revenue growth (%)', [8, 10, 12], seg('hosp').growth],
    ['Minorities (₹ cr)', [75, 90, 105], A.taxBuild.minorities],
  ],
};

const pb = V.blend.methods.find(m => m.key === 'pb'), nav = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe');
const r5 = v => Math.round(v / 5) * 5, dil = r5(2.35 * pb.metric), dilUp = (dil / px - 1) * 100, pbNow = px / pb.metric;
const up = Math.round(upside), tpChg = (V.tp / prev.tp - 1) * 100, epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'BRIGADE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: px, priceDate: DATE,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Homes margin doubles while handovers and sales wait for launches; revenue moves into FY28. BUY, target ₹${n0(V.tp)}`,
  verdict: `Mixed. Revenue was 23% below our path because few homes were handed over, but the homes margin doubled and PAT for owners (₹194 cr, +19% YoY) came in 3% above our path. Pre-sales ₹1,827 cr (−10% YoY) were 21% below our path; the ₹9,000 cr guidance stands. We move FY27E homes revenue into FY28E and raise margins: EPS +${epsChg(0)}% / +${epsChg(1)}% / +${epsChg(2)}% (FY27-29E), target +${r1(tpChg)}% to ₹${n0(V.tp)}. At ₹${n0(px)} the stock offers ${up}% upside: BUY.`,
  takeaways: [
    `P&L: revenue ₹${n0(act.rev)} cr (−14% YoY, +7% QoQ), 23% below our ₹${n0(est.rev)} cr path: homes revenue is booked only at handover, and few projects completed. EBITDA ₹${act.ebitda} cr (+29% YoY) at a 35.5% margin (our ${r1(mg(est))}%); PAT for owners ₹${act.pat} cr was ${Math.round((act.pat / est.pat - 1) * 100)}% above our ₹${n0(est.pat)} cr. No consensus poll for profit was found.`,
    `Homes: pre-sales ₹1,827 cr (−10% YoY, +72% QoQ) on 1.32 mn sq ft at ₹13,841 a sq ft (+29% YoY), 21% below our ₹${n0(est.ps)} cr path and 9% below Prabhudas Lilladher's ~₹2,000 cr preview. 2.4 mn sq ft launched (GDV ~₹3,000 cr). H1 ₹2,888 cr is 32% of the ₹9,000 cr guidance; H2 needs ₹6,112 cr from ~7 mn sq ft of launches (GDV ₹7,600 cr).`,
    'Cash and debt: collections ₹1,633 cr (−18% YoY; ~₹250 cr of a September milestone arrived after the quarter, CFO) and operating cash flow ₹246 cr did not cover land (₹441 cr) and rental buildings (₹286 cr): Brigade\'s share of net debt rose to ₹2,088 cr from ₹1,541 cr, and ~10 mn sq ft of land was added. Leasing was flat QoQ (₹329 cr, 90% occupied); hotel revenue rose 12% QoQ on ARR +11% YoY.',
    `What changed: FY27E homes revenue flat on FY26 (was +6%), with the difference moved into FY28E; homes margin 24% / 23% / 23% (was 19% / 20.5% / 21%); leasing FY27E +7% (was +9%); higher minorities. The method and multiple (3.05x Sep-28E book) are unchanged; book rises ${r1((pb.metric / 274.38 - 1) * 100)}%, so the target moves ${r1(tpChg)}%.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case had three parts: pre-sales had stalled in FY26 and ₹9,000 cr for FY27 looked ambitious (we thought ~₹8,000 cr likelier); homes margins would recover as homes sold at higher prices reached revenue, mostly from FY28; and debt would rise with rental buildings and land. Q2 kept the first, brought the second forward and confirmed the third. H1 pre-sales are ₹2,888 cr, 8% below H1FY26; even ₹8,000 cr needs ₹5,100 cr in H2, against ₹4,271 cr in H2FY26. The homes margin (management basis) was 23% against 12% a year ago. Brigade\'s share of net debt rose 35% in one quarter.',
    `Revenue: homes revenue in H1 was about a fifth below H1FY26 on our estimate (management reports it with other income: ₹1,468 cr). Our +6% for FY27E would need H2 about a third above H2FY26; the CFO's "₹5,000 cr in rough order of magnitude" needs more, and depends on completion certificates. We take FY27E homes revenue flat on FY26 (H2 about +20% YoY) and move the homes not handed over into FY28E (+29%, was +22%). Group revenue: FY27E ₹${n0(F.sales[0])} cr (was ₹${n0(old.sales[0])} cr), FY28E ₹${n0(F.sales[1])} cr (₹${n0(old.sales[1])} cr).`,
    `Margins: management guides the homes margin to 22-24% for FY27 on its basis, "what was there in H1"; on our segment basis (before unallocated costs and without interest income) H1 was roughly 25-27%. We use 24% for FY27E and 23% for FY28-29E (were 19-21%): the higher-priced FY24-25 sales are what is being handed over now, but two quarters are not a year. Group EBITDA margin FY27E ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was ${r1(old.ebitda[0] / old.sales[0] * 100)}%), against 34% in H1. With higher minorities (BHVL profit doubled), PAT for owners rises to ₹${n0(F.pat[0])} cr / ₹${n0(F.pat[1])} cr / ₹${n0(F.pat[2])} cr.`,
    `Why still BUY: the target rests on book, which retained profit lifts only slowly, so better earnings move it 2%. At ₹${n0(px)} the stock trades at ${pbNow.toFixed(2)}x our Sep-28E book against the 3.05x we apply (its own median since 2021 is 3.10x). The flagged row from the initiation, the own median restated for the 2024 share sale and the 2025 hotel listing (2.35x), now gives ₹${n0(dil)} (+${Math.round(dilUp)}%), also a BUY: at this price the share-issue question no longer decides the rating. Only "no re-rating at all" gives HOLD.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E book ₹${r1(pb.metric)} a share (half FY28E + half FY29E) = ₹${r1(pb.value)}, to the nearest ₹5`, V.tp],
      ['P/B, restated median (flagged)', `2.35x: own median restated for the 2024 share sale and 2025 hotel listing, same sector factor`, dil],
      ['NAV at 1.0x (cross-check)', 'As at initiation; rolled to 30-Sep inputs (project cash flows, pipeline, net debt) it moves about ₹1', nav.value],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, pe.value],
    ],
    text: `We keep the method and the multiple: 3.05x Sep-28E book, from Brigade's own median one-year-forward P/B since Apr-2021 (3.10x) and the realty peers' five-year move (−0.9%), the rule-based form of the street's NAV method. A month on, only the forecasts change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 30-Oct-2026 close of ₹${px.toFixed(2)}. The results came after the 29-Oct close (₹${PREV_CLOSE.toFixed(2)}); the stock fell ${r1(Math.abs(px / PREV_CLOSE - 1) * 100)}% on 30-Oct and is ${r1(Math.abs(px / prev.price - 1) * 100)}% below the initiation price.`,
    scen: [['Bear', SC.bear.tp, '2.5x book: approvals slip, pre-sales ~₹7,500 cr, homes growth −8 pts, margin −3 pts'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '3.55x book: launches on time, ₹9,000 cr met, homes growth +5 pts, margin +2 pts']],
  },
  risks: [
    'Launch slippage: H2 needs ₹6,112 cr of pre-sales against ₹4,271 cr in H2FY26; one of the two Bengaluru townships may slip into Q4 and one Chennai project into FY28 (MD).',
    'Handover timing: FY27E homes revenue needs ~₹2,500 cr in H2 and depends on completion certificates; a slip moves profit more than value.',
    'Leverage: net debt rose ₹547 cr (Brigade share) in one quarter; ₹2,348 cr is still owed for land and ₹3,352 cr is to be spent on offices; management expects net debt/equity of 0.4-0.5x by March 2027.',
    'Demand: the RBI raised the repo rate by 25 bp; IT job losses in Bengaluru were raised on the call; ₹4 cr homes at Brigade Barcelona are selling more slowly than Brigade Gateway did.',
    'Upside: launches at ₹1-2 cr tickets in Bengaluru and Chennai sell fast at launch (MD); leasing of WTC Bengaluru and Twin Towers (0.74 mn sq ft) would lift rent.',
  ],
  estimates,
  keyFinNote: 'PAT and EPS are profit for Brigade\'s owners, after minorities; EPS on the share count after the June-2026 1:3 bonus. Homes revenue is booked at handover, three to four years after the sale.',
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results press release and Q2 & H1 FY27 investor presentation (BSE/NSE, filed after the close; results declared 20:40 IST), the earnings call held on the afternoon of 30-Oct-2026 (audio filed with the exchanges that day; the transcript filed later is cited for wording only), PTI\'s results report (30-Oct-2026 09:46 IST), Prabhudas Lilladher\'s 28-Sep-2026 pre-sales preview and the 30-Oct NSE close (Screener.in daily series). No pre-results consensus for revenue or profit was found. Segment figures are management\'s (other income included, corporate costs allocated); the segment note of the results filing was not read.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BRIGADE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PBT ${Math.round(est.pbt)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} pre-sales ${Math.round(est.ps)} vs act ${act.rev}/${act.ebitda}/${act.pbt}/${act.pat}/${act.ps}; dil ${dil}; P/B now ${pbNow.toFixed(2)}`);
