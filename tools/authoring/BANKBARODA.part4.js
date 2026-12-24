// Bank of Baroda report, part 4: capital, ROA → ROE tree, moat scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./BANKBARODA.ctx');
const { C, F, V, A, AS, fin, fi, n0, n1, n2, pc, Q1, K, G27, ECL, ctiCo, shares26, price, eclPs, raiseSh } = X;
const yrs = ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], q1 = K[2], CO = Q1.consolidated;
const pctAvg = (k, l) => { const i = fi(l); return fin[k][i] / fin.avgAum[i] * 100; };

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CRAR 16.3%, ECL will take ~1.1 points, and an ₹8,500 cr raise is planned',
  blocks: [
    { p: `CRAR was ${q1.crar}% at Jun-2026 (CET1 ${q1.cet1}%, Tier 1 ${q1.tier1}%, standalone; consolidated CRAR ${CO.crarConsol}%), down from 17.61% a year earlier as risk-weighted assets grew with 17% loan growth; Q1 absorbed the settlement. Management puts the ECL transition at "almost 110 bps on the CRAR translating into something around ₹12,000 crore", about ₹9,500-10,000 cr after the ₹2,500 cr floating provision, with the capital impact "spread over for the amortized time". It plans to raise ₹8,500 cr of equity "over a medium term outlook... up to March 2028" but "currently... I do not feel there is an immediate requirement" (24-Jul-2026). At the 30-Sep price that raise would be ~${n1(raiseSh)} cr new shares (${n1(raiseSh / shares26 * 100)}% of today's 517 cr), below book and so dilutive to book per share.` },
    { pair: [
      { type: 'column', title: 'CRAR and CET1, Jun-2025 to Jun-2026', unit: 'Standalone (%)', x: ['Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'CRAR', values: [17.61, 15.82, q1.crar], fmt: 'pct' }, { name: 'CET1', values: [14.36, 13.16, q1.cet1], fmt: 'pct' }], labels: 'all', min: 10, max: 19, source: 'Q1FY27 presentation p.26' },
      { type: 'line', title: 'Leverage: assets ÷ equity ~13x', unit: 'Total assets ÷ net worth (x), consolidated', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 8, max: 17, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Engine limit:** the lender engine proxies capital by equity ÷ advances; it has no risk-weighted assets, CET1 or CRAR forecast. With 13-14% loan growth, ~12% ROE and a 22% payout, book grows ~9-10% a year, slower than the loan book, so CRAR drifts down in our base case before any raise. The ECL hit (~₹${n1(eclPs)} a share of book) and the raise are shown as valuation sensitivities, not in the base.` },
  ],
};

const tree = yrs.map(l => [l, pctAvg('nii', l), pctAvg('otherIncome', l), -pctAvg('opex', l), -pctAvg('provisions', l), fin.taxRate[fi(l)], fin.patAttrib[fi(l)] / fin.avgAum[fi(l)] * 100, fin.roa[fi(l)], fin.assetsToEquity[fi(l)], fin.roe[fi(l)]]);
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA → ROE: ~1% on assets at 13x leverage gives 12-13% ROE; the FY23-FY25 peak needed lower provisions',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree, consolidated (% of average advances unless stated)', head: ['Year', 'NII', 'Other income', 'Opex', 'Provisions', 'Tax rate', 'Profit ÷ advances', 'ROA (assets)', 'Assets ÷ equity (x)', 'ROE'], rows: tree.map(r => [r[0], n2(r[1]), n2(r[2]), n2(r[3]), n2(r[4]), n1(r[5]), n2(r[6]), n2(r[7]), n1(r[8]), n1(r[9])]), source: 'Screener.in (consolidated), analyst presentations; GAM estimates FY27-29E' } },
    { p: 'NII on advances fell from 5.0% (FY23) to 3.9% (FY26) as loan yields repriced down and funding costs rose; lower operating costs per rupee of loans and lower provisions kept ROA near 1%. FY27E carries the NMC settlement in other income (−0.37% of advances); FY28E-FY29E carry higher ECL credit costs. ROE of 12-13% on our consolidated book (which includes revaluation reserves and is ~25% above the bank\'s own book-value definition) is roughly 2-3 points below the 15-16% the bank reports on its standalone basis.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: sovereign-backed deposits and scale; no pricing power in lending',
  blocks: [
    { verdicts: [
      ['Deposit franchise', 'Advantage', `₹16.3 lakh crore of deposits; domestic CASA ${q1.casa}%; government ownership makes deposits sticky.`, 'Durable; but CASA fell 161bp in a year and bulk deposits grew 37%.'],
      ['Scale and reach', 'Advantage', 'One of the largest PSU banks; a fifth of advances overseas; large financial-inclusion base (PMJDY market share ~15% among PSBs).', 'Durable.'],
      ['Underwriting', 'Parity', `GNPA ${q1.gnpa}%, NNPA ${q1.nnpa}%, SMA-1/2 7bp; 74% of NBFC exposure AAA.`, 'Good through FY22-FY27; the FY16 crisis shows the risk in corporate lending.'],
      ['Cost efficiency', 'Parity', `Cost-to-income ${q1.costToIncome}% (Q1FY27); IT spend >₹4,000 cr a year.`, 'Wage and pension settlements are set industry-wide.'],
      ['Loan pricing / fees', 'Disadvantage', 'Fees −20% YoY as charges were waived to win large loans; yield on advances −72bp in a year.', 'Competing on price in corporate and bulk deposits.'],
      ['Capital', 'Parity', `CRAR ${q1.crar}%, CET1 ${q1.cet1}%; ECL and growth need a raise by FY28.`, 'Government ownership limits dilution room (must stay above 51%).'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Q1FY27 presentation and analyst meet; GAM Research' },
    { callout: '**Verdict:** BoB\'s advantage is on the liability side (scale, sovereign trust), which keeps funding cheap and stable. It does not translate into pricing power on loans or fees, so returns track the PSU sector\'s cycle rather than beating it.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: a strong core quarter buried under a USD 600 mn settlement; guidance kept',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 (standalone, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Net interest income', n0(K[0].nii), n0(K[1].nii), n0(q1.nii), pc((q1.nii / K[0].nii - 1) * 100)],
      ['Non-interest income', n0(K[0].otherIncome), n0(K[1].otherIncome), n0(q1.otherIncome), pc((q1.otherIncome / K[0].otherIncome - 1) * 100)],
      ['of which fees / treasury', `${n0(K[0].fee)} / ${n0(K[0].treasury)}`, `${n0(K[1].fee)} / ${n0(K[1].treasury)}`, `${n0(q1.fee)} / ${n0(q1.treasury)}`, `${pc((q1.fee / K[0].fee - 1) * 100)} / ${pc((q1.treasury / K[0].treasury - 1) * 100)}`],
      ['Operating expenses', n0(K[0].opex), n0(K[1].opex), n0(q1.opex), pc((q1.opex / K[0].opex - 1) * 100)],
      ['Operating profit', n0(K[0].opProfit), n0(K[1].opProfit), n0(q1.opProfit), pc((q1.opProfit / K[0].opProfit - 1) * 100)],
      ['Provisions (incl. ₹5,680 cr NMC in Q1FY27)', n0(K[0].provisions), n0(K[1].provisions), n0(q1.provisions), '–'],
      ['Net profit (ex-NMC)', n0(K[0].pat), n0(K[1].pat), `${n0(q1.pat)} (${n0(q1.patExItem)})`, pc((q1.pat / K[0].pat - 1) * 100)],
      ['NIM / GNPA / NNPA (%)', `${K[0].nim} / ${K[0].gnpa} / ${K[0].nnpa}`, `${K[1].nim} / ${K[1].gnpa} / ${K[1].nnpa}`, `${q1.nim} / ${q1.gnpa} / ${q1.nnpa}`, ''],
    ], source: 'Q1FY27 presentation p.3, 7-10, 21 (24-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management guided (known by 30-Sep-2026)', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['Loan growth', G27.loanGrowth, 'Advances +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}'],
      ['Deposit growth', G27.depositGrowth, 'Funding is the balancing line'],
      ['NIM', G27.nim, 'NII ÷ advances {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}} (our basis)'],
      ['Credit cost / slippage', `${G27.creditCost}; slippage ${G27.slippage}`, '{{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} (consolidated, all provisions)'],
      ['ROA / ROE', `${G27.roa}; ROE ${G27.roe}`, 'ROA {{F.roa.0|pct}} / {{F.roa.1|pct}}; ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} (consolidated book)'],
      ['Cost-to-income', 'Not guided', `${n1(ctiCo(fi('FY27E')))}% / ${n1(ctiCo(fi('FY28E')))}% / ${n1(ctiCo(fi('FY29E')))}% (company-style; FY27E incl. the NMC item in income)`],
      ['Equity raise', G27.equityRaise, 'Not in the base (sensitivity)'],
    ], source: 'Q1FY27 analyst-meet transcript (24-Jul-2026, published 30-Jul-2026)' } },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: treasury and recoveries swing other income; the NMC item is one-off and tax-deductible',
  blocks: [
    { p: 'Three items move reported profit. Treasury income (bond trading and revaluation) swung from ₹2,226 cr in Q1FY26 to ₹44 cr in Q4FY26 and ₹893 cr in Q1FY27; recoveries from written-off accounts were ₹634 cr, ₹1,485 cr and ₹1,006 cr. Employee provisions (pension and gratuity, driven by bond yields) moved from ₹988 cr to a ₹217 cr write-back to ₹679 cr in the same quarters. And the NMC settlement (₹5,680 cr) was charged as an exceptional item in Q1FY27 (Screener nets it into other income); it was tax-deductible, so the after-tax hit was ₹4,250 cr. PL also strips interest on an income-tax refund from NII. Provision coverage of ~93% incl. write-offs and a ₹2,500 cr floating provision make reported credit costs conservative.' },
    { pair: [
      { type: 'column', title: 'Fees down, recoveries up', unit: 'Standalone, ₹ crore', x: K.map(k => k.q), series: [{ name: 'Fees', values: K.map(k => k.fee), fmt: 'num' }, { name: 'Treasury', values: K.map(k => k.treasury), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.8' },
      { type: 'column', title: 'Tax rate', unit: 'Tax ÷ PBT, consolidated (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Tax rate', ref: 'fin.taxRate', fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
