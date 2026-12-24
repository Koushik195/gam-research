// Jio Financial Services report, part B-4: competitive advantage and earnings quality.
const X = require('./JIOFIN.ctx');
const { C, n0, n1 } = X;
const F6 = C.fy26, F5 = C.fy25, JC = C.jioCredit;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: capital, brand and distribution are real advantages; none has yet produced a return',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Cost of capital', `Equity-funded start (₹${n0(X.pBook.value)} cr of book outside RIL); Jio Credit borrows at ${JC.cof}%, capital adequacy ${JC.car}%`, 'Strong'],
      ['Distribution and data', 'Reliance group reach (Jio, Reliance Retail); 25 mn+ users across JFS digital properties, ~9 mn monthly active users in Q1FY27', 'Potentially strong; conversion not yet shown in numbers'],
      ['Partners', 'BlackRock (asset management, wealth, broking), Allianz (reinsurance, general insurance), Bank of America (Jio Credit, pending)', 'Strong'],
      ['Scale', `Jio Credit ₹${n0(JC.aum.Q1FY27)} cr AUM against ₹1-4 lakh cr at the large NBFCs`, 'Weak today'],
      ['Returns', 'Consolidated ROE about 1.2% (FY26); Jio Credit about 5% annualised in Q1FY27', 'Weak today'],
      ['**Verdict**', '**The ingredients of a moat, not yet a moat**', '**AMBER**'],
    ], source: 'Q1FY27 presentation; FY26 annual report; GAM Research' } },
    { callout: '**Honest verdict:** JFS has advantages most new lenders do not: cheap equity, a famous parent, global partners. But in lending, payments and mutual funds these advantages are shared by banks and large NBFCs, and JFS has yet to show it can earn more than its cost of capital. Until it does, we treat the moat as a possibility the market pays a premium for, not a fact.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but profit is mostly treasury income and RIL moves the book',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Where profit comes from', `FY26: treasury gains ₹${n0(F6.fvGain)} cr, dividends ₹${n0(F6.dividend)} cr and share of associates ₹${n0(F6.assoc)} cr (mostly RSHL\'s RIL dividend) against profit before tax of ₹${n0(F6.pbt)} cr. Operating businesses as a group earned little.`, 'AMBER'],
      ['RIL in book value', `RIL marks go through other comprehensive income: −₹${n0(-F5.oci)} cr in FY25, +₹${n0(F6.oci)} cr in FY26. Profit is not affected; book and look-through value are.`, 'Watch'],
      ['Changes in what is consolidated', 'Payments bank consolidated from Jun-2025 (₹29 cr one-off gain in Q1FY26); RSHL consolidated from 30-Apr-2026, which moved the RIL dividend from associates to revenue and into Q1 instead of Q2. Year-on-year comparisons of revenue and quarterly profit are distorted.', 'AMBER'],
      ['Credit quality', `Provisions ₹${JC.q1fy27.provisions} cr in Q1FY27 on a ₹${n0(JC.aum.Q1FY27)} cr book; the book is young`, 'Watch'],
      ['Related parties', 'RSHL invests in Jio BlackRock funds; group companies (Jio Platforms, Reliance Retail, Network18) buy and sell services with JFS. Disclosed and approved by an audit committee of independent directors.', 'Watch'],
      ['Auditor', 'Joint auditors (Lodha & Co, Deloitte Haskins & Sells); unmodified opinion for FY26.', 'GREEN'],
    ], source: 'FY25-FY26 annual reports (consolidated P&L, OCI, notes 5, 9 and 43); Q1FY27 presentation' } },
    { callout: '**Overall: AMBER.** We found nothing wrong in the accounts. But reported profit says little about the operating businesses (treasury and the RIL dividend dominate), and two changes in consolidation in 15 months make growth rates hard to read. We use the company\'s own "excluding dividend" numbers when we talk about growth.' },
  ],
};
module.exports = { moat, quality };
