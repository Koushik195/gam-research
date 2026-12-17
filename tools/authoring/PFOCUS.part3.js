// Prime Focus report, part 3: the VFX engine, Brahma AI, film investments (Ramayana), competitive position.
const X = require('./PFOCUS.ctx');
const { C, F, n0, n1, pc, SA, SQ, Q1, BAL, price, sh, BRAHMA, MINPCT, FX, usd } = X;
const K = C.kpis, BR = C.brahma, RM = C.revenueMix, R = BAL.ramayana, B26 = BAL.FY26, B25 = BAL.FY25;
const DECK = 'Investor presentation (29-Sep-2026)';
const brahmaPs = BRAHMA * (1 - MINPCT) / sh, obCr = usd(K.orderBookUsdMn);
const unb = y => (y.unbilledCurrent + y.unbilledNonCurrent), film = y => y.filmAdvancesNonCurrent + y.filmAdvancesCurrent;

const vfx = {
  id: 'vfx', nav: 'The VFX engine', kicker: 'Core business', title: 'The VFX engine: a full order book and a record margin in FY26; the margin has already come off its peak',
  blocks: [
    { p: `Revenue grew 30% in FY26 and ${Math.round(Q1.growthPct)}% in Q1FY27 as large films returned after the strikes; the company names Ramayana Part 1 and Dune 3. At 30-Jun-2026 it had **"contracted and confirmed work of $${K.orderBookUsdMn}M+"** (about ₹${n0(obCr)} cr at the March 2026 exchange rate), a little more than our FY27E revenue of ₹${n0(F.sales[0])} cr, and says order book plus visible pipeline is about $1 billion. The margin is the open question. It climbed through FY26, from 23.9% in the first quarter to 35.3% in the fourth, then fell back to ${Q1.marginPct}% in Q1FY27, where staff costs rose 29% against revenue growth of 24%. Management says the fourth quarter "is typically the biggest quarter of the year".` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: up 56% in two years', unit: 'Revenue (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.grpRev), fmt: 'num' }], labels: 'all', source: 'Company results; Screener.in' },
      { type: 'line', title: 'Quarterly margin: 35% at the peak, 24% in Q1FY27', unit: 'Operating EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.grpEbitda / q.grpRev * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Company results; Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Headcount follows the work, with a lag', unit: 'Employees at year end (approx.)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Employees', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => K.employees[y]), fmt: 'num' }], labels: 'all', source: DECK },
      { type: 'column', title: 'Revenue per employee', unit: '₹ lakh a year (revenue ÷ year-end employees)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Revenue per employee', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(SA.find(a => a.fy === y).grpRev / K.employees[y] * 1000) / 10), fmt: 'n1' }], labels: 'all', source: `${DECK}; Screener.in; GAM arithmetic` },
    ] },
    { callout: `**Our reading:** FY26's 30.4% had help that will not repeat every year: very large projects at their busiest, a staff base cut during the strikes (${n0(K.employees.FY23)} people in FY23, ${n0(K.employees.FY25)} in FY25) and ₹${n0(RM.FY26.incentives)} cr of government incentives. Hiring has resumed. We forecast ${X.AS.segments[0].marginPct[0]}% for FY27E and ${X.AS.segments[0].marginPct[1]}% after: well above the 21-24% of FY22-FY25, below the peak.` },
  ],
};

const brahma = {
  id: 'brahma', nav: 'Brahma AI', kicker: 'Technology', title: 'Brahma AI: priced at $2 billion in a signed round, on technology revenue of about ₹300 cr; control passes to its founder if the deal completes',
  blocks: [
    { p: `Brahma AI combines the group's older CLEAR software (used by broadcasters to manage video libraries), Metaphysic (AI-generated faces and voices, bought in February 2025 for ₹1,111 cr in Brahma shares) and tools built inside DNEG. The presentation lists 90 million+ assets under management, 550+ product and technology staff and 19 patents granted or pending. The numbers in the accounts are small: **technology revenue was ₹${n0(RM.FY26.tech)} cr in FY26, down from ₹${n0(RM.FY25.tech)} cr**; the Indian operating company earned ₹${n1(BR.financials.brahmaIndiaPatFY26)} cr after tax on ₹${n0(BR.financials.brahmaIndiaRevFY26)} cr of turnover, and Metaphysic lost ₹${n1(-BR.financials.metaphysicPat)} cr. In FY25 the group wrote off ₹176 cr of older CLEAR software.` },
    { exhibit: { type: 'table', title: 'The deal announced on 23-Sep-2026', head: ['Term', 'What the filing says'], wide: [1], rows: [
      ['Size and price', `$${BR.round.sizeUsdMn} million in all, led by Multiples Alternate Asset Management with $${BR.round.multiplesUsdMn} million, for a combined 7.5%: a valuation of $${BR.round.postMoneyUsdBn} billion after the money. Part goes into the Jersey holding company and part into the Indian company, as convertible preference shares.`],
      ['DNEG\'s economic interest after', `${BR.after.dnegEconomicPct}%. Founder shares and employee options ${BR.after.founderEsopPct}%, new investors ${BR.after.newInvestorsPct}%, other institutions ${BR.after.otherInstitutionsPct}%.`],
      ['DNEG\'s voting rights', `Fall from ${BR.after.dnegVotingBeforePct}% to ${BR.after.dnegVotingPct}%. The filing says Prime Focus "will cease to exercise control"; Brahma will be accounted as an associate, so its revenue and EBITDA leave the consolidated accounts.`],
      ['Board', 'Six directors: three named by the founder, Prabhu Narasimhan, one by Prime Focus, one by Multiples, one independent.'],
      ['Status on 30-Sep-2026', 'Signed. Needs a special resolution of Prime Focus shareholders and other conditions. The press release speaks of further investor interest; that is not committed money.'],
    ], source: 'Board outcome and Regulation 30 disclosure, press release (23-Sep-2026); ' + DECK } },
    { p: `**What it is worth to a Prime Focus shareholder, at the round's price.** $2 billion × ${BR.after.dnegEconomicPct}% is about ₹${n0(BRAHMA)} cr at ₹${n1(FX)} to the dollar; Prime Focus's ${C.structure.dnegStakePct}% of that is about **₹${n0(brahmaPs)} a share, ${Math.round(brahmaPs / price * 100)}% of the share price.** The round values Brahma at more than 60 times the group's whole technology revenue. One minority round of 7.5%, not yet completed, is thin evidence for a number that large, so our base case does not use it; we show it as a sensitivity in the Valuation chapter, and even there the answer is below the share price.` },
    { callout: '**Two things to watch.** First, shareholders are being asked to approve giving up control of the business that carries most of the hopes in the share price, to a founder who, the filing says, holds 1.17 cr Prime Focus shares and no Brahma shares at the date of the filing, and who will name half the board. Second, once Brahma is an associate, Prime Focus shareholders will see its results as one line, with less disclosure than today.' },
  ],
};

