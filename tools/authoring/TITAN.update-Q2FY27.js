// Titan Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results and call).
// Writes data/raw/TITAN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/TITAN.json; old estimates are the initiation's (history.json). Modelled on TCS.update-Q2FY27.js.
// Usage: node src/model.js TITAN && node tools/authoring/TITAN.update-Q2FY27.js && node src/model.js TITAN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TITAN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TITAN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`TITAN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 6-Nov-2026).
const SRC = {
  ppt: { t: 'Titan Q2FY27 earnings presentation, filed with BSE/NSE 5-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4287a766-ee46-4987-a623-d5715303854c.pdf' },
  call: { t: 'Titan Q2FY27 earnings call, 5-Nov-2026 (transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=daa6c172-771a-4af5-b4b3-9813fdf7536a.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit on revenue from operations incl. bullion) and daily closes', url: 'https://www.screener.in/company/TITAN/consolidated/' },
  cons: { t: 'Upstox results preview, 5-Nov-2026 (street range: revenue ₹21,950-22,385 cr, PAT ₹1,380-1,410 cr; midpoints used)', url: 'https://upstox.com/news/market-news/earnings/titan-q2-results-net-profit-likely-to-jump-up-to-26-yo-y-aided-by-strong-growth-in-jewellery-business/article-203020/' },
};

