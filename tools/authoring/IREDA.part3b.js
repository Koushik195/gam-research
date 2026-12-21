// IREDA report, part 3b: spread and NIM; asset quality (Stage 2/3, cover, the stressed accounts and recoveries).
const X = require('./IREDA.ctx');
const { C, F, AS, SE, n0, n1, n2, Q1, ST2 } = X;
const QY = C.quarterlyKpis.filter(q => q.yieldYtdPct != null), QP = C.quarterlyKpis.filter(q => q.pcr != null);
const bp10 = F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100;

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread: ~2.4%, thin for a lender that takes project risk; NIM is higher only because equity funds 15% of loans',
  blocks: [
    { p: `IREDA's yield on loans fell from 10.03% in FY25 to 9.54% in FY26 and ${Q1.yieldOnLoansPct}% in Q1FY27 as the 2025 rate cuts passed through its floating-rate loans (priced off its own benchmark rate) and as lower-yielding state and storage loans grew. Its cost of borrowings fell faster at first (7.61% → 7.05%) because bank loans repriced, then ticked up to ${Q1.costOfBorrowingsPct}% in Q1. The spread is ${Q1.spreadPct}%. Reported NIM (${Q1.nim}%) is well above the spread because ~15% of loans are funded by equity, which costs no interest: the Jun-2025 QIP lifted NIM by itself. On our model's definitions (interest income ÷ average loans; interest expense ÷ average borrowings) the FY26 spread was {{fin.spread.11|n2}}pp and NIM {{fin.nim.11|pct}}, both flattered by ~₹184 cr of interest recovered on bad loans (~0.2pp).` },
    { exhibit: { type: 'table', title: 'Spread and margin on loans: history and our forecast', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'Interest income ÷ average loans (%)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Interest expense ÷ average borrowings (%)', ref: 'fin.costOfFunds', fmt: 'pct' },
      { name: 'Spread (pp)', ref: 'fin.spread', fmt: 'n2' }, { name: 'NIM: NII ÷ average loans (%)', ref: 'fin.nim', fmt: 'pct', hl: true },
      { name: 'Fees & other income ÷ average loans (%)', ref: 'fin.feePct', fmt: 'pct' }, { name: 'Operating costs ÷ average loans (%)', ref: 'fin.opexPct', fmt: 'pct' },
      { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' },
    ], source: 'Company, Screener.in; GAM estimates. Company-defined ratios differ (see the text).' } },
    { pair: [
      { type: 'line', title: 'Yield down 57bp since FY25; cost of borrowings down 49bp', unit: 'Company yield on loans and cost of borrowings, year-to-date (%)', x: QY.map(q => q.q), series: [{ name: 'Yield', values: QY.map(q => q.yieldYtdPct), fmt: 'n2' }, { name: 'Cost of borrowings', values: QY.map(q => q.cobYtdPct), fmt: 'n2' }, { name: 'NIM', values: QY.map(q => q.nimYtdPct), fmt: 'n2' }], labels: 'ends', min: 2, max: 11, source: 'Company presentations' },
      { type: 'column', title: 'NII grew faster than loans in FY25-FY26; slower from FY27', unit: 'Growth (%)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Loan growth', ref: 'fin.aumGrowth', fmt: 'pct0' }, { name: 'NII growth', ref: 'fin.niiGrowth', fmt: 'pct0' }], labels: 'all', source: 'Company, Screener.in; GAM estimates' },
    ] },
    { callout: `**Our forecast:** NIM on loans of {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}} for FY27-29E (FY26 {{fin.nim.11|pct}}): yields at Q1's ~9.35% (no recovery income), funding cost 6.85-6.90% and leverage rising as equity grows slower than loans. Each 10bp of NIM is ~${n1(bp10)}% of FY28E profit. ICICI Securities models a similar spread (2.3-2.4%) but NII 7-18% higher, on 25% loan growth.` },
  ],
};

