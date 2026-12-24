// SBI Life report, part B-3: industry and P/EV, tailwind test, products and margin, distribution.
const X = require('./SBILIFE.ctx');
const { C, D, n0, n1, n2, H, ALL, NM, peerMed, peerMove, factor, ownMed, ownNow, K, Q1, chg } = X;
const last = H.at(-1), Wd = D.peers.widened;

const industry = {
  id: 'industry', nav: 'Life insurance and P/EV', kicker: 'Industry', title: 'Life insurers are valued on embedded value, and the listed ones de-rated hard in 2025-26',
  blocks: [
    { p: '**How a life insurer is valued.** Embedded value (EV) is net worth plus the present value of future profit on policies already sold, after the cost of the capital tied up to back them. Each year EV grows by the value of new business written (VNB), the unwinding of the discount on existing business, and gains or losses when experience differs from assumptions. The market prices insurers as a multiple of EV (P/EV): above 1x when it expects new business to keep adding value. The "appraisal value" some brokers use, EV plus a multiple of next year\'s VNB, comes to the same thing.' },
    { p: `**What changed in 2025-26.** The GST exemption on individual life premiums removed the input-tax credit on commissions and costs; new labour codes added cost; brokers cite an IRDAI consultation on commissions and expenses of management, and ICICI Direct flags "regulatory uncertainty around bank-led distribution". The market cut the listed private insurers\' P/EV far below their history: on ${X.ASOF_TXT}, ${ALL.map(k => `${NM[k]} ${n2(last[k].pev)}x against a ${n2(peerMed[k])}x median since 2021 (${chg(peerMove[k] * 100)})`).join('; ')}.` },
    { exhibit: { type: 'table', title: 'The listed private life insurers on 30-Sep-2026 (price ÷ last published EV)', head: ['Insurer', 'Close (₹)', 'EV used', 'P/EV now', 'Median since Jun-2021', 'Move', 'In our sector move?'], rows: [
      ...ALL.map(k => [NM[k], n1(last[k].px), X.qlab(last[k].evDate), `${n2(last[k].pev)}x`, `${n2(peerMed[k])}x`, chg(peerMove[k] * 100), k === 'SBILIFE' ? 'No (the stock valued)' : 'Yes']),
      { hl: true, cells: ['**Sector move (two peers\' median)**', '', '', '', '', `**${chg(factor * 100)}**`, ''] },
      ['LIC (sensitivity only)', '', '', `${n2(Wd.LICI.now)}x`, `${n2(Wd.LICI.median)}x (since listing)`, chg(Wd.LICI.move * 100), 'No: listed May-2022, state-owned'],
      ['Max Financial (sensitivity only)', '', '', `${n2(Wd.MFSL.now)}x`, `${n2(Wd.MFSL.median)}x`, chg(Wd.MFSL.move * 100), 'No: holding company'],
    ], source: 'NSE close 30-Sep-2026; BSE bhavcopies at quarter-ends; company EV disclosures (ICICI Pru discloses only March and September); life set as in HDFCLIFE.ctx.js; GAM Research' } },
    { callout: `**What this means here:** SBI Life held up best. Its P/EV is down ${n1(-peerMove.SBILIFE * 100)}% against its own median; HDFC Life\'s ${n1(-peerMove.HDFCLIFE * 100)}% and ICICI Pru Life\'s ${n1(-peerMove.ICICIPRULI * 100)}%. Our house rule applies the peers\' move to SBI Life\'s own median, so the stock\'s relative resilience is exactly what the rule does not reward. That is the crux of this report.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the insurance tailwind reach SBI Life\'s shareholders? Through EV, yes; but the margin and the multiple are moving against it',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach SBI Life?', 'Evidence'], wide: [2], rows: [
      ['Growth in household financial savings and under-insurance', '**Yes, through volume**', `APE ₹${n0(K[0].ape)} cr (FY21) → ₹${n0(K.at(-1).ape)} cr (FY26); private-market share 22.9% (IRP, FY26)`],
      ['Protection and guaranteed savings demand', 'Yes, through mix', `Protection ${Q1.apeMix.protection}% and non-par ${Q1.apeMix.nonPar}% of Q1FY27 APE; ULIP share down to ${Q1.apeMix.ulip}% from 57%`],
      ['Value per policy', '**Not lately**', `VNB margin 30.1% (FY23) → 27.5% (FY26) → ${Q1.vnbMargin}% (Q1FY27); operating RoEV 22.9% → 19.7%`],
      ['Regulation (GST, labour codes, expense caps, bank selling)', 'Against', 'FY26 EV hit ₹570 cr; Q1FY27 cost ratio 12.0% vs 10.8%; draft expense rules and bank-distribution scrutiny unresolved'],
      ['Interest rates', 'Both ways', 'Economic variances cost ₹2,570 cr of EV in FY26; Q1FY27 economic assumptions added 0.9 points of margin'],
    ], source: 'SBI Life releases FY21-Q1FY27; PL (25-Jul-2026) and ICICI Direct (28-Jul-2026) notes' } },
    { callout: '**Verdict:** the volume tailwind reaches SBI Life in full: it is the private-market leader and its banca and agency channels both grow double digits. But value per unit of business has drifted down for three years, and the sector\'s multiple has fallen. Growth in EV is real; the price paid for it is what has changed.' },
  ],
};

const products = {
  id: 'products', nav: 'Products and margin', kicker: 'Segment: products', title: `Products and margin: the mix is shifting away from unit-linked, and the margin has settled at 26-28%`,
  blocks: [
    { exhibit: { type: 'table', title: 'APE by product (₹ crore)', head: ['Product', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27', 'Growth', 'Q1FY27 mix'], rows: [
      ['Unit-linked (ULIP)', '13,620', '14,420', '2,280', '2,450', '+7%', '45%'], ['Non-participating savings', '3,910', '4,270', '770', '970', '+27%', '18%'], ['Participating', '740', '1,730', '180', '240', '+35%', '5%'],
      ['Protection (individual + group)', '2,050', '2,240', '460', '1,430', '+208%', '27%'], ['Annuity', '530', '710', '130', '150', '+19%', '3%'], ['Group savings', '560', '890', '150', '140', '−5%', '3%'],
      { hl: true, cells: ['**Total APE**', '**21,420**', '**24,270**', '**3,970**', '**5,380**', '**+36%**', '**100%**'] },
    ], source: 'SBI Life Q1FY27 investor presentation, annexure p34 (24-Jul-2026); ₹ bn × 100' } },
    { p: `**Why the margin moved.** Unit-linked policies earn the thinnest margin; protection and guaranteed (non-par) savings the widest. In our reading, the fall from 30.1% in FY23 came mostly from a higher ULIP share in the FY24-FY25 equity boom (ULIP 64% of FY25 APE), then GST in FY26. In Q1FY27 the margin was ${Q1.vnbMargin}%: business mix and profile cost 0.6 points, operating assumptions 0.4, GST 1.1, while economic assumptions added 0.9. Excluding GST it would have been 27.4% (Motilal Oswal). Management guides 26-28% and expects the upper end as group protection normalises and the GST drag fades after Q2FY27.` },
    { exhibit: { type: 'table', title: 'How sensitive is VNB? (company, Q1FY27)', head: ['If…', 'VNB changes by'], rows: [['Lapses +10%', `${Q1.sensitivity.lapsePlus10}%`], ['Mortality and morbidity +10%', `${Q1.sensitivity.mortalityPlus10}%`], ['Maintenance expenses +10%', `${Q1.sensitivity.expensePlus10}%`], ['25% mass lapse of ULIPs after lock-in', `${Q1.sensitivity.massLapse25}%`], ['Tax rate to 25%', `${Q1.sensitivity.tax25}%`], ['Rates ±100 bp', `${Q1.sensitivity.ratePlus100}% / ${Q1.sensitivity.rateMinus100}%`]], source: 'SBI Life Q1FY27 investor presentation p36' } },
    { callout: '**So what:** we assume a 27% margin and 14% APE growth (the guidance) for our VNB path; neither drives the target directly, which rests on EV and the multiple. A margin stuck at 26% would trim EV growth by well under a point a year.' },
  ],
};

const distribution = {
  id: 'distribution', nav: 'Distribution', kicker: 'Segment: channels', title: 'Distribution: SBI still sells almost half the business, but agency and other partners now grow faster',
  blocks: [
    { exhibit: { type: 'table', title: 'APE by channel (₹ crore)', head: ['Channel', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27', 'Growth', 'Q1FY27 mix'], rows: [
      ['Bancassurance (SBI, RRBs, other banks)', '13,130', '14,570', '2,310', '2,550', '+10%', '47%'], ['Agency', '6,000', '6,910', '1,090', '1,350', '+24%', '25%'], ['Others (brokers, corporate agents, direct, group)', '2,280', '2,780', '570', '1,480', '+160%', '28%'],
      { hl: true, cells: ['**Total**', '**21,420**', '**24,270**', '**3,970**', '**5,380**', '**+36%**', '**100%**'] },
    ], source: 'SBI Life Q1FY27 investor presentation, annexure p34; ₹ bn × 100' } },
    { p: 'Banca\'s share of APE fell from 68% (Q4FY24) to 47% in Q1FY27 (PL), partly because the quarter\'s group protection came through other channels. Within individual APE, banca was 61% of Q1FY27 (43 points of it unit-linked). SBI is the anchor: individual APE per SBI branch was ₹4.5 mn (+7%, Motilal Oswal). Management describes a multi-year investment in agency (34,000 gross agents and 11 branches added in Q1FY27, MOSL), and banks other than SBI grew 19%.' },
    { callout: '**The channel is the moat and the risk.** SBI\'s branches give unmatched reach at low cost; a regulator that forced banks to sell several insurers\' products, or curbed bank-led selling, would hit SBI Life first. We have no evidence such a rule was proposed by 30-Sep-2026 beyond brokers\' references to "regulatory uncertainty"; we treat it as the main bear risk, not a base-case event.' },
  ],
};
module.exports = { industry, tailwind, products, distribution };
