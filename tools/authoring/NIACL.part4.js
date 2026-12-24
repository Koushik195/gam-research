// New India Assurance report, part B-4: competitive position (moat scorecard) and earnings quality (accounting flag).
const X = require('./NIACL.ctx');
const { C, K, K6, K5, Q1, PR, n0, n1, n2, SRC } = X;
const AU = C.audit;

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Competitive advantage', title: 'Competitive position: scale and a government franchise, but no pricing power and no cost advantage',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Scale', `Largest general insurer: ₹${n0(K6.gwp)} cr GWP, ${n1(K6.marketShare)}% domestic share; 17-18% of fire and marine`, 'GREEN'],
      ['Underwriting / pricing', `Combined ratio ${n1(K[0].combinedRatio)}% / ${n1(K5.combinedRatio)}% / ${n1(K6.combinedRatio)}% (FY24-FY26); claims ratio above 100% in motor and health; ROE ${n1(K6.roe)}% against ICICI Lombard's ${n1(PR.ICICIGI.roe)}% (FY26)`, 'RED'],
      ['Cost', `Operating expenses 10-14% of NWP and wage settlements set by the government (₹3,525 cr in FY26); ${n0(C.employees.mar26)} employees`, 'RED'],
      ['Distribution', `Brokers ${n1(C.fy26Segments.channels.Broker)}%, direct ${n1(C.fy26Segments.channels.Direct)}%, agents ${n1(C.fy26Segments.channels.Agency)}%; bancassurance ${n1(C.fy26Segments.channels.Bancassurance)}%`, 'AMBER'],
      ['Balance sheet', `No debt; solvency ${n2(K6.solvency)}x; AUM ₹${n0(Q1.aumMarket)} cr at market; CRISIL AAA`, 'GREEN'],
      ['Government relationships', 'Large share of public-sector and corporate risks; state ownership reassures buyers of large covers', 'AMBER'],
    ], source: `${SRC.fy26}; ${SRC.q1}; ${SRC.ar}` } },
    { callout: '**Verdict: no moat in underwriting.** Size and the state name win New India the big commercial and government accounts, and its balance sheet is strong. But it has not written a profitable year of insurance in the period we studied, and it cannot set its own costs. An advantage that never shows up in the combined ratio is not a moat.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: a qualified audit opinion, and profit that depends on when shares are sold',
  blocks: [
    { p: `**Qualified audit opinion (FY26).** The joint auditors (${AU.auditors}) qualified the standalone accounts: "${AU.basis.split(' [')[0]}." They also drew attention to tax demands not provided for (contingent ₹830.9 cr), weak internal controls over data input and validation, and electronic books of foreign branches not accessible in India. Statutory demands in dispute not provided for were ₹${n0(AU.statutoryDemandsInDispute.mar26)} cr at Mar-26 (₹${n0(AU.statutoryDemandsInDispute.mar25)} cr a year earlier).` },
    { exhibit: { type: 'table', title: 'What drives reported profit (₹ crore)', head: ['', ...K.map(k => k.fy), 'Q1FY27'], rows: [
      ['Underwriting result', ...K.map(k => n0(k.uwResult)), n0(Q1.uwResult)],
      ['Interest, dividends, rent', ...K.map(k => n0(k.interestDivRent)), n0(Q1.interestDivRent)],
      ['Realised capital gains', ...K.map(k => n0(k.capitalGains)), n0(Q1.capitalGains)],
      ['Other income / (expenses)', ...K.map(k => n0(k.otherIncome)), n0(Q1.otherIncome)],
      { hl: true, cells: ['**Profit before tax**', ...K.map(k => `**${n0(k.pbt)}**`), `**${n0(Q1.pbt)}**`] },
      ['Realised gains as % of PBT', ...K.map(k => `${n0(k.capitalGains / k.pbt * 100)}%`), '—'],
    ], source: 'Company presentations; GAM Research' } },
    { p: 'Realised gains have been two to four times profit before tax. Under Indian GAAP for insurers, unrealised gains on equities sit in the fair value change account and reach profit only when the shares are sold, so management can choose when to book them: FY26 gains were taken partly to absorb the wage-revision cost (call, 14-May-2026). One-offs also recur: a ₹802 cr reinsurance-balance provision in FY25, ₹3,525 cr of wage and pension revision in FY26. Ind AS 117 (the new insurance accounting standard) is not yet in force for Indian insurers.' },
    { callout: '**Accounting flag: RED.** A qualified opinion on unreconciled balances at the country\'s largest general insurer, recurring one-off charges, and profit that depends on the timing of share sales. Book value is the more reliable anchor, which is one reason we value on it.' },
  ],
};
module.exports = { moat, quality };
