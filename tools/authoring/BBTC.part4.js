// Bombay Burmah report, part B-4: competitive advantage and earnings quality.
const X = require('./BBTC.ctx');
const { C, D, A26, A25, n0, n1, SQ, price, ttmEps } = X;
const G = C.goAir, ST = C.standalone, B = C.associates.bdmc, R = s => s.replace(/Rs(?=[0-9])/g, '₹');

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: Britannia has one; Bombay Burmah does not',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Britannia', 'Bombay Burmah\'s own businesses', 'Bombay Burmah as a holding company'], wide: [1, 2, 3], rows: [
      ['Brand', 'Strong: Good Day, Marie Gold, Milk Bikis, NutriChoice, Tiger. Over a third of the biscuit market by value', 'Little: tea is sold in bulk at ₹172 a kg', 'None of its own. The Britannia brand royalty goes to the family company, not here'],
      ['Distribution and scale', 'Very strong: about 28.7 lakh shops served directly, 20 factories', 'Sub-scale: ₹387 cr of revenue across four unrelated businesses', 'A small head office'],
      ['Customer lock-in', 'Low: shoppers switch freely, recipes are easy to copy', 'Moderate in auto parts (approved supplier lists)', 'Not relevant'],
      ['Returns', 'Very high: standalone return on net worth of 60% in FY26', 'Close to nil after head-office costs', `Paid out ₹${n0(C.dividends.fy26Outflow)} cr on assets worth about ₹63,000 cr`],
      ['Financial strength', 'AAA-rated; pays out most of its profit', 'Funded by the parent', 'AA-/Stable from Crisil and India Ratings; every subsidiary except Britannia is debt-free'],
      ['Capital allocation', 'Pays out about 86% of profit', 'Loss-making estates closed or sold', '**A weakness:** about ₹3,400 cr lost in Go Airlines'],
      ['**Verdict**', '**A real, durable edge**', '**None**', '**No moat.** It has control, not an advantage'],
    ], source: 'Britannia annual report FY26; Crisil (Oct-2025); Bombay Burmah annual report FY26; India Ratings (14-Nov-2025); our published Britannia report' } },
    { callout: '**Honest verdict:** Bombay Burmah has no competitive advantage of its own. It has permanent control of a very good company. Control is valuable to the family, which can direct the cash. It is worth far less to an outside shareholder, who cannot. The discount measures that gap, and our "Competitive position" flag is AMBER: strong assets, weak claim on them.' },
  ],
};

const q4 = SQ[SQ.length - 2], q1 = SQ[SQ.length - 1];
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean today, after three qualified audits and many one-offs',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Minorities', `Profit before minorities was ₹${n0(A26.consPatPreMi)} cr in FY26; ₹${n0(A26.patAttr)} cr belongs to shareholders. Data sites often show the larger figure as "net profit". For Q1FY27 they quote ₹583-587 cr; the filed figure for shareholders is ₹${n1(C.q1fy27.patAttr)} cr.`, 'AMBER: easy to overstate'],
      ['Profit is not cash to the holder', `EPS was ₹178.10 in FY26; the dividend was ₹17. The P/E of ${n1(price / ttmEps)}x on the last four quarters\' EPS looks cheap because most of the earnings never arrive.`, 'AMBER'],
      ['Audit opinion', 'Walker Chandiok gave a clean opinion for FY26. Its key audit matter is the Singampatti lease-rent dispute. The **consolidated opinions for FY23, FY24 and FY25 were qualified**: Go Airlines\' own figures were not available to the auditors. The FY25 qualification was only about the comparative figures.', 'AMBER: clean now, qualified for three years before'],
      ['One-off items', `FY23: Go Airlines charges of ₹${n0(-G.fy23Exceptional)} cr. FY26: ₹${n0(ST.FY26.exceptional)} cr of gains in the parent\'s accounts, mostly estate sales. Q1FY27: ₹14.87 cr on the same estate. Underlying profit outside Britannia is negative.`, 'AMBER'],
      ['Associates not consolidated', `The group owns ${B.pct.mar26}% of Bombay Dyeing and ${G.stakePct}% of Go Airlines and says it controls neither. On Bombay Dyeing it relies on a legal opinion that there is "no de facto control".`, 'AMBER: a judgment call'],
      ['Carrying value above market', `Bombay Dyeing is carried at ₹${n0(B.carryingMar26)} cr; its market value was ₹${n0(B.fairValueMar26)} cr at March 2026. No impairment has been booked. We use the market value.`, 'AMBER'],
      ['A figure that changed', 'The FY25 report gave the March 2025 market value of the Bombay Dyeing stake as ₹1,666 cr; the FY26 report gives ₹1,194 cr for the same date. The second fits the share count and price.', 'Watch'],
      ['Tax in the chain', 'Outside Britannia the group paid about ₹100 cr of tax in FY26, roughly 11% of the Britannia dividends received. Tax due if the stake itself were ever sold is not disclosed.', 'Watch'],
      ['Unreviewed units', 'In Q1FY27 the units not reviewed by any auditor had revenue of ₹1.48 cr. Not material.', 'GREEN'],
      ['Contingent liabilities', 'The Singampatti lease-rent demand of ₹223.96 cr was set aside by the Madras High Court on 18-Aug-2025 and sent back to be recalculated. No new demand had arrived by the FY26 report.', 'Watch'],
    ], source: 'FY26 annual report (audit reports pp. 100, 183; notes 3, 39, 60); FY24 annual report (audit report); Q1FY27 results and review report (13-Aug-2026)' } },
    { p: `Quarterly profit is lumpy for the same reason. Profit for shareholders was ₹${n0(q4.patAttr)} cr in Q4FY26 and ₹${n0(q1.patAttr)} cr in Q1FY27. The difference is mostly the ₹88 cr estate gain and a strong quarter for investment income (segment result ₹99 cr against ₹27 cr), not Britannia.` },
    { callout: '**Overall: AMBER.** We found nothing that says today\'s accounts are wrong. But the consolidated audit was qualified in each of the three years before FY26, relies on legal opinions to keep two large associates off its books, and reports a profit figure that few shareholders will ever receive in cash.' },
  ],
};
module.exports = { moat, quality };
