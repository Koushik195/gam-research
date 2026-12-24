// RBL Bank report, part 4: capital and the ENBD deal, ROA → ROE tree, moat, Q1FY27 and guidance, earnings quality.
const X = require('./RBLBANK.ctx');
const { C, F, A, AS, fin, fi, n0, n1, n2, pc, Q1, EN, G27, QK, price, bvps26, bvProForma, epsEx27, bvEx27, roeEx27, roeTw27, avgNwTw27, sharesNow, shares26, raise, carryEngine, ppopF, ciF, bankCI, HS } = X;

const enRows = [
  ['Shares (crore)', n1(shares26), n1(sharesNow), pc((sharesNow / shares26 - 1) * 100)],
  ['FY27E EPS (₹, year-end shares)', n2(epsEx27), n2(F.eps[0]), pc((F.eps[0] / epsEx27 - 1) * 100)],
  ['Book value per share, Mar-27E (₹)', n1(bvEx27), n1(F.bvps[0]), pc((F.bvps[0] / bvEx27 - 1) * 100)],
  ['FY27E ROE (%)', `${n1(roeEx27)}%`, `${n1(roeTw27)}% (time-weighted)`, `${n1(roeTw27 - roeEx27)}pp`],
  ['Equity ÷ advances, Mar-27E (%)', `${n1(bvEx27 * shares26 / F.aum[0] * 100)}%`, `${n1(F.equityToAum[0])}%`, ''],
];
const capital = {
  id: 'capital', nav: 'Capital & the ENBD deal', kicker: 'Capital', title: 'Emirates NBD\'s ₹26,016 cr: 60% control at ~1x book, a 33% capital ratio and a long wait for returns',
  blocks: [
    { p: `On 18-Oct-2025 RBL agreed to issue up to 95.9 cr shares at ₹280 to Emirates NBD Bank (PJSC), the UAE's most profitable bank and the third largest in the GCC by assets (company presentation), for up to 60% of the enlarged capital (minimum 51%), with a mandatory open offer for another 26% at ₹280 and the amalgamation of ENBD's three Indian branches into RBL for further shares at ₹280. After RBI, SEBI, CCI, DPIIT and UAE central-bank approvals, the open offer ran from 1-Jun-2026 at ₹282.38 (₹280 plus interest); with the stock at ~₹350-380 nobody had tendered by 3-Jun, and the final count is not in our sources. On 18-Jun-2026 ENBD was allotted ${n1(EN.shares / 1e7)} cr shares for ₹${n0(EN.amountCr)} cr (USD 2.75 bn), taking it to exactly 60% and promoter status; five ENBD nominees joined the board. The price was ~1.03x Mar-26 book (₹${n0(bvps26)}) and ~0.7x the 30-Sep-2026 share price.` },
    { p: `**Share count at ${X.ASOF_TXT}:** ${n1(sharesNow)} cr shares (capital ₹1,549 cr at Jun-26 plus small ESOP allotments), ENBD 60.0% in the Jun-2026 pattern. The branch amalgamation, awaiting approvals, will add shares at ₹280 (number not disclosed), so it is not in our model. **Has it changed how the street values RBL?** Partly: brokers still use P/(adjusted) book, but the Buy-rated ones moved from ~1.1-1.3x to 1.4x FY28E book (ICICI Securities 1.3x to 1.4x in Jul-2026), citing ENBD's funding and rating benefits; HSIE stays at 0.9x (residual income), arguing the franchise handicaps outweigh the deal. No broker values ENBD's ownership as a takeover premium: at 60% it already owns control.` },
    { exhibit: { type: 'table', title: 'What the ENBD issue does to FY27E (our estimates)', head: ['', 'Without the issue', 'With the issue (our base)', 'Change'], rows: enRows, source: `GAM Research. "Without" removes the ₹${n0(raise)} cr and the post-tax interest the engine credits it with (half a year at ${AS.costOfFunds[0]}%: ~₹${n0(carryEngine)} cr); everything else unchanged.` } },
    { pair: [
      { type: 'column', title: 'Capital adequacy: from 14% to 33% overnight', unit: 'CRAR (%), quarter-end', x: QK.map(q => q.q), series: [{ name: 'CRAR', values: QK.map(q => q.crar), fmt: 'pct' }], labels: 'all', min: 0, max: 40, highlight: 'Q1FY27', source: 'Q1FY27 presentation p6-p7; Q4FY26 presentation p3' },
      { type: 'line', title: 'Equity ÷ advances: ~15% to ~32%, back to ~26% by FY29E', unit: 'Net worth ÷ net advances (%), March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Equity ÷ advances', ref: 'fin.equityToAum', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Our view:** the deal was struck at about book value and is roughly neutral for book per share; EPS on the year-end count falls by about half in FY27E and ROE drops to ~${n1(roeTw27)}% because the money earns only what it saves on funding until it is lent. At ~20% loan growth and an 8% payout, equity ÷ advances is still ~{{F.equityToAum.2|pct}} in FY29E, about twice the pre-deal level: RBL will carry excess capital for years.` },
  ],
};

const cols = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'].map(fi);
const r2 = v => (v == null || !isFinite(v) ? '–' : (Math.round(v * 100) / 100).toFixed(2));
const lineOf = (name, fn, hl) => ({ hl, cells: [hl ? `**${name}**` : name, ...cols.map(i => { const v = fn(i); return hl ? `**${r2(v)}**` : r2(v); })] });
const avgA = i => fin.avgAum[i] ?? (fin.aum[i] + fin.aum[i - 1]) / 2;
const oiPct = i => fin.otherIncome[i] / avgA(i) * 100, ppopPct = i => fin.nim[i] + oiPct(i) - fin.opexPct[i];
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From ROA to ROE: ROA recovers toward ~1.1-1.3%, but leverage halves, so ROE stays ~6-7%',
  blocks: [
    { p: 'A bank\'s ROE is its return on assets times leverage. RBL\'s problem before the deal was ROA (~0.5% in FY25-FY26, as card and microfinance losses ate a decent pre-provision margin); after the deal it is leverage (equity is ~20% of assets). ROA recovers in our model, ROE much less.' },
    { exhibit: { type: 'table', title: 'ROA tree, % of average advances', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      lineOf('Interest earned (all assets)', i => fin.yieldOnAum[i]),
      lineOf('− Interest expended', i => fin.yieldOnAum[i] - fin.nim[i]),
      lineOf('= NII', i => fin.nim[i], true),
      lineOf('+ Other income (fees, treasury)', oiPct),
      lineOf('− Operating expenses', i => fin.opexPct[i]),
      lineOf('= Pre-provision profit', ppopPct, true),
      lineOf('− Provisions (credit cost)', i => fin.creditCost[i]),
      lineOf('− Tax', i => (ppopPct(i) - fin.creditCost[i]) * (1 - fin.pat[i] / fin.pbt[i])),
      lineOf('= ROA on advances', i => fin.roaAum[i], true),
      lineOf('× Average advances ÷ average equity (x)', i => fin.roe[i] / fin.roaAum[i]),
      lineOf('= ROE (%)', i => fin.roe[i], true),
    ], source: `Company, Screener.in; GAM estimates. ROA on total assets: {{fin.roa.11|pct}} FY26, {{F.roa.1|pct}} FY28E. FY27E uses opening and closing equity; time-weighted FY27E ROE ~${n1(roeTw27)}%, leverage ~${n1(F.avgAum[0] / avgNwTw27)}x.` } },
    { callout: `**What changes:** pre-provision profit rises as funding costs fall and costs grow slower than income (bank cost-to-income ${n1(bankCI(fi('FY26')))}% FY26 to ${n1(ciF[1])}% FY28E on our numbers); provisions fall from cards normalising. ROA on total assets reaches {{F.roa.1|pct}} in FY28E, close to management's "1% zip code" and below Motilal Oswal's ~1.5%. But average advances are only ~${n1(F.avgAum[1] / ((F.netWorth[0] + F.netWorth[1]) / 2))}x equity in FY28E (~${n1(fin.avgAum[fi('FY26')] / ((fin.netWorth[fi('FY25')] + fin.netWorth[fi('FY26')]) / 2))}x in FY26), so ROE is {{F.roe.1|pct}}. Double-digit ROE, management's aspiration for three to four years out, needs ROA near 1.5% and a much bigger balance sheet on the same equity.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: no moat yet; the parent is the best asset it has',
  blocks: [
    { verdicts: [
      ['Low-cost deposits', 'Weak', 'CASA 25% on daily averages, peak SA rate 6%; deposits fell 10% QoQ when bulk money was let go.', 'The core disadvantage versus large banks.'],
      ['Credit-card franchise', 'Moderate', '4.65 mn cards, direct sourcing 90% of acquisitions, co-brands; but ~11-12% credit cost for several quarters.', 'Scale without pricing power; earnings depend on the credit cycle.'],
      ['Underwriting', 'Mixed', 'Near-zero losses outside cards and microfinance for 2-3 years; three stress cycles since FY20.', 'Better than its record suggests in secured and wholesale; unproven in unsecured.'],
      ['Strategic owner', 'Strong', 'ENBD (60%), AAA ratings, Gulf NRI corridor, trade flows.', 'A real edge in funding and corporate access, if executed.'],
      ['Cost efficiency', 'Weak', `Cost-to-income ${n1(bankCI(fi('FY26')))}% FY26 on our basis (company 68.5%); 64.7% in Q1FY27.`, 'Sub-scale; operating leverage is the main profit lever.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Q1FY27 presentation and call; Q4FY26 presentation; GAM Research' },
    { callout: '**Verdict: no moat today.** RBL has scale in cards and a respectable mid-market corporate book, but nothing competitors cannot copy, and a deposit base that makes it a price-taker. ENBD gives it the chance to build one on the liability side; we would not pay for that until the CASA ratio and cost of funds show it.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: profit +${Q1.patGrowth}% on lower costs; margins, deposits and card losses still under pressure`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (standalone, ₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Net interest income', n0(Q1.nii), `+${Q1.niiGrowth}%`, 'NIM 4.13%, −28bp QoQ'], ['Other income', n0(Q1.otherIncome), '−10%', `Core fee ₹${n0(Q1.coreFee)} cr (+16%); lower treasury`],
      ['Operating expenses', n0(Q1.opex), '−8%', 'Cost-to-income 64.7%'], ['Operating profit', n0(Q1.ppop), '+31%', ''], ['Provisions', n0(Q1.provisions), '+35%', 'Cards ₹575 cr'],
      ['Net profit', n0(Q1.pat), `+${Q1.patGrowth}%`, `ROA 0.57%; Screener consolidated ₹${Q1.screenerConsolidatedPat} cr`], ['Advances', n0(Q1.advances), `+${Q1.advGrowth}%`, '+2% QoQ'], ['Deposits', n0(Q1.deposits), `+${Q1.depGrowth}%`, '−10% QoQ'],
    ], source: 'Q1FY27 presentation p6, p9; Q1FY27 call (17-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management guided (17-Jul-2026)', head: ['Item', 'Guidance'], wide: [1], rows: [
      ['NIM', G27.nim], ['Card credit cost', G27.cardCreditCost], ['ROA', G27.roa], ['ROE', G27.roe], ['Cost-to-income', G27.costToIncome], ['Deposits', G27.deposits], ['Loan growth', G27.loanGrowth], ['Tax rate', G27.tax], ['Liability run-down', G27.liabilityRundown],
    ], source: 'Q1FY27 earnings call transcript' } },
    { callout: `**Our read:** the quarter's profit beat came from lower costs, not from the business: NII missed broker estimates (Motilal Oswal: ~6% miss), deposits shrank and card slippages rose. Our FY27E profit of ₹{{F.pat.0|num}} cr needs ~₹${n0((F.pat[0] - Q1.screenerConsolidatedPat) / 3)} cr a quarter for Q2-Q4 (Q1: ₹${Q1.pat} cr standalone), which assumes both the NIM step-up and the card normalisation arrive. HSIE has ₹${n0(HS.fy27.pat)} cr.` },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean on paper, with three things to watch',
  blocks: [
    { bullets: [
      '**Write-offs flatter NPA ratios.** Card NPAs are provided at 70% at 90 days overdue and in full at 120 days, then written off; PCR including technical write-offs is 95%. NPA ratios are therefore not comparable with banks that hold bad loans longer; credit cost is the better gauge.',
      '**Treasury income swings.** Other income fell 10% in Q1FY27 because Q1FY26 had large bond gains; FY26 other income included ~₹390 cr beyond core fees. We forecast ~₹200 cr a year.',
      '**Low tax rate.** FY26 effective tax ~21%, FY25 a net tax credit of ₹21 cr (consolidated); management attributes the ~22% rate to tax-free GIFT City income. We use 23%.',
      '**IBPC and year-end flows.** The bank used inter-bank participation certificates (₹4,000 cr ran off in Q1) and saw ~₹5,000 cr of one-off CASA at Mar-26: quarter-end ratios can mislead; we use averages where disclosed.',
      '**Consolidated vs standalone.** Screener\'s consolidated Q1FY27 profit (₹234 cr) is below standalone (₹254 cr); the presentation gives no consolidated quarter, so we cite standalone quarterly figures (gap noted).',
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing we found suggests misstatement (we found no qualified audit opinion in the sources we read; the FY26 annual report was not read in full); but write-off-driven NPA ratios, IBPC use and treasury swings make reported ratios less informative than the headline suggests. Expected-credit-loss rules for banks (the CFO said RBL will move "from next year along with the other banks") will test the provisioning of the card book.' },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
