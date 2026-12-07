// DOMS report, part 4: moat, Q1FY27 & guidance, earnings quality, ownership, governance.
const X = require('./DOMS.ctx');
const { C, D, A, F, n0, n1, pc, FY26, FY25, Q1, G, GU, FI, rup, ix, b } = X;
const O = D.ownership.jun26, gradeCol = g => g;
const dirRate = G.directorInterestFy26 / ((G.directorLoansMar26 + G.directorLoansRepaidFy26 + G.directorLoansMar26) / 2) * 100;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real cost-and-shelf moat in pencils and art (scale, in-house components, distribution), a thinner one in pens and paper, and none yet in diapers',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(([a, e, v]) => [a, rup(e), gradeCol(v)]), source: 'Company presentations and calls; AR FY26; Nirmal Bang channel check (Apr-2026); GAM' } },
    { p: `**Why the core is defensible.** Pencils and crayons sell at ₹5-10; a buyer does not shop around for a better price but takes what the shop stocks, and the shop stocks what sells and what the distributor delivers reliably. DOMS wins on three things a small rival cannot copy quickly: cost (it makes the slats, leads, caps, barrels, ink and tins; ~400 SKUs added in a year), range (4,800 SKUs, so one distributor can fill a shelf) and reach (6,250+ distributors). It also chooses to hold prices down in cost spikes, which squeezes unorganised makers. **Where it is thinner.** In pens, Flair and Linc are established and DOMS buys most tips; in paper, Pioneer is shrinking; in diapers, Uniclan is small against multinational brands. **Evidence from the numbers:** an 18% EBITDA margin in FY25 (Linc ~11%, Camlin ~7% in FY26), revenue growth at 2-3x the listed peers', and a 4-5% price increase in 2026 that the industry followed ("the industry was waiting for what decision we've taken", CFO, Q1 call).` },
    { callout: '**Verdict: a narrow but real moat in scholastic stationery and art, built on manufacturing integration and distribution; not a pricing-power moat.** DOMS cannot raise prices at will (₹5 and ₹10 price points are sticky; it took only 4-5% against ~20% input inflation) and its returns depend on filling new plants. That is why its margin moves with crude.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${Q1.growth}% on volume, EBITDA −16% on input costs; management kept 18-20% growth guidance, gave no margin guidance, and says Q1 was "probably the bottom"`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change', 'Comment'], wide: [4], rows: [
      ['Revenue', n1(Q1.revenueLy), n1(Q1.revenue), `+${Q1.growth}%`, 'Volume-led; 4-5% price; strong back-to-school; new launches (mechanical pencils, erasers, pens, bags, kits)'],
      ['Gross margin', `${Q1.grossMarginLy}%`, `${Q1.grossMargin}%`, `${n1(Q1.grossMargin - Q1.grossMarginLy)}pp`, '~20% raw-material inflation (West Asia), ~10-11% on cost of goods'],
      ['Employee cost', '76.4', n1(Q1.employee), pc((Q1.employee / 76.4 - 1) * 100), 'New ESOP tranche (+0.2pp) and hiring for the new plant'],
      ['Other expenses', '61.8', n1(Q1.otherExpenses), pc((Q1.otherExpenses / 61.8 - 1) * 100), 'Channel-partner meet and new-building ceremony (0.4pp)'],
      { hl: true, cells: ['**EBITDA**', `**${n1(Q1.ebitdaLy)}**`, `**${n1(Q1.ebitda)}**`, `**${pc((Q1.ebitda / Q1.ebitdaLy - 1) * 100)}**`, `**Margin ${Q1.ebitdaMargin}% vs ${Q1.ebitdaMarginLy}%**`] },
      ['Depreciation', '20.4', n1(Q1.dep), pc((Q1.dep / 20.4 - 1) * 100), 'New capacity commissioned'],
      ['Net profit (attributable)', n1(Q1.patOwnersLy), n1(Q1.patOwners), pc((Q1.patOwners / Q1.patOwnersLy - 1) * 100), 'Minorities fell (weak Uniclan quarter)'],
      ['Stationery / Hygiene revenue', '526.4 / 36.1', `${n1(Q1.stationery)} / ${n1(Q1.hygiene)}`, `+${Q1.stationeryGrowth}% / +${Q1.hygieneGrowth}%`, `Segment margins ${Q1.stationeryMargin}% / ${Q1.hygieneMargin}% (incl. other income)`],
      ['Exports', '–', '~12% of sales', 'flat', 'Weak Europe; West Asia (2% of sales) still disrupted'],
    ], source: 'Q1FY27 presentation p5-7; Q1FY27 call (4-Aug-2026); PL Capital (segments; Q1FY26 segment revenue derived from its growth rates)' } },
    { exhibit: { type: 'table', title: 'What management guided (as of 30-Sep-2026) and what we model', head: ['Item', 'Guidance', 'GAM'], wide: [1, 2], rows: [
      ['Revenue growth FY27', rup(GU.revenueFy27), '+{{F.salesGrowth.0|pct}}'],
      ['Revenue growth FY28', rup(GU.revenueFy28), '+{{F.salesGrowth.1|pct}}'],
      ['EBITDA margin', 'No FY27 guidance; pre-war band 16.5-17.5%; back to ~16-17% by FY28 after further price increases', '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}'],
      ['Capex', `${rup(GU.capexFy27)}; ${rup(GU.capexAfter)}`, `₹${F.capex.join(' / ')} cr`],
      ['Reynolds', rup(GU.reynolds), 'Inside Stationery growth; no extra volume'],
      ['Uniclan', rup(GU.uniclan), `+${X.AS0.segmentBuild.hygiene.growth.join('% / +')}%; ${X.AS0.segmentBuild.hygiene.margin.join('% / ')}%`],
      ['Exports', rup(GU.exports), 'Inside Stationery'],
      ['ESOP cost', '~₹10 cr in FY27 (two tranches), rising with new grants', 'Inside staff cost'],
    ], source: 'Q4FY26 call (19-May-2026); Q1FY27 call (4-Aug-2026)' } },
    { callout: `**Our read:** the demand side is fine (growth on volume, guidance held, new capacity arriving), the cost side is not under DOMS's control. Q2 will not be better on gross margin (no further price rise; Uniclan's input hit lands), so the FY27 recovery is an H2 story that needs crude to stop rising. We are below management's implied path in FY27 (${n1(F.ebitdaMargin[0])}%) and at the bottom of its range in FY28 (${n1(F.ebitdaMargin[1])}%).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean (no exceptional items, small other income, a Big Four network auditor); cash conversion of ~84% of EBITDA reflects a real inventory build; minorities and director loans need watching',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', `Operating cash before tax / EBITDA: 111% (FY23), 91% (FY24), 74% (FY25), 84% (FY26) on Screener; inventory rose from 92 to 105 days`, 'AMBER'],
      ['Exceptional items', 'None material (FY25 −₹0.3 cr, FY26 +₹0.2 cr)', 'GREEN'],
      ['Other income', `₹${n1(FY26.otherIncome)} cr, ${n1(FY26.otherIncome / FY26.pbt * 100)}% of FY26 profit before tax, of which ₹${n1(FY26.otherIncomeNote.fx)} cr foreign-exchange gains`, 'GREEN'],
      ['Minorities', `₹${n1(FY26.nci)} cr in FY26 (3.9% of profit); Screener's "net profit" includes them, so we use attributable profit`, 'GREEN'],
      ['Share-based pay', `₹${n1(FY26.esop)} cr in FY26 (₹${n1(FY25.esop)} cr FY25); ~₹10 cr in FY27; options granted at ₹250 against a ₹2,000+ share price`, 'AMBER'],
      ['Related-party sales', `${G.relatedSalesPct}% of sales (mostly F.I.L.A. group exports); audit-committee approved`, 'GREEN'],
      ['Capitalisation', 'Heavy capex with CWIP of ₹162 cr; some interest on the greenfield build is capitalised (finance cost ₹10.8 cr on ~₹140 cr of debt and leases)', 'AMBER'],
      ['Auditor', rup(G.auditor) + ', appointed for FY26-FY30', 'GREEN'],
    ], source: 'AR FY26 notes 28, 33, 40, 43; Screener ratios; GAM' } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `**Who owns DOMS (June 2026):** promoters ${n1(O.promoters)}%: the Raveshia and Rajani families ~44% (on the FY26 dividend register: Santosh Raveshia ~15.8%, Sanjay Rajani and Ketan Rajani ~7.5% each, Chandni Somaiya, Sheetal Parpani and Sejal Raveshia ~3.7% each, three Rajani family members ~0.85% each) and F.I.L.A. ${n1(O.fila)}%. Mutual funds ${n1(O.mutualFunds)}%, other domestic institutions ${n1(O.otherDiis)}%, foreign investors ${n1(O.fiis)}%, the public ${n1(O.public)}%. No shares are pledged. **What changed:** F.I.L.A. sold 4.57% around December 2024 and 7.00% on 17-Jun-2026 (₹935 cr at ~₹2,200, through JP Morgan and BNP Paribas); domestic funds bought, lifting DIIs from 19.1% to 25.9% in one quarter.` },
  ...base.blocks,
  { callout: '**What it means:** the founding families\' ~44% is stable and they run the business. F.I.L.A.\'s 19% is the overhang: it has sold twice in 18 months, each time at a discount. The public float is small (~3% retail), so the stock moves on institutional flows. We do not adjust value for it.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a family-run manufacturer with a global partner on the board; promoter-director loans at ~11-12% interest, relatives on the payroll and deep-discount ESOPs keep it AMBER',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Grade', 'Evidence'], wide: [2], rows: [
      ['Management', 'GREEN', 'Santosh Raveshia (MD) and the Rajani family run operations; CFO Rahul Shah; long record of capacity-led growth; candid on the Q1FY27 margin choice'],
      ['Board', 'AMBER', `${G.boardSize} directors, ${G.independent} independent; chaired by F.I.L.A.'s CEO Massimo Candela; the other seven non-independent seats are family executives (five) and F.I.L.A. nominees (two)`],
      ['Pay', 'AMBER', `Key managers and relatives ₹${n1(G.kmpPayFy26)} cr in FY26 (MD ₹${n1(G.mdPayFy26)} cr); ${rup(G.relativesEmployed)}`],
      ['Related parties', 'AMBER', `Unsecured loans from promoter-directors: ₹${n1(G.directorLoansMar26)} cr at Mar-26 after ₹${n1(G.directorLoansRepaidFy26)} cr repaid; interest ₹${n1(G.directorInterestFy26)} cr in FY26, ~${n0(dirRate)}% of the average balance (our calculation); rent ₹${n1(G.rentToKmpEntity)} cr to a KMP-linked LLP`],
      ['ESOPs and dilution', 'AMBER', `${n0(G.esopOptionsFy26).toString()} options granted in FY26 at ₹${G.esopExercise} (share ~₹2,000-2,500); diluted EPS ₹${FY26.epsDiluted} vs ₹${FY26.eps}; small so far`],
      ['Capital allocation', 'AMBER', 'Disciplined acquisitions (small, majority stakes) but capex-first: free cash negative in FY25-26; dividends ~10% of profit'],
      ['Disclosure and audit', 'GREEN', 'Category, channel, region and segment data every quarter; Price Waterhouse Chartered Accountants LLP'],
    ], source: 'AR FY26 (Board\'s report, note 43); Q1FY27 presentation p23; call transcripts' } },
    { callout: '**Bottom line: acceptable, with family-company habits.** Disclosure is better than most mid-caps and the growth record is real. But a listed company paying its own directors ~12% on their loans, relatives on the payroll and options at ~₹250 against a ₹2,000+ share price are habits minority holders should keep an eye on. We grade governance AMBER and do not adjust the multiple for it.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
