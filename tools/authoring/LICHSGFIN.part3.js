// LIC Housing Finance report, part 3: franchise and book mix, spread and NIM, asset quality and credit cost.
const X = require('./LICHSGFIN.ctx');
const { C, SG, F, fin, fi, n0, n1, n2, Q1, QC, kp } = X;
const AQ = SG.assetQualityJun26, STG = SG.stages;
const Y = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const franchise = {
  id: 'franchise', nav: 'Franchise & loan mix', kicker: 'Franchise', title: 'Franchise: a prime home-loan book that is slowly adding LAP and developer loans',
  blocks: [
    { p: `Disbursements were ₹${n0(kp('FY22').disbursements)} cr in FY22 and ₹${n0(kp('FY26').disbursements)} cr in FY26: 2% a year. Home loans were 82% of FY26 disbursements and LAP 14%; developer loans fell to ₹1,964 cr (₹3,776 cr in FY25) as the company held out for a ~10.5% rate. For FY27 the board budgeted ~₹78,000 cr (₹73,000 cr retail, ₹4,500 cr construction finance); management targets ₹15,000 cr of LAP and lease-rental loans and ₹4,000 cr of developer loans (aiming for ₹7,000-8,000 cr). In Q1 disbursements rose 14.5% to ₹${n0(Q1.disbursements)} cr (home loans +8%, LAP +20%, developer ₹${n0(Q1.disbProject)} cr vs ₹156 cr).` },
    { pair: [
      { type: 'stacked', title: 'Home loans are 84% of the book; LAP is the part growing', unit: 'Loan book (₹ \'000 crore)', x: ['Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], series: [
        { name: 'Home loans', values: [SG.annual[0], SG.quarterly[0], SG.annual[1], SG.quarterly[1]].map(r => +(r.ihl / 1000).toFixed(1)), fmt: 'num' },
        { name: 'LAP (non-housing individual)', values: [SG.annual[0], SG.quarterly[0], SG.annual[1], SG.quarterly[1]].map(r => +(r.nhi / 1000).toFixed(1)), fmt: 'num' },
        { name: 'Commercial + project', values: [SG.annual[0], SG.quarterly[0], SG.annual[1], SG.quarterly[1]].map(r => +((r.nhc + r.pf) / 1000).toFixed(1)), fmt: 'num' }], minLabel: 15, source: 'Q4FY26 and Q1FY27 investor updates' },
      { type: 'column', title: 'Disbursements by product: LAP +20% a year, developer loans volatile', unit: 'Disbursements (₹ \'000 crore)', x: ['FY25', 'FY26'], series: [
        { name: 'Home loans', values: SG.annual.map(r => +(r.disb.ihl / 1000).toFixed(1)), fmt: 'num' }, { name: 'LAP', values: SG.annual.map(r => +(r.disb.nhi / 1000).toFixed(1)), fmt: 'num' },
        { name: 'Developer', values: SG.annual.map(r => +(r.disb.pf / 1000).toFixed(1)), fmt: 'num' }], labels: 'all', source: 'Q4FY26 investor update p18' },
    ] },
    { p: `The leak is repayments. A 15% rise in disbursements becomes 4% book growth because prepayments ran at ${Q1.prepaymentRate}% of the opening book (Q1FY27, annualised; 12.0% in FY26, 9.4% in FY25) and borrowers moved to banks. ${QC.btOut}. Management now offers matching rates to "prime... big-ticket" customers who ask to leave, which keeps the loan but at a lower yield.` },
    { callout: '**Our view:** LICHFL\'s franchise is its reach (LIC agents, 303 offices, a trusted name) and its low cost. It is not a pricing franchise: in its core product it is the price-taker. We give it 7-9% book growth, below the 8-10% guidance for FY27, because the first quarter added only 0.4%.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread and NIM: the book yields 9.1%, new loans 8.25%; the margin has further to fall',
  blocks: [
    { p: `On the company's figures the portfolio yield fell from ${Q1.yieldPrior}% to ${Q1.yield}% in the year to Jun-2026 and the cost of funds from ${Q1.costOfFundsPrior}% to ${Q1.costOfFunds}%: the spread narrowed from 2.10% to ${Q1.spread}% and NIM from ${Q1.nimPrior}% to ${Q1.nim}%. Two things drove it: the 2025 rate cuts were passed on to the whole floating book (a 25bp cut in April reached two-thirds of the book only from July 2025), and competition from banks forced lower rates on new and retained loans. New loans in Q1 yielded ${Q1.incrementalYield}% (LAP ${Q1.incrementalYieldNhi}%), well below the 9.12% book; new money cost ${Q1.incrementalCof}%. As old loans repay, the book yield drifts toward the new-loan yield.` },
    { exhibit: { type: 'table', title: 'Margin build, % (our basis: on the average loan book / average borrowings)', head: ['', ...Y, 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Yield on loans', ...[...Y, 'FY27E', 'FY28E', 'FY29E'].map(y => n2(fin.yieldOnAum[fi(y)]))],
      ['Cost of funds', ...[...Y, 'FY27E', 'FY28E', 'FY29E'].map(y => n2(fin.costOfFunds[fi(y)]))],
      ['Spread', ...[...Y, 'FY27E', 'FY28E', 'FY29E'].map(y => n2(fin.spread[fi(y)]))],
      { hl: true, cells: ['**NIM**', ...[...Y, 'FY27E', 'FY28E', 'FY29E'].map(y => `**${n2(fin.nim[fi(y)])}**`)] },
      ['Company NIM (reported)', '–', '2.29', '–', '–', '2.73', '2.68', '~2.6 (guided)', '–', '–'],
    ], source: 'Screener.in (consolidated), company; GAM estimates. Company NIM FY22 from AR FY2021-22; FY25-26 from AR FY2025-26.' } },
    { callout: `**Our forecast:** yield {{F.yieldOnAum.0|pct}} / {{F.yieldOnAum.1|pct}} / {{F.yieldOnAum.2|pct}} and cost of funds {{F.costOfFunds.0|pct}} → {{F.costOfFunds.2|pct}}, so NIM on our basis of {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}, in line with the company's ~2.6% guidance for FY27 and with PL Capital (2.6% / 2.5%). The upside risk is a faster LAP and developer mix; the downside is another round of rate cuts that banks pass on first.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: home loans are clean; the old developer book is 1-in-5 bad and still being worked out',
  blocks: [
    { p: `Stage 3 loans (90+ days overdue) fell from 4.64% in FY22 to ${kp('FY26').gnpa}% in FY26 and ${Q1.stage3}% in Jun-2026; Stage 2 from 3.58% to ${STG.jun26.s2}% in a year. Total ECL provisions were ₹${n0(Q1.ecl)} cr (₹${n0(Q1.eclPrior)} cr a year earlier), covering Stage 3 at ${Q1.pcrStage3}%. The split matters: ${AQ.rows.map(r => `${r[0].toLowerCase()} ${r[2]}% (₹${n0(r[1])} cr)`).join(', ')}. Commercial and developer loans are ~4% of the book and ~41% of the bad loans. Beyond the balance sheet, about ₹3,000 cr has been technically written off and is still pursued (SARFAESI, DRT, NCLT, settlements).` },
    { exhibit: { type: 'table', title: 'Stages and provisions', head: ['', 'Jun-25', 'Jun-26'], rows: [
      ['Stage 1 / 2 / 3 (% of exposure)', `${STG.jun25.s1} / ${STG.jun25.s2} / ${STG.jun25.s3}`, `${STG.jun26.s1} / ${STG.jun26.s2} / ${STG.jun26.s3}`],
      ['ECL Stage 1 / 2 / 3 (₹ cr)', `${n0(STG.jun25.ecl1)} / ${n0(STG.jun25.ecl2)} / ${n0(STG.jun25.ecl3)}`, `${n0(STG.jun26.ecl1)} / ${n0(STG.jun26.ecl2)} / ${n0(STG.jun26.ecl3)}`],
      ['Stage 3 provision cover', `${STG.jun25.pcr3}%`, `${STG.jun26.pcr3}%`],
      ['Impairment in the quarter (₹ cr)', n0(Q1.impairmentPrior), n0(Q1.impairment)],
    ], source: 'Q1FY27 investor update p15, p21' } },
    { p: `**Credit cost.** Impairment fell from ₹1,988 cr (FY22, 0.82% of loans) to ₹261 cr (FY25) and ₹554 cr (FY26, ${n2(fin.creditCost[fi('FY26')])}%). Q1FY27 was a ₹164 cr write-back: ₹132 cr of ECL released and ₹32 cr of recoveries from written-off loans, which from this year sit in impairment rather than other income. ${QC.recoveries}. Management keeps its 10-15bp guidance for FY27; a ~₹500 cr restructured account could be upgraded (and provisions released) in Q2 if the auditors agree.` },
    { callout: '**Our forecast:** credit cost of {{F.creditCost.0|pct}} in FY27E (recoveries offset new provisions, close to PL Capital\'s 5bp), {{F.creditCost.1|pct}} in FY28E and {{F.creditCost.2|pct}} in FY29E as recoveries fade and LAP and developer loans, which carry 3-20% Stage 3 today, become a larger share. Lower Stage 3 cover (48% vs 51%) is fine for home loans (collateral at ~48% loan-to-value) but thin for developer loans.' },
  ],
};

module.exports = { franchise, spread, quality };
