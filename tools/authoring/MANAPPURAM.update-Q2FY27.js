// Manappuram Finance Q2FY27 results update (dated 13-Nov-2026: board meeting and results on Thursday 12-Nov-2026,
// earnings call the same evening; Friday 13-Nov-2026 is the next trading day).
// Writes data/raw/MANAPPURAM/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/MANAPPURAM.json; the old (initiation) figures from the frozen initiation model
// public/frozen/MANAPPURAM.json and history.json events[0].
// Usage: node src/model.js MANAPPURAM && node tools/authoring/MANAPPURAM.update-Q2FY27.js && node src/model.js MANAPPURAM
// Do NOT run tools/authoring/MANAPPURAM.js after this: it has no as-of guard and would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'MANAPPURAM';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  ppt: { t: 'Manappuram Finance investor presentation Q2 FY2027, 12-Nov-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7bed8067-a6d7-444e-a753-8c72b85b69b5.pdf' },
  call: { t: 'Manappuram Finance Q2 FY27 earnings call, 12-Nov-2026 (hosted by Motilal Oswal; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=cd833b5c-3f46-4e7d-b24d-f10174e40ca4.pdf' },
  mosl: { t: 'Motilal Oswal, Manappuram Finance 2QFY27 results update (Neutral, ₹360), 13-Nov-2026, as summarised by DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/manappuram-finance-ltd/46173' },
  news: { t: 'Aliceblue News Desk, "Manappuram Finance Q2 FY27 results: shares fall 4% despite PAT surge; CLSA upgrades to Outperform" (13-Nov-2026)', url: 'https://aliceblueonline.com/news/manappuram-finance-q2-fy27-results-shares-fall-4-despite-pat-surge-clsa-upgrades-to-outperform' },
  scr: { t: 'Screener.in (consolidated quarterly results; closing price series)', url: 'https://www.screener.in/company/MANAPPURAM/consolidated/' },
};

// Consolidated quarterly P&L on the engine's (Screener) basis, ₹ cr. Revenue = interest income (no fee split in
// the model); opex = Screener expenses − impairment + depreciation (Screener's expenses include impairment).
// Impairment from the presentation (ARC losses reclassified into it retrospectively). AUM: presentation p7-9.
const q2fy26 = { aum: 45789, aumPrev: 44304, ii: 2273, int: 876, exp: 1018, prov: 408, dep: 79, oi: 2, pbt: 302, pat: 217, eps: 2.60 };
const q1 = { aum: 69635, aumPrev: 63798, ii: 3034, int: 1274, exp: 906, prov: 244, dep: 78, oi: 6, pbt: 782, pat: 585, eps: 6.22 };
const act = { aum: 73303, aumPrev: 69635, ii: 3362, int: 1380, exp: 982, prov: 307, dep: 72, oi: 10, pbt: 938, pat: 701, eps: 7.46 };
for (const o of [q2fy26, q1, act]) {
  o.avg = (o.aum + o.aumPrev) / 2; o.opex = o.exp - o.prov + o.dep;
  o.nii = o.ii - o.int; o.ppop = o.nii - o.opex;
}

