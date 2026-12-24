// IIFL Finance Q2FY27 results update (dated 16-Oct-2026: board meeting, results and earnings call on Thursday
// 15-Oct-2026; Friday 16-Oct-2026 is the next trading day).
// Writes data/raw/IIFL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/IIFL.json; the old (initiation) figures from the frozen initiation model
// public/frozen/IIFL.json and history.json events[0].
// Usage: node src/model.js IIFL && node tools/authoring/IIFL.update-Q2FY27.js && node src/model.js IIFL
// Do NOT run tools/authoring/IIFL.js after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'IIFL';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  pr: { t: 'IIFL Finance press release and investor presentation, Q2FY27 / H1FY27, 15-Oct-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4bfed348-380e-4901-a37c-ec0eb0221e8c.pdf' },
  call: { t: 'IIFL Finance Q2FY27 earnings call, 15-Oct-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=28303edf-8ba0-48e6-89b8-9294d83da25a.pdf' },
  scr: { t: 'Screener.in (consolidated quarterly results; closing price series)', url: 'https://www.screener.in/company/IIFL/consolidated/' },
};

// Consolidated quarterly P&L on the engine's (Screener) basis, ₹ cr. Interest income from the presentation (p7);
// fee/other revenue = Screener revenue − interest income (off-book income, fees, other); opex = Screener expenses −
// impairment + depreciation (Q1 includes a ₹30 cr fair-value loss). PAT = attributable (post-NCI). AUM: ppt p9.
const q2fy26 = { aum: 90122, aumPrev: 83889, ii: 2447, rev: 3305, int: 1382, exp: 1323, prov: 500, dep: 47, oi: 4, pbt: 557, patPre: 418, pat: 376, eps: 8.86 };
const q1 = { aum: 115523, aumPrev: 108180, ii: 3030, rev: 3919, int: 1719, exp: 1211, prov: 294, dep: 63, oi: 3, pbt: 929, patPre: 713, pat: 675, eps: 15.87 };
const act = { aum: 124268, aumPrev: 115523, ii: 3390, rev: 4246, int: 1909, exp: 1203, prov: 281, dep: 63, oi: 2, pbt: 1074, patPre: 805, pat: 766, eps: 17.96 };
for (const o of [q2fy26, q1, act]) {
  o.avg = (o.aum + o.aumPrev) / 2; o.fee = o.rev - o.ii; o.opex = o.exp - o.prov + o.dep;
  o.nii = o.ii - o.int; o.ppop = o.nii + o.fee - o.opex;
}