// GAM's implied Q2 estimate = the initiation's stated quarterly path (assumptions._why at 30-Sep-2026):
// India jewellery +25% YoY on Q2FY26 (₹13,532 cr) at an 11.0% underlying EBIT margin (no further customs gains);
// international jewellery = FY27E (₹5,700 cr) less Q1 actual (₹1,310 cr), spread evenly, at 0.7%; watches +16% at 15.5%,
// EyeCare +18% at 8.5%, others +28% at 7.1% on Q2FY26; bullion = FY27E ₹3,500 cr less Q1 ₹749 cr, spread evenly; segment
// other-income adjustment a quarter of FY27E. EBITDA = segment EBIT - corporate cost (¼ of ₹150 cr) + depreciation (₹257 cr)
// - other income (₹150 cr); interest ¼ of ₹1,420 cr; tax 25.8%.
const seg = { jIn: [13532 * 1.25, 0.110], jInt: [(5700 - 1310) / 3, 0.007], w: [1477 * 1.16, 0.155], e: [220 * 1.18, 0.085], o: [557 * 1.28, 0.071] };
const bull = (3500 - 749) / 3, adj = -265 / 4, dep = 257, oi = 150, corp = 150 / 4, int = 1420 / 4;
const segEbit = Object.values(seg).reduce((s, [r, m]) => s + r * m, 0);
const est = { rev: Object.values(seg).reduce((s, [r]) => s + r, 0) + bull + adj };
est.revx = est.rev - bull; est.ebitda = segEbit - corp + dep - oi; est.int = int;
est.pat = (est.ebitda + oi - dep - int) * (1 - 0.258); est.eps = est.pat / sh;
// Actuals (Screener consolidated; presentation for bullion and one-offs). Q2: customs-duty inventory gain ₹536 cr
// (Tanishq ₹490 cr + CaratLane ₹46 cr, in operating profit); ₹671 cr non-operational credit from the cut in the Damas
// tranche-2 liability (in other income, treated as not taxable, as the street's ₹1,722 cr adjusted PAT implies).
// Q1: customs gain ₹407 cr. Underlying PAT removes the customs gain at 25% tax.
const act = { rev: 20614, bull: 226, ebitda: 2983, cg: 536, int: 536, pat: 2393, dm: 671, eps: 26.95 };
const q1 = { rev: 21356, bull: 749, ebitda: 2890, cg: 407, int: 353, pat: 1777, dm: 0, eps: 20.02 };
const ly = { rev: 18725, bull: 2430, ebitda: 1875, cg: 0, int: 277, pat: 1120, dm: 0, eps: 12.62 };
for (const o of [act, q1, ly]) { o.revx = o.rev - o.bull; o.ue = o.ebitda - o.cg; o.apat = o.pat - o.dm; o.upat = o.apat - o.cg * 0.75; }
const mg = (o, k = 'ue') => o[k] / o.revx * 100;
const cons = { rev: (21950 + 22385) / 2, pat: (1380 + 1410) / 2 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue incl. bullion (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue excl. bullion (₹ cr)', a: act.revx, e: est.revx, c: null, y: ly.revx, q: q1.revx, f: 'n0' },
    { k: 'EBITDA, reported (₹ cr)', a: act.ebitda, e: null, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA excl. customs gain (₹ cr)', a: act.ue, e: est.ebitda, c: null, y: ly.ue, q: q1.ue, f: 'n0' },
    { k: 'EBITDA margin excl. gain, ex-bullion (%)', a: mg(act), e: est.ebitda / est.revx * 100, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Finance cost (₹ cr)', a: act.int, e: null, c: null, y: ly.int, q: q1.int, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: null, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT excl. Damas credit (₹ cr)', a: act.apat, e: null, c: cons.pat, y: ly.apat, q: q1.apat, f: 'n0' },
    { k: 'PAT excl. both one-offs (₹ cr)', a: act.upat, e: est.pat, c: null, y: ly.upat, q: q1.upat, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: null, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarter implied by the initiation (India jewellery +25% YoY at 11.0% underlying EBIT, watches +16%, EyeCare +18%, others +28%, bullion ₹${n0(bull)} cr; interest ₹355 cr, tax 25.8%; no customs gains). One-offs: customs-duty inventory gain ₹536 cr in Q2 (₹407 cr in Q1), removed at 25% tax; ₹671 cr non-operational credit from the lower Damas tranche-2 liability (in other income). Consensus = street range midpoints (Upstox preview).`,
  src: [SRC.ppt, SRC.scr, SRC.cons],
};

// Segments: QoQ / YoY change in segment income (Q1 = H1 less Q2, from the presentation). The page labels the columns
// "QoQ CC / YoY CC" (TCS layout); for Titan they are rupee income growth.
const ops = {
  verticals: [['Jewellery, consolidated (income)', r1((17495 / (35748 - 17495) - 1) * 100), 24.1], ['Watches', r1((1881 / (3424 - 1881) - 1) * 100), 27.4], ['EyeCare', r1((281 / (570 - 281) - 1) * 100), 27.7], ['Others (TEAL, Taneira, fragrances, bags)', r1((808 / (1374 - 808) - 1) * 100), 45.1], ['TEAL (engineering)', null, 53.3]],
  geos: [['Jewellery India (TMZ + CaratLane)', r1((16343 / (33286 - 16343) - 1) * 100), 20.8], ['- Tanishq, Mia, Zoya', null, 19.9], ['- CaratLane', null, 31.3], ['Jewellery abroad (Tanishq, Mia, CaratLane)', null, 40.6], ['Watches India', null, 27.2], ['Emerging businesses India', null, 20.8]],
  kpis: [
    ['TMZ EBIT margin, reported / underlying (%)', '14.3 / 11.1', '14.0 / 10.9', 'Underlying excl. ₹490 cr customs gain; 11.7% before a ~60 bp MTM reversal'],
    ['CaratLane EBIT margin, reported / underlying (%)', '9.8 / 6.6', '–', 'Excl. ₹46 cr customs gain; brand and promotional spend'],
    ['Watches EBIT margin (%)', '21.9', '19.1', '+579 bp YoY: premium analog (₹25,000-1 lakh), Titan Edge'],
    ['TEAL EBIT margin (%)', '28.0', '–', 'Income ₹636 cr, +53% YoY'],
    ['Damas core: income / EBIT margin', '₹364 cr / (6.5%)', '₹396 cr (income)', 'Gulf demand soft; 122 stores'],
    ['TMZ buyer growth YoY', 'flat', '+5%', 'Growth from ticket size; coins c.(7%), studded c.+32%, plain gold c.+20%'],
    ['Studded share, India jewellery (%)', '35', '–', 'Q2FY26: 32%'],
    ['Net jewellery stores added (India)', '29 + 13 CaratLane', '–', 'Watches +34, EyeCare nil (27 opened, 27 closed)'],
    ['Bullion / digi-gold sales (₹ cr)', '226', '749', 'Q2FY26: ₹2,430 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Ashok Sonthalia, CFO', 'Normalized margin, once you do adjustment for this, on Titan Jewellery business would be 11.1%.', 'call'],
  ['Ashok Sonthalia, CFO', 'I think we still ... would like to anchor our margin target at around 11%. Growth remains a priority ... We would not, as far as FY27 is concerned, change our stance on margins.', 'call'],
  ['Ashok Sonthalia, CFO', 'Please note that this assessment will happen at the end of every quarter, and depending on the recovery trajectory of the Damas, there could be pluses and minuses on account of this.', 'call'],
  ['Arun Narayan, CEO Jewellery', 'Last quarter was a 47% jump in gold rate versus last year. This quarter may be in a single digit, the way things are going. So that puts a greater responsibility on us to drive buyer growth.', 'call'],
  ['Arun Narayan, CEO Jewellery', 'So a very strong start, a very expected strong ending, but a few days in between that were a little soft.', 'call'],
  ['Ajoy Chawla, MD', 'I believe we should brace ourselves for continuous improvement or increase in competitive intensity.', 'call'],
  ['Watches division', 'In October, we had pretty good growth, better than Q2 ... particularly in the price points of 25,000 to 1 lakh.', 'call'],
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
    ['India jewellery growth (%)', [19, 14, 14], [17, 14, 14]],
    ['India jewellery EBIT margin (%)', [11.5, 10.9, 10.8], [12.1, 10.9, 10.8]],
    ['Watches growth (%)', [16, 14, 13], [21, 14, 13]],
    ['Watches EBIT margin (%)', [15.5, 15.5, 15.5], [17.5, 16.5, 16.5]],
    ['Others EBIT margin (%)', [7.1, 7.5, 8], [13.5, 12.5, 13]],
    ['Finance cost (₹ \'00 cr)', [14.2, 15.2, 16.2], [17.5, 18, 19]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const chg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'TITAN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Non-jewellery shines, jewellery normalises; one-offs flatter the headline. SELL retained',
  verdict: `Underlying in line, headline flattered: PAT ₹${n0(act.pat)} cr includes ₹671 cr from a lower Damas liability and ₹536 cr of customs gains; before both, ₹${n0(act.upat)} cr vs our ₹${n0(est.pat)} cr. We raise FY27E EPS ${chg(0)}% but cut FY28-29E ${Math.abs(chg(1))}% / ${Math.abs(chg(2))}% (higher finance cost, weaker Damas); target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} that is ${Math.round(up)}%: SELL.`,
  takeaways: [
    `Revenue excl. bullion ₹${n0(act.revx)} cr (+${r1((act.revx / ly.revx - 1) * 100)}% YoY), ${r1(Math.abs(act.revx / est.revx - 1) * 100)}% below our path: India jewellery +20.8% (our ~25%) as Navratri moved into Q3 and coin buying fell; TMZ buyers flat, ticket size did the work. Bullion sales fell to ₹226 cr (₹2,430 cr), so reported revenue rose only ${r1((act.rev / ly.rev - 1) * 100)}%, under the street's ₹${n0(cons.rev)} cr.`,
    `Underlying TMZ margin 11.1% (11.7% before MTM) after ₹490 cr of customs gains: management keeps the ~11% anchor for FY27 and expects competition to intensify. CaratLane's underlying margin fell to 6.6% on spending.`,
    'The surprise is outside jewellery: watches +27% at a 21.9% EBIT margin (+579 bp), EyeCare 8.2% (+291 bp), TEAL +53% at 28%. Non-jewellery EBIT rose to ₹608 cr from ₹320 cr.',
    'Red flags: Damas core lost money (-6.5%) and Titan cut the tranche-2 liability by ₹671 cr on weaker CY26-29 prospects; finance cost jumped to ₹536 cr (Q1 ₹353 cr) without explanation. Gold-rate tailwinds fade to single digits in Q3 against a +41-46% base.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation call that the 2025-26 gold-price windfall is temporary. India jewellery grew 20.8% with flat TMZ buyers, against Q1\'s 38%; management itself says gold-rate growth in Q3 "may be in a single digit". The H2 base is +41-46%. We now model India jewellery +17% in FY27E (was +19%): H1 +29%, H2 +9% with the festive shift into Q3.',
    'Margins: the customs-duty gains (₹943 cr in H1) are real profit but one-off, and the CFO links them to "pressure on gold price realisation" in the market. We add the H1 gains to FY27E (India jewellery EBIT 12.1%, was 11.5%) and leave FY28-29E at 10.9% / 10.8%, in line with the ~11% anchor and rising competition.',
    'We raise watches (FY27E +21%, EBIT 17.5% from 15.5%), EyeCare and TEAL, which together add ~₹330 cr to FY27E EBIT. Against this, we cut international jewellery (Damas) and bullion, and lift finance cost to ₹1,750-1,900 cr a year after the jump in Q2. Net: FY27E EPS up, FY28-29E EPS down ~2%. We exclude the ₹671 cr Damas credit from estimates (it can reverse).',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (42x Sep-28E EPS: Titan's median one-year-forward P/E since Apr-2021, cut for the de-rating of listed jewellery and retail peers, set at initiation); five weeks on, only earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% below the 6-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 3.4% on 6-Nov (₹4,835 on 5-Nov) and is up ${Math.round((M.price.last / prev.price - 1) * 100)}% since our initiation (₹${n0(prev.price)}); at ₹${n0(M.price.last)} it trades at ~${Math.round(M.price.last / pe.metric)}x Sep-28E EPS.`,
    scen: [['Bear', SC.bear.tp, '38x: gold falls, buyers stay away, India jewellery margin ~10%, Damas keeps losing'], ['Base', V.tp, '42x Sep-28E'], ['Bull', SC.bull.tp, '59.5x (no de-rating): buyers return on softer gold, studded mix lifts margin to ~11.4%']],
  },
  risks: [
    'Upside: a renewed rise in gold, or softer gold bringing back buyers faster than ticket sizes fall (management\'s case).',
    'Upside: further customs-duty inventory gains in Q3 (not in our numbers) or a cut in the duty that ends the grey-market discount.',
    'Upside: watches, EyeCare and TEAL keep compounding at 25%+ with operating leverage.',
    'Downside: competition (regional chains, discounting by jewellers holding pre-duty inventory) forces Titan below its ~11% margin anchor.',
    'Damas: the tranche-2 liability is revalued every quarter (pluses and minuses); a deeper Gulf slowdown could bring an impairment of the investment.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results, earnings presentation and earnings call, the pre-results street range, and the 6-Nov closing price (Screener.in daily series). Estimates exclude the ₹671 cr Damas liability credit; FY27E includes the ₹943 cr of customs-duty gains booked in H1.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TITAN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs underlying ${Math.round(act.upat)}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}`);
