// REC Ltd report, part 3: franchise and loan mix by sector (state vs private, renewables mix, quarterly segment
// book) and disbursements, prepayments and our loan build. Spread and asset quality in part3b.
const X = require('./RECLTD.ctx');
const { C, SG, F, n0, n1, pc, Q1, F26, mosl, emkay } = X;
const QB = SG.quarterlyBook, QD = SG.quarterlyDisb, RE = SG.renewableMix, DS = SG.disbursements, AK = C.annualKpis;
const reMix = [['Solar', RE.solar], ['Pumped storage', RE.pumpedStorage], ['Hydro', RE.hydro], ['Wind', RE.wind], ['Hybrid', RE.hybrid], ['E-mobility', RE.eMobility], ['Others', RE.others]];

const franchise = {
  id: 'franchise', nav: 'Franchise & loan mix', kicker: 'Franchise', title: 'Loan mix: distribution 38%, generation 25%, renewables 13%, infrastructure 10%; 84% state-owned borrowers',
  blocks: [
    { p: `REC's book is concentrated by design. Distribution loans to state discoms (₹2,22,895 cr, 38% of the book at Jun-2026, plus ₹17,020 cr of short bill-payment loans) are the largest block: capex under RDSS, LPS loans that cleared old dues, and working capital. Conventional generation (₹1,49,686 cr, 25%) is mostly state coal and hydro companies. Renewables (₹78,596 cr, 13%) are mostly private developers, the only large private exposure. Infrastructure and logistics (₹59,289 cr, 10%) and transmission (₹45,345 cr, 8%) complete it. By owner: ₹${n0(Q1.stateSector)} cr (84%) state and central government entities, ₹${n0(Q1.privateSector)} cr (16%) private, up from 13% a year earlier as renewables grew.` },
    { pair: [
      { type: 'stacked', title: 'Quarterly book by segment: flat at ~₹5.8 lakh cr for five quarters', unit: 'Loan book (₹ \'000 crore)', x: QB.periods, series: QB.rows.map(r => ({ name: r.name, values: r.values.map(v => Math.round(v / 100) / 10), fmt: 'n1' })), minLabel: 40, grey: true, source: 'Emkay (26-Jul-2026), company data. From Q2FY26 energy-and-mining loans move into infra & logistics.' },
      { type: 'hbar', title: `Renewable book ₹${n0(RE.book)} cr: solar 39%, pumped storage 15%`, unit: 'Share of the renewable loan book, Jun-2026 (%)', x: reMix.map(r => r[0]), series: [{ name: 'Share', values: reMix.map(r => r[1]), fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { p: 'The concentration cuts both ways. State borrowers almost never default outright: the centre can withhold grants, and under the LPS rules a defaulting discom loses access to the power exchanges. Their loans also carry explicit or implicit state guarantees. But the same borrowers are price-setters. They refinance when banks offer less (RBPF prepayments in FY26), their pricing is steered by the centre, and their timing follows state budgets and elections. The private book is where REC takes real credit risk: today it is mostly renewables with long power-purchase agreements, a far better risk than the 2010-era merchant coal plants that caused the last cycle, but also a market where spreads are thinnest.' },
    { callout: `**Our read:** REC is a quasi-sovereign lender with a growing private-renewables arm. The mix is moving the right way for risk (renewables, transmission) and the wrong way for margin. We do not forecast segments separately; our loan-book growth of ${F.aumGrowth.map(v => n0(v)).join(' / ')}% assumes distribution and generation grow in low single digits and renewables and infrastructure in the high teens.` },
  ],
};

const disbursements = {
  id: 'disbursements', nav: 'Disbursements & prepayments', kicker: 'Growth', title: 'The leaky bucket: ₹2.11 lakh cr lent in FY26, ₹1.91 lakh cr repaid; growth 3% against guidance of 11-12%',
  blocks: [
    { p: `REC's problem is not finding loans; it is keeping them. FY26 disbursements were a record ₹${n0(F26.disbursements)} cr (+10%), of which ₹${n0(F26.rbpfDisbursements)} cr were short bill-payment loans that roll over within the year and ₹${n0(F26.disbursementsExRbpf)} cr long-term loans (+28%). But borrowers repaid ₹${n0(F26.repayments)} cr of principal, up from ₹1,30,943 cr in FY25 and ₹86,414 cr in FY24. On the Q2FY26 call (29-Oct-2025), Director Finance Harsh Baweja broke down the ₹49,000 cr prepaid in H1: ~₹12,000 cr from the Kaleshwaram irrigation project in Telangana (a Stage 2 loan; a good outcome for credit), ~₹10,000 cr from the Andhra Pradesh and Telangana discoms, ~₹3,000 cr from an Adani company, and ~₹20,000 cr of RBPF balances that discoms with surplus cash repay and redraw. CMD Jitendra Srivastava said he did not "see any reason why we should not touch 11% to 12%" for FY26; the year ended at 3.0%.` },
    { pair: [
      { type: 'column', title: 'Quarterly disbursements: ₹59,508 cr in Q1FY26, ₹33,741 cr in Q1FY27', unit: 'Disbursements in the quarter (₹ crore)', x: QD.periods, series: [{ name: 'Disbursements', values: QD.total, fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Emkay (26-Jul-2026), company data' },
      { type: 'stacked', title: 'FY26 long-term disbursements tilted to discoms and renewables', unit: 'Disbursements by segment (₹ \'000 crore)', x: DS.periods, series: DS.rows.map(r => ({ name: r.name, values: r.values.map(v => Math.round(v / 100) / 10), fmt: 'n1' })), minLabel: 15, grey: true, source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { p: `Q1FY27 was weak: disbursements fell 43% YoY to ₹${n0(Q1.disbursements)} cr (distribution ex-RBPF only ₹6,092 cr), but repayments slowed (18.8% of the opening book annualised vs 30.2% in Q4FY26, Motilal Oswal), so the book still grew 1.1% in the quarter to ₹${n0(Q1.loanBook)} cr. No FY27 growth guidance from management dated before 30-Sep-2026 is on file (the Q4FY26 and Q1FY27 calls have no published transcript we could find); the ₹10 lakh cr-by-2030 aim stands. Morgan Stanley cut its loan-growth estimates for REC and PFC on 20-Aug-2026.` },
    { exhibit: { type: 'table', title: 'Our loan-book build vs history and the street', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Loan book (₹ cr)', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}', '{{F.aum.1|num}}', '{{F.aum.2|num}}'],
      ['Growth', '{{fin.aumGrowth.9|pct}}', '{{fin.aumGrowth.10|pct}}', '{{fin.aumGrowth.11|pct}}', '{{F.aumGrowth.0|pct}}', '{{F.aumGrowth.1|pct}}', '{{F.aumGrowth.2|pct}}'],
      ['Disbursements (₹ cr)', n0(AK[4].disbursements), n0(AK[5].disbursements), n0(AK[6].disbursements), '–', '–', '–'],
      ['Repayments ÷ opening book', `${n1(AK[4].repayments / AK[3].loanBook * 100)}%`, `${n1(AK[5].repayments / AK[4].loanBook * 100)}%`, `${n1(AK[6].repayments / AK[5].loanBook * 100)}%`, '–', '–', '–'],
      ['Motilal Oswal growth', '', '', '', `${mosl.loanGrowth.FY27E}%`, `${mosl.loanGrowth.FY28E}%`, '–'],
      ['Emkay growth', '', '', '', `${emkay.loanGrowth.FY27E}%`, `${emkay.loanGrowth.FY28E}%`, `${emkay.loanGrowth.FY29E}%`],
    ], source: 'AR FY24 and FY26; broker notes (Jul-2026); GAM estimates' } },
    { callout: `**Our view:** we take ${n0(F.aumGrowth[0])}% for FY27E: Q2-Q4 must add ~₹${n0(F.aum[0] - Q1.loanBook)} cr, which needs a normal H2 of disbursements and repayments back near FY25's ~26% of the opening book. Then ${n0(F.aumGrowth[1])}% and ${n0(F.aumGrowth[2])}%. Each extra 1pp of loan growth in FY27-28E adds ~1% to FY28E profit; the bigger lever is the repayment rate, which REC does not control.` },
  ],
};

module.exports = { franchise, disbursements, ...require('./RECLTD.part3b') };
