// Godfrey Phillips report, part 4b: earnings quality (incl. the other-income build), ownership, management and governance.
const X = require('./GODFRYPHLP.ctx');
const { C, D, F, AS, n0, n1, rup, YRS, TR, gross26, addBase, RECUR, ASSOC, openGross, oiTreas, oiExAssoc, nonEarning, debt26, ttmOiExAssoc, ttmAssoc, tax26, taxDerived, sa } = X;
const I26 = TR.income.FY26, OWN = D.ownership, MG = C.management;

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audits, but a fifth of profit is an associate, cash conversion is weak and Screener mislabels two lines',
  blocks: [
    { p: `S.R. Batliboi gave clean opinions on the FY26 accounts and the Q1FY27 review. Five things matter for reading the numbers. (1) **The associate:** ₹283 cr of FY26 profit (19%) is Godfrey's equity-accounted share of Philip Morris India Trading; it is real (₹258 cr came in as dividends) but outside Godfrey's control. Screener files it inside other income and labels part of it "exceptional"; the AR shows no exceptional items. (2) **Discontinued retail:** the 24Seven losses (₹62 cr after tax in FY22 by our estimate, ₹42 cr in FY24 and ₹81 cr in FY25) are in reported profit; Screener shows the FY25 ones as quarterly "exceptional items". Our valuation history uses EPS before them, the company's "continuing operations" basis. (3) **Cash conversion:** operating cash flow was 57% of EBITDA in FY26 and 32% in FY25 (Screener) as inventory and receivables grew by ₹2,093 cr in three years. (4) **Q4FY26:** a 31% EBITDA margin (₹553 cr) in the quarter the tax changed; the company did not explain it and we treat it as a one-off peak. (5) **The fire:** ₹284 cr of inventory and tax credits lost on 10-Oct-2025 are booked as an insurance receivable, not a loss; ₹100 cr has been paid.` },
    { exhibit: { type: 'table', title: 'Accounting flags (₹ crore)', head: ['Item', 'FY24', 'FY25', 'FY26', 'How we treat it'], wide: [4], rows: [
      ['Share of associates (in other income on Screener)', '161', '209', '283', 'Forecast separately (₹' + ASSOC.join(' / ') + ' cr); untaxed in our tax line'],
      ['Discontinued 24Seven retail, after tax', '−42', '−81', '+1', 'Valuation history on continuing-ops EPS; reported EPS a sensitivity'],
      ['Operating cash flow ÷ EBITDA (Screener)', '54%', '32%', '57%', 'Working capital normalises as revenue falls in FY27E'],
      ['Share-based pay (ESPS 2024)', '–', '4', '30', 'Inside employee cost'],
      ['Insurance claim receivable (fire)', '–', '–', '284', '₹100 cr received in Q1FY27; no write-off assumed'],
      ['Effective tax on PBT incl. associates', '19.6%', '21.6%', `${n1(tax26)}%`, `25.17% on PBT before associates: ${taxDerived.map(n1).join(' / ')}%`],
    ], source: 'AR FY24-FY26 consolidated notes 9.1, 11, 15, 32, 46, 49; Screener.in' } },
    { h: 'Other income: how we build it' },
    { p: `FY26 other income was ₹${n1(I26.total)} cr excluding the associate: treasury income ₹${n1(I26.treasury)} cr (interest ₹${n1(I26.interestLT + I26.interestDeposits)} cr plus mutual-fund gains ₹${n1(I26.fvGainsLT + I26.fvGainsST)} cr) on average earning treasury of ~₹2,355 cr (₹${n0(TR.mar25.earningTotal)} cr Mar-25, ₹${n0(gross26)} cr Mar-26) = ~7.1%, foreign-exchange gains ₹${n1(I26.fx)} cr, rent ₹${n1(I26.rent)} cr and miscellaneous ₹${n1(I26.misc)} cr. We apply ${AS.treasuryYield.join('% / ')}% (repo at 5.25% after the RBI's cuts) to opening earning treasury, add ₹${RECUR} cr of recurring receipts (rent and miscellaneous) and leave out FX gains, which swing with the rupee. Because the engine applies the yield to net cash, which includes ₹${n0(nonEarning)} cr of non-earning investments (KKMIFS shares, associates at book, equity) and is net of ₹${n0(debt26)} cr of debt and leases, we deduct the yield on ₹${n0(-addBase)} cr. The associate's share is added on top.` },
    { exhibit: { type: 'table', title: 'Other-income build (₹ crore)', head: ['', 'FY26 (actual)', ...YRS], rows: [
      ['Opening earning treasury', n0(TR.mar25.earningTotal), ...openGross.map(n0)],
      ['Treasury yield', '~7.1%', ...AS.treasuryYield.map(y => `${y}%`)],
      ['Treasury income', n1(I26.treasury), ...oiTreas.map(n1)],
      ['Recurring receipts (rent, miscellaneous)', n1(I26.rent + I26.misc), ...YRS.map(() => String(RECUR))],
      ['FX gains and other one-offs', n1(I26.fx + I26.other), ...YRS.map(() => '–')],
      { hl: true, cells: ['**Other income excl. associates**', `**${n1(I26.total)}**`, ...oiExAssoc.map(v => `**${n0(v)}**`)] },
      ['Share of associates (post-tax)', n1(sa('FY26').associates), ...ASSOC.map(String)],
      { hl: true, cells: ['**Other income incl. associates (model)**', `**${n1(I26.total + sa('FY26').associates)}**`, ...F.otherIncome.map(v => `**${n0(v)}**`)] },
    ], source: `AR FY26 consolidated notes 9, 14, 28 and the AOC-1; GAM (GODFRYPHLP.ctx.js checks the build against the engine). Twelve months to Jun-26: ₹${n0(ttmOiExAssoc)} cr excl. associates, ₹${n0(ttmAssoc)} cr associates` } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group held ${OWN.jun26.promoters}% (unchanged for years; no pledge disclosed). ${rup(OWN.promoterDetail)} Foreign investors held ${OWN.jun26.fii}%, Indian institutions ${OWN.jun26.dii}% and the public ${OWN.jun26.public}% across ${n0(OWN.jun26.shareholders)} holders. ${rup(OWN.trend)} With ~27% free float and almost no institutional ownership, the stock is thinly held and moves sharply on news.` },
  ...base.blocks,
] });

const SCORE = [
  ['Control and family dispute', 'The K K Modi family\'s companies hold 47.5%; the 2014 trust deed has been disputed since K K Modi\'s death (2019); Samir Modi left the board in Sep-2024 and still occupies a company office; criminal defamation case against him (summons, Aug-2025)', 'RED'],
  ['Partner alignment', 'Philip Morris holds 25.1%, two board seats (from 2025-26), owns the Marlboro brand and controls the trading company that buys it; it is also the largest export customer', 'AMBER'],
  ['Related-party assets', 'Godfrey holds ₹759 cr of shares in KKMIFS, the promoter holding company (29.85% of Godfrey), earning nothing', 'RED'],
  ['Board', 'Half independent (CRISIL); chair and MD are the same person (Dr Bina Modi); Charu Modi (daughter) is an Executive Director', 'AMBER'],
  ['Disclosure', 'Quarterly decks and an annual report; no earnings calls, no guidance, no brand or export-margin data', 'AMBER'],
  ['Capital allocation', 'Payout up to 51%; no buy-back; ~half of book equity in treasury and KKMIFS shares; side businesses (retail, chewing) closed', 'AMBER'],
  ['Audit and credit', 'S.R. Batliboi (statutory), clean opinions; CRISIL AA+/Stable, A1+', 'GREEN'],
];
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: professional operators, a feuding founding family and a powerful partner',
  blocks: [
    { p: `${rup(MG.chair)} ${rup(MG.board)} Auditors: ${rup(MG.auditor)}` },
    { p: rup(C.dispute.text) },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: SCORE, source: 'AR FY26 (CG report, notes 6, 9.2, 46.2); CRISIL (31-Jul-2026); press reports cited in company.json' } },
    { callout: '**Our read:** day-to-day the company is run by professionals (CEO Sharad Aggarwal, CFO Vishal Dhariwal) and the accounts are clean. The risks are above them: a family that has litigated over control for seven years, a ₹759 cr investment in the family\'s own holding company, and a partner that owns the best brand Godfrey makes. None of this has hurt operations so far (CRISIL), but it is a reason a minority shareholder should pay less, not more, than for a widely held peer.' },
  ],
};

module.exports = { quality, ownership, governance, _u: C };
