// FACT report, part B-2: the story in charts, business, history.
const X = require('./FACT.ctx');
const { F, V, C, SC, A, SA, SG, A26, A25, A24, Q1, BS, n0, n1, n2, price, FM, fwdPe, peMult, epsSep28, b, ix, mcap, bvps26, netDebtCo26, segSum, sharesActual, goiInt } = X;

const SRC = 'FACT annual reports (segment notes) and results filings, GAM Research';
const r = v => Math.round(v);
const FYS = SA.map(a => a.fy);
const fwdChart = fwdPe.filter(x => x[0] >= '2021-04-01');
const PX = (s => { const k = s.filter((_, i) => i % 2 === 0); if (k[k.length - 1][0] !== s[s.length - 1][0]) k.push(s[s.length - 1]); return k; })(X.M.price.series.filter(x => x[0] >= '2020-04-01' && x[0] <= '2026-09-30'));
const mg = (e, rv) => Math.round(e / rv * 1000) / 10;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: 'The share price rose ~7x from April 2021 while profit fell to a loss', unit: 'Share price (₹)', x: PX.map(x => x[0]), series: [{ name: 'FACT', values: PX.map(x => x[1]), fmt: 'inr', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in weekly closes to 30-Sep-2026' },
      { type: 'column', title: 'EPS: ₹9.5 in FY23, a loss in FY26 and FY27E', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n2' }], labels: 'all', source: 'Company, GAM Research estimates (FY27-29E)' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Segment results: fertiliser profit shrank, the unallocated drag did not', unit: 'Segment result before interest and tax (₹ crore)', x: FYS, series: [{ name: 'Fertiliser', values: SA.map(a => r(a.fertEbit)), fmt: 'num' }, { name: 'Petrochemical (caprolactam)', values: SA.map(a => r(a.petroEbit)), fmt: 'num' }, { name: 'Others / unallocated', values: SA.map(a => r(a.othEbit)), fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'line', title: 'Fertiliser segment margin: 20% in FY23, 5.9% in FY26', unit: 'Fertiliser result (% of segment revenue)', x: FYS, series: [{ name: 'Fertiliser margin', values: SA.map(a => mg(a.fertEbit, a.fertRev)), fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC },
    ] },
    { pair: [
      { type: 'hbar', title: `What FACT owes the Government vs what it owns (₹ crore)`, unit: '₹ crore, March 2026', x: ['Government loan incl. accrued interest', 'Of which accrued interest', 'Cash and bank deposits', 'Equity (book value)', 'Market value, 30-Sep-2026'], series: [{ name: '₹ crore', values: [r(BS.goiTotal), r(BS.goiAccruedInterest), r(BS.cash + BS.otherBank), r(BS.equity), r(mcap)], fmt: 'num' }], labels: 'all', highlight: 'Market value, 30-Sep-2026', source: 'Annual Report FY26 Note 21; audited FY26 balance sheet; NSE close' },
      { type: 'column', title: `~₹${goiInt} cr a year of loan interest vs EBITDA`, unit: '₹ crore', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EBITDA', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(l => r(A.ebitda[ix(l)])), fmt: 'num' }, { name: 'Finance cost', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(l => r(A.interest[ix(l)])), fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~13x in FY22, hundreds since; our ${peMult}x`, unit: 'Price ÷ next full-year EPS (x); loss years have no value', x: fwdChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: peMult, text: `Our multiple: ${peMult}x` }], source: 'Screener.in prices; reported EPS and GAM estimates' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} target vs the price', unit: '₹ per share', x: ['Share price (30-Sep-26)', 'Best case (loan + land)', 'Bull case', 'Book value per share (Mar-26)', 'GAM target', 'Bear case'], series: [{ name: '₹/share', values: [price, r(X.bestCase), SC.bull.tp, r(bvps26), V.tp, SC.bear.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What FACT does', kicker: 'The business', title: 'A 1943 Kochi fertiliser maker: one complex fertiliser, one straight fertiliser, an idle caprolactam plant',
  blocks: [
    { p: `The Fertilisers and Chemicals Travancore is a central-government company (the President of India holds 90%) with two complexes in Kochi, Kerala: **Udyogamandal** (ammonia, ammonium sulphate, caprolactam) and **Cochin Division** at Ambalamedu (Factamfos, sulphuric and phosphoric acid). Its main product is **Factamfos**, a complex fertiliser of grade NP 20:20:0:13 (20% nitrogen, 20% phosphate, 13% sulphur); it also makes **ammonium sulphate** and trades imported MOP, DAP, TSP, NPK and SSP. Installed capacity is ${n0(C.capacity.factamfos / 1000)} thousand t of Factamfos, ${n0(C.capacity.ammoniumSulphate / 1000)} thousand t of ammonium sulphate and ${n0(C.capacity.caprolactam / 1000)} thousand t of caprolactam; in FY26 it made ${n1(C.fy26.production.totalNP / 1e5)} lakh t of NP and ${n1(C.fy26.production.ammoniumSulphate / 1e5)} lakh t of ammonium sulphate (both above nameplate) and sold ${n1(C.fy26.salesVolumes.allProducts / 1e5)} lakh t of all products. The caprolactam plant "was not operated during the year" for "viability issues". Two engineering divisions (FEDO, design; FEW, fabrication) mostly work on FACT's own projects. ${n0(C.profile.employees)} permanent employees; more than 5,500 dealers, mainly in South India.` },
    { exhibit: { type: 'table', title: 'The three segments in FY26 (₹ crore)', head: ['Segment', 'What it is', 'Revenue', 'Result before interest and tax', 'Margin', 'How prices are set'], wide: [1, 5], rows: [
      ['**Fertiliser**', 'Own Factamfos and ammonium sulphate; traded MOP, DAP, TSP, NPK, SSP, organic manure', n0(A26.fertRev), n0(A26.fertEbit), `${n1(mg(A26.fertEbit, A26.fertRev))}%`, 'Nutrient Based Subsidy per kg of N, P, K and S, fixed each season; farm prices "advised" by the Government; inputs bought at import prices'],
      ['**Petrochemical**', 'Caprolactam (nylon raw material); plant idle in FY26', n1(A26.petroRev), n0(A26.petroEbit), '–', 'Market price against Chinese imports; fixed costs continue when the plant is shut'],
      ['**Others (unallocated)**', 'Engineering divisions, rent, corporate and township costs', n0(A26.othRev), n0(A26.othEbit), '–', 'A ₹180-280 cr annual cost line in every year FY22-26'],
      { hl: true, cells: ['**Total**', '', n0(segSum(A26)), n0(A26.fertEbit + A26.petroEbit + A26.othEbit), `${n1(mg(A26.fertEbit + A26.petroEbit + A26.othEbit, segSum(A26)))}%`, 'Then: finance cost ₹250 cr, interest income ₹164 cr, unallocated income ₹12 cr → loss before tax ₹40 cr'] },
    ], source: 'Annual Report FY26, Note 48 (segment reporting)' } },
    { pair: [
      { type: 'stacked', title: 'Revenue: fertiliser is now 99.6%', unit: 'Segment revenue (₹ crore)', x: FYS, series: [{ name: 'Fertiliser', values: SA.map(a => r(a.fertRev)), fmt: 'num' }, { name: 'Petrochemical', values: SA.map(a => r(a.petroRev)), fmt: 'num' }, { name: 'Others', values: SA.map(a => r(a.othRev)), fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'column', title: 'Volumes: record NP and ammonium sulphate in FY26', unit: 'Production (lakh tonnes)', x: ['FY25', 'FY26'], series: [{ name: 'NP 20:20:0:13 (Factamfos)', values: SG.volumes.map(v => +(v.npProd / 1e5).toFixed(2)), fmt: 'n2' }, { name: 'Ammonium sulphate', values: SG.volumes.map(v => +(v.asProd / 1e5).toFixed(2)), fmt: 'n2' }], labels: 'all', source: 'Annual Report FY26, Board\'s report' },
    ] },
    { callout: `**So what:** FY26 shows the problem in one year. Volumes were records, revenue rose 41%, and the fertiliser segment still earned only ₹${n0(A26.fertEbit)} cr (${n1(mg(A26.fertEbit, A26.fertRev))}%), because the subsidy and the farm price are set by the Government while sulphur, sulphuric acid, phosphoric acid and LNG are bought at world prices. After the unallocated costs and ₹250 cr of interest there is nothing left for shareholders. FACT is a price-taker on both sides.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: 80 years old, rescued by Government loans and land sales',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1943-47', 'Incorporated in 1943; ammonium sulphate production from 1947 at Udyogamandal (10,000 t a year)', 'One of India\'s oldest fertiliser makers; old plant and land around Kochi'],
      ['1960-62', 'Kerala State PSU in 1960; the Government of India became the major shareholder on 15-Aug-1962', 'Run by the Department of Fertilizers since'],
      ['Mar-2016', '₹1,000 cr plan loan from the Government "to maintain the operations of the Company", merged with the older ₹282.73 cr loan and interest into one 13.5% loan', `The loan (₹${n0(BS.goiLoan)} cr) and its unpaid interest (₹${n0(BS.goiAccruedInterest)} cr) are now ₹${n0(BS.goiTotal)} cr`],
      ['FY19-20', 'Land sales: 150.9 acres to BPCL (net ₹244.6 cr); 481.79 acres to the Government of Kerala for ~₹970 cr (Cabinet approval 24-Jul-2019)', `Other income ₹${n0(A.otherIncome[ix('FY19')])} cr (FY19) and ₹${n0(A.otherIncome[ix('FY20')])} cr (FY20); FY20 EPS ₹${n2(A.eps[ix('FY20')])}`],
      ['FY21-23', 'High subsidies and fertiliser prices after COVID and the Russia-Ukraine war', `EBITDA ₹${n0(A.ebitda[ix('FY21')])}-${n0(A.ebitda[ix('FY23')])} cr; net worth turned positive in FY22; FY23 profit ₹${n0(A.pat[ix('FY23')])} cr`],
      ['2023-24', 'PSU re-rating: the stock went from ~₹220 (Apr-2023) to a weekly close of ₹1,134 (21-Jun-2024)', 'Market value ~₹73,000 cr at the peak while FY24 profit was ₹128 cr'],
      ['FY25', 'Caprolactam plant idle; profit ₹41 cr', 'Accrued Government-loan interest reclassified into borrowings (FY25 restated)'],
      ['26-Sep-2025', 'NCLT approves the resolution plan of FACT-RCF Building Products, the 50:50 joint venture with RCF', 'Consolidation stopped from FY26 (investment fully provided earlier); FACT appealing over 11 acres of its land'],
      ['FY26', 'West Asia conflict: sulphur and sulphuric acid prices up, rupee weaker, RLNG short', `Record volumes, revenue ₹${n0(A.sales[b])} cr, loss ₹${n0(-A.pat[b])} cr; no dividend`],
      ['Jun-Sep 2026', 'Q1FY27 loss ₹61.9 cr; plants shut after June for want of raw materials (results note 4, 14-Aug-2026); ~₹438 cr penal-interest claim reported (2-Sep-2026)', 'FY27 starts with a loss; restructuring still pending'],
    ], source: 'Annual Reports FY23-26, results filings, PIB / PM India (24-Jul-2019), PSU Watch (4-Jan-2019), press report (2-Sep-2026), Screener.in prices' } },
    { callout: `**Corporate actions:** no bonus, split, buyback or new equity in the last decade; 64.71 crore shares. Dividend for FY25: ₹0.39 a share (₹25 cr), raised from the board's ₹0.20 after a Government direction in July 2025 (Annual Report FY25); none for FY26 (FACT has asked for an exemption from the Government's minimum-dividend rule). The market value at ${n0(price)} is ₹${n0(mcap)} cr, ${n1(price / bvps26)}x book value of ₹${n2(bvps26)} a share.` },
  ],
};

module.exports = { narrative, business, history };
