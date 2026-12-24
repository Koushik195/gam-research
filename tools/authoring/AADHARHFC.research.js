// Aadhar Housing Finance report, part B: cover, story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, franchise and AUM mix, spread and NIM, asset quality, funding, capital, ROA tree, the
// Blackstone ownership question, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in AADHARHFC.ctx.js. As of 30-Sep-2026.
const X = require('./AADHARHFC.ctx');
const { F, V, SG, n0, n1, n2, pc, price, pbMult, bvSep28, PBW, fwdPb, fwdPbNow, trailPb, rating, ST, CONS, Q1, mv, P, BASE, shortName, setPbW, SENS } = X;
const P2 = require('./AADHARHFC.part2'), P3 = require('./AADHARHFC.part3'), P4 = require('./AADHARHFC.part4'), P5 = require('./AADHARHFC.part5'), P6 = require('./AADHARHFC.part6');
const ke = V.ke;
const s12 = SENS.find(s => /12 months/.test(s.k));

const cover = {
  headline: `India's largest affordable-housing lender earns a 16% ROE on a 4% ROA and grows 20% a year; at ${n1(fwdPbNow)}x forward book the price is fair, not cheap, after the sector's de-rating. We initiate at ${rating}.`,
  lead: `Aadhar Housing Finance lends home loans and loans against property of under ₹15 lakh (average ~₹11 lakh) to low-income families, 45% of them self-employed, through 628 branches in small-town India. AUM was ₹${n0(Q1.aum)} cr in Jun-2026 (+${Q1.aumGrowthYoY}%), the spread 5.8%, ROA ${Q1.roa}% and gross NPA ${Q1.gnpa}%. Capital is ample (CRAR ${Q1.crar}%), which caps ROE at ~16%. The street values the stock on **P/B on FY28E book (2.5x)**. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, in line with brokers. The multiple is where we differ: Aadhar's own forward P/B since Nov-2024 has a median of ${PBW.med}x, but listed housing-finance companies now trade ${Math.abs(Math.round(setPbW))}% below their own medians over the same window. **${pbMult}x Sep-28E book of ₹${n1(bvSep28)} gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** The street median is ₹${CONS.medianTp}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A rare lender: wide spread and low losses at the same time', p: `Portfolio yield 13.5% against a 7.7% cost of borrowing; gross NPA 1.0-1.4% for three years and credit cost ~0.25% of AUM, although 63% of the book is to economically weaker and low-income households. ROA of 4.0-4.4% is among the highest of any Indian mortgage lender. The method (field visits, assessed income, ~60% loan-to-value on a family's own home) is slow and hard to copy at scale.` },
    { h: 'Growth is steady, not accelerating', p: `AUM +20-23% a year in FY24-26 (FY26: +19.7%), +18% in Q1FY27 after a change in how disbursements are counted. Management guides ~20% and ₹50,000 cr by FY29; we model {{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}} / {{F.aumGrowth.2|pct}}. Q1 credit cost jumped to ~41bp (seasonal, guided back to 23-25bp). Profit should grow with the book: {{F.patGrowth.0|pct}} in FY27E.` },
    { h: 'Too much capital for the ROE management wants', p: `Equity is ~25% of AUM and CRAR ${Q1.crar}%: ROE was {{fin.roe.7|pct}} in FY26 and we model {{F.roe.0|pct}}-{{F.roe.2|pct}}, against our ${n1(ke)}% cost of equity. Management targets ~17% "a couple of years down the line" but has no plan to return capital. A good business, but one that compounds book at ~17% a year rather than one whose returns are rising.` },
    { h: `Valuation: the sector de-rated; Aadhar less so`, p: `Forward P/B fell from ${PBW.max}x to ${n1(fwdPbNow)}x; trailing ${n1(trailPb)}x. Aadhar's own move against its window median is smaller than the housing-finance set's (${pc(setPbW)}): Aavas, Home First and Aptus fell ~28-34%. Our ${pbMult}x gives {{dcf.tp|inr}}; using only the last 12 months (the Bajaj Housing template) gives ${s12.mult}x and ₹${n0(s12.tp)} (${s12.rating}). Every broker is above us (₹${X.tpLo}-${X.tpHi}).` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on AUM)', 'nim', 'pct'], ['Credit cost (% of AUM)', 'creditCost', 'n2'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): disbursement growth must reach the guided 20%+ for AUM to grow ~20% in FY27; Q1 was +19% on the old counting basis.',
    'Credit cost back toward 23-25bp and gross NPA toward ~1.1% by Mar-2027 (Q1: ~41bp and 1.31%). A second weak quarter would test the low-loss story.',
    'Interest rates: 78% of borrowings and 73% of assets are floating; Aadhar reprices loans through its prime lending rate only after funding costs move.',
    'Ownership: any sale by AXDI LDII SPV 1 (~10%, bought at ₹425 in Feb-2026) or a later Blackstone sell-down would add supply; none was disclosed by 30-Sep-2026.',
    'Capital use: a dividend or buyback would lift ROE toward management\'s ~17%; the CFO said in Jul-2026 there is no such plan.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const AK = X.C.annualKpis.filter(k => k.fy >= 'FY23');
const hfcPb = [...BASE, 'BAJAJHFL', 'AADHARHFC'].map(s => P[s]).sort((a, c) => c.pb - a.pb);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'AUM: ₹13,300 cr to ₹30,571 cr in five years; ~₹52,000 cr by FY29E', unit: 'AUM at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', scale: 0.001, fmt: 'n1' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Home loans are 73% of the book', unit: 'Share of AUM, Jun-2026 (%)', x: SG.lines.map(l => l.name), series: [{ name: 'Share', values: SG.lines.map(l => Math.round(SG.quarterly.at(-1)[l.key] / SG.quarterly.at(-1).total * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p8' },
    ] },
    { pair: [
      { type: 'line', title: 'Net interest margin on AUM has held at 6.7-6.8%', unit: 'NII ÷ average AUM (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 4, max: 8, source: 'Company, Screener.in; GAM estimates' },
      { type: 'column', title: 'Gross NPA ~1.1% at each March, despite a low-income book', unit: 'Gross NPA ÷ AUM (%), March; Jun-26 = Q1FY27', x: [...AK.map(k => k.fy), 'Jun-26'], series: [{ name: 'GNPA', values: [...AK.map(k => k.gnpa), Q1.gnpa], fmt: 'n2' }], labels: 'all', highlight: 'Jun-26', min: 0, max: 1.6, source: 'Q1FY27 presentation p10' },
    ] },
    { pair: [
      { type: 'line', title: `ROE ~16% against a ${n1(ke)}% cost of equity`, unit: 'Return on average equity (%); red line = our cost of equity', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 22, lines: [{ v: ke, text: `Cost of equity ${n1(ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Third-dearest housing-finance stock on book, with a mid-pack ROE', unit: 'Trailing P/B at the 30-Sep-2026 close (x); ROE FY26 in brackets', x: hfcPb.map(p => `${shortName(p.symbol)} (${n1(p.roe)}%)`), series: [{ name: 'P/B', values: hfcPb.map(p => Math.round(p.pb * 100) / 100), fmt: 'x' }], labels: 'all', highlight: `Aadhar Housing Finance (${n1(P.AADHARHFC.roe)}%)`, source: 'Screener.in (P/B on last published book, NSE close), GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${PBW.max}x at the 2024-25 peak, ${n1(fwdPbNow)}x now`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult}x`, x: fwdPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: PBW.med, text: `Median since Nov-2024: ${PBW.med}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in weekly closes; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes, Trendlyne and BusinessToday (6-May to 31-Aug 2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.blackstone, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
