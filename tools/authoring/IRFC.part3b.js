// IRFC report, part 3b: asset quality and credit cost (why it is near zero, what risk remains).
const X = require('./IRFC.ctx');
const { F, F26, n0, n1, n2 } = X;
const hurl = 12000, lossPct = 30, hit = hurl * lossPct / 100, hitShare = hit / F.patAttrib[0] * 100;

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: no NPA since 1986; the new risk is a handful of large corporate loans',
  blocks: [
    { p: `IRFC has never had a non-performing asset. On the MoR book that is structural: the counterparty is the Government of India, rentals are a budgeted obligation of the Railways, and the RBI exempts this direct sovereign exposure from asset classification, provisioning and concentration rules. Impairment charges were therefore a rounding error for years (₹0.46 cr in FY22, write-backs of ₹2.91 cr and ₹3.93 cr in FY23-FY24, ₹0.68 cr in FY25). In FY26 they rose to ₹${n2(F26.impairment)} cr, entirely the 0.4% standard-asset provision on ₹${n0(F26.nonMorExposure)} cr of new lending to other companies (stock of provisions ₹${n2(F26.eclStock)} cr).` },
    { pair: [
      { type: 'column', title: 'Provisions: zero until the new lending started', unit: 'Impairment charge (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Provisions', ref: 'fin.provisions', fmt: 'num' }], labels: 'all', source: 'AR FY2022-23, FY2024-25, FY2025-26 (note 27); GAM estimates' },
      { type: 'line', title: 'Credit cost: 0.03-0.04% of AUM in our forecast', unit: 'Provisions ÷ average AUM (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'n2' }], labels: 'all', min: 0, max: 0.1, source: 'GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'What risk remains', head: ['Risk', 'How big', 'Our assessment'], wide: [1, 2], rows: [
      ['MoR renegotiation or delay', 'The MoR is IRFC\'s owner (82.9%) and its customer (92% of AUM)', 'Low probability, high impact. The leases are contracts and the Railways have paid through Covid. But the owner can change terms on new business (as it did by stopping funding) and could ask for a share of the true-up gains.'],
      ['Concentrated non-MoR loans', `Single exposures up to ~₹16,000-17,000 cr; HURL alone >₹${n0(hurl)} cr (~${n0(hurl / 58792 * 100)}% of Jun-2026 net worth)`, `Illustration only: a ${lossPct}% loss on a ₹${n0(hurl)} cr exposure would cost ₹${n0(hit)} cr, ~${n0(hitShare)}% of a year's profit. Borrowers are central and state PSUs, which lowers but does not remove the risk.`],
      ['Projects under construction', 'Talcher Fertilizers (coal gasification, under construction); state generators', 'Construction and commissioning risk; state generators depend on state finances.'],
      ['Moratorium extensions', 'The EBR-IF 2019-20 moratorium was extended by a year; ₹53,192 cr is still in moratorium (EBR-IF 2021-22, 2022-23)', 'Not a credit loss (the MoR pays the capitalised interest through the lease), but it delays cash and stretches the accounting.'],
      ['Thin margin as a buffer', 'A 100-120bp spread on new loans', 'One year\'s margin on a loan covers only ~1% of its value; any loss is paid from equity, not income.'],
    ], source: 'AR FY2025-26 notes 27, 33, 46; Q4FY26 and Q1FY27 calls; GAM Research' } },
    { p: `**Our credit-cost assumption.** We keep the 0.4% provision on each year's new non-MoR loans (₹${n0(F.provisions[0])}-${n0(F.provisions[2])} cr a year, ${F.creditCost.map(n2).join(' / ')}% of average AUM) and add nothing for losses: no borrower has missed a payment. The bear case adds 5bp of credit cost (~₹${n0(F.avgAum[1] * 0.0005)} cr a year), the equivalent of one mid-sized state-PSU loan going bad over three years.` },
    { callout: '**Our view:** on the MoR book, credit risk is the sovereign\'s, and the market should treat it so. On the new book, investors are being asked to trust that state-owned borrowers will not default. That is a reasonable bet in India, where PFC and REC have recovered most of their stressed power loans, but it is not zero-risk, and IRFC has never collected a bad loan in its life.' },
  ],
};

module.exports = { quality };
