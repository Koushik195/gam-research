// Central Bank of India report, part 4: capital and the government stake, ROA → ROE tree, moat, Q1FY27 and guidance,
// earnings quality.
const X = require('./CENTRALBK.ctx');
const { AK, QK, Q1, G27, F, fin, fi, n0, n1, n2, pc, price, shares, mps, gov, bankCI, ciF } = X;

const capital = {
  id: 'capital', nav: 'Capital & the government stake', kicker: 'Capital', title: 'Capital: enough for growth (CET1 16.5%), but the government must still sell ~6% of the bank',
  blocks: [
    { p: `CET1 rose from 11.48% (Mar-22) to 16.54% (Jun-26) and CRAR to 18.28%, almost entirely from retained profit (the only equity raised since FY22 was the ₹1,500 cr QIP in Q4FY25). The board holds an approval to raise up to ₹7,000 cr of equity or Basel III bonds, but the MD & CEO said in July 2026: "we don't have any plan for raising capital as of now". Expected-credit-loss rules would cost ~80bp of CET1 if taken at once.` },
    { p: `**The government stake.** Listing rules require at least 25% public shareholding; state-owned banks had until 1-Aug-2026 under a 2024 extension. The government held 93.08% until Dec-2024, 89.27% after the QIP and ${gov}% after the May-2026 offer for sale (36.2 cr base shares plus an equal green shoe, ₹31 floor, 8.6% below the previous close; 2.35x subscribed on day one). So the deadline passed with the bank ~${n1(mps.sellPct)} points short; we found no dated notice (on or before 30-Sep-2026) of a further extension. The rest can come as another OFS (no dilution, but supply: ~${n0(mps.sellShares)} cr shares, ~₹${n0(mps.sellValue)} cr at ₹${n2(price)}) or a QIP (~${n0(mps.qipShares)} cr new shares, ${n1(mps.qipPct)}% more shares; at today's price, below book, it would cut FY27E book per share by ~${n1(Math.abs(mps.bvDil))}%).` },
    { pair: [
      { type: 'column', title: 'CET1 and CRAR: rebuilt from retained profit', unit: '% of risk-weighted assets', x: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], 'Jun-26'], series: [{ name: 'CET1', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => AK[y].cet1), QK.at(-1).cet1], fmt: 'pct' }, { name: 'CRAR', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => AK[y].crar), QK.at(-1).crar], fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Corporate presentation p5 (30-Sep-2026); Q1FY27 presentation p25' },
      { type: 'line', title: 'Equity ÷ advances drifts down as loans grow ~15%', unit: 'Net worth ÷ net advances (%), March', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Equity ÷ advances', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Our view:** capital is not the constraint for FY27-FY28 at 14-16% loan growth; the share supply is. We do not put a QIP in the base case (management says none is planned), and we show its arithmetic as a risk. An OFS does not change our per-share numbers, but each one so far has been priced at a discount and has weighed on the stock (−7.9% on the OFS day).' },
  ],
};

