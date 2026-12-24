// Tata Investment report, part B-4: competitive advantage and earnings quality.
const X = require('./TATAINVEST.ctx');
const { C, n0, n1 } = X;
const F6 = C.fy26, Q1 = C.q1fy27.standalone;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: the companies it owns have moats; the wrapper itself has none',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'The holdings', 'Tata Investment itself'], wide: [1, 2], rows: [
      ['Brand and franchise', 'Strong: Titan, Trent, Tata Consumer, Indian Hotels lead their markets', 'The Tata name gives trust, not an edge in returns'],
      ['Cost', 'Not relevant', 'Low: 22 employees and ₹43 cr of costs on a ₹32,000 cr portfolio (0.13%)'],
      ['Access', 'Not relevant', 'Some: long-term holdings in Tata companies and unlisted stakes (NSE, Tata Autocomp, Tata AMC) an outsider cannot easily buy'],
      ['Investment record', 'Not relevant', 'The company reports "value created" growing 15.1% a year from 2011 to 2026 against 10.2% for the BSE 200 (its own measure, before dividends and the 2019 buyback)'],
      ['**Verdict**', '**Real advantages in the big holdings**', '**No moat.** A low-cost, well-run portfolio; the edge sits in the companies, not the wrapper'],
    ], source: 'FY26 annual report (board report section 7, MD&A, corporate governance report)' } },
    { callout: '**Honest verdict:** a cheap, clean way to own a Tata-heavy basket, with a long record of matching or beating the market. That record is the case for paying close to full value; it is not a moat, and you can buy most of the basket yourself.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts; profit understates what the portfolio earns, and the unlisted marks need trust',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Profit vs portfolio return', `Gains on selling shares (₹${n0(F6.standalone.realisedToRE)} cr after tax in FY26, ₹388 cr in FY25) and unrealised changes in value (₹${n0(F6.standalone.oci)} cr in FY26, +₹${n0(Q1.oci)} cr in Q1FY27 after tax) bypass profit. EPS is a partial measure.`, 'Watch'],
      ['Unlisted fair values', `₹${n0(C.unquotedMar26.total)} cr of unquoted shares at level-3 fair value; the auditors\' one key audit matter. NSE at ₹1,800 a share is the largest.`, 'AMBER'],
      ['Q1FY27 fair-value gain', `₹${n0(Q1.fvOci)} cr before tax, about ₹2,500 cr more than the March holdings explain at June prices. Not split in the filing.`, 'AMBER'],
      ['Tata Sons stake', `326 shares at ₹${n1(C.unquotedMar26.tataSons.fv)} cr in both years, unchanged through the listing news.`, 'Watch'],
      ['Associates', `Tata AMC at equity value (₹${n0(C.associates.tataAmc.netWorthShare)} cr) far below what listed AMCs suggest; conservative.`, 'GREEN'],
      ['Cash conversion and debt', 'Dividends and interest are cash; no debt; cash from operations ₹279 cr in FY26.', 'GREEN'],
      ['Auditor', 'Joint auditors (Chokshi & Chokshi, CNK & Associates); unmodified opinion; quarterly limited reviews unmodified.', 'GREEN'],
    ], source: 'FY26 annual report (auditor\'s report, notes 7.5, 7.5.1, AOC-1); Q1FY27 results' } },
    { callout: '**Overall: GREEN, with an AMBER on the unlisted marks.** The accounts are clear and conservative. Read total equity, not EPS; and note that about ₹2,500 cr of the June value rests on items we cannot see.' },
  ],
};
module.exports = { moat, quality };
