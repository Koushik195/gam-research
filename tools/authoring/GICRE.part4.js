// GIC Re report, part B-4: investments and float, moat, earnings quality.
const X = require('./GICRE.ctx');
const { C, n0, n1, n2, K, Q1, F, KF, AS, fvJun, sh } = X;
const INV = C.investments, Y = INV.yieldOnInvestments, GR = Object.fromEntries(C.governanceRecords.map(g => [g.item, g]));
const yrs = Object.keys(Y), dv = AS;
const fyI = KF.labels.indexOf('FY27E');

const investments = {
  id: 'investments', nav: 'Investments and float', kicker: 'Investments', title: `Investments: ₹${n0(INV.mar26.total)} cr of investments and cash, mostly government bonds, with a large and volatile equity gain`,
  blocks: [
    { p: `At 30-Jun-2026 GIC Re held investments with a book value of ₹${n0(INV.jun26.bookValue)} cr and a market value of ₹${n0(INV.jun26.marketValue)} cr. At book value, ${INV.jun26.fixedIncomePctBV}% was fixed income (${INV.jun26.debtSovereignAAA}% of it sovereign or AAA, ${INV.jun26.debtOver5y}% longer than five years), ${INV.jun26.equityPctBV}% equity and ${INV.jun26.moneyMarketPctBV}% money market. The gap between market and book value, ₹${n0(INV.jun26.marketValue - INV.jun26.bookValue)} cr, is almost all unrealised equity gains: the fair value change account (₹${n0(fvJun)} cr).` },
    { pair: [
      { type: 'line', title: `Yield on investments (company definition): ${Y[yrs[0]]}% to ${Y[yrs.at(-1)]}%`, unit: '% of average book value, incl. realised gains', x: yrs, series: [{ name: 'Yield', values: yrs.map(y => Y[y]), fmt: 'pct' }], labels: 'all', min: 8, max: 14, source: 'GIC Re AR FY26 five-year summary p.229' },
      { type: 'column', title: 'Investment income has grown with the book, not with yield', unit: '₹ crore', x: [...K.map(k => k.fy), 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Investment income', values: [...K.map(k => k.investmentIncome), ...[0, 1, 2].map(i => Math.round(KF.investmentIncome[fyI + i]))], fmt: 'num' }], labels: 'ends', source: 'Company; GAM estimates (FY27-29E)' },
    ] },
    { p: `**Our forecast.** We model investment income as a yield on investments and cash, which we take as ${dv.floatToNwp || 2.09}x net written premium (the float) plus book including unrealised gains. On that broader base the FY26 yield was about 7.9%; we assume ${(dv.investmentYield || [7.6, 7.5, 7.4]).join('%, ')}% for FY27-29E, falling as bond yields ease and with less room to book equity gains after FY26. That gives ₹${n0(KF.investmentIncome[fyI])} cr in FY27E, flat on FY26: the main reason our profit forecast is below the brokers\'.` },
    { callout: '**The discretion in this line.** Realised gains are a choice: GIC Re decides when to sell equities and move gains from the FVCA into profit. That lets profit be smoothed, and it makes the split between "book" and "earnings" partly a management decision, which is one reason the street and we value the company on book including the FVCA rather than on earnings.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: a regulatory moat at home, a price-taker abroad',
  blocks: [
    { exhibit: { type: 'table', title: 'Where the moat is and is not', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: [
      ['Obligatory cession (4% of every Indian general policy)', 'Strong while it lasts', 'Confirmed at 4% for FY27; "there could be a glide path" (CUO, Q4 call)'],
      ['Right of first refusal and market share', 'Strong', 'About half of Indian reinsurance (HSIE: 52%); Indian insurers must offer GIC Re their treaties first'],
      ['Capital', 'Strong', `Solvency ${Q1.solvency}x; net worth ₹53,125 cr in June excluding unrealised gains`],
      ['Rating', 'Adequate', 'AM Best A- (Excellent) from Oct-2025 (BOBCAPS), up from B++; aims for A in four to five years'],
      ['Pricing power', 'Weak', 'Domestic fire rates at deep discounts; foreign growth −6% in Q1 at its own prices'],
    ], source: 'Q4FY26 call (8-Jun-2026); Q1FY27 call (20-Aug-2026); HSIE (18-Aug-2026); BOBCAPS (2-Mar-2026)' } },
    { callout: '**Verdict: GREEN, with a regulatory clock on it.** GIC Re\'s position at home rests on rules, not on price or service, so it is strong but not self-sustaining. Each cut in the cession or opening for foreign reinsurers narrows it; none has been announced for FY27.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: the auditor of the state flags the deferred tax on the catastrophe reserve, and profit depends on gains the company chooses to book',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Score'], wide: [1], rows: [
      ['Deferred tax on the catastrophe reserve', `The C&AG\'s comment on the FY26 accounts: "${GR['CAG comment on deferred tax'].wording.replace(/Rs/g, '₹')}". Management\'s reply: ${GR['CAG comment on deferred tax'].reply.replace(/^Management: /, '')}. In crore: deferred tax asset ₹613 cr, FY26 profit ₹186 cr (2.2%) and reserves ₹427 cr`, 'AMBER'],
      ['Catastrophe reserve', `₹${n0(K.at(-1).catReserveTransfer)} cr transferred from FY26 profit (₹${n0(K.at(-2).catReserveTransfer)} cr in FY25); reserve ₹${n0(X.BH.at(-2).catReserve)} cr at Mar-26. A cushion, but its size is a choice`, 'AMBER'],
      ['Realised gains', 'Investment income includes gains the company chooses when to realise; the FVCA fell ₹7,390 cr in FY26 as gains were booked and markets fell', 'AMBER'],
      ['Exchange gains', `₹${n0(K.at(-1).fxGain)} cr in FY26 (₹${n0(K.at(-2).fxGain)} cr in FY25) inside the underwriting result; not repeatable at will`, 'AMBER'],
      ['Cash and tax', `Tax rate ${n1(K.at(-1).tax / K.at(-1).pbt * 100)}% in FY26; dividend paid in cash; no debt`, 'GREEN'],
    ], source: 'AR FY26 (published 31-Aug-2026): C&AG comments and management reply pp.147-148, revenue accounts, balance sheet; company decks' } },
    { callout: '**Verdict: AMBER.** Nothing suggests profit is invented, but three of the levers that move it (realised gains, the catastrophe-reserve transfer and the deferred tax on it) are judgements, and the state\'s own auditor disagrees with one of them. The C&AG\'s finding is a comment on the accounts, not a qualification; management disagrees with it.' },
  ],
};
module.exports = { investments, moat, quality };