const cols = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null || !isFinite(v) ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const avgA = i => fin.avgAum[i] ?? (fin.aum[i] + fin.aum[i - 1]) / 2;
const oiPct = i => fin.otherIncome[i] / avgA(i) * 100, ppopPct = i => fin.nim[i] + oiPct(i) - fin.opexPct[i];
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ~0.9% ROA on 13-14x leverage gives ~12% ROE; recoveries are a big part of it',
  blocks: [
    { p: 'A bank\'s ROE is its return on assets times leverage. Central Bank is highly leveraged (equity ~7% of assets), so a modest ROA of ~0.9% on total assets becomes a 12-13% ROE. The table shows the tree per rupee of average advances (the engine\'s denominator).' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average advances', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest earned (all assets)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expended', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= NII', i => fin.nim[i], true),
      lineOf('+ Other income (fees, treasury, recoveries)', oiPct),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', ppopPct, true),
      lineOf('− Provisions (credit cost)', i => fin.creditCost[i]),
      lineOf('− Tax', i => (ppopPct(i) - fin.creditCost[i]) * (1 - fin.pat[i] / fin.pbt[i])),
      lineOf('= ROA on advances', i => fin.roaAum[i], true),
      lineOf('× Average advances ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: `Company, Screener.in; GAM estimates. ROA on total assets: ${n2(fin.roa[11])}% FY26, ${n2(fin.roa[12])}% / ${n2(fin.roa[13])}% / ${n2(fin.roa[14])}% FY27-29E (company: 0.89% FY26, 1.00% Q1FY27).` } },
    { callout: `**What it shows:** other income (mostly recoveries and treasury) adds ~2% of advances, about as much as provisions take away plus more; if write-off recoveries halved, ROE would lose ~2 points. Bank-style cost-to-income (other income counted as income) is ${n1(bankCI(fi('FY26')))}% FY26 on our consolidated basis (company: 58.6%) and ${n1(ciF[0])}% / ${n1(ciF[1])}% / ${n1(ciF[2])}% in FY27-29E, inside the <56% guidance only in FY27E.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real deposit franchise, no lending edge',
  blocks: [
    { verdicts: [
      ['Low-cost deposits', 'Strong', 'CASA 46.6%, cost of deposits 4.60%; 65% of branches rural/semi-urban; only ₹765 cr inter-bank.', 'The one durable advantage: cheap, sticky money.'],
      ['Distribution', 'Moderate', '4,605 branches, 13,890 business correspondents, government business centres.', 'Wide reach, but many branches are small and costly.'],
      ['Underwriting', 'Mixed', 'Agri GNPA 5.82%, MSME 5.19%; retail 1.00%, corporate 0.65%; 0.29% quarterly slippage.', 'Better than its history; agri/MSME remain weak.'],
      ['Cost efficiency', 'Weak', `Cost-to-income 58.6% FY26 (company), staff cost 37% of income.`, 'Sub-scale versus large PSU banks; staff cost is 36% of income.'],
      ['Owner support', 'Moderate', `Government ${gov}%; recapitalised the bank through FY22.`, 'Lowers tail risk; also brings policy lending and share-sale overhang.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q1FY27 presentation and call; corporate presentation (30-Sep-2026); GAM Research' },
    { callout: '**Verdict: a narrow liability-side advantage, no moat on the asset side.** The CASA base is hard to copy and explains why the bank survived PCA; on lending it is a price-taker competing with larger state banks for the same corporate and RAM borrowers.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: profit +${Q1.patYoy}% on lower provisions; other income −44%`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (standalone, ₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Net interest income', n0(Q1.nii), `+${Q1.niiYoy}%`, 'NIM 3.06% (−10bp)'], ['Other income', n0(Q1.otherIncome), '−44%', `Fees ₹${Q1.coreFee} cr (+10%), treasury ₹${Q1.treasury} cr (₹664 cr), other receipts ₹${Q1.otherReceipts} cr (₹664 cr)`],
      ['Operating expenses', n0(Q1.opex), '−5%', 'Retirement benefits ₹339 cr (₹515 cr); cost-to-income 55.4%'], ['Operating profit', n0(Q1.ppop), '−5%', ''],
      ['Provisions (ex-tax)', n0(Q1.provisionsExTax), '−23%', 'Credit cost 0.40% annualised'], ['Net profit', n0(Q1.pat), `+${Q1.patYoy}%`, 'ROA 1.00%, ROE 14.92%; consolidated ₹1,324 cr (+3%)'],
      ['Gross advances', n0(354348), `+${Q1.advancesYoy}%`, `+${Q1.advancesQoq}% QoQ`], ['Deposits', n0(478972), `+${Q1.depositsYoy}%`, 'CASA 46.61%'],
    ], source: 'Q1FY27 presentation p10-p18, p27; Q1FY27 call (17-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'FY27 guidance vs Q1 (presentation p49)', head: ['Item', 'FY27 guidance', 'Q1FY27'], rows: [
      ['Advances growth', G27.advancesGrowth, '28.58%'], ['Deposit growth', G27.depositGrowth, '11.68%'], ['CASA', G27.casa, '46.61%'], ['NIM', G27.nim, '3.06%'], ['Gross / net NPA', `${G27.gnpa} / ${G27.nnpa}`, '2.60% / 0.49%'],
      ['Slippage', G27.slippage, '0.29%'], ['Credit cost', G27.creditCost, '0.40%'], ['ROA', G27.roa, '1.00%'], ['Cost-to-income', G27.costToIncome, '55.40%'],
    ], source: 'Q1FY27 presentation p49' } },
    { callout: `**Our read:** a clean quarter on the lending side and a weak one on other income. Our FY27E profit of ₹{{F.pat.0|num}} cr needs ~₹${n0((F.pat[0] - Q1.consolidatedPat) / 3)} cr a quarter for Q2-Q4 (Q1: ₹${n0(Q1.consolidatedPat)} cr), which assumes write-off recoveries return toward the guided ₹2,200-2,500 cr for the year.` },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: real profits, but lumpy other income and a book that includes items the bank itself excludes',
  blocks: [
    { bullets: [
      '**Write-off recoveries.** ₹2,100 cr recovered from written-off loans in FY26 (≈ a third of FY26 PBT of ₹6,597 cr) sits in other income. It is cash, but it runs off as the ₹32,900 cr pool ages; we fade it.',
      '**Treasury income swings.** ₹1,162 cr in FY26, ₹276 cr in Q1FY27 (₹664 cr a year earlier). We assume ~₹800 cr a year.',
      '**Tax.** A ₹632 cr deferred-tax write-down in Q4FY26 on moving to the 25.17% regime depressed FY26 profit; FY27 onward is at ~25.5%.',
      `**Book value.** Screener's book per share (₹${n2(X.bookJun26)} at Jun-26) is above the bank's reported ₹${n2(X.bvCoJun26)}; the gap (~₹${n1(X.bookJun26 - X.bvCoJun26)} a share) is probably revaluation reserves and/or deferred tax assets that the bank leaves out (our inference). Our model, our P/B history and the multiple all use Screener's book, so they are consistent; on the bank's book less net NPAs the stock trades at ${n2(X.pabvCo)}x.`,
      '**Technical write-offs.** PCR of 95.9% includes technically written-off loans; excluding them it is 81.4%. Net NPA ratios are therefore flattered by write-offs, as at most PSU banks.',
    ] },
    { callout: '**Accounting flag: AMBER.** We found nothing that suggests misstatement (we did not read the FY26 annual report in full), but a large, declining stream of write-off recoveries and treasury gains makes reported profit less repeatable than the headline suggests, and the ECL transition will reset provisioning.' },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