const S = C.stages, NM = C.npaMovement, ST = ST2.courtStay;
const cov = st => `${n1(st[1] / st[0] * 100)}%`;
const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: `Asset quality: Stage 3 ${Q1.gnpa}% with 68% cover; FY26 losses came from a fraud and an old account, and Q1FY27 added ₹330 cr more`,
  blocks: [
    { p: `Stage 3 (loans 90+ days overdue) was 2.45% of loans at Mar-2025, jumped to 4.13% in Jun-2025 and was ${Q1.gnpa}% (₹${n0(Q1.gnpaCr)} cr) in Jun-2026; net of provisions ${Q1.nnpa}%. Two accounts did most of the damage in FY26. **Gensol** (Gensol Engineering and Gensol EV Lease, ~₹729 cr): after SEBI's interim order in April 2025 IREDA recalled the loans, took both companies to the NCLT (admitted 13-Jun-2025), declared the accounts fraud and provided ₹506 cr in FY26; security includes the project assets, guarantees and a pledge of 20% of Gensol's shares. **An Andhra Pradesh group** (FY2019-20 vintage): a court stay had kept ₹783 cr out of NPA until the High Court vacated it on 2-Jul-2025. The group has since cleared its guarantee dues; one OTS paid ₹143 cr in March 2026 (₹100 cr principal), a second was extended to 30-Jun-2026 (outcome not disclosed by 30-Sep) and four more accounts (₹520 cr) are being restructured.` },
    { exhibit: { type: 'table', title: 'Loans and provisions by stage (₹ crore, at March)', head: ['Stage', 'FY24 loans', 'Cover', 'FY25 loans', 'Cover', 'FY26 loans', 'Cover'], rows: [
      ['Stage 1 (performing)', n0(S.FY24.s1[0]), cov(S.FY24.s1), n0(S.FY25.s1[0]), cov(S.FY25.s1), n0(S.FY26.s1[0]), cov(S.FY26.s1)],
      ['Stage 2 (30-90 days, incl. court-stay accounts)', n0(S.FY24.s2[0]), cov(S.FY24.s2), n0(S.FY25.s2[0]), cov(S.FY25.s2), n0(S.FY26.s2[0]), cov(S.FY26.s2)],
      ['Stage 3 (90+ days, NPA)', n0(S.FY24.s3[0]), cov(S.FY24.s3), n0(S.FY25.s3[0]), cov(S.FY25.s3), n0(S.FY26.s3[0]), cov(S.FY26.s3)],
      ['Court-stay accounts held in Stage 2 (>90 days overdue)', `${ST.FY24[0]} a/cs, ${n0(ST.FY24[1])}`, '', `${ST.FY25[0]} a/cs, ${n0(ST.FY25[1])}`, '', `${ST.FY26[0]} a/cs, ${n0(ST.FY26[1])}`, ''],
    ], source: 'Annual reports FY25 and FY26 (ECL notes)' } },
    { pair: [
      { type: 'column', title: 'New bad loans: ₹1,607 cr in FY26, ₹330 cr in Q1FY27', unit: 'Gross NPA additions and reductions (₹ crore)', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Additions', values: [NM.FY25.add, NM.FY26.add, NM.Q1FY27.add].map(Math.round), fmt: 'num' }, { name: 'Recoveries / upgrades / write-offs', values: [NM.FY25.out, NM.FY26.out, NM.Q1FY27.out].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26; Q1FY27 presentation' },
      { type: 'line', title: 'Provision cover raised from 45% to 68%', unit: 'Provisions on Stage 3 ÷ Stage 3 loans (%)', x: ['Q4FY25', ...QP.map(q => q.q)], series: [{ name: 'Cover', values: [45.3, ...QP.map(q => q.pcr)], fmt: 'n1' }], labels: 'all', min: 30, max: 75, source: 'AR FY25-FY26; company presentations' },
    ] },
    { p: `Two things cut the other way. **Recoveries are real**: FY26 recoveries were ₹339 cr (₹198 cr principal, ₹141 cr interest), FY25's settlements ₹176 cr, and an NCLT case returned ₹84 cr against ₹39 cr of principal; IREDA has a long record of recovering old renewable loans. **But the pipeline of trouble is not empty**: two court-stay accounts (₹394 cr, incl. Baitarani Power, hearing listed for 15-Sep-2026) sit in Stage 2 while more than 90 days overdue; the borrower(s) behind Q1FY27's ₹330 cr of new NPAs were not named; frauds at Hetero Renewable (₹8 cr) and a forged ₹7 cr bank guarantee show control gaps; and solar-manufacturing loans (₹10,756 cr, doubled in a year) are untested.` },
    { callout: `**Our view:** with 68% cover on Stage 3, the remaining net exposure is ₹${n0(Q1.nnpaCr)} cr (8% of net worth). Our credit cost of {{F.creditCost.0|n2}}% in FY27E assumes ~₹150 cr a quarter after Q1's ₹418 cr, and {{F.creditCost.1|n2}}-{{F.creditCost.2|n2}}% after. Write-backs from Gensol or the AP group could make FY27-28 better; one more large default (₹700-800 cr, like each of FY26's) would add 0.5-0.75pp to that year's credit cost (at 70-100% provisioning) and cut its profit by 20-30%; that is our bear case.` },
  ],
};

module.exports = { spread, quality };
