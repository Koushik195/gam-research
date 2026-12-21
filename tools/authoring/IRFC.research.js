// IRFC report, part B: cover, story in charts, and the merger of part2-6b (business model, history, railway funding,
// IRFC 2.0, spread and NIM, asset quality, funding, capital, ROA tree and tax shield, Q1FY27 and guidance, earnings
// quality, ownership and OFS overhang, governance, forecasts, street, valuation, risks, glossary, statement notes).
// Shared inputs in IRFC.ctx.js; multiples in IRFC.mult.js. As of 30-Sep-2026.
const X = require('./IRFC.ctx');
const { F, V, C, SG, OW, Q1, n0, n1, n2, price, pbMult, bvSep28, fwdPbNow, fwdPeNow, trailPb, rating, fwdPb, mv } = X;
const P2 = require('./IRFC.part2'), P3 = require('./IRFC.part3'), P4 = require('./IRFC.part4'), P4b = require('./IRFC.part4b'), P5 = require('./IRFC.part5'), P6 = require('./IRFC.part6');
const Y = X.X, MIX = SG.kpiBlocks.find(k => /AUM by type/.test(k.title));

const cover = {
  headline: `The Railways' banker: sovereign-safe, tax-free and growing again only through 1%-spread corporate loans. ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; we initiate at ${rating}, with low conviction.`,
  lead: `IRFC borrows at near-sovereign rates and leases trains and railway projects to the Ministry of Railways at its cost plus 35-40bp. That book (₹4.5 lakh cr, 92% of AUM) carries no credit risk and no tax, so a 1.5% margin turns into a 12-13% ROE. But the Railways stopped borrowing through IRFC in FY24, and the old book only shrinks. Growth now comes from lending to power, fertiliser and freight-corridor companies at ~8% (₹35,067 cr in FY26). The stock fell 64% from its 2024 peak to ₹${n2(price)}, ${n2(fwdPbNow)}x our FY28E book.`,
  arguments: [
    { h: 'A safe book with a thin, fixed margin', p: `No NPA since 1986, costs of 0.04% of AUM, nil tax (section 115BAA, for "5-7 years"). The margin on MoR leases is fixed at 35-40bp over cost and the cost-plus true-up passes rate and currency moves back to the Ministry. ROE {{F.roe.0|pct}} in FY27E.` },
    { h: 'The old engine has stopped; the new one is corporate credit', p: `MoR funding was ₹1.04 lakh cr in FY21 and nil since FY24: railway capex is now 95% budget-funded. IRFC 2.0 signed ₹72,949 cr and lent ₹35,067 cr in FY26 at 100-120bp, almost two-thirds of it refinancing. We model AUM growth of only 2-3% a year and NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}, below management's 1.65%.` },
    { h: 'A seller that has to sell', p: `The government holds ${OW.promoter}% after two 2026 OFSs and must sell ~7.9% more to meet the 25% public-shareholding rule. Institutions own ~5%; retail sets the price.` },
    { h: `Valuation: a rule-based BUY on a split history`, p: `Own forward P/B median since Apr-2021 ${n2(Y.HPB.med)}x × the ten lenders' ${X.pc1(Y.FPB)} move = ${pbMult}x Sep-28E book (₹${n2(bvSep28)}) = {{dcf.tp|inr}} ({{dcf.upside|chg}}). The median sits between a 0.68x pre-2023 regime and a 2.7x post-rally one; three reasonable variants give HOLD, and justified P/B and residual income value IRFC at ~₹${n0(mv('jpb').value)}-${n0(mv('ri').value)}.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on AUM)', 'nim', 'pct'], ['Credit cost (% of AUM)', 'creditCost', 'n2'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Government & governance', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): non-MoR disbursements after a ~₹2,000 cr Q1, and whether NIM moves from 1.48% toward the 1.65% management wants by Q4.',
    'Further government OFSs: ~7.9% still to sell for 25% public shareholding; the CPSE exemption ran to 1-Aug-2026 and SEBI\'s one-time relaxation covered deadlines to 30-Sep-2026.',
    'Union Budget FY28 (Feb-2027): any EBR for the Railways routed through IRFC, and the funding plan for the seven high-speed rail corridors and the Dankuni-Surat freight corridor.',
    'New-loan pricing: bids against banks, PFC and REC for state-PSU refinancing; IRFC says it wins >60% at ~8%.',
    'The tax shield: any change to depreciation on leased rolling stock or to section 115BAA.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fwdChart = fwdPb.filter((_, i, a) => i % 2 === 0 || i === a.length - 1);
const lend = [...Y.T5.rows, ...Y.G5.rows, Y.OWN5].sort((a, c) => c.exCur - a.exCur);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'AUM: ₹1.6 lakh cr to ₹4.85 lakh cr, then a three-year pause', unit: 'AUM at March (₹ lakh crore)', x: C.annualKpis.map(k => k.fy).concat(F.years), series: [{ name: 'AUM', values: C.annualKpis.map(k => k.aum / 100000).concat(F.aum.map(a => a / 100000)), fmt: 'n2' }], labels: 'all', source: 'IRFC presentation Mar-2025, AR FY2025-26; GAM estimates FY27-29E' },
      { type: 'column', title: 'New lending: MoR money stopped; other borrowers replaced it in FY26', unit: 'Disbursements (₹ \'000 crore): to the MoR to FY24, outside the MoR from FY25', x: C.annualKpis.map(k => k.fy), series: [{ name: 'Disbursements', values: C.annualKpis.map(k => Math.round(k.disbursements / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'IRFC presentation Mar-2025 (FY18-FY22 year mapping ours), annual reports' },
    ] },
    { pair: [
      { type: 'stacked', title: 'AUM mix: ₹1.65 lakh cr of projects became leases; loans to companies 7%', unit: '% of AUM at March', x: ['Mar-25', 'Mar-26'], series: MIX.rows.map(r => ({ name: r.name, values: [r.values.FY25, r.values.FY26], fmt: 'pct' })), labels: 'none', source: MIX.source.split(';')[0] },
      { type: 'line', title: 'NIM: thin and rising slowly', unit: 'NII ÷ average AUM (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 1, max: 2, source: 'Screener.in, company; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `ROE ~12.5%, about equal to our ${n1(V.ke)}% cost of equity`, unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 18, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#c0392b' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'On book, IRFC is priced like a retail lender, not like PFC or REC', unit: `Price ÷ latest book at the 30-Sep-2026 close (x)`, x: lend.map(p => X.shortName(p.s)), series: [{ name: 'P/B', values: lend.map(p => Math.round(p.exCur * 100) / 100), fmt: 'x' }], labels: 'all', highlight: 'IRFC', source: 'Screener.in book values; NSE closes' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: 0.6x, then 5x, now ${n2(fwdPbNow)}x`, unit: `Price ÷ next full-year book (x); orange line = our ${pbMult}x`, x: fwdChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: pbMult, text: `Our ${pbMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; book value (GAM estimates for FY27-28E)' },
      { type: 'hbar', title: 'Our target vs the price and the intrinsic checks', unit: `₹ per share; CMP ₹${n2(price)}`, x: ['P/B rule (target)', 'P/E cross-check', 'Justified P/B', 'Residual income', 'Bull', 'Bear', 'Share price'], series: [{ name: 'Value', values: [V.tp, Math.round(mv('pe').value), Math.round(mv('jpb').value), Math.round(mv('ri').value), X.SC.bull.tp, X.SC.bear.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/B rule (target)', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P3.diversification, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4b.guidance, P4b.earningsQuality, p.balance,
    P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
