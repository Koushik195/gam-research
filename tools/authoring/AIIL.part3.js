// Authum report, part B-3: industry (holding companies), tailwind test, the investment book, the credit book.
const X = require('./AIIL.ctx');
const { C, F6, Q1, SQ, HC, n0, n1, now, derived, price, bps } = X;

const industry = {
  id: 'industry', nav: 'Holding companies', kicker: 'Industry', title: 'Holding companies usually trade below their assets; Authum trades at 2.7 times',
  blocks: [
    { p: 'A holding company owns shares in other companies. Its own shareholders cannot sell those shares or force a payout, so the market normally prices it below what it owns: no control for minorities, dividends only partly passed on, tax on any sale, and the risk that cash serves the promoter family before minorities. In our library the four investment holdcos trade 10-76% below their look-through value.' },
    { exhibit: { type: 'table', title: 'Investment holding companies in our library, 30-Sep-2026', head: ['Company', 'Discount to look-through value', 'Our base discount', 'Our target (₹)'], rows: [
      ...HC.map(h => [h.name, `${n1(h.discAsOf)}%`, `${h.discBase}%`, n0(h.tp)]),
      { hl: true, cells: ['**Authum (book = look-through value)**', `**${n1(-now.prem)}%** (a ${n1(now.prem)}% premium)`, `**${-derived.base}%**`, '**{{dcf.tp|num}}**'] },
    ], source: 'GAM Research published reports (as of 30-Sep-2026); negative = premium' } },
    { p: 'Those four hold stakes in their own group\'s operating companies and pass on dividends. Authum is different in two ways that the market prices: it **trades** its book actively (gains realised and recycled every year) and it **buys distressed assets**, so buyers pay for the family\'s record of compounding rather than for a fixed basket. The closest Indian comparison is a listed private fund, and India has none of size.' },
    { callout: '**What this means here:** a holdco discount is the norm; a premium is a bet that the manager will keep beating the market. Between 2021 and early 2024 the market priced Authum near book (0.6-1.3x at most quarter-ends). Since mid-2024 it has paid 1.8-3.1x.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the market tailwind reach Authum? Yes, directly; and so does any downturn',
  blocks: [
    { p: `Indian listed equities had a strong run from 2021 to 2024 and a weaker FY26. Authum's book follows them with leverage of a kind: concentrated, mid-cap-heavy positions. FY25 total comprehensive income was ₹${n0(C.bookHistory.tciCum.FY25.fy)} cr; FY26 was ₹${n0(F6.tci)} cr as OCI on shares lost ₹1,985 cr; Q1FY27 added ₹${n0(Q1.tciOwners)} cr. The second tailwind, cheap distressed books, has been the larger driver of profit: recoveries were ₹${n0(F6.revMix.recoveries)} cr in FY26 against an acquired book that is now down to ₹${n0(F6.acquired)} cr.` },
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Authum?', 'Evidence'], wide: [2], rows: [
      ['Rising Indian equity markets', 'Yes, fully', 'Book moves with listed prices; Q1FY27 OCI +₹1,483 cr'],
      ['Distressed-asset resolution (IBC, RBI framework)', 'Yes, but lumpy', 'RCFL/RHFL recoveries ₹2,051 cr (FY24), ₹1,145 cr (FY25), ₹1,779 cr (FY26); run-off book now small'],
      ['Credit growth in NBFC lending', 'Partly', `Fresh credit ₹${n0(F6.freshCredit)} cr at Mar-26 from ₹1,554 cr a year earlier; lending income ₹${n0(SQ[4].lend)} cr in Q1FY27`],
      ['ARC consolidation', 'Early', 'India SME ARC bought Jun-2025; ARC book ₹348 cr at Mar-26'],
    ], source: 'Corporate presentation May 2026; FY26 and Q1FY27 results' } },
    { callout: '**Verdict:** the tailwind reaches Authum in both directions. It is a geared bet on Indian mid-cap equities plus a run-off of recoveries that is ending. Neither is a steady earnings stream.' },
  ],
};

