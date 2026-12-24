// Manappuram Finance report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in
// MANAPPURAM.ctx.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MANAPPURAM.ctx');
const { F, V, SG, n0, n1, pc, price, pbMult, bvSep28, PBN, PBpost, sens, tpAt, fwdPbNow, trailPb, rating, ST, tpMed, fwdPbChart, sectorPbDr } = X;
const P2 = require('./MANAPPURAM.part2'), P3 = require('./MANAPPURAM.part3'), P4 = require('./MANAPPURAM.part4'), P5 = require('./MANAPPURAM.part5'), P6 = require('./MANAPPURAM.part6');
const postTp = tpAt(sens.post), postUp = (postTp / price - 1) * 100;

const cover = {
  headline: 'Bain\'s gold lender is mending, but at 1.5x forward book the market already pays for a re-rated Manappuram: we initiate on the rule with a SELL and flag the regime break',
  lead: `Manappuram Finance is India's second-largest gold-loan NBFC (₹57,006 cr of gold loans, 82% of a ₹69,635 cr book in Jun-2026). FY25-26 were lost years: its microfinance arm Asirvad was barred by the RBI from disbursing loans from Oct-2024 until early 2025 and lost ₹1,218 cr over two years, and group profit fell from ₹2,197 cr (FY24) to ₹993 cr (FY26). Since then Bain Capital has bought in at ₹236 a share and taken joint control, the gold book has doubled on the gold price, and Q1FY27 profit was ₹585 cr. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E and ROE of ~14%, with gold flat. The street values the stock on **P/B**; on our rule (its own ${n1(PBN.med * 100 / 100)}x median forward P/B since 2021, share-issue-neutral, × the lender sector's ${n1(sectorPbDr)}% move) **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): SELL.** The stock trades at ${n1(fwdPbNow)}x FY28E book, the level of its post-Bain window. **Flag:** on that window alone (${n1(PBpost.med)}x × the peers' move since Mar-2025) the value is ~₹${n0(postTp)} (${pc(postUp)}, a HOLD), and that is the number we would underwrite if Bain delivers; every broker's target (₹${n0(X.tpLo)}-${n0(X.tpHi)}) is above ours. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The gold engine is fine; the rest of the company was not', p: 'Standalone profit was ₹1,783 cr in FY25 and ₹1,525 cr in FY26; Asirvad lost ₹639 cr and ₹579 cr, and vehicle loans (GNPA 13.3% in Jun-2026) are in run-off. Management now caps microfinance at 8-10% of AUM, has stopped vehicle lending for FY27 and wants 75-80% of the book in gold. That is the right call, and it turns Manappuram into a smaller, lower-yield Muthoot.' },
    { h: 'Growth is real but price-driven', p: 'Consolidated gold loans rose 98% in the year to Jun-2026 while the tonnes pledged rose 18%: most of the growth is the gold price. The gold yield was cut from 22.5% (Q4FY24) to 17.3% (Q4FY26) to win back customers, then nudged up ~59bp in Q1. Management guides 25-30% gold growth in FY27 and ~500 new branches; we model +21% group AUM in FY27E and gold flat at the 30-Sep level after that.' },
    { h: 'Bain changes the owner, not yet the numbers', p: 'Bain paid ₹2,741 cr for 9.89% plus warrants for another ~9% (₹1,644 cr still to come), and joined the promoter group after an open offer at ₹236 drew nil tenders. Two Bain partners sit on a rebuilt board; a new MD & CEO (Ashish Singh, ex-IDFC First Bank) joins by Jan-2027 after the first CEO-designate never took charge. Management targets ROE of 15-18%; we forecast ~14%.' },
    { h: 'Valuation: the re-rating is in the price', p: `At ₹${n0(price)} the stock is ${n1(trailPb)}x Mar-2026 book and ${n1(fwdPbNow)}x our FY28E book, against a ${n1(PBN.med)}x median forward P/B since 2021 (1.1x before the Bain deal). Our {{dcf.tp|inr}} implies ~${n1(V.tp / ((F.bvps[0] + F.bvps[1]) / 2))}x book at the target date. Justified P/B (ROE 16%, Ke 13.7%) gives ₹${n0(X.mv('jpb').value)} and residual income ₹${n0(X.mv('ri').value)}: the price assumes a long-run ROE of ~{{dcf.impliedRoe|pct0}}, near the top of management's own 15-18% target band.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): gold growth against the 25-30% guidance, the ~18% yield, and how many of the ~500 planned branches opened.',
    'Bain\'s warrants: 9.29 cr warrants can be exercised until ~Sep-2027; exercise brings ₹1,644 cr of equity and takes Bain to ~18%.',
    'The new MD & CEO, Ashish Singh, expected by 1-Jan-2027: strategy for the non-gold books and capital use.',
    'The gold price: the book\'s LTV was 65.6% at end-June; 22-carat gold was ~6% higher on 30-Sep.',
    'The pending purchase of Manappuram Asset Finance (a promoter-controlled NBFC): price and terms not yet disclosed.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const GC = SG.goldConsol, gi = k => GC.map(q => Math.round(q[k] / GC[0][k] * 100));
const mixX = ['FY25', 'FY26', 'Q1FY27'], mixRows = [SG.annual[0], SG.annual[1], SG.quarterly.find(q => q.q === 'Q1FY27')];
const goldOf = r => r.gold + r.asGold, nonGold = r => r.total - goldOf(r);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Group AUM: flat in FY25, +48% in FY26', unit: 'Consolidated loan AUM at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Annual Report FY22, company presentations; GAM estimates FY27-29E (gold price flat)' },
      { type: 'stacked', title: 'Gold went from 59% to 82% of the book in 15 months', unit: 'Consolidated AUM (₹ crore): gold (incl. Asirvad gold) vs everything else', x: mixX, series: [{ name: 'Gold loans', values: mixRows.map(goldOf), fmt: 'num' }, { name: 'Non-gold', values: mixRows.map(nonGold), fmt: 'num' }], minLabel: 3000, source: 'Q4FY26 and Q1FY27 presentations (AUM mix)' },
    ] },
    { pair: [
      { type: 'line', title: 'The gold book tracks the gold price, not the tonnes', unit: 'Index, Mar-2024 = 100 (consolidated gold loans and tonnes pledged)', x: GC.map(q => q.q), series: [{ name: 'Gold-loan AUM', values: gi('goldAum'), fmt: 'num' }, { name: 'Tonnes pledged', values: gi('tonnes'), fmt: 'num' }], labels: 'ends', source: 'Company presentations (Q4FY24-Q1FY27)' },
      { type: 'column', title: 'Asirvad wiped out over a third of the gold profit in FY25-26', unit: 'Net profit (₹ crore)', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Standalone (gold-led)', values: [1783, 1525, 552], fmt: 'num' }, { name: 'Asirvad', values: [-639, -579, 21], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p11, p14, p23' },
    ] },
    { pair: [
      { type: 'line', title: 'Credit cost: from 4.7% of AUM back toward 1%', unit: 'Impairment ÷ average AUM (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 5, source: 'Company; GAM estimates' },
      { type: 'line', title: 'ROE: 7% in FY26, ~14% forecast, below the old 20%+', unit: 'ROE and ROA on total assets (%), attributable', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 30, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ~1.1x before Bain, ~1.5x after; ${n1(fwdPbNow)}x on 30-Sep`, unit: `Price ÷ next full-year book per share (x), share-issue-neutral; orange = our ${pbMult}x`, x: fwdPbChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPbChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: PBN.med, text: `Median since 2021: ${n1(PBN.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share on attributable profit; GAM estimates FY27-28E; GAM Research (issue-neutral)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} is below every broker', unit: `₹ per share; CMP ₹${n0(price)}; street median ₹${n0(tpMed)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press roundups (May to 10-Sep 2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.goldBook, P3.nonGold, P3.spread, P3.quality, P4.funding, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
