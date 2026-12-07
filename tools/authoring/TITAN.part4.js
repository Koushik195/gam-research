// Titan report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./TITAN.ctx');
const { C, D, F, A, b, AJ, n0, n1, pc, Q1, FY26, DM, BS, SEG, segEbit, ebitCo, exBullion, ttmOIsum, eps26x, eps27x, ST, shares } = X;
const Fy = F.years, OI = C.otherIncomeFY26, FC = C.financeCostFY26;
const gainAfterTax = Q1.dutyGain.total * (1 - Q1.taxRatePct / 100);
const withEps = ST.filter(s => s.eps);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +63% reported, about +35% before one-time gains',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change', 'Comment'], wide: [4], rows: [
      ['Total income excl. bullion', n0(14778), n0(Q1.totalIncomeExBullion), pc(Q1.growthPct), 'Consumer businesses +40%; Damas added ₹396 cr'],
      ['Bullion and digi-gold sales', n0(Q1.bullionQ1FY26), n0(Q1.bullion), pc((Q1.bullion / Q1.bullionQ1FY26 - 1) * 100), 'Why reported revenue grew only 29%'],
      ['EBIT (company basis)', n0(Q1.ebitQ1FY26), n0(Q1.ebit), pc((Q1.ebit / Q1.ebitQ1FY26 - 1) * 100), `Includes ₹${n0(Q1.dutyGain.total)} cr customs-duty gain and a mark-to-market gain`],
      ['Finance cost', n0(271), n0(Q1.financeCost), pc((Q1.financeCost / 271 - 1) * 100), 'Bigger gold-loan book, Damas, put-liability unwinding'],
      ['Depreciation', n0(184), n0(Q1.dep), pc((Q1.dep / 184 - 1) * 100), 'Damas and the fair-value step-up'],
      { hl: true, cells: ['**Net profit**', `**${n0(Q1.patQ1FY26)}**`, `**${n0(Q1.pat)}**`, pc((Q1.pat / Q1.patQ1FY26 - 1) * 100), `Before the duty gain alone: about ₹${n0(Q1.pat - gainAfterTax)} cr (${pc(((Q1.pat - gainAfterTax) / Q1.patQ1FY26 - 1) * 100)}). Brokers' adjusted profit, also excluding the mark-to-market gain: ₹1,353-1,411 cr (+34-37%)`] },
    ], source: 'Q1FY27 presentation and call (7-Aug-2026); ICICI Direct and Prabhudas Lilladher notes for adjusted profit' } },
    { exhibit: { type: 'table', title: 'What management has said', head: ['Subject', 'Guidance', 'Source'], wide: [1], rows: C.guidance.map(g => [g.item, g.text, `${g.src} (${g.published})`.replace(/\((\d{4})-(\d{2})-(\d{2})\)/, (_, y, m, d) => `(${+d}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y})`)]), source: 'Company calls and presentations; press reports of the 4-Jun-2026 analyst meet' } },
    { callout: '**What we take from the quarter.** Demand held up through a duty shock, a government appeal and an inauspicious month, which says a lot about the brand. But the underlying jewellery margin fell about 40bp, buyer growth was only 5%, and management saw "some softness" in plain gold at the end of July when the price dipped. The MD said July was "not bad" and the company hopes to beat its FY30 path this year.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but three things flatter FY26-27 profit',
  blocks: [
    { exhibit: { type: 'table', title: 'One-offs and judgement items', head: ['Item', 'Amount (₹ cr)', 'Our treatment'], wide: [2], rows: [
      ['Customs-duty inventory gain, Q1FY27', n0(Q1.dutyGain.total), `Kept in FY27E EPS because it is booked (₹${n1(F.eps[0] - eps27x)} a share after tax); no further gains assumed. Excluded in the sensitivity median (FY27E EPS ₹${n1(eps27x)})`],
      ['Mark-to-market gain on gold bought ahead, Q1FY27', '~120-155', 'Reverses within FY27, so no effect on the full year'],
      ['Labour-code charge, FY26 (exceptional)', n0(-FY26.exceptional), `Reported EPS ₹${n1(A.eps[b])}; ₹${n1(eps26x)} before it`],
      ['Watches inventory revaluation (every Q1)', '~20 in Q1FY27, ~50 in Q1FY26', 'Recurring; left in'],
      ['Damas: 33% minority treated as bought', n0(DM.putLiability), 'No minority interest in profit; the liability is in other liabilities and its unwinding is in finance cost'],
      ['Gold-loan increase inside operating cash flow', n0(C.cashFlowFY26.goldOnLoanIncrease), 'We look at cash flow before it (see Capital & returns)'],
    ], source: 'Q1FY27 call; Annual Report FY26; GAM Research' } },
    { exhibit: { type: 'table', title: 'Other income is built, not plugged (₹ crore)', head: ['Line', 'FY26', 'FY27E', 'Basis'], wide: [3], rows: [
      ['Interest on deposits, bonds and tax refunds', n0(OI.interestDepositsBonds + OI.interestTaxRefund), '240', `Liquid funds ₹${n0(X.liquid)} cr at Mar-2026`],
      ['Gains on mutual funds', n0(OI.mutualFundGains), '150', 'Treasury held in liquid funds'],
      ['Interest on sub-leases to franchisees', n0(OI.subLeaseInterest), '75', 'Grows with franchise stores'],
      ['Miscellaneous', n0(OI.misc), '135', 'Lease pre-closure gains, fixed-deposit interest'],
      { hl: true, cells: ['**Total**', `**${n0(OI.total)}**`, `**${n0(AJ.otherIncome[0])}**`, `Twelve months to Jun-2026: ₹${n0(ttmOIsum)} cr; Q1FY27 ₹146 cr. Screener shows ₹450 cr for FY26 because it nets the ₹101 cr exceptional charge`] },
    ], source: 'Annual Report FY26 note 21; Screener.in quarterly schedule; GAM estimates' } },
    { callout: `**Verdict: GREEN.** The auditor is B S R & Co. LLP, the accounts are unqualified, the company discloses its one-time gains and asks investors to exclude them. Our only reservations are presentational: reported operating cash flow counts gold loans as operating, and finance cost (₹${n0(FC.total)} cr in FY26, of which gold loans ₹${n0(FC.goldOnLoan)} cr) sits below the EBIT that management guides on.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At June 2026 promoters held ${D.ownership.promoterPct}%, foreign institutions ${D.ownership.fiiPct}%, domestic institutions ${D.ownership.diiPct}% and the public ${D.ownership.publicPct}%. The promoters are TIDCO (about 28%) and the Tata Group (about 25%, of which Tata Sons about 21%). Rekha Jhunjhunwala held 5.31% at the end of the June quarter, her largest holding by value. Foreign holding has fallen from 19.0% in March 2024 to ${D.ownership.fiiPct}%, with domestic funds buying.` },
  ...base.blocks,
  { callout: 'TIDCO is a state-government body and its board nominees change with government postings (one nomination was withdrawn in June 2026). We did not collect the names of the institutional holders (see data gaps).' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: Tata standards, a new MD, and one acquisition to prove',
  blocks: [
    { p: 'Ajoy Chawla became Managing Director on 1 January 2026, when C K Venkataraman retired on completing his term; Arun Narayan heads the jewellery division. Ashok Sonthalia is CFO. The board has 12 directors, 11 of them non-executive; the chairman is a TIDCO nominee (Dr. S Vijayakumar, IAS) and N. N. Tata is vice chairman.' },
    { verdicts: [
      ['Audit and accounts', 'Strong', 'B S R & Co. LLP; unqualified; one-time gains called out by management itself.', 'Low accounting risk.'],
      ['Board and control', 'Strong', 'Two promoters (state government and Tata), neither with a majority; professional management.', 'No dominant-owner risk; TIDCO nominees change with postings.'],
      ['Succession', 'Strong', 'Internal MD succession on 1 January 2026, in line with the Tata Group retirement policy.', 'Orderly.'],
      ['Capital allocation', 'Moderate', 'CaratLane buy-out has worked (margin 7.5% to 9.9%); Damas bought just before a Gulf conflict, with ₹1,668 cr more committed.', 'Damas is the test.'],
      ['Disclosure', 'Strong', 'Quarterly business view by brand, bridges to reported numbers, FY30 targets.', 'Better than most Indian consumer companies.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26; company presentations; GAM Research' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])}, a little below the street in FY28E`,
  blocks: [
    { exhibit: { type: 'table', title: 'From segments to EPS (₹ crore)', head: ['', 'FY26', ...Fy], rows: [
      ...SEG.filter(s => !['bullion', 'adj'].includes(s.key)).map(s => [`${s.name}: EBIT`, n0({ jwlIn: 7153, jwlIntl: 56, watch: 824, eye: 77, oth: 173 }[s.key]), ...s.ebit.map(n0)]),
      ['Corporate cost', n0(-201), ...AJ.corpCost.map(v => n0(-v))],
      { hl: true, cells: ['**EBIT, company basis (incl. other income)**', `**${n0(FY26.ebit)}**`, ...ebitCo.map(v => `**${n0(v)}**`)] },
      ['Income excl. bullion', n0(FY26.totalIncomeExBullion), ...exBullion.map(n0)],
      ['EBIT margin on income excl. bullion', `${n1(FY26.ebit / FY26.totalIncomeExBullion * 100)}%`, ...ebitCo.map((v, i) => `${n1(v / exBullion[i] * 100)}%`)],
      ['Finance cost', n0(-1180), ...F.interest.map(v => n0(-v))],
      ['Exceptional item', n0(-101), '–', '–', '–'],
      ['Profit before tax', n0(A.pbt[b]), ...F.pbt.map(n0)],
      ['Net profit', n0(A.pat[b]), ...F.pat.map(n0)],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, ...F.eps.map(v => `**${n1(v)}**`)] },
      ['EPS growth', pc((A.eps[b] / A.eps[b - 1] - 1) * 100), ...F.epsGrowth.map(pc)],
      ['Memo: revenue incl. bullion (model)', n0(A.sales[b]), ...F.sales.map(n0)],
      ['Memo: depreciation / other income', `${n0(A.dep[b])} / 552`, ...F.dep.map((d, i) => `${n0(d)} / ${n0(F.otherIncome[i])}`)],
    ], source: 'Company (FY26); GAM estimates. Segments are forecast on the company\'s EBIT basis; the model converts to EBITDA by adding back depreciation and taking out other income.' } },
    { exhibit: { type: 'table', title: 'Our EPS vs brokers that publish theirs (₹)', head: ['', 'FY27E', 'FY28E'], rows: [
      ...withEps.map(s => [s.broker, n1(s.eps.FY27E), n1(s.eps.FY28E)]),
      ['Prabhudas Lilladher (adjusted profit ÷ shares)', n1(6226 / shares), n1(7429 / shares)],
      { hl: true, cells: ['**GAM Research**', `**${n1(F.eps[0])}**`, `**${n1(F.eps[1])}**`] },
    ], source: 'ICICI Direct (10-Aug-2026), Geojit (17-Aug-2026), Prabhudas Lilladher (7-Aug-2026) as summarised; GAM estimates' } },
    { callout: `**Where we differ.** In FY27E we are in the street's range. In FY28E we are about 5-10% lower: we assume India jewellery grows ${AJ.segments[0].growth[1]}% with gold flat (brokers 15-16% or more), a margin of ${AJ.segments[0].marginPct[1]}% rather than an improving one, and finance cost rising with the stock. EPS grows about ${Math.round(X.epsCagrFwd)}% a year over FY26-29E on our numbers.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