// GAM's implied Q2 estimate (initiation, frozen model): AUM compounds evenly from the Q1 actual to the FY27E
// ₹77,196 cr. Each P&L line = (FY27E total − Q1 actual) spread over Q2-Q4 in proportion to average AUM.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: aumQ[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.nii = est.ii - est.int; est.ppop = est.nii - est.opex; est.pbt = est.ppop - est.prov + est.oi;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat * (1 - 0.1 / 100) / F0.sharesOut[0];
// Street: Motilal Oswal's own Q2 estimates, implied by the variances it reported (PAT ~6%, NII ~8%, PPOP ~14% above;
// credit cost ₹2.9 bn vs its ₹2.0 bn on its own basis). No published poll figure was found.
const cons = { pat: 701 / 1.06, nii: 1976 / 1.08, ppop: 1245 / 1.14 };
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Loan AUM, consolidated (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: cons.nii, y: q2fy26.nii, q: q1.nii, f: 'n0', note: 'Consensus = Motilal Oswal estimate (implied)' },
    { k: 'Yield on avg. AUM, annualised (%)', a: ann(act, 'ii'), e: ann(est, 'ii'), c: null, y: ann(q2fy26, 'ii'), q: ann(q1, 'ii'), f: 'n2', bp: true },
    { k: 'NII / avg. AUM, annualised (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: ann(q2fy26, 'nii'), q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Operating expenses incl. dep. (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: cons.ppop, y: q2fy26.ppop, q: q1.ppop, f: 'n0', note: 'Consensus = Motilal Oswal estimate (implied, its basis)' },
    { k: 'Impairment (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Consensus = Motilal Oswal estimate (implied)' },
    { k: 'EPS, consolidated (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'PAT, standalone (₹ cr)', a: 665, e: null, c: null, y: 376, q: 552, f: 'n0' },
    { k: 'Gross NPA, standalone (%)', a: 1.79, e: null, c: null, y: null, q: 1.56, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: consolidated AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+21%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, minorities 0.1%, ${r1(F0.sharesOut[0])} cr shares. Lines on Screener's consolidated basis (revenue includes fees; opex includes depreciation; impairment includes ₹14 cr of ARC losses reclassified from revenue). Consensus = Motilal Oswal's own estimates implied by the variances in its 13-Nov note (PAT ~6%, NII ~8%, PPOP ~14% above); a results-day report says PAT beat the market estimate by ~3% without naming the source. Higher is worse for finance cost, opex, impairment, credit cost and GNPA: read their tags inversely. Q2FY26 EPS on the pre-Bain share count.`,
  src: [SRC.ppt, SRC.scr, SRC.mosl, SRC.news],
};

// The page labels the two tables "Industry vertical" and "Geography" and the columns "QoQ CC" / "YoY CC":
// here they are loan AUM by book and gold-loan metrics, growth QoQ and YoY in %. [Q1FY27, Q2FY27, Q2FY26] (ppt p8-9).
const books = [['Gold loans, consolidated', 57006, 60640, 31505], ['Asirvad microfinance', 4827, 5396, 4848], ['MSME and others (standalone)', 3432, 3361, 3159], ['Vehicle & equipment finance', 2562, 2169, 4057], ['Home finance (Mahofin, ex-gold)', 1839, 1780, 1900], ['Group AUM (net of intra-group)', q1.aum, act.aum, q2fy26.aum]];
const gold = [['Gold held, consolidated (t)', 67, 70, 57, 't'], ['Gold customers (lakh)', 29, 30, 26, 'l'], ['Gold branches', 4054, 4113, 4044, 'n'], ['Gold AUM per branch (₹ cr)', 14, 15, 8, 'c']];
const gr = ([k, a, b, c, u]) => [`${k}: ${u === 't' ? b + ' t' : u === 'l' ? b + ' lakh' : u === 'n' ? n0(b) : u === 'c' ? '₹' + b + ' cr' : '₹' + n0(b) + ' cr'}`, r1((b / a - 1) * 100), c ? r1((b / c - 1) * 100) : null];
const ops = {
  verticals: books.map(gr),
  geos: gold.map(gr),
  kpis: [
    ['Gold share of consolidated AUM (%)', '83', '82', 'Q2FY26 69%; standalone 91%'],
    ['Yield on avg. AUM, consolidated (% ann.)', ann(act, 'ii').toFixed(1), ann(q1, 'ii').toFixed(1), 'Gold yield ~18% (Q1 17.7%, MOSL); guide 17.5-18.5%'],
    ['Cost of borrowing, consolidated (%)', '8.9', '8.9', 'CFO: exit FY27 "towards the 9% handle" (+25-30 bp)'],
    ['Opex / AUM, consolidated (%)', '4.22', '4.57', 'Opex ₹760 cr, +0.1% QoQ; standalone 3.44%'],
    ['Credit cost, consolidated (% avg. AUM, ann.)', ann(act, 'prov').toFixed(2), ann(q1, 'prov').toFixed(2), 'Of which ~70-80 bp management overlays (CFO)'],
    ['Gold Stage 2 (% of gold AUM)', '~5', '~0.5', 'Short-tenor / EMI products launched under the April-2026 rules'],
    ['GNPA / NNPA, standalone (%)', '1.79 / 1.24', '1.56 / n.a.', 'Gold GNPA 1.04%; PCR 31.3%; auctions ₹100 cr (Q1 ₹13 cr)'],
    ['LTV, standalone gold (%)', '64.5', '65.6', 'Gold price ₹13,526/g in Q2'],
    ['Asirvad (MFI + gold)', 'PAT ₹32 cr', 'PAT ₹21 cr', 'AUM ₹7,919 cr (+10% QoQ); GNPA 4.6%, NNPA 1.1%; new book 79% of MFI'],
    ['Vehicle finance', 'GNPA 16.9%', 'GNPA 13.4%', 'AUM −15% QoQ; disbursals paused'],
    ['ROA / ROE, consolidated (%)', '3.9 / 16.5', '3.5 / 14.3', 'CRAR 22.4% standalone; BVPS ₹184.1; interim dividend ₹1'],
  ],
  src: [SRC.ppt, SRC.call, SRC.mosl],
};

const quotes = [
  ['V.P. Nandakumar, Chairman & MD', 'We are expecting a growth of nearly 25%-30% AUM to the current year. We have been telling about 25%-30%. We are expecting a growth of some 30% to the current year.', 'call'],
  ['V.P. Nandakumar, Chairman & MD', 'The opex to AUM will come down even in spite of opening 500 branches. The employee cost to AUM will come down.', 'call'],
  ['Buvanesh Tharashankar, Group CFO', 'It is largely behavioral ... these products are something that the customers have never experienced before ... I would say, it is a phenomenon which I think should normalize in probably in the next couple of quarters.', 'call'],
  ['Buvanesh Tharashankar, Group CFO', 'In terms of the overlay, I would say ... about 70 to 80 basis points would be the overlay.', 'call'],
  ['Buvanesh Tharashankar, Group CFO', 'From an overall Q4 exit, you could probably expect my cost of borrowing to go up more towards the 9% handle.', 'call'],
  ['V.P. Nandakumar, Chairman & MD', 'The gross yield on the EMI and the bullet payment combined will remain somewhere around 17.5%-18.5%.', 'call'],
  ['V.P. Nandakumar, Chairman & MD', 'We told ROA to be somewhere between 3.5% to 4% and ROE between 15% to 18%. We stick to that.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Loan AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'Impairment (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on AUM (%)', F0.yieldOnAum, F.yieldOnAum],
    ['Cost of funds (%)', F0.costOfFunds, F.costOfFunds],
    ['Opex (% avg. AUM)', F0.opexPct, F.opexPct],
    ['Credit cost (% avg. AUM)', F0.creditCost, F.creditCost],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100);
const chgPat = F.patAttrib.map((v, i) => (v / F0.patAttrib[i] - 1) * 100);
const v = (a, e) => (a / e - 1) * 100;
const h1pat = q1.pat + act.pat;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin-led beat, but gold Stage 2 jumps tenfold; FY27E up 14%, book barely moves: SELL, target ₹260',
  verdict: `Beat: consolidated PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(v(act.pat, est.pat))}) on faster gold growth, a higher yield and flat opex, despite impairment of ₹${n0(act.prov)} cr (1.7% of AUM with overlays) and gold Stage 2 up from ~0.5% to ~5%. We raise FY27E EPS ${sp(chgEps[0])}, FY28-29E ${sp(chgEps[1])} / ${sp(chgEps[2])}, as higher funding cost and credit cost absorb the growth. Sep-28E book rises only ~1%, so the target stays ₹${n0(V.tp)} on the unchanged 1.15x; at ₹${n0(M.price.last)}, ${r1(upside)}%: SELL retained.`,
  takeaways: [
    `Growth: consolidated AUM ₹${n0(act.aum)} cr, +${r1(v(act.aum, q2fy26.aum))}% YoY and +${r1(v(act.aum, q1.aum))}% QoQ (our path ${r1((g - 1) * 100)}%); gold AUM ₹60,640 cr (+6.4% QoQ, 83% of the book), tonnage +3.5% QoQ, 3.15 lakh new gold customers. Management now expects "some 30%" gold-loan growth in FY27, the top of its 25-30% range.`,
    `Earnings: revenue ${sp(v(act.ii, est.ii))} and NII ₹${n0(act.nii)} cr ${sp(v(act.nii, est.nii))} vs our path (yield ${ann(act, 'ii').toFixed(1)}% annualised, Q1 ${ann(q1, 'ii').toFixed(1)}%); opex flat QoQ at 4.2% of AUM, so PPOP ₹${n0(act.ppop)} cr was ${sp(v(act.ppop, est.ppop))} above our path and ~14% above Motilal Oswal's estimate. PAT ₹${n0(act.pat)} cr (+${r1(v(act.pat, q1.pat))}% QoQ); H1 ₹${n0(h1pat)} cr is ${Math.round(h1pat / F0.patAttrib[0] * 100)}% of our old FY27E.`,
    'Asset quality is the catch: gold Stage 2 rose to ~5% of gold AUM from ~0.5% in Q1 as borrowers miss dues on the new short-tenor and EMI products; standalone GNPA 1.79% (1.56%), auctions ₹100 cr (Q1 ₹13 cr), vehicle GNPA 16.9%. Impairment ₹307 cr includes 70-80 bp of overlays. Asirvad earned ₹32 cr with GNPA 4.6%.',
    `What changed: FY27E AUM growth 24% (was 21%), yield and opex better, credit cost 1.5% / 1.2% / 1.1% (was 1.1% / 1.0% / 1.0%), cost of funds up 15-25 bp as the CFO guides to ~9%. PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E. The stock is 2.5% below our 30-Sep price; target unchanged at ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'Our initiation SELL rested on three things: the FY27 rebound is real but priced in, gold yields would fade with competition, and credit cost would not fall to Muthoot-like levels while the non-gold books and the new RBI products settle. Q2 strengthened the first point and challenged the second: yield rose to 18.8% annualised instead of fading, and management is holding pricing at 17.5-18.5% even as banks and new NBFCs push in. The third point is now visible in the numbers, with gold Stage 2 up tenfold in a quarter and credit cost at 1.7% of AUM.',
    'We read the Stage 2 jump as mostly behavioural (LTV 64.5%, gold GNPA only 1.04%, write-offs small) but not free: management cannot yet say where it settles, auctions rose eightfold, and the overlays (70-80 bp) are a choice that can recur. We model H2 credit cost at ~1.35% of AUM and 1.2% / 1.1% in FY28-29E. Operating leverage is the positive surprise: opex was flat QoQ while AUM grew 5%, and management says opex/AUM falls even with ~400 branches still to open in H2.',
    `Net, FY27E PAT rises to ₹${n0(F.patAttrib[0])} cr (ROE ${r1(F.roe[0])}%), but FY28E only ${sp(chgPat[1])}: we take the yield down ~50 bp in FY28E (management: ~17% "in three years") while funding costs rise to ~9% and the Bain warrants (₹1,644 cr, 9.29 cr shares) dilute EPS. ROE settles at ~${Math.round(F.roe[2])}% in FY29E, below the 15-18% management targets. The new MD & CEO (Ashish Singh) is still due on 1-Jan-2027 and the CTO has resigned (call); execution of the 500-branch plan (~100 opened in H1) is the near-term test.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 16 − g 8) ÷ (Ke ${r1(V.ke)} − g 8)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 16%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (bull 1.45x, bear 0.95x), Manappuram's own median forward P/B since 2021 adjusted for the Bain issue and the lender peers' de-rating. One strong quarter does not change that history, and our FY28-29E ROE (${r1(F.roe[1])}% / ${r1(F.roe[2])}%) is only just above the ${r1(V.ke)}% cost of equity. Sep-28E book ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}). Target ₹${n0(V.tp)} (unchanged), ${r1(upside)}% against the 13-Nov-2026 close of ₹${n0(M.price.last)}; implied ~${r1(V.tp / pe.metric)}x Sep-28E EPS. The street is far higher: Motilal Oswal ₹360 (Neutral, 1.5x Sep-28E book) and CLSA ₹370 (upgraded to Outperform) after the results. The gap is the multiple: at 1.5x we would get ~₹${n0(pb.metric * 1.5)}.`,
    scen: [['Bear', SC.bear.tp, '0.95x: gold falls ~20%, AUM +9/4/2%, rate war (yield −60 bp), Stage 2 rolls into auctions: credit cost +50 bp, ROE 12%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '1.45x: gold up another ~10%, AUM +5 pp a year, Stage 2 normalises by Q4, long-run ROE 19%']],
  },
  risks: [
    'Upside risk to our SELL: Stage 2 self-cures within two quarters, overlays stop and credit cost falls toward 1%; ROE then holds at 16-17% and the stock re-rates toward the street\'s 1.5x book (~₹350).',
    'Asset quality: gold Stage 2 (~5%) rolls into Stage 3 and auctions in a softer gold price; vehicle (GNPA 16.9%) and MSME (6.4%) books keep leaking.',
    'Gold price: AUM and collateral cover move with gold; prices were already below the March-quarter peak in Q2.',
    'Competition and funding: banks and new NBFCs are pricing aggressively; funding cost is guided up 25-30 bp by Q4 (BB- international rating, 19% of funding in ECB/USD bonds).',
    'Management and governance: leadership still in transition (new MD & CEO from 1-Jan-2027, CTO resigned); Bain\'s warrant conversion (₹1,644 cr by ~Sep-2027).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results and investor presentation, the earnings call held on 12-Nov-2026 (revised transcript filed later with BSE/NSE; quotes as transcribed), results-day news (Aliceblue, 13-Nov), Motilal Oswal\'s 13-Nov results note as summarised by DSIJ, and the 13-Nov-2026 close of ₹308 (Screener.in price series). Consolidated quarterly lines follow Screener; the presentation shows slightly different other income and opex (₹760 cr). The Key financials table shows PAT before minorities; our attributable EPS is in Change in Estimates.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; NII ${Math.round(est.nii)} vs ${act.nii}; PPOP ${Math.round(est.ppop)} vs ${act.ppop}; prov ${Math.round(est.prov)} vs ${act.prov}; AUM ${Math.round(est.aum)}`);