const investments = {
  id: 'investments', nav: 'The investment book', kicker: 'Segment: investments', title: `The investment book: ₹${n0(F6.investments)} cr, 78% listed, concentrated and partly activist`,
  blocks: [
    { exhibit: { type: 'table', title: 'Investment book at 31-Mar (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Flow investments (listed, tradable, funds)', '3,544', '8,779', '10,213', n0(F6.flow)], ['Strategic investments', '—', '—', '2,428', n0(F6.strategic)], { hl: true, cells: ['**Total**', '**3,544**', '**8,779**', '**12,641**', `**${n0(F6.investments)}**`] },
    ], source: 'Corporate presentation May 2026 (p. 23)' } },
    { p: `At March 2026, ${F6.listedPct}% of the book was listed equity and ${F6.unlistedPct}% unlisted equity and other investments (FY26 annual report). Strategic stakes are large and illiquid: 43.66% of Prataap Snacks (about ₹790 cr invested), 46.8% of Nitco (from a debt conversion), and MIRC Electronics (₹132 cr invested in FY26). Authum also lends to some of these companies (bill discounting with Nitco ₹43 cr at Mar-26). Exits realised ₹1,797 cr of profit in FY25 and ₹156 cr in FY26.` },
    { p: `In Q1FY27 the investment segment earned ₹${n0(SQ[4].inv)} cr through profit and the shares held through OCI gained ₹${n0(Q1.fvOciGross)} cr before tax. Segment net assets were ₹${n0(X.pInv.value)} cr at 30-Jun-2026.` },
    { callout: '**Our view:** the record is strong and the company shows it (MOIC tables, exit gains). But the book is concentrated, illiquid at the top, and partly valued by management. A minority shareholder cannot see the full list, which makes the premium a bet on people rather than on assets.' },
  ],
};

const credit = {
  id: 'credit', nav: 'The credit book', kicker: 'Segment: lending', title: 'The credit book: clean on paper, small, and moving from recoveries to new lending',
  blocks: [
    { exhibit: { type: 'table', title: 'Credit book and asset quality (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Loans and credit substitutes', '2,163', n0(F6.loans)], ['of which fresh credit (NBFC and ARC)', '1,554', n0(F6.freshCredit)], ['of which acquired run-off and PTCs', '609', n0(F6.acquired + F6.ptc)],
      ['Term loans, gross (stage 1-3)', '2,303', n0(F6.grossLoans)], ['Stage 3 (gross NPA)', '222', n0(F6.gnpa)], ['ECL on stage 3', '207', n0(F6.stage3Ecl)], ['Net stage 3', '15', n0(F6.nnpa)],
      ['CRAR', `${F6.crarFY25}%`, `${F6.crar}%`], ['Written off in the year', '285', n0(F6.writtenOff)],
    ], source: 'FY26 annual report (note 50, capital note); corporate presentation May 2026 (pp. 23, 26)' } },
    { p: `Stage-3 loans are 94% provided, so net NPAs are only ₹${n0(F6.nnpa)} cr. The book that matters for the future is the fresh credit: ₹${n0(F6.freshCredit)} cr of secured and structured loans, credit substitutes and the ARC book, grown from ₹1,554 cr in a year. In Q1FY27 lending earned ₹${n0(SQ[4].lend)} cr and credit impairment was ₹${n0(Q1.impairment)} cr, a reminder that new lending carries real credit cost. Funding is mostly promoter money (inter-corporate deposits and preference shares from Mentor Capital) plus ₹${n0(F6.thirdParty)} cr of bank lines; CRISIL rates the bank debt A (Stable).` },
    { callout: '**Our view:** a competent special-situations lender, but too small to carry the valuation: the credit book is about a fifth of assets and its biggest profits (recoveries) are behind it. We value it at book.' },
  ],
};
module.exports = { industry, tailwind, investments, credit };
