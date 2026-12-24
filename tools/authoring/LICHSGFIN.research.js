// LIC Housing Finance report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, franchise and mix, spread and NIM, asset quality, funding, capital, ROA tree, moat, Q1FY27 and
// guidance, earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes).
// Shared inputs in LICHSGFIN.ctx.js. Forecast and valuation figures are live tokens. As of 30-Sep-2026.
const X = require('./LICHSGFIN.ctx');
const { F, V, C, n0, n1, n2, pc, price, pbMult, bvSep28, HPB, PB5, fwdPbNow, trailPb, rating, ST, Q1, mv, kp, tpMed, under, s12, streetAtOurBook, pbLong } = X;
const P2 = require('./LICHSGFIN.part2'), P3 = require('./LICHSGFIN.part3'), P4 = require('./LICHSGFIN.part4'), P5 = require('./LICHSGFIN.part5'), P6 = require('./LICHSGFIN.part6');

const cover = {
  headline: 'India\'s largest housing-finance company is cheap for a reason: slow growth, a shrinking margin and a falling ROE; the house rule says the market is still paying too much, the street says it is fair',
  lead: `LIC Housing Finance lends ₹3.22 lakh cr, 84% of it as prime home loans to salaried buyers, funded by bonds and bank loans and backed by LIC (45.24%). Its book has grown 4-7% a year since FY24 while banks, which fund themselves with cheaper deposits and reprice to the repo rate, took share; the margin (NIM 2.58% in Q1FY27) and ROE (14.4% in FY26) are falling. FY24-26 profit was carried by a falling bad-loan bill, and Q1FY27's +9.4% profit by a ₹164 cr provision write-back. Every broker that states a method values LICHFL on **P/B**. Our rule (its own forward P/B median since 2021 of ${HPB.med.toFixed(2)}x, times the five listed housing-finance peers' P/B move against their five-year medians, ${n1(PB5.f)}%) gives **${pbMult}x Sep-28E book of ₹${n0(bvSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** We flag that the sector move mostly reflects the de-rating of 2021-22's high-priced affordable-housing lenders: on the last 12 months the same rule gives ${s12.m}x (₹${n0(under)}), and the street's 0.6x on our book gives ₹${n0(streetAtOurBook)}. **The value we would underwrite is ~₹${n0(under)}-${n0(streetAtOurBook)}, around today's price.**`,
  arguments: [
    { h: 'Growth: the book has stalled while banks take share', p: `The loan book grew 4.2% in FY26 and 4.0% in Q1FY27; disbursements grew 14.5% in Q1 but repayments and ~₹34,000 cr of balance-transfers to banks in Q2-Q4 FY26 ate the gain. Management cut FY27 book guidance from 10-12% (May) to 8-10% (July). We model +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}} for FY27-29E. Public and private banks hold 80% of home loans; HFCs 19%.` },
    { h: 'Margin: the old book reprices down to bank rates', p: `Portfolio yield 9.12% vs 8.25% on new loans (Q1 call); cost of funds 7.28% and "may increase by three, four basis points". NIM fell from 2.73% (FY25) to 2.68% (FY26) and 2.58% (Q1FY27); guidance is now ~2.6%. LAP and developer loans (150bp more yield) help at the edge but are 14% of the book. Our NIM: {{F.nim.0|pct}} → {{F.nim.2|pct}} on average loans.` },
    { h: 'Asset quality: better, and recoveries flatter FY27', p: `Stage 3 fell from 4.64% (FY22) to 2.14% (Jun-26); the problem is the commercial and project book (20.53% Stage 3) while home loans are 1.09%. Recoveries from ₹3,000 cr of written-off loans (₹500-600 cr expected in FY27) now run through provisions, so FY27 credit cost looks unusually low ({{F.creditCost.0|pct}} in our model). ROE falls to {{F.roe.1|pct}} in FY28E because NIM falls and capital keeps piling up (CRAR 25.5%).` },
    { h: 'Valuation: the rule and the street disagree', p: `At ₹${n0(price)} the stock trades at ${n2(trailPb)}x FY26 book and ${n2(fwdPbNow)}x our FY28E book. Our rule gives ${pbMult}x Sep-28E book ({{dcf.tp|inr}}); the street median target is ₹${n0(tpMed)} (three notes, all 0.6x FY28E book). Justified P/B ((ROE − g) ÷ (Ke − g)) gives ₹${n0(mv('jpb').value)} and residual income ₹${n0(mv('ri').value)}: on fundamentals the stock is not expensive. The SELL comes from the housing-finance sector's de-rating, applied to a stock that never shared the sector's 2021-22 premium.` },
  ],
  keyRows: [['Loan book (₹ cr)', 'aum', 'num'], ['Loan growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'RED' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): management guided ~15% disbursement growth for Q2 and a possible upgrade of a ~₹500 cr restructured account (a provision release) if the auditors agree.',
    'Recoveries: ₹500-600 cr expected from the written-off pool in FY27 and ~₹2,000 cr over two years; each ₹100 cr recovered adds ~₹1.4 to EPS after tax.',
    'Balance-transfer outflow to banks: ~₹1,500 cr net in Q1FY27 after ~₹34,000 cr in Q2-Q4 FY26; a lower figure is the first sign the book can grow at 8-10%.',
    'Payout: the board discussed a higher dividend in May-2026 without a decision; a higher payout would lift ROE on a book that is over-capitalised (CRAR 25.5%).',
    'Rates: a further repo cut would again reprice banks\' home loans first and widen the balance-transfer gap; a pause helps LICHFL hold its yield.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const Y6 = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const streetBars = [...ST.map(s => `${s.broker.replace(' (Prabhudas Lilladher)', '').replace(' Global', '')} (${s.date.slice(5, 7) === '07' ? 'Jul' : 'Aug'}-26)`), 'GAM rule', 'GAM underwrite (12m)'];
const pbS = pbLong.filter(x => x[0] >= '2016-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Loan book: 6.7% a year since FY21, 4% in FY26', unit: 'Outstanding loan portfolio at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Loan book', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates FY27-29E' },
      { type: 'column', title: 'Disbursements barely grew over five years', unit: 'Disbursements (₹ \'000 crore)', x: Y5, series: [{ name: 'Disbursements', values: Y5.map(y => +(kp(y).disbursements / 1000).toFixed(1)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor update p6; AR FY2025-26' },
    ] },
    { pair: [
      { type: 'line', title: 'NIM: up in FY24, back down since', unit: 'NII ÷ average loan book (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 1.5, max: 3.5, source: 'Screener.in (consolidated), company; GAM estimates' },
      { type: 'line', title: 'Yield falls faster than funding cost', unit: '% (interest income ÷ average loans; interest expense ÷ average borrowings)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'last', min: 6, max: 10, source: 'Screener.in (consolidated), company; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Stage 3 loans: 4.6% to 2.1%', unit: 'Stage 3 (gross NPA) % of loans', x: [...Y5, 'Q1FY27'], series: [{ name: 'Stage 3', values: [...Y5.map(y => kp(y).gnpa), Q1.stage3], fmt: 'n2' }], labels: 'all', source: 'AR FY2025-26 p20; Q1FY27 investor update' },
      { type: 'column', title: 'Credit cost: from 0.8% to under 0.2%', unit: 'Impairment ÷ average loans (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: 'Annual reports (consolidated impairment); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${HPB.med.toFixed(2)}x median since 2021, ${n2(fwdPbNow)}x on 30-Sep`, unit: `Price ÷ next full-year book per share (x, exact book); orange = our ${pbMult}x`, x: pbS.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbS.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: HPB.med, text: `Median since Apr-2021: ${HPB.med.toFixed(2)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book from the model (GAM estimates FY27-28E); issue-neutral before Sep-2021' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: streetBars, series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp, under], fmt: 'inr' }], labels: 'all', highlight: 'GAM rule', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Motilal Oswal (1-Aug-2026), Emkay (1-Aug-2026), PL Capital (31-Jul-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
