// Sundaram Finance report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in SUNDARMFIN.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./SUNDARMFIN.ctx');
const { F, V, C, SG, OWN, n0, n1, n2, pc, pc1, price, bvSep28, CORE21, PB21, coreMult, sectorPbDr, SOTP, subsNet, subsGross, fwdPbNow, trailPb, rating, ST, tpMed, tpLo, tpHi, Q1, SUB } = X;
const P2 = require('./SUNDARMFIN.part2'), P3 = require('./SUNDARMFIN.part3'), P4 = require('./SUNDARMFIN.part4'), P5 = require('./SUNDARMFIN.part5'), P6 = require('./SUNDARMFIN.part6');

const cover = {
  headline: 'The most careful vehicle lender in India, priced like it: a fair SOTP of {{dcf.tp|inr}} leaves {{dcf.upside|chg}}, so we initiate at HOLD',
  lead: `Sundaram Finance (Chennai, founded 1954) lends against commercial vehicles, cars, construction equipment and tractors: ₹${n0(Q1.aum)} cr of AUM at Jun-2026, growing ${pc(Q1.aum / Q1.aumPrev * 100 - 100)} a year, with gross Stage 3 of ${Q1.gs3}% and ROE of 15-17%. It also owns Sundaram Home Finance and Sundaram Asset Management and half of Royal Sundaram General Insurance. We forecast standalone EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E (ROE ~16%). The street values it as a **sum of the parts**, and so do we: the lender at **${coreMult}x Sep-28E book of ₹${n0(bvSep28)}** (its own ${n2(CORE21.med)}x median forward P/B since 2021 on the price net of the subsidiaries, × the lender sector's ${pc1(sectorPbDr)} move) = ₹${n0(SOTP.base.core)}, plus the subsidiaries at the street's ₹${n0(subsGross)} a share less a 20% holding discount (₹${n0(subsNet)}). **Target {{dcf.tp|inr}} ({{dcf.upside|chg}}): HOLD.** Four brokers' targets sit at ₹${n0(tpLo)}-${n0(tpHi)} (median ₹${n0(tpMed)}), close to ours. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Quality is real and measurable', p: `Standalone ROE has stayed between 13.7% and 16.9% in every year since FY16 except FY19 (a one-off stake-sale gain), through demonetisation and Covid. Credit cost was 0.51% of AUM in FY25 and 0.82% in FY26; gross Stage 3 was ${Q1.gs3}% in June with ${Q1.pcr}% cover. AAA ratings give it a cost of funds of ~${Q1.cof}%, among the lowest of any vehicle lender.` },
    { h: 'Growth is steady, not fast, and the core is losing share', p: `AUM grew 16-17% a year in FY25-26 and ${pc(Q1.aum / Q1.aumPrev * 100 - 100)} in Q1FY27; disbursements rose ${pc(Q1.disbursements / Q1.disbPrev * 100 - 100)}. But HDFC Securities points out that CV disbursements rose only ${Q1.cvDisbGrowth}% in a strong CV market: the growth came from commercial lending and other non-vehicle loans (+${Q1.commercialLendingDisbGrowth}%). We model AUM +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}.` },
    { h: 'The subsidiaries are a fifth of the price and not all of them are earning', p: `On the street's values the subsidiaries are worth ₹${n0(subsGross)} a share before a holding discount: the AMC (₹${SUB.amc.ps}, at 10% of AUM; ₹${n0(Q1.amcAum)} cr AUM, ~80% equity), the home-finance arm (₹${SUB.shf.ps}; ROE ~14.5%) and Royal Sundaram (₹${SUB.rsgi.ps}; combined ratio ${Q1.rsgiCombinedRatio}% in Q1). After 20% they are ${pc(subsNet / price * 100).replace('+', '')} of the ₹${n0(price)} price. Their value comes through to holders slowly, as dividends.` },
    { h: 'Valuation: fair, not cheap', p: `At ₹${n0(price)} the stock trades at ${n1(trailPb)}x Mar-2026 standalone book and ${n1(fwdPbNow)}x our FY28E book (${n2(PB21.med)}x median since 2021). Net of the subsidiaries the lender is on ${n2(X.coreNow)}x forward book against a ${n2(CORE21.med)}x median. Our target implies {{dcf.impliedPb|n1}}x Sep-28E book in all. The rule gives +${n0(V.upside)}%: a HOLD, near the BUY line. We would buy below ~₹${n0(X.buyBelow)}.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): CV disbursements against industry volumes, the yield after rate cuts, and Stage 3 after a seasonally weak Q1.',
    'Vehicle demand after the Sep-2025 GST cut: Q1FY27 was the strongest first quarter on record for vehicle sales (PL); a fading boost would slow AUM growth.',
    'Royal Sundaram: a combined ratio of 116% in Q1FY27; any change in Ageas\'s stake or a listing would put a market price on the 50%.',
    'Monsoon and diesel prices: management named geopolitical uncertainty and monsoon shortfalls as watch items in August.',
    'Rate path: further repo cuts lower the cost of funds with a lag but also push down yields on new loans.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const mix = SG.quarterly.find(q => q.q === 'Q1FY27').mixPct;
const mixNames = ['Commercial vehicles', 'Cars', 'Construction equipment', 'Tractors', 'Other (commercial lending, used, others)'];
const kq = C.quarterlyKpis, ka = C.annualKpis;
const chartS = OWN.fwd.filter(x => x[0] >= '2016-04-01').filter((_, i, a) => i % 3 === 0 || i === a.length - 1);
const coreS = OWN.core.filter(x => x[0] >= '2016-04-01').filter((_, i, a) => i % 3 === 0 || i === a.length - 1);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'AUM: ~17% a year, steady', unit: 'Standalone AUM at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', scale: 0.001, fmt: 'n1' }], labels: 'all', source: 'Company results releases; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Commercial vehicles are still 43% of the book', unit: '% of standalone AUM, Jun-2026', x: mixNames, series: [{ name: 'Share', values: [mix.cv, mix.car, mix.ce, mix.tractor, mix.other], fmt: 'pct' }], labels: 'all', source: 'Prabhudas Lilladher Q1FY27 note (4-Aug-2026) p1; "other" is the residual' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE: 14-17% for a decade (FY19 = stake-sale gain)', unit: 'Standalone ROE and ROA (%)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 26, source: 'Screener.in (standalone); GAM estimates' },
      { type: 'column', title: 'Stage 3 loans: low, with a seasonal Q1 rise', unit: 'Gross and net Stage 3 (% of loans)', x: ['Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Gross Stage 3', values: [ka[2].gs3, kq[0].gs3, kq[1].gs3, kq[2].gs3], fmt: 'pct' }, { name: 'Net Stage 3', values: [ka[2].ns3, kq[0].ns3, kq[1].ns3, kq[2].ns3], fmt: 'pct' }], labels: 'all', source: 'Company results releases (25-May-2026, 3-Aug-2026)' },
    ] },
    { pair: [
      { type: 'line', title: 'NIM: 5.3% in FY26, edging down as rate cuts reach yields', unit: 'Interest income less interest expense ÷ average AUM (%)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 4, max: 6, source: 'Screener.in, company; GAM estimates' },
      { type: 'hbar', title: `Sum of the parts: the lender is ~${Math.round(SOTP.base.core / V.tp * 100)}% of our target`, unit: '₹ per share', x: ['Lender (core)', 'Sundaram AMC', 'Sundaram Home Finance', 'Royal Sundaram (50%)', 'Others', '20% holding discount'], series: [{ name: 'Value', values: [Math.round(SOTP.base.core), SUB.amc.ps, SUB.shf.ps, SUB.rsgi.ps, SUB.others.ps, -Math.round(subsGross - subsNet)], fmt: 'inr' }], labels: 'all', source: 'GAM Research (lender); Prabhudas Lilladher SOTP (4-Aug-2026) for the subsidiaries' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n1(fwdPbNow)}x on 30-Sep, below the ${n1(PB21.med)}x median since 2021`, unit: `Price ÷ next full-year standalone book (x); core = net of subsidiaries; orange = our ${coreMult}x on core`, x: chartS.map(x => x[0]), series: [{ name: 'As traded', values: chartS.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }, { name: 'Core lender', values: coreS.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true, dash: [4, 3] }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(CORE21.med * 100) / 100, text: `Core median since 2021: ${n2(CORE21.med)}x` }, { v: coreMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; standalone book per share; GAM estimates FY27-28E; GAM Research' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} sits inside the street\'s range', unit: `₹ per share; CMP ₹${n0(price)}; street median ₹${n0(tpMed)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (10-Jun to 4-Aug-2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P3.subsidiaries, P4.funding, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