// GAM's implied Q2 estimate (initiation, frozen model): AUM compounds evenly from the Q1 actual to the FY27E
// ₹1,31,980 cr. Each P&L line = (FY27E total − Q1 actual) spread over Q2-Q4 in proportion to average AUM.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: aumQ[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.fee = (F0.feeIncome[0] - q1.fee) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.nii = est.ii - est.int; est.ppop = est.nii + est.fee - est.opex; est.pbt = est.ppop - est.prov + est.oi;
est.patPre = est.pbt * (1 - F0.taxRate[0] / 100); est.pat = est.patPre * (1 - 6 / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Loan AUM, consolidated (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'Off-book, fee & other income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'NII / avg. AUM, annualised (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: ann(q2fy26, 'nii'), q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Operating expenses incl. dep. (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Impairment (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross NPA, consolidated (%)', a: 1.48, e: null, c: null, y: 2.14, q: 1.55, f: 'n2', bp: true },
    { k: 'Net NPA, consolidated (%)', a: 0.87, e: null, c: null, y: 1.02, q: 0.82, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: consolidated AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+22%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, minorities 6%, ${r1(F0.sharesOut[0])} cr shares. Lines on Screener's consolidated basis: off-book, fee & other income = revenue less interest income; opex includes depreciation (Q1 also a ₹30 cr fair-value loss). PAT before minorities ₹805 cr (Q1 ₹713 cr). No published consensus was collected (gap). Higher is worse for finance cost, opex, impairment, credit cost and NPAs: read their tags inversely.`,
  src: [SRC.pr, SRC.scr],
};

// The page labels the two tables "Industry vertical" and "Geography" and the columns "QoQ CC" / "YoY CC":
// here loan AUM by product and entity metrics, growth QoQ and YoY in %. [Q1FY27, Q2FY27, Q2FY26] (ppt p9 and entity pages).
// Entity Q1 AUM is backed out from the reported QoQ growth (standalone +11%, HFC +4%, Samasta stable; CFO on the call).
const books = [['Gold loans', 58406, 65729, 34577], ['Home loans', 33030, 33789, 32034], ['MSME loans (secured + supply chain)', 10808, 11948, 9540], ['Microfinance', 9473, 9489, 8362], ['Discontinued (PL, unsecured BL)', 2507, 2008, 4054], ['Consolidated AUM', q1.aum, act.aum, q2fy26.aum]];
const ent = [['IIFL Finance standalone AUM', 63407, 70382, null, 'c'], ['IIFL Home Finance AUM', 41413, 43070, null, 'c'], ['IIFL Samasta AUM', 10816, 10816, null, 'c'], ['Gold held (t)', 64, 69, null, 't'], ['Off-book AUM (assigned + co-lent)', null, 42796, null, 'c']];
const gr = ([k, a, b, c, u]) => [`${k}: ${u === 't' ? b + ' t' : '₹' + n0(b) + ' cr'}`, a ? r1((b / a - 1) * 100) : null, c ? r1((b / c - 1) * 100) : null];
const ops = {
  verticals: books.map(gr),
  geos: ent.map(gr),
  kpis: [
    ['Gold share of consolidated AUM (%)', '53', '51', 'Q2FY26 38%; standalone ~93% gold'],
    ['Portfolio yield / cost of borrowing (%)', '16.50 / 9.08', '16.53 / 9.05', 'Spread 7.42% (−6 bp); gold yield 18.72% (+15 bp)'],
    ['Opex / avg. AUM (%)', '3.3', '3.4', 'Peak 4.0%; AI productivity ~30% in deployed processes'],
    ['Credit cost, % avg. AUM (ann.)', ann(act, 'prov').toFixed(2), ann(q1, 'prov').toFixed(2), 'Impairment ₹281 cr, −5% QoQ'],
    ['GNPA / NNPA, consolidated (%)', '1.48 / 0.87', '1.55 / 0.82', 'PCR 91% (incl. ECL); 90+ dpd 1.5%, 1-90 dpd 9%'],
    ['Gold GNPA (%)', '0.90', '0.61', 'Gold 1-30 dpd 7.1%; MD: gold prices fell late in the quarter'],
    ['Standalone PAT / CRAR', '₹549 cr / 17.0%', '~₹469 cr / 17.1%', 'Net gearing 4.7x; equity raise "hopefully this quarter"'],
    ['IIFL Home Finance', 'PAT ₹189 cr', 'PAT ~₹189 cr', 'GNPA 1.38%; disbursals ₹3,498 cr (+10% QoQ)'],
    ['IIFL Samasta', 'PAT ₹69 cr', 'PAT ~₹61 cr', 'GNPA 2.82% (−46 bp), NNPA 0.86%'],
    ['ROA / ROE, consolidated (% ann.)', '3.2 / 20.8', '3.1 / 19.5', 'BVPS ₹351.5 (+5% QoQ); consolidated CRAR 23.5%'],
    ['Liquidity (₹ cr)', '13,805', 'n.a.', 'Record high; US$800 mn of bonds raised in H1; Fitch upgrade to BB-'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['Nirmal Jain, Founder & MD', 'We are committed to raise equity capital at the earliest opportunity. Hopefully, this quarter, we should be able to close something.', 'call'],
  ['Nirmal Jain, Founder & MD', 'So you know our market cap. So dilution will be anywhere from 10% to 20%.', 'call'],
  ['Nirmal Jain, Founder & MD', 'There\'s no change in guidance as such. But I think, hopefully, we are on track to meet and exceed the guidance. So the guidance there is like 25% AUM growth and similar profit growth ... and ROE is 20%.', 'call'],
  ['Nirmal Jain, Founder & MD', 'Off-book income will continue to decline or will not grow at the same pace ... upfronted income reduces, but the interest income maintains net interest income.', 'call'],
  ['Nirmal Jain, Founder & MD', 'So the NPAs can spike if there\'s a sudden fall in gold prices. But ultimate losses will be still negligible.', 'call'],
  ['Nirmal Jain, Founder & MD', 'If the gold prices remain stable ... even if they remain plus/minus 10% and environment economy remains what it is, then we should be able to maintain our growth momentum.', 'call'],
  ['Vikas Jain, CFO', 'We remain conscious on the significant portion of recent growth has come from the gold loans. Capital adequacy, liquidity, portfolio concentration and risk control, therefore, remains an important area of focus.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Loan AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    // rows[4] must be EPS: the page's sidebar reads it
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Off-book, fee & other income (₹ cr)', old: F0.feeIncome, neu: F.feeIncome, f: 'n0' },
    { k: 'Impairment (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on AUM (%)', F0.yieldOnAum, F.yieldOnAum],
    ['Off-book & fee income (% avg. AUM)', F0.feePct, F.feePct],
    ['Cost of funds (%)', F0.costOfFunds, F.costOfFunds],
    ['Opex (% avg. AUM)', F0.opexPct, F.opexPct],
    ['Credit cost (% avg. AUM)', F0.creditCost, F.creditCost],
    ['Shares outstanding (cr)', F0.sharesOut, F.sharesOut],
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
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Gold-led beat, ROE above 20%; equity raise now in our base: profit up, EPS down, target ₹${n0(V.tp)}, HOLD`,
  verdict: `Beat: attributable PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(v(act.pat, est.pat))}) on faster gold growth (AUM +${r1(v(act.aum, q1.aum))}% QoQ), a higher yield, flat opex and lower provisions. We raise FY27-29E profit ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])}, but now build in the ~15% equity dilution management says is coming, so EPS moves ${sp(chgEps[0])} / ${sp(chgEps[1])} / ${sp(chgEps[2])} while Sep-28E book rises. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on the unchanged ${pb.mult}x; at ₹${n0(M.price.last)}, ${r1(upside)}% upside: HOLD retained.`,
  takeaways: [
    `Growth: AUM ₹${n0(act.aum)} cr, +${r1(v(act.aum, q2fy26.aum))}% YoY and +${r1(v(act.aum, q1.aum))}% QoQ (our path ${r1((g - 1) * 100)}%). Gold +12.5% QoQ to ₹65,729 cr (53% of AUM; tonnage 64 t to 69 t), MSME +11%, home +2%, microfinance flat. Management reiterated ~25% FY27 AUM growth and expects to "meet and exceed" it.`,
    `Earnings: NII ₹${n0(act.nii)} cr ${sp(v(act.nii, est.nii))} vs our path (interest income ${ann(act, 'ii').toFixed(1)}% of average AUM, Q1 ${ann(q1, 'ii').toFixed(1)}%), partly offset by off-book income (−7% QoQ) as co-lending replaces upfront assignment gains. Opex 3.3% of AUM; impairment ₹${n0(act.prov)} cr (${ann(act, 'prov').toFixed(2)}% annualised). PAT ₹${n0(act.pat)} cr after minorities (₹805 cr before), ${sp(v(act.pat, est.pat))} vs our path; H1 ₹${n0(h1pat)} cr is ${Math.round(h1pat / F0.patAttrib[0] * 100)}% of our old FY27E. ROE 20.8% annualised.`,
    'Asset quality held overall (GNPA 1.48%, −7 bp; NNPA 0.87%, +5 bp; PCR 91%), but gold is the watch item: gold GNPA rose to 0.90% (0.61%) and 1-30 dpd to 7.1% as gold prices dipped late in the quarter. Standalone CRAR is 17.0% with net gearing of 4.7x: the parent needs capital to keep growing gold.',
    `What changed: the MD is "committed" to an equity raise "hopefully this quarter" with "10% to 20%" dilution; we now assume ₹3,600 cr for 6.3 cr shares in FY27E (was a sensitivity). With growth, yield, opex and credit cost all better, attributable profit rises ${sp(chgPat[0])} in FY27E, but EPS falls ${sp(chgEps[1])} in FY28E on the larger share count. Sep-28E book ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}).`,
  ],
  results, ops, quotes,
  view: [
    'Our initiation HOLD rested on a good franchise recovering from the 2024 gold-loan embargo, with two limits: parent capital (standalone CRAR ~17%) and the fading of off-book upfront income. Q2 confirmed the recovery and both limits. Gold grew 12.5% in a quarter and yields rose despite new competition; ROE reached 20.8%. But off-book income fell 7% while off-book AUM grew, and management now says plainly that the parent will raise equity this quarter.',
    'We treat the raise as base case: the MD gave intent, timing and a dilution range on the call, so leaving it out would overstate per-share earnings. At ~₹570 a share the raise is at ~1.6x current book and ~1.3x our Sep-27E book, at or above our 1.25x target multiple, so it adds to book per share even as it lowers EPS and ROE (FY28E ROE ~16% vs 19% before). Size and price are our assumptions; a raise at a lower price or a larger size would cut the target.',
    `Estimates: FY27E AUM growth 26% (was 22%), interest yield 11.2% of AUM (was 10.8%), off-book and fee income 2.85% (was 3.25%) and lower after (co-lending, IRDAI's draft cap on insurance commissions from FY28), cost of funds +15 bp (record liquidity of ₹13,805 cr carries a cost), opex −10 bp and credit cost 1.0% (was 1.1%). FY27E attributable PAT ₹${n0(F.patAttrib[0])} cr (+${r1(chgPat[0])}%); EPS ₹${r1(F.eps[0])}, ₹${r1(F.eps[1])}, ₹${r1(F.eps[2])} for FY27-29E on 48.8 cr shares. The main risk to these numbers is the gold price: tonnage growth and stable LTVs protect losses, but not growth.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 16 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 16%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E attributable book (bull 1.5x, bear 1.0x), IIFL's own median forward P/B since 2021 adjusted for the listed lenders' de-rating. One strong quarter does not change that history, and with the raise our FY28-29E ROE (${r1(F.roe[1])}% / ${r1(F.roe[2])}%) is only ~2.5 pp above the ${r1(V.ke)}% cost of equity. Sep-28E book ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}): +${r1(v(pb.metric, pb0.metric))}%, mostly the raise at above-book pricing. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% against the 16-Oct-2026 close of ₹${n0(M.price.last)}; implied ~${r1(V.tp / pe.metric)}x Sep-28E EPS. No post-results broker targets were collected (gap).`,
    scen: [['Bear', SC.bear.tp, '1.0x: gold price falls 10-15%, gold NPAs spike and growth slows to the low teens, yields compress 30 bp, credit cost back to ~1.6%, the raise is priced lower; ROE 12%'], ['Base', V.tp, `${pb.mult}x Sep-28E book, ₹3,600 cr raise in FY27E`], ['Bull', SC.bull.tp, '1.5x: gold keeps compounding, the raise lands at a premium and lifts ratings, credit cost toward 0.75%; long-run ROE 19%']],
  },
  risks: [
    'Upside risk to HOLD: the raise is smaller or priced well above our ~₹570, or a Samasta stake sale funds the parent instead; ROE then stays near 20% and the stock re-rates toward 1.5x book (~₹780).',
    'Gold price: a 10-15% fall would lift gold NPAs (MD: "may go up to 1%, 2%, 3%") and slow growth; gold is 53% of AUM and 93% of the standalone book.',
    'Capital and dilution: the size, price and timing of the raise are not fixed; a raise below book or above 20% dilution would cut book per share and the target.',
    'Fee income: off-book income declines as co-lending replaces assignment; IRDAI\'s draft cap on insurance commissions hits HFC and Samasta (~5% of PBT, per management).',
    'Regulation and governance: the 2024 RBI gold-loan embargo shows the cost of process lapses; a ₹475 cr income-tax demand is under appeal.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results, press release and investor presentation, the earnings call held on 15-Oct-2026 (transcript filed later with BSE/NSE; quotes as transcribed), and the 16-Oct-2026 close of ₹615.4 (Screener.in price series). Consolidated quarterly lines follow Screener; the presentation shows opex of ₹984.5 cr and total income of ₹2,339.6 cr on its own basis. No consensus or post-results broker targets were collected. The Key financials table shows PAT before minorities; our attributable EPS is in Change in Estimates.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; NII ${Math.round(est.nii)} vs ${act.nii}; fee ${Math.round(est.fee)} vs ${act.fee}; PPOP ${Math.round(est.ppop)} vs ${act.ppop}; prov ${Math.round(est.prov)} vs ${act.prov}; AUM ${Math.round(est.aum)}`);
