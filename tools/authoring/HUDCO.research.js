// HUDCO report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, franchise, spread and NIM, asset quality, funding, capital, ROA tree, moat, Q1FY27 and guidance, earnings
// quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in
// HUDCO.ctx.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./HUDCO.ctx');
const { F, V, C, SG, n0, n1, pc, price, pbMult, bvSep28, PB21, PBpre, PBpost, fwdPb, fwdPbNow, trailPb, rating, cur, Q1, mv, eps26Core } = X;
const P2 = require('./HUDCO.part2'), P3 = require('./HUDCO.part3'), P4 = require('./HUDCO.part4'), P5 = require('./HUDCO.part5'), P6 = require('./HUDCO.part6');

const cover = {
  headline: 'The states\' urban-infrastructure banker: the growth is real and pre-sanctioned, the margin is thin and shrinking, and the stock sits between two valuation regimes',
  lead: `HUDCO lends to India's state governments and their agencies (98.9% of a ₹1.73 lakh cr book) for water, sewerage, roads, metro, power distribution and housing. After five flat years the book has doubled since FY23, and Q1FY27 sanctions rose 91% to ₹65,485 cr. The price of that growth is margin: the spread fell from 2.06% (FY25) to 1.83% (Q1FY27) as banks, NABARD and NaBFID compete for the same state loans, and leverage rose from 4x to 7x. FY26's reported ₹4,034 cr profit includes a ₹1,533 cr tax write-back. The only current broker note with a stated basis values HUDCO on **P/B**, the usual yardstick for government lenders. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E and ROE of ~16-17%. Applying **${pbMult}x to Sep-28E book of ₹${n0(bvSep28)}** (its own ${PB21.med.toFixed(1)}x forward median since 2021 × the lender sector's −4.5% move) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}: the range is wide because the stock traded at ${PBpre.med.toFixed(1)}x forward book before Oct-2023 and ${PBpost.med.toFixed(1)}x after.`,
  arguments: [
    { h: 'The growth is real and already sanctioned', p: `Sanctions went from ₹24,572 cr in FY23 to ₹1,64,758 cr in FY26; disbursements from ₹8,466 cr to ₹51,194 cr. About ₹2.5 lakh cr is sanctioned but not yet drawn, management plans ₹65,000 cr of disbursements in FY27 and a ₹3 lakh cr book by FY30. We model the book +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}} (FY29E after the ₹20,000 cr GoI-serviced loan is repaid).` },
    { h: 'But it is bought with margin and leverage', p: `HUDCO's lending rate is set by competition for state borrowers. Spread 2.06% in FY25, 1.96% in FY26, 1.83% in Q1FY27; NIM 3.22% → 2.72%. Management says ~2% spread will return from Q3; we model {{F.spread.0|pct}}. With equity growing ~12% a year and the book 18-26%, borrowings rise to ~8x equity, so NIM on our basis falls to {{F.nim.1|pct}} in FY28E. ROE ~{{F.roe.1|pct0}} is above the 13.1% cost of equity, but not by much.` },
    { h: 'Credit risk is now the states, not the private book', p: `Gross NPAs fell from 4.0% (FY21) to 0.96% in Q1FY27 and are 100% provided; the private book is ₹${n0(Q1.privateBook)} cr. Recoveries wrote back ₹1,000+ cr of provisions in FY22-26 and are now mostly done. The new watch item is Stage 2: ₹13,924 cr (8.7% of loans) at Mar-26, ₹10,017 cr of it in state housing agencies, up from ₹4,079 cr two years earlier. States rarely default; they do pay late.` },
    { h: 'Valuation: the median sits at the seam of two regimes', p: `At ₹${n0(price)} the stock trades at ${n1(trailPb)}x FY26 common book and ${n1(fwdPbNow)}x our FY28E book. Its forward P/B was ${PBpre.med.toFixed(1)}x before Oct-2023 (flat book, NPA clean-up, OFS) and ${PBpost.med.toFixed(1)}x after; the median since 2021 (${PB21.med.toFixed(1)}x) falls between them, so the target is sensitive to the window. Cross-checks: justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}, P/E ₹${n0(mv('pe').value)} (on FY26 EPS of ₹${n1(eps26Core)} before one-offs).` },
  ],
  keyRows: [['Loan book (₹ cr)', 'aum', 'num'], ['Loan growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Regulation', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the spread recovers towards 2% as management promised, and the pace of disbursements against the ₹65,000 cr plan.',
    'Resolution of the four consortium accounts in NCLT (₹1,060 cr, fully provided): management hopes for ~₹1,100 cr of resolutions in FY27; any recovery is a write-back.',
    'Cheaper foreign money: the RBI concessional forex swap window ($2bn "minimum", 5.5-6.5% all-in) could take foreign borrowing from ~10% to ~20% of the total.',
    'Central schemes: the ₹1 lakh cr Urban Challenge Fund (50% to be market-financed), PMAY-U 2.0 and the Gujarat and Bihar MoUs (₹1 lakh cr each).',
    'Government stake sales: the Centre holds 75% (all with MoHUA since 23-Sep-2026), the most the 25% public-float rule allows; it sold 8% in 2021 and ~7% in 2023 and could sell down to 51%. No sale had been announced by 30-Sep-2026, but it is a standing overhang.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const kp = fy => C.annualKpis.find(k => k.fy === fy);
const Y6 = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const LB = SG.loanBook, li = l => LB.labels.indexOf(l), LBX = ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'];
const spreadQ = [...Y5.map(y => +(kp(y).yieldOnLoans - kp(y).costOfFunds).toFixed(2)), 1.83];
const streetBars = [...cur.filter(s => s.tp).map(s => `${s.broker.replace('Mirae Asset ', '').replace(' (retail research)', '')} (${s.date.slice(0, 7)})`), 'GAM (base)'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Loan book: stuck at ~₹78,000 cr for five years, then doubled', unit: 'Gross loan book at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Loan book', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E (FY29E after the ₹20,000 cr EBR repayment)' },
      { type: 'column', title: 'Sanctions jumped 7x in three years; disbursements 6x', unit: '₹ \'000 crore', x: Y6, series: [{ name: 'Sanctions', values: Y6.map(y => +(kp(y).sanctions / 1000).toFixed(1)), fmt: 'num' }, { name: 'Disbursements', values: Y6.map(y => +(kp(y).disbursements / 1000).toFixed(1)), fmt: 'num' }], labels: 'all', source: 'Q4FY24 and Q1FY27 presentations' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Urban infrastructure is now three-quarters of the book', unit: 'Loan book by segment (₹ \'000 crore)', x: LBX, series: [{ name: 'Urban infrastructure', values: LBX.map(l => +(LB.urbanInfra[li(l)] / 1000).toFixed(1)), fmt: 'num' }, { name: 'Housing', values: LBX.map(l => +(LB.housing[li(l)] / 1000).toFixed(1)), fmt: 'num' }], minLabel: 12, source: 'Company presentations (FY24 on as restated in the Q1FY27 deck)' },
      { type: 'line', title: 'The spread: 2.06% in FY25, 1.83% in Q1FY27', unit: 'Company yield − cost of funds (%), incl. the EBR loan', x: [...Y5, 'Q1FY27'], series: [{ name: 'Spread', values: spreadQ, fmt: 'n2' }], labels: 'all', min: 1, max: 2.4, source: 'Q4FY23, Q4FY24, Q1FY27 presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'Bad loans cleaned up: gross NPA 4.0% to 1.0%', unit: 'Gross NPA (% of loans)', x: [...Y6, 'Q1FY27'], series: [{ name: 'Gross NPA', values: [...Y6.map(y => kp(y).gnpa), 0.96], fmt: 'n2' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: '…but Stage 2 tripled to ₹13,900 cr in two years', unit: 'Stage 2 loans, 31-90 days overdue (₹ crore, at March)', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Stage 2', values: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => kp(y).bucket2Cr), fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Q4FY21, Q4FY23 presentations; AR FY26 note 10(a)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${PBpre.med.toFixed(1)}x before Oct-2023, ${PBpost.med.toFixed(1)}x after; ${n1(fwdPbNow)}x on 30-Sep`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult}x`, x: fwdPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: PB21.med, text: `Median since 2021: ${PB21.med.toFixed(1)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book on common equity; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (current notes)', unit: `₹ per share; CMP ₹${n0(price)}`, x: streetBars, series: [{ name: 'Target', values: [...cur.filter(s => s.tp).map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Sharekhan (19-Feb-2026), HDFC Securities (19-Feb-2026); no note after the Q1FY27 results was found' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
