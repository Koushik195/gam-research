// Allied Blenders report, part 4: moat, Q1FY27 & momentum, earnings quality, ownership, governance.
const X = require('./ABDL.ctx');
const { C, D, F, A, n0, n1, pc, Q1, FY26, FY25, DB, G, ix, b, rup, RAISE, price } = X;
const ch = (a, c) => pc((c / a - 1) * 100), SCORE = ['', 'Weak', 'Below average', 'Average', 'Strong', 'Very strong'], O = D.ownership;
const cfo3 = ['FY24', 'FY25', 'FY26'].reduce((t, y) => t + A.cfo[ix(y)], 0), ebitda3 = ['FY24', 'FY25', 'FY26'].reduce((t, y) => t + A.ebitda[ix(y)], 0);
const promSharesAfter = 226320072 - 5500000, promAfterRaise = promSharesAfter / (FY26.sharesExact + RAISE.newShares * 1e7) * 100, toSell = (G.promoterPctAfterSale - 75) / 100 * FY26.sharesExact;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale and reach at the cheap end of whisky, one new hit brand, and little else that a rival could not match; no pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard (1 = weak, 5 = very strong)', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat.map(m => [m.k, `${m.score} (${SCORE[m.score]})`, m.v]), source: 'GAM Research from company presentations, calls, AR FY26 and India Ratings' } },
    { callout: '**Verdict: no moat worth a premium yet.** Officer\'s Choice is a real franchise, but in a tier where consumers trade up, states set the price and the leader\'s share cannot grow. ICONiQ White shows ABD can still create a brand; it has not shown it can hold price, and its success came partly at the expense of ABD\'s own Sterling Reserve and Officer\'s Choice Blue. The cost position is being built with borrowed money and the luxury range is a start-up. What ABD does have is distribution in every state and a management team that knows the trade. That earns an average return (ROE ~14-20%), not the 50-60x earnings that Radico\'s record commands.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: `Q1FY27: revenue +6%, EBITDA flat, profit −19%; underlying gross margin was strong but a ₹${Q1.supplyChainHit} cr packaging shock and higher staff and brand costs ate it; guidance kept at mid-teens growth`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Volume (mn cases)', n1(Q1.volLy), n1(Q1.vol), '+6.2%'],
      ['  P&A / Mass Premium & Others', `${Q1.paVolLy} / ${Q1.mpVolLy}`, `${Q1.paVol} / ${Q1.mpVol}`, `+${Q1.paVolGrowth}% / +${Q1.mpVolGrowth}% (ICONiQ +${Q1.iconiqGrowth}%)`],
      ['Brand sales: P&A / Mass Premium & Others', `${Q1.paRevLy} / ${Q1.mpRevLy}`, `${Q1.paRev} / ${Q1.mpRev}`, `${ch(Q1.paRevLy, Q1.paRev)} / ${ch(Q1.mpRevLy, Q1.mpRev)}`],
      ['Net revenue (after excise)', n1(Q1.netRevenueLy), n1(Q1.netRevenue), ch(Q1.netRevenueLy, Q1.netRevenue)],
      ['Gross margin', `${Q1.grossMarginLy}%`, `${Q1.grossMargin}%`, `+277bp; ${Q1.grossMarginLtl}% before the ₹${Q1.supplyChainHit} cr West Asia hit`],
      ['Staff cost / other expenses', `${Q1.employeeLy} / ${Q1.otherExpensesLy}`, `${Q1.employee} / ${Q1.otherExpenses}`, `${ch(Q1.employeeLy, Q1.employee)} / ${ch(Q1.otherExpensesLy, Q1.otherExpenses)}: luxury team, ESOPs, brand spend`],
      { hl: true, cells: ['**EBITDA, company basis (margin)**', `**${Q1.ebitdaCompanyLy} (${Q1.ebitdaMarginCompanyLy}%)**`, `**${Q1.ebitdaCompany} (${Q1.ebitdaMarginCompany}%)**`, `**+1%; ₹${Q1.ebitdaLtl} cr (${Q1.ebitdaMarginLtl}%) before the hit**`] },
      ['Depreciation / finance cost', `${Q1.depLy} / ${Q1.interestLy}`, `${Q1.dep} / ${Q1.interest}`, 'PET plant in use; debt up with capex'],
      ['Profit before tax', n1(Q1.pbtLy), n1(Q1.pbt), ch(Q1.pbtLy, Q1.pbt)],
      ['Profit after tax (attributable)', `${Q1.patLy} (57)`, `${Q1.pat} (${Q1.patOwners})`, `${ch(Q1.patLy, Q1.pat)}; tax rate ${Q1.taxRate}% as luxury losses carry no credit`],
      ['Cash from operations / net debt', '–', `${Q1.cfo} / ${Q1.netDebt}`, `Net debt down ₹${Q1.netDebtMar26 - Q1.netDebt} cr in the quarter`],
    ], source: 'Q1FY27 earnings presentation (23-Jul-2026); ICICI Direct (25-Jul-2026) for cost lines; Screener.in' } },
    { exhibit: { type: 'table', title: 'What management said (to 30-Sep-2026)', head: ['Statement', 'When'], wide: [0], rows: C.guidance.items.map(g => [`${g.k}: ${rup(g.v)}`, g.when]), source: 'Q4FY26 call (15-May-2026) and Q1FY27 call (24-Jul-2026) transcripts; earnings presentations; AR FY26' } },
    { callout: `**Why it matters.** Q1 is the weakest quarter and the packaging shock is real (United Spirits and Radico reported ~₹30 cr each). But three things in the print are not about the war: P&A volume has been flat at 4.4 mn cases for three quarters, Mass Premium price per case is falling, and overheads are growing at twice the pace of sales. To deliver "mid-teens" for FY27, revenue must grow ~17% in the remaining nine months; we assume ~10%. The stock did not react to the results (₹621 on 24-Jul against ₹617 a week earlier). It moved in late September, to ₹${n0(price)}: the co-promoter placed 1.96% with SBI Mutual Fund and Abu Dhabi's sovereign fund at ₹650 (23-Sep), the press reported preliminary talks with Suntory for up to 15% (28-Sep; unconfirmed, no company statement) and Nomura initiated with a Buy (29-Sep).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: profit is real but has not turned into cash: ₹${n0(ebitda3)} cr of EBITDA in three years, −₹${n0(-cfo3)} cr of operating cash flow; one-offs are disclosed but recurring`,
  blocks: [
    { exhibit: { type: 'table', title: 'What is in reported profit (₹ crore, consolidated)', head: ['Item', 'FY25', 'FY26', 'Treatment'], wide: [3], rows: [
      ['Earlier-year income tax and interest on it', '5.8', n1(FY26.oneOff.total), 'FY26: settlement of the Dec-2023 search (tax ₹26.1 cr in the tax line, interest ₹19.4 cr in finance cost). Excluded from our valuation history; not forecast'],
      ['Exceptional item (labour codes)', '–', n1(-FY26.exceptional), 'One-off past-service cost; excluded'],
      ['Other-income items we do not forecast (foreign-exchange gain, write-backs, asset sales)', '8.9', n1(X.oiOneOff26), `Other income ₹${n1(FY26.oiPartsFY25.total)} cr / ₹${n1(FY26.otherIncome)} cr; we forecast ₹15 cr`],
      ['Interest on delayed statutory dues and to tie-up units', '13.6', '0.2', 'The pre-IPO arrears are gone'],
      ['Accelerated depreciation (Q4FY26)', '–', '~10', 'Useful lives of some plant, including the PET unit, shortened'],
      ['Share of luxury subsidiary\'s loss borne by its 20% partner', '0.0', n1(-FY26.nci), 'Added back in attributable profit: owners\' profit (₹228 cr) is higher than profit after tax (₹220 cr)'],
      ['Receivable provisions charged', '5.5', '3.6', `Only ₹${n0(DB.receivables.eclProvision)} cr provided against ₹${n0(DB.receivables.mar26)} cr; ₹34 cr disputed canteen-stores receivable carried as good`],
    ], source: 'AR FY26 consolidated notes 34, 39-42, 47, 61; Q4FY26 call' } },
    { pair: [
      { type: 'column', title: `Cash from operations vs EBITDA: −₹${n0(-A.cfo[ix('FY25')])} cr in FY25, ₹${n0(A.cfo[b])} cr in FY26`, unit: '₹ crore (Screener; cash flow before interest paid)', x: 'A.labels', series: [{ name: 'EBITDA', ref: 'A.ebitda', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'none', source: 'Screener.in' },
      { type: 'column', title: 'Supplier-financed payables and bill-discounted receivables: ₹757 cr at Mar-26', unit: '₹ crore at March', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Payables financed by suppliers\' banks', values: [DB.supplierFinance.mar25, DB.supplierFinance.mar26], fmt: 'num' }, { name: 'Receivables discounted (in borrowings)', values: [324.1, DB.mar26.billDiscounting], fmt: 'num' }], labels: 'all', source: 'AR FY26 notes 26 and 28' },
    ] },
    { callout: `**Accounting flag: AMBER.** The audit opinion is unmodified (Walker Chandiok), but it carries an emphasis-of-matter paragraph on the canteen-stores dispute, and the auditor's statutory checklist notes that quarterly stock and debtor statements filed with banks differed from the books (receivables ₹81 cr higher in the March return) and that some statutory dues were paid late. More important is cash: over FY24-FY26 ABD reported ₹${n0(ebitda3)} cr of EBITDA and negative ₹${n0(-cfo3)} cr of cash from operations, before ₹430 cr of interest. FY26's ₹${n0(A.cfo[b])} cr was helped by ₹160 cr of extra supplier finance. Revenue recognition across state models and litigation are the auditor's key audit matters. Nothing here suggests the profit is wrong; it says the profit is tied up in government receivables, and that "adjusted" numbers have needed adjusting every year.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `**The Chhabria family controls ABD.** At June 2026 promoters held ${n1(O.promoters)}%: co-chairperson Bina Kishore Chhabria ${O.named[0].pct}%, her daughter and vice-chairperson Resham Chhabria J Hemdev ${O.named[1].pct}% and two family companies 3.3%; chairman Kishore Chhabria holds one share. Foreign institutions own ${n1(O.fii)}%, Indian institutions ${n1(O.dii)}% and the public ${n1(O.public)}% across ${n0(O.shareholders)} holders (363,000 at listing). Named funds at March 2026 were Nippon India Small Cap (1.8%), Jupiter's two India funds (1.7%) and SageOne (0.3%). **The float must grow.** Listing rules require a 25% public holding within three years of the July 2024 listing. On 23 September 2026 Bina Chhabria sold 55 lakh shares (1.96%) at ₹650.17 for ₹358 cr, mostly to SBI Mutual Fund (34 lakh) and the Abu Dhabi Investment Authority (~15 lakh), taking the promoters to ${n1(G.promoterPctAfterSale)}%. Another ~${n1(toSell / 1e7)} cr shares (~₹${n0(toSell / 1e7 * price)} cr at the current price) must reach the public by July 2027, through further sales or new shares: a ₹1,000 cr issue at ₹${RAISE.at} would by itself bring the family to ~${n1(promAfterRaise)}%.` },
  ...base.blocks,
  { callout: '**What it means:** supply of stock is certain over the next ten months and its form is not: a promoter sale adds nothing to the company, a fresh issue cuts debt. The September press reports of a strategic stake for Suntory are unconfirmed; we give them no value. A wider institutional register would be good for governance; for now minority holders own a fifth of a company whose board has shown whose side it takes when interests conflict (see Governance).' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: `Management & governance: capable hired managers, but a board that waived the chairman's ₹${n0(FY26.oneOff.total)} cr undertaking, a promoter loan at ~11.6% and a long record of disputes: our weakest score`,
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Grade', 'Evidence'], wide: [2], rows: [
      ['Management', 'AMBER', 'Professionals run the business: Amar Sinha (MD since 1-Jun-2026; ex-Radico Khaitan, Whyte & Mackay India), Shekhar Ramamurthy (executive deputy chairman; ex-United Spirits and United Breweries). But the MD is four months in, the CFO has changed three times since Sep-2024, and guidance has run ahead of results'],
      ['Promoter undertaking', 'RED', rup(G.taxUndertaking)],
      ['Related parties', 'RED', `Co-promoter Bina Chhabria lent ₹175 cr in FY25, unsecured and repayable on demand: ₹${n1(G.rpt.loanOutstanding)} cr outstanding, ₹${n1(G.rpt.interestToBinaChhabria)} cr of interest in FY26 (~11.6%, against 7.75-8.4% on new bank term loans). Legal fees of ₹${n1(G.rpt.legalFeesMMullaAssociates)} cr to director Maneck Mulla's firm; ₹${n1(G.rpt.royaltyToIconiqBrandsIndia)} cr royalty to Iconiq Brands India, an entity in which key managers or their relatives have significant influence`],
      ['Board', 'AMBER', 'Seven of 14 directors are independent (including Nasser Munjee and Paul Skipworth); the family holds the chair, co-chair and vice-chair; the waiver above was unanimous'],
      ['Pay', 'AMBER', `Key managers ₹${n1(G.pay.kmpTotal)} cr in FY26 (+26%; 14% of attributable profit): outgoing MD ₹${n1(G.pay.alokGupta)} cr, executive deputy chairman ₹${n1(G.pay.shekharRamamurthy)} cr, Resham Chhabria ₹${n1(G.pay.reshamChhabria)} cr; the chairman takes sitting fees plus pension and medical benefits`],
      ['Litigation and tax', 'AMBER', `Income-tax search of Dec-2023 (₹601 cr demanded, ₹45 cr paid); canteen-stores claim of ₹42 cr in arbitration; contingent liabilities ₹${n0(DB.contingentLiabilities)} cr, mostly state tax disputes; ${rup(G.mansionHouse)}`],
      ['Capital allocation', 'AMBER', 'A ₹151 cr dividend and a ₹994 cr capex plan funded by debt while net debt rises; ₹1,000 cr of new equity approved by the board'],
      ['Disclosure and audit', 'AMBER', 'Volume, price and sales by segment every quarter and full transcripts; but no state split and no luxury P&L. Unmodified audit with an emphasis of matter; bank returns differed from the books'],
    ], source: 'AR FY26 (notes 26, 46, 48, 61; corporate governance report; auditor\'s report); company filings; Q1FY27 presentation' } },
    { p: 'The family\'s history is part of the picture. Kishore Chhabria built Officer\'s Choice at BDA from 1988 and spent two decades in court over it: with his brother Manu Chhabria\'s Shaw Wallace group (some 140 cases, withdrawn in 2001) and then with Vijay Mallya\'s United Spirits, which claimed the brand after buying Shaw Wallace in 2005; that ended in October 2012 with a one-time ₹8 cr payment by ABD. The Mansion House claim (bought into in 2014 and again in 2025) continues that pattern: ABD is now litigating against Tilaknagar Industries for a brandy brand it does not sell, and lost the interim round in July 2025. None of this is hidden, and the old disputes are closed. But a buyer of the shares should expect a promoter family that fights hard for its own position.' },
    { callout: `**Bottom line: governance is the weakest part of the case.** The single most telling fact is in note 61 of the annual report: the promoter chairman promised in writing to bear any cost from the 2023 tax search, the cost came to ₹${n0(FY26.oneOff.total)} cr (20% of FY26 profit), and the board let him off. Add a demand loan that pays the family ~11.6% while banks lend at ~8%. We do not adjust the multiple for it (the house rule allows no such discount) but it is why our governance flag is RED and why we would want a margin of safety that the current price does not offer.` },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
