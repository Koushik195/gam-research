// Home First Finance report, part 3: franchise and AUM mix, spread and NIM, asset quality and credit cost.
const X = require('./HOMEFIRST.ctx');
const { C, SG, Q1, F, AS, n0, n1, n2, pc1 } = X;
const cc10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100); // 10bp of FY28E average AUM, after tax
const AK = C.annualKpis.filter(k => k.fy >= 'FY20'), S = SG.stages, ST = SG.states.rows;

const franchise = {
  id: 'franchise', nav: 'Franchise & AUM mix', kicker: 'Franchise', title: 'Growth comes from more branches in new states and bigger tickets, not from new products',
  blocks: [
    { p: `AUM grew from ₹${n0(AK[0].aum)} cr (FY20) to ₹${n0(AK.at(-1).aum)} cr (FY26) and ₹${n0(Q1.aum)} cr in Jun-2026. Branches went from ${AK[0].branches} to ${AK.at(-1).branches} (${Q1.branches} at Jun-26) and disbursements from ₹${n0(AK[0].disbursements)} cr to ₹${n0(AK.at(-1).disbursements)} cr a year. About half of disbursement growth now comes from volumes and half from rising ticket sizes (Prabhudas Lilladher, from the Q1 call). The book stays simple: ${C.portfolioJun26.housingLoansPct}% home loans, and LAP "has not been a very strong focus area" (CEO, Q1 call).` },
    { pair: [
      { type: 'column', title: 'Disbursements: ₹1,600 cr to ₹5,400 cr a year', unit: 'Disbursements (₹ crore)', x: AK.map(k => k.fy), series: [{ name: 'Disbursements', values: AK.map(k => k.disbursements), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p46' },
      { type: 'column', title: 'Branches: 68 to 171 in six years', unit: 'Branches at March', x: AK.map(k => k.fy), series: [{ name: 'Branches', values: AK.map(k => k.branches), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p46' },
    ] },
    { exhibit: { type: 'table', title: 'State mix (% of gross loan assets)', head: SG.states.head, rows: ST.map(r => [r[0], `${n1(r[1])}%`, `${n1(r[2])}%`, `${n1(r[3])}%`]), source: SG.states.src } },
    { callout: `**So what:** Gujarat, Maharashtra and Tamil Nadu fell from 61% of AUM (Mar-23) to 54% (Mar-26) (CareEdge), as Madhya Pradesh, Rajasthan, Uttar Pradesh, Telangana and Andhra Pradesh grew. Diversification lowers concentration risk, but new-state books are young and have not been through a downturn.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'A 5%+ spread held through the rate cycle; management guides 5.00-5.25%',
  blocks: [
    { p: `In Q1FY27 the portfolio yield (excluding co-lending) was ${Q1.portfolioYieldExCl}% and loans were originated at ${Q1.originationYield}%. The cost of borrowing fell 10bp in the quarter to ${Q1.cob}%, with new money at ${Q1.marginalCob}%. That left a spread of ${Q1.spreadExCl}% and a net interest margin of ${Q1.nim}% (company basis, on its own loans). Because the whole book is floating, HomeFirst passes rate changes through its prime lending rate (PLR): it raised the PLR by 125bp in 2022-23 and cut it by 10bp from Jan-2026. Management's long-run guidance is a spread of 5.00-5.25%; it expects "marginal compression" over time as tickets rise, offset by lower opex.` },
    { exhibit: { type: 'table', title: 'Margin build on AUM (our basis; company ratios are on own loans and read higher)', x: 'fin.labels', from: 'FY25', to: 'FY29E', rowsRef: [
      { name: 'Interest income ÷ avg AUM (%)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds ÷ avg borrowings (%)', ref: 'fin.costOfFunds', fmt: 'pct' },
      { name: 'NII ÷ avg AUM (%)', ref: 'fin.nim', fmt: 'pct', hl: true }, { name: 'Fees & other income ÷ avg AUM (%)', ref: 'fin.feePct', fmt: 'pct' },
      { name: 'Net total income ÷ avg AUM (%)', ref: 'fin.ntiPct', fmt: 'pct' },
    ], source: 'Company, Screener.in; GAM estimates' } },
    { p: `Our NII margin on AUM falls from {{fin.nim.11|pct}} (FY26) to {{F.nim.2|pct}} (FY29E). Much of that is mechanical: as the QIP money is lent out, borrowings grow faster than AUM, so more of each loan is funded by debt rather than free equity. The rest is our assumption that yields drift down ~6bp a year with bigger tickets while the cost of funds stays at ~7.7%.` },
    { callout: '**So what:** the spread is the most dependable number in the story; it has held at 5.0-5.7% in every year since FY22, through the 2022-23 rate rises. The margin pressure we model comes from rebuilding leverage, which raises ROE even as it lowers NIM.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality & credit cost', kicker: 'Asset quality', title: 'Stable, not pristine: Stage 3 at 1.8%, credit cost 40bp, overlays above the model',
  blocks: [
    { p: `Gross Stage 3 loans were ${Q1.gs3}% in Jun-2026 (${n1(S.mar26.s3 / S.mar26.total * 100)}% in Mar-26, ${n1(S.jun25.s3 / S.jun25.total * 100)}% a year earlier); 1+ days past due ${Q1.dpd1}% and 30+ DPD ${Q1.dpd30}%. Collection efficiency runs at 97-98% a month. Credit cost was 40bp of assets in FY26 and Q1FY27, against guidance of 30-40bp. Provision cover on Stage 3 was ${Q1.pcrS3}%, low in absolute terms because the loans are secured by self-occupied homes; including management overlays, total provisions were ${Q1.totalPcr}% of Stage 3 loans. Management says home-loan and LAP NPAs are "broadly in the same range".` },
    { exhibit: { type: 'table', title: 'Loans and expected-credit-loss provisions by stage (₹ crore)', head: ['', 'Jun-25', 'Mar-26', 'Jun-26'], rows: [
      ['Stage 1 loans', n0(S.jun25.s1), n0(S.mar26.s1), n0(S.jun26.s1)], ['Stage 2 loans', n1(S.jun25.s2), n1(S.mar26.s2), n1(S.jun26.s2)], ['Stage 3 loans', n1(S.jun25.s3), n1(S.mar26.s3), n1(S.jun26.s3)],
      ['Stage 3 ÷ loans (%)', n2(S.jun25.s3 / S.jun25.total * 100), n2(S.mar26.s3 / S.mar26.total * 100), n2(S.jun26.s3 / S.jun26.total * 100)],
      ['ECL on Stage 3 (₹ cr)', n1(S.jun25.ecl3), n1(S.mar26.ecl3), n1(S.jun26.ecl3)], ['Total ECL (₹ cr, incl. commitments)', n1(S.jun25.eclTotal), n1(S.mar26.eclTotal), n1(S.jun26.eclTotal)],
    ], source: 'Q1FY27 presentation p39' } },
    { pair: [
      { type: 'column', title: 'Credit cost: Covid peak 0.8% in FY21; 0.4% now', unit: 'Credit cost ÷ average assets (%), company basis', x: AK.map(k => k.fy), series: [{ name: 'Credit cost', values: [0.6, 0.8, 0.5, 0.3, 0.3, 0.3, 0.4], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p46 (credit cost ratio row)' },
      { type: 'line', title: 'Our credit cost stays at the top of guidance', unit: 'Credit cost ÷ average AUM (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'n2' }], labels: 'all', min: 0, max: 1, source: 'Company; GAM estimates' },
    ] },
    { callout: `**So what:** asset quality is the main risk in affordable housing, and HomeFirst's record through Covid (credit cost peaked at 0.8%, Stage 3 at 2.3% in FY22) is reassuring. We keep credit cost at the top of guidance (0.38-0.40% of AUM); each 10bp more costs ~₹${n0(cc10)} cr of FY28E profit (~${n1(cc10 / F.pat[1] * 100)}%).` },
  ],
};

module.exports = { franchise, spread, quality };