const content = {
  id: 'content', nav: 'Films & Ramayana', kicker: 'Content investments', title: 'Films: ₹1,705 cr is owed by one customer "related to project Ramayana", a film the group itself is producing',
  blocks: [
    { p: `Prime Focus Studios invests in films and takes work on them. The model worked on The Garfield Movie: the presentation says DNEG put in $21.5 million, got the animation contract, and earned a return above 50%. Ramayana is the same idea at many times the size. Part 1 is due at Diwali 2026 and Part 2 a year later; Sony Pictures will distribute it in cinemas outside India. The presentation calls it "the biggest budget Indian film ever" and says Prime Focus Studios is producing it.` },
    { exhibit: { type: 'table', title: 'Balances tied to one customer "related to project Ramayana" (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Unbilled revenue', n0(R.unbilledPy), n0(R.unbilled)], ['Line production recoverable', n0(R.lineProductionPy), n0(R.lineProduction)], ['Advances towards film investment', '–', n0(R.filmAdvance)], ['Trade receivables', n0(R.receivablePy), n0(R.receivable)],
      { hl: true, cells: ['**Total**', `**${n0(R.unbilledPy + R.lineProductionPy + R.receivablePy)}**`, `**${n0(R.total)}**`] },
      ['Memo: group unbilled revenue', n0(unb(B25)), n0(unb(B26))], ['Memo: group advances to film productions', n0(film(B25)), n0(film(B26))], ['Memo: equity attributable to shareholders', n0(B25.equityOwners), n0(B26.equityOwners)],
    ], source: 'AR FY26, credit-risk note (PDF p359) and balance sheet. "–" = not shown in that note' } },
    { p: `The annual report says "one customer related to project Ramayana contributes to more than 10% of outstanding in line production, trade receivables and unbilled revenue". The ₹${n0(R.total)} cr is **${Math.round(R.total / B26.equityOwners * 100)}% of shareholders' equity** and ${Math.round(R.total / X.A.sales[X.b] * 100)}% of FY26 revenue. Unbilled revenue is work the group has booked as revenue and profit but not yet invoiced. Here the customer is a production the group leads, so being paid depends on the film's income. We do not say the money is at risk; we say the FY26 profit and margin include revenue from this project, and the cash for it depends largely on how the film performs after its release, which falls after the date of this report.` },
    { callout: '**How we treat it.** Our forecast keeps working capital at the same share of revenue as in March 2026: new projects replace Ramayana and nothing is released. If the whole ₹1,705 cr were collected and not replaced, net debt would fall by about ₹22 a share before the outside holders\' share. If part of it had to be written down, equity would fall by the same amount. Both are shown in the Valuation chapter\'s sensitivity table or risk list.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: reputation and an Indian cost base are real advantages; neither gives pricing power over the studios',
  blocks: [
    { exhibit: { type: 'table', title: 'What protects the business, and how far', head: ['Advantage', 'Evidence', 'Limit'], wide: [1, 2], rows: [
      ['Reputation with directors', 'Eight Academy Awards for visual effects, six in the last ten years; repeat work with Christopher Nolan and Denis Villeneuve.', 'Awards go to supervisors, who can move. Each film is tendered again.'],
      ['Cost', `About ${K.indiaStaffPct}% of ${n0(K.employees.FY26)}+ staff are in India; studios in every major tax-credit location.`, 'Rivals also have Indian studios; the saving is shared with the customer in the price.'],
      ['Scale', 'Can take the largest share of a big film and deliver both effects and animation.', 'Scale is a fixed cost when work stops: EBITDA fell 74% in FY24.'],
      ['Taking a stake in the film', 'Garfield: investment tied to an exclusive animation contract.', 'Puts the balance sheet behind the customer\'s project; see Ramayana.'],
    ], source: `${DECK}; AR FY26; GAM Research` } },
    { callout: `${C.moat || X.D.moat} We rate the competitive position **amber**: a leader in its niche, without the pricing power or recurring revenue that would make earnings dependable.` },
  ],
};

module.exports = { vfx, brahma, content, moat };
