// OFSS report, part 3: moat, Q1FY27 and the deal, earnings quality, ownership, governance. Forecasts in part3b.
const X = require('./OFSS.ctx2');
const { C, D, A, n0, n1, b, Q1, FY26, SQ, P, OO, TX, PAT27ADJ, deal27PerSh } = X;
const q = k => SQ.find(x => x.q === k), q26 = q('Q1FY26'), q4 = q('Q4FY26'), q27 = q('Q1FY27');
const dealPat = OO.FY27.dealLicence + OO.FY27.dealOtherIncome + OO.FY27.severance, uRev = q27.revenue - OO.FY27.dealLicence, uOp = q27.opIncome - OO.FY27.dealLicence - OO.FY27.severance;
const uPat = Q1.patRsM / 10 - dealPat * TX, TL = FY26.taxLitigation;
const yoy = (a, z) => `${z >= a ? '+' : ''}${n1((z / a - 1) * 100)}%`;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: an installed base banks rarely leave, Oracle\'s reach, and a cloud-native challenge',
  blocks: [
    { verdicts: [
      ...D.moat,
      ['Margin', 'Exceptional', `FY26 EBITDA ${P.OFSS.ebitdaMargin}% vs Intellect ${P.INTELLECT.ebitdaMargin}%, Newgen ${P.NEWGEN.ebitdaMargin}%, TCS ${P.TCS.ebitdaMargin}%, Infosys ${P.INFY.ebitdaMargin}%.`, 'Proof of pricing power on the installed base; partly the absence of a sales cost Oracle bears.'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'AR FY26; OFSS press releases; Screener peer data (30-Sep-2026); GAM Research' },
    { callout: '**Honest verdict:** the moat is switching cost. A bank running FLEXCUBE or OFSAA pays maintenance year after year because replacing a core is risky and expensive; that is why maintenance grew 10% a year over FY22-26. The moat is weakest where new money is spent: greenfield digital banks and cloud-first cores, where Thought Machine, Mambu, 10x and Temenos SaaS compete. And the US bank shows a second leak: a large client can buy the code outright and stop paying.' },
  ],
};

const q1 = {
  id: 'q1', nav: 'Q1FY27 & the deal', kicker: 'Momentum', title: `Q1FY27: revenue +69% on one perpetual licence; ex-deal +${n1((uRev / q26.revenue - 1) * 100)}% with a ~50% margin`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY', 'Q1FY27 ex-deal'], rows: [
      ['Revenue', n0(q26.revenue), n0(q4.revenue), n0(q27.revenue), yoy(q26.revenue, q27.revenue), `${n0(uRev)} (${yoy(q26.revenue, uRev)})`],
      ['Licence & cloud fees', n0(q26.licence), n0(q4.licence), n0(q27.licence), yoy(q26.licence, q27.licence), `${n0(q27.licence - OO.FY27.dealLicence)} (${yoy(q26.licence, q27.licence - OO.FY27.dealLicence)})`],
      ['Maintenance', n0(q26.maintenance), n0(q4.maintenance), n0(q27.maintenance), yoy(q26.maintenance, q27.maintenance), '–'],
      ['Product consulting', n0(q26.prodConsulting), n0(q4.prodConsulting), n0(q27.prodConsulting), yoy(q26.prodConsulting, q27.prodConsulting), '–'],
      ['Services', n0(q26.services), n0(q4.services), n0(q27.services), yoy(q26.services, q27.services), '–'],
      ['Operating income (margin)', `${n0(q26.opIncome)} (${q26.opMarginPct}%)`, `${n0(q4.opIncome)} (${q4.opMarginPct}%)`, `${n0(q27.opIncome)} (${q27.opMarginPct}%)`, yoy(q26.opIncome, q27.opIncome), `~${n0(uOp)} (${n1(uOp / uRev * 100)}%)`],
      ['Interest and other income', n1(q26.otherIncome), n1(q4.otherIncome), n1(q27.otherIncome), '', n1(q27.otherIncome - OO.FY27.dealOtherIncome)],
      { hl: true, cells: ['**Net profit**', `**${n0(q26.pat)}**`, `**${n0(q4.pat)}**`, `**${n0(q27.pat)}**`, `**${yoy(q26.pat, q27.pat)}**`, `**~${n0(uPat)} (${yoy(q26.pat, uPat)})**`] },
    ], source: 'OFSS press releases (Q1FY26, Q4FY26, Q1FY27); deal items from the results filing via DSIJ (23-Jul-2026); ex-deal = GAM, taxing the items at 25.17%' } },
    { bullets: [
      `**The deal:** ₹${n1(OO.FY27.dealLicence)} cr licence revenue and ₹${n1(OO.FY27.dealOtherIncome)} cr other income from "licensing software products, transfer of personnel and transition services" to an existing customer, a US-headquartered global bank (~US$100 m; announced 26-Mar-2026); ₹${n1(-OO.FY27.severance)} cr of employee severance in the same quarter. Net ~₹${n0(dealPat * TX)} cr after tax, ~₹${n1(deal27PerSh)} a share.`,
      `**Underlying:** revenue ~₹${n0(uRev)} cr (+${n1((uRev / q26.revenue - 1) * 100)}%), of which ~11 points is the weaker rupee. Licence fees ex-deal were strong (₹${n0(q27.licence - OO.FY27.dealLicence)} cr); maintenance +${n1((q27.maintenance / q26.maintenance - 1) * 100)}% and consulting +${n1((q27.prodConsulting / q26.prodConsulting - 1) * 100)}% in rupees, i.e. ~+3% and ~−2% in constant currency.`,
      `**Order book:** remaining performance obligations ₹${n0(Q1.rpoRsCr)} cr (+${Q1.rpoYoYPct}% YoY), down from ₹${n0(FY26.rpoRsCr)} cr at Mar-26 as the deal was recognised.`,
      '**Leadership:** MD & CEO Makarand Padalkar resigned with effect from 23-Jul-2026; CFO Avadhut (Vinay) Ketkar became MD & CEO and Chief Accounting Officer Manish Bhandari CFO from 24-Jul-2026. He stays for a few months to help the transition; the release gives no reason. Both successors are insiders.',
      '**Disclosure:** OFSS gives no guidance and holds no earnings calls; the release, the AGM and the annual report are all management says.',
    ] },
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['When', 'Topic', 'What was said', 'Outcome so far'], wide: [2, 3], rows: [
      ['17-Oct-25', 'Pipeline', '"We have a robust deal pipeline" (Q2FY26 release)', `H2FY26 licence & cloud fees ₹${n0(q('Q3FY26').licence + q4.licence)} cr, +${n1(((q('Q3FY26').licence + q4.licence) / (q('Q3FY25').licence + q('Q4FY25').licence) - 1) * 100)}% YoY`],
      ['26-Mar-26', 'The US-bank deal', '~US$100 m perpetual licence; conditions precedent by 29-May-2026; transition over ~6-9 months', 'Completed in Q1FY27: ₹935 cr recognised'],
      ['22-Apr-26', 'AI and costs', 'Teams reorganised "into leaner and higher-performing units" using AI tools (Q4FY26 release)', `Headcount ${n0(FY26.headcountGroup)} at Mar-26 vs 9,448 at Sep-25; Q4FY26 operating margin ${q4.opMarginPct}%`],
      ['23-Jul-26', 'R&D and cloud', 'R&D ~10% of revenue; more Oracle Banking cloud services (AGM)', 'Cloud fees not disclosed separately'],
    ], source: 'OFSS press releases; deal filing summary (26-Mar-2026); AGM as reported by Choice (24-Jul-2026)' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash backs profit; the issues are one-offs, related parties and tax disputes',
  blocks: [
    { bullets: [
      `**Cash backs profit.** Operating cash flow was ${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit in FY26 and ${Math.round(A.cfo[b - 1] / A.pat[b - 1] * 100)}% in FY25 (Screener); capex is under 1% of revenue, so free cash flow ≈ profit.`,
      '**One-offs sit inside ordinary lines.** Tax-refund interest (₹76 cr FY24, ₹45 cr FY25, ₹16 cr FY26) in other income; the Labour Codes charge (₹77 cr) in employee cost; the deal licence in revenue. Screener shows no exceptional items, so reported EPS growth needs adjusting (we do so in the valuation).',
      `**FX and hedges.** FY26 other income had a ₹${n0(FY26.otherIncomeParts.fxGainRsM / 10)} cr FX gain against a ₹${n0(-FY26.otherIncomeParts.derivativesRsM / 10)} cr derivative loss; they mostly offset.`,
      `**Tax: large, old disputes.** ₹${n0(TL.disputedRsM / 10)} cr of tax claims in dispute at Mar-26 (₹${n0(TL.disputedFy25RsM / 10)} cr a year earlier), only ₹${n0(TL.provisionRsM / 10)} cr provided; ₹${n0(FY26.incomeTaxAssetsNonCurrentRsM / 10)} cr of tax paid sits on the balance sheet as a receivable. The auditor lists tax uncertainties, including transfer pricing, as a key audit matter.`,
      '**Revenue recognition.** Fixed-price implementation (73% of product consulting) is recognised on progress, which needs estimates; perpetual licences are recognised upfront, which is why one deal can double a quarter.',
      '**Disclosure is thin.** No calls, no guidance, no cloud revenue split, no client-level data, undisclosed Oracle reseller terms; the Q2 and Q3 release figures for streams are rounded percentages.',
    ] },
    { callout: '**Accounting flag: AMBER.** S. R. Batliboi (EY network) audits the accounts and the numbers are clean in the sense that cash follows profit. The amber is for what investors cannot see: the economics of the Oracle channel, the outcome of ₹3,268 cr of tax disputes, and how much recurring revenue the US bank\'s buy-out removes.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Oracle Global (Mauritius), wholly owned by Oracle Corporation, held ${OH.jun26.promoters}% at Jun-2026 (63,051,197 shares, unchanged; the slow fall from 72.8% in Dec-2023 is ESOP dilution). Foreign investors held ${OH.jun26.fii}% (up from 8.0% at Mar-26), domestic institutions ${OH.jun26.dii}% and the public ${OH.jun26.public}%, across ${n0(OH.jun26.shareholders)} shareholders. The free float is ~28%; Oracle could buy up to 75% under the minimum public-shareholding rule.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Jun-2026', head: ['Holder', 'Stake'], rows: [['Oracle Global (Mauritius) (promoter)', `${OH.jun26.promoters}%`], ['Foreign portfolio investors', `${OH.jun26.fii}%`], ['Domestic institutions', `${OH.jun26.dii}%`], ['Public and others', `${n1(100 - OH.jun26.promoters - OH.jun26.fii - OH.jun26.dii)}%`]], source: 'BSE shareholding pattern, Screener.in' } },
  { callout: '**Our read:** with Oracle at 72% and institutions at ~18%, the stock trades on a thin float and moves on a few large holders\' decisions. Minorities share in the cash (the payout) but not in control.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: clean accounts and an independent chair, but a controlled company with a related-party channel',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: D.management.map(m => [m.name, m.role, m.note || '']), source: 'AR FY26; Q1FY27 press release' } },
    { verdicts: [
      ['Audit and accounts', 'Good', 'S. R. Batliboi & Associates (EY network); unqualified; tax uncertainties a key audit matter.', 'No red flags in the accounts.'],
      ['Promoter', 'Controlling', `Oracle ${OH.jun26.promoters}%; four of eight directors are Oracle nominees.`, 'Strategy is set with Oracle\'s interests in mind.'],
      ['Related parties', 'Material', `Oracle entities ${FY26.customers.largestPct}% of revenue; ₹${n0(C.oracleFlows.profFeesOracleAmericaRsM / 10)} cr of fees to Oracle America; terms "arm's length", not disclosed.`, 'The key governance risk for minorities.'],
      ['Board', 'Adequate', 'Independent chair Jane Murphy since Apr-2025; independents Kavita Venugopal and Mrugank Paranjape; six of eight directors attended all seven meetings in FY26.', 'Three independents in eight; audit committee independent-led.'],
      ['Management', 'In transition', 'CEO change in Jul-2026 to the long-time CFO; new CFO from within.', 'Continuity likely; strategy shifts unclear.'],
      ['Pay', 'Modest', 'MD & CEO pay ₹1.8 cr in FY26 (ex stock awards); independents ₹0.4-0.75 cr commission.', 'Not a concern.'],
      ['Capital allocation', 'Shareholder-friendly in cash', '~100% payout; no acquisitions or buybacks.', 'Good for minorities\' income; no growth investment.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, note 36); shareholding patterns; GAM Research' },
  ],
};
module.exports = { moat, q1, quality, ownership, governance, ...require('./OFSS.part3b') };
