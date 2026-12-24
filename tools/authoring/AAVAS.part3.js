// Aavas Financiers report, part 3: franchise and AUM mix, spread and NIM, asset quality and credit cost.
const X = require('./AAVAS.ctx');
const { C, SG, F, AS, fin, n0, n1, n2, pc, Q1, G27 } = X;
const QK = C.quarterlyKpis, AK = C.annualKpis, st = SG.stages;
const s23 = s => (s.s2 + s.s3) / (s.s1 + s.s2 + s.s3) * 100, ecl = s => (s.ecl1 + s.ecl2 + s.ecl3) / (s.s1 + s.s2 + s.s3) * 100;
const bp5 = F.avgAum[1] * 0.0005 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100; // 5bp of AUM as % of FY28E profit

const franchise = {
  id: 'franchise', nav: 'Franchise & AUM mix', kicker: 'Franchise', title: 'Franchise: 440 branches, hand underwriting, and a growth engine that stalled in FY26',
  blocks: [
    { p: `Aavas sources most loans directly through its own branch staff (the CEO wants to move "back to our main strength of doing direct business"), underwrites each one in person, and keeps the loan or sells a slice to banks by direct assignment and co-lending. Disbursements grew 21% a year from FY21 to FY26 (₹2,657 cr → ₹6,775 cr), but only 7-11% in FY25-FY26, and the number of loans disbursed was flat in FY26 even though branches and staff grew (Ambit analyst, Q4FY26 call; management agreed it was "an area of immediate attention"). Q1FY27 broke the pattern: disbursements +41% to ₹${n0(Q1.disbursement)} cr (home loans +38%), off a weak Q1FY26 that had a one-time change in how disbursements were recognised.` },
    { pair: [
      { type: 'column', title: 'Disbursements: growth slowed to 7-11% in FY25-FY26', unit: 'Disbursements (₹ crore)', x: AK.map(k => k.fy), series: [{ name: 'Disbursement', values: AK.map(k => k.disbursement), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation p20' },
      { type: 'column', title: 'Q1FY27: the best first quarter yet', unit: 'Quarterly disbursements (₹ crore)', x: QK.filter(q => q.disbursement).map(q => q.q), series: [{ name: 'Disbursement', values: QK.filter(q => q.disbursement).map(q => q.disbursement), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Q4FY26 presentation p20; Q1FY27 presentation p5' },
    ] },
    { p: `**The new CEO's plan** is about productivity, not new markets: double disbursement per field employee from ₹8-10 lakh to ₹20-22 lakh a month within two years, daily branch accountability reviews, realigned incentives, faster break-even for new branches, and a return to home loans (64% of AUM, down from 68%) to "regain our market share". Guidance for FY27 is disbursement +22-23% and AUM +17-18%; 20% AUM growth is the medium-term aim.` },
    { exhibit: { type: 'table', title: 'Our AUM build vs guidance', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['AUM (₹ cr)', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}', '{{F.aum.1|num}}', '{{F.aum.2|num}}'],
      ['Growth', '{{fin.aumGrowth.10|pct}}', '{{fin.aumGrowth.11|pct}}', '{{F.aumGrowth.0|pct}}', '{{F.aumGrowth.1|pct}}', '{{F.aumGrowth.2|pct}}'],
      ['Company guidance', 'n.d.', 'missed (former CFO)', G27.aumGrowth.replace('; 20% medium term', ''), '20% (medium term)', '20% (medium term)'],
    ], source: 'Company presentations and calls; GAM estimates. n.d. = not disclosed' } },
    { callout: '**Our view:** we take the middle of FY27 guidance (17.5%) and 19% after, a little below the 20% aim. One strong quarter under a new team, against a weak base, is not yet a trend; and growing faster means more home loans at lower yields.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread: 5.2% in FY26 thanks to cheaper funding; now heading "a tad below 5%"',
  blocks: [
    { p: `Aavas reports a spread (loan yield minus cost of borrowing) of 5.20% for FY26, up 31bp as its cost of borrowing fell 62bp with the RBI's rate cuts. It then passed some of that on: prime lending rate cuts of 15bp (Mar-2026) and 10bp (Jun-2026). In Q1FY27 the yield was ${Q1.yield}% against a cost of borrowing of ${Q1.costOfBorrowing}%, a spread of ${Q1.spread}%, and management expects it to fall "a tad below 5%" this year as it pushes home loans (150-200bp lower yield than LAP/MSME). Reported NIM (net total income ÷ average total assets) was 7.93% in FY26 and ${Q1.nimTa}% in Q1FY27. Funding reprices fast: 76% of borrowings are linked to repo, T-bill, MIBOR or sub-3-month MCLR.` },
    { exhibit: { type: 'table', title: 'Spread and margin on AUM: history and our forecast', x: 'fin.labels', from: 'FY22', to: 'FY29E', rowsRef: [
      { name: 'Interest income ÷ average AUM (%)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds on average borrowings (%)', ref: 'fin.costOfFunds', fmt: 'pct' },
      { name: 'Spread (pp)', ref: 'fin.spread', fmt: 'n2' }, { name: 'NIM: NII ÷ average AUM (%)', ref: 'fin.nim', fmt: 'pct', hl: true },
      { name: 'Fees, other income & assignment gains ÷ average AUM (%)', ref: 'fin.feePct', fmt: 'pct' }, { name: 'Net total income ÷ average AUM (%)', ref: 'fin.ntiPct', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. On AUM (incl. ~22% of loans assigned off the balance sheet, which earn no interest on Aavas\'s books), so yields read ~1.5pp below the company\'s loan yield.' } },
    { pair: [
      { type: 'column', title: 'NII growth tracks AUM growth; NIM on AUM drifts down', unit: 'Growth (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'AUM growth', ref: 'fin.aumGrowth', fmt: 'pct0' }, { name: 'NII growth', ref: 'fin.niiGrowth', fmt: 'pct0' }], labels: 'all', source: 'Company, Screener.in; GAM estimates' },
      { type: 'column', title: 'Company NIM: 7.6-8.3% of assets for six years', unit: 'Net total income ÷ average total assets (%), company basis', x: AK.map(k => k.fy), series: [{ name: 'NIM', values: AK.map(k => k.nimTa), fmt: 'n2' }], labels: 'all', min: 6, max: 9, source: 'Q4FY26 presentation p36' },
    ] },
    { callout: `**Our forecast:** interest income ÷ AUM falls from {{fin.yieldOnAum.11|pct}} (FY26) to {{F.yieldOnAum.2|pct}} by FY29E and cost of funds eases only slightly, so net total income ÷ AUM goes from {{fin.ntiPct.11|pct}} to {{F.ntiPct.2|pct}}. Each 5bp of margin is ~${n1(bp5)}% of FY28E profit.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality & credit cost', kicker: 'Asset quality', title: 'Asset quality: the best-in-class record is real, and it is the core of the investment case',
  blocks: [
    { p: `Gross Stage 3 was ${Q1.gnpa}% and net ${Q1.nnpa}% in Jun-2026 (1.22% / 0.84% a year earlier), with ${Q1.stage3Pcr}% provision cover; 1+ days past due was ${Q1.dpd1plus}% (seasonally higher than Mar-26's 3.17%, 39bp better than a year earlier). Credit cost has been 10-45bp of assets every year since FY21, including Covid; FY26 was 17bp and Q1FY27 ~24bp. CareEdge notes lifetime write-offs of ~₹51 cr (12bp) on ~₹42,500 cr of lifetime disbursements. Guidance is "below 25bp". After the management change the new CEO insists higher yields will not mean higher risk: "we are not going to get into more riskier segments".` },
    { pair: [
      { type: 'line', title: '1+ DPD and gross NPA: stable through FY26 and Q1FY27', unit: '% of loans, quarter-end', x: QK.map(q => q.q), series: [{ name: '1+ DPD', values: QK.map(q => q.dpd1plus ?? null), fmt: 'n2' }, { name: 'Gross NPA', values: QK.map(q => q.gnpa ?? null), fmt: 'n2' }], labels: 'all', min: 0, max: 5, source: 'Company presentations; CareEdge (Sep-2026)' },
      { type: 'column', title: 'Provisions equal ~0.3x of all Stage 2 and 3 loans', unit: 'ECL provisions and Stage 2+3 loans (% of gross loans)', x: ['Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Stage 2+3 loans', values: [st.jun25, st.mar26, st.jun26].map(s => Math.round(s23(s) * 100) / 100), fmt: 'n2' }, { name: 'Total ECL provisions', values: [st.jun25, st.mar26, st.jun26].map(s => Math.round(ecl(s) * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Q4FY26 presentation p32; Q1FY27 presentation p29' },
    ] },
    { p: `**Why losses are so low:** small loans against the borrower's own home (people rarely walk away from the house they live in), loan-to-value of ~55%, cash-flow assessment by Aavas's own staff, and collections by the same branch. The risks are the borrower profile (informal incomes are hit first in a downturn: CARE calls it "relatively vulnerable"), concentration (Rajasthan 25% of AUM), and the seasoning of the LAP/MSME book that grew fastest in FY25-26. Management tightened policy in February 2026 for segments exposed to the West Asia conflict and fuel prices (tours and travel, restaurants).` },
    { callout: `**Our forecast:** credit cost of {{F.creditCost.0|n2}}% / {{F.creditCost.1|n2}}% / {{F.creditCost.2|n2}}% of average AUM for FY27-29E (~0.27-0.30% of on-book loans), above FY26 and near the top of guidance, as the LAP book seasons and the monsoon/West Asia risks play out. Each 5bp is ~${n1(bp5)}% of FY28E profit. The bear case adds 15bp.` },
  ],
};

module.exports = { franchise, spread, quality };
