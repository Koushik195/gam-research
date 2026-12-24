// Manappuram Finance report, part 5: ownership (Jun-2026, Bain), management and governance, forecasts vs the street,
// street view and critiques.
const X = require('./MANAPPURAM.ctx');
const { C, D, F, n0, n1, n2, pc, ST, tpHi, tpLo, tpMed, Q1, BN } = X;
const OW = D.ownership, GV = C.governance, MG = C.management;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `Manappuram now has two promoters. In Jun-2026 the promoter group held ${OW.promoterGroup}%: the Nandakumar family ${OW.familyPromoters}% and Bain Capital (BC Asia Investments XXV) ${OW.bain}%. Bain bought its shares at ₹236 on 27-Mar-2026 and holds 9.29 crore warrants on top (25% paid, convertible until late-Sep-2027). If it converts, its stake rises to ~18% and the promoter group's to ~47% on 103.2 crore shares. Its open offer for another 26% at ₹236 (plus ₹12.29 interest) in April 2026 drew no shares at all: the stock was well above the offer price. Foreign investors held ${OW.fii}%, domestic funds ${OW.dii}%, and ${n0(OW.shareholders)} shareholders ${OW.public}%.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Holders above 1%, 30-Jun-2026 (non-promoters, plus Bain)', head: ['Holder', '% of shares'], rows: OW.holders.map(([h, v]) => [h, `${v.toFixed(2)}%`]), source: 'Q1FY27 presentation p40; Screener.in shareholding' } },
    { callout: '**So what:** Bain\'s arrival changes who controls the company: it shares control with the family under a shareholders\' agreement and has two board seats. Two things are still open: whether Bain converts its warrants (₹1,644 cr more equity, ~9% more shares; we assume it does in FY28E) and how the new CEO and the family share decisions.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: better board, new owner, but a rough two years and a CEO still to arrive',
  blocks: [
    { p: `Promoter V.P. Nandakumar is Chairman and MD; his daughter Dr Sumitha Nandan is Executive Director and Vice-Chairperson. ${GV.chairman}. The CEO picked in May 2025, Deepak Reddy, never joined because of illness; Ashish Singh (ex-IDFC First Bank) has been appointed MD & CEO from Jan-2027. Buvanesh Tharashankar (ex-CFO of RBL Bank) is the new group CFO. The board was largely renewed in 2025-26: Bain partners Ashish Kotecha and Rishi Mandawat and five independent directors; of the FY26 independents only Harshan Kollara remains. Joint auditors since Aug-2024: KKC & Associates and Chokshi & Chokshi; their FY26 opinions were unmodified.` },
    { verdicts: [
      ['Promoter alignment', 'Moderate', `Family ${OW.familyPromoters}% plus Bain ${OW.bain}%; Bain paid ₹236 a share and has ₹1,644 cr still to put in`, 'Two owners with money at risk; the family now shares control with Bain'],
      ['Regulatory record', 'Weak', 'RBI stopped Asirvad disbursing from 22-Oct-2024 over "deficiencies in pricing policy, assessment of income and debt of microfinance borrowers, the purity differences at the time of disbursement and auction, etc." (company wording); lifted in early 2025', 'A subsidiary failed basic lending rules; the parent did not catch it'],
      ['Management continuity', 'Weak', 'Chosen CEO did not join; new CEO only from Jan-2027; CFO changed', 'Strategy under Bain not yet tested by its own team'],
      ['Pay', 'Weak', `CMD pay ${n0(GV.cmdPayRatio)}x the median employee in FY26 (${pc(GV.cmdPayChange)} YoY); ED ${n0(GV.edPayRatio)}x`, 'High for a lender of this size, though falling'],
      ['Related parties', 'Moderate', 'Agreed (Mar-2025) to buy 99.9% of Manappuram Asset Finance, an NBFC controlled by the Nandakumar family, "on an arm\'s length basis"; no price disclosed by 30-Sep-2026. Rent and dealings with promoter-group entities disclosed in the accounts', 'Price and terms are a test of the new board'],
      ['Board and audit', 'Strong', 'Independents include a former RBI executive director, a former MD & CEO of TransUnion CIBIL and ex-executives of HDFC Bank, Federal Bank, Bajaj Finance and ICICI Bank; two Bain directors; joint auditors', 'Better oversight than before 2025'],
      ['Disclosure', 'Moderate', 'Tonnes, LTV, segment books and Asirvad details each quarter; Q3FY26 interest income regrouped without a note (see Earnings quality)', 'Good data, occasional unexplained changes'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26 (Board\'s report, remuneration annexure, note 42); Letter of Offer (2025); Q2FY25, Q3FY25, Q4FY26 and Q1FY27 calls; Q1FY27 presentation p38-40; GAM Research' },
    { callout: '**Our view: AMBER.** The board is stronger and better-funded than at any time in the company\'s history, and Bain\'s money and seats are a real check. Against that: an RBI action at the main subsidiary, a CEO who never arrived, very high promoter pay and a pending purchase of a family-owned NBFC. We want to see the new CEO in place and the MAFL price before giving credit for better governance.' },
  ],
};

const cmpRow = (label, ours, street, src) => [label, ours, street, src];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit more than doubles in FY27E from a low base, then +21% and +11%; ROE ~14%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Company, Screener.in; GAM estimates (gold price flat at the 30-Sep-2026 level). FY28E includes the conversion of Bain's warrants (+9.29 cr shares, +₹1,644 cr equity). Dividend ₹2 for FY26; we model a 15% payout, ₹${n2(F.dps[0])} for FY27E.` } },
    { p: `FY27E profit of ₹{{F.pat.0|num}} cr (+{{F.patGrowth.0|pct0}}) is mostly a return to normal credit costs: provisions fall from ₹1,556 cr to ~₹{{F.provisions.0|num}} cr as Asirvad's losses end, while the book grows {{F.aumGrowth.0|pct0}}. FY28E EPS grows less than profit (+{{F.epsGrowth.1|pct0}}) because of the warrant shares. ROE stays at ~14% because equity is ~23-25% of AUM: on our numbers Manappuram does not reach management's 15-18% ROE target by FY29E unless it pays out more or grows faster.` },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Street', 'Source of street figure'], wide: [3], rows: [
      cmpRow('FY27E ROA / ROE', '{{F.roa.0|pct}} / {{F.roe.0|pct}}', '3.5% / 14.1%', 'Nirmal Bang (12-Aug-2026)'),
      cmpRow('FY28E ROA / ROE', '{{F.roa.1|pct}} / {{F.roe.1|pct}}', '3.8% / 15%', 'Nirmal Bang'),
      cmpRow('FY27E / FY28E EPS change after Q1', '–', '+18% / +3%', 'Motilal Oswal (11-Aug-2026) raised its estimates'),
      cmpRow('Gold-loan growth FY27E', 'group AUM +{{F.aumGrowth.0|pct0}}', '25-30% (guidance)', 'Q1FY27 call'),
      cmpRow('FY28E book per share (₹)', '{{F.bvps.1|n1}}', `~${n0(390 / 1.8)}`, 'Motilal Oswal implied: ₹390 target ÷ 1.8x FY28E book (our arithmetic)'),
    ], source: 'Broker notes and press summaries dated 11-Aug to 10-Sep 2026; implied figures are our arithmetic. No consensus EPS was available to us (gap).' } },
    { callout: '**Where we differ:** our returns are a little below the street\'s (ROA ~3.0% on total assets vs 3.5-3.8% at Nirmal Bang). The gap is mostly the equity base: we include the warrant money and Asirvad\'s capital and assume a 15% payout, so ROE stays near 14% even with ROA on AUM of ~3.3-3.4%. We are also more cautious on yields after FY27 (−30bp a year) given competition.' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: mostly Hold, targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n1(tpMed)}`,
  blocks: [
    { p: `After a strong Q1 (11-Aug-2026) brokers raised estimates but mostly kept Hold-type ratings: the stock had already re-rated. Motilal Oswal (Neutral, ₹390, 1.8x FY28E book) said the valuation "limits upside"; Morgan Stanley (Equal-weight, ₹360), CLSA (Hold, ₹350), Investec (Hold, ₹400), Nirmal Bang (Hold, ₹375), PhillipCapital (Neutral, ₹360) and 360 ONE (Hold, ₹315) were similar. The buyers were Jefferies (Buy, ₹430 on 10-Sep, 1.5x one-year-forward book), Equirus (Long, ₹435, 1.8x Sep-28E book) and DAM Capital (Buy, ₹400). ${D.street.consensus} Every target was above the 30-Sep price except 360 ONE's ₹315, just below it.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: D.critiques.map(r => [r[0], r[1], r[2]]), source: 'Broker notes and press, May to 10-Sep 2026; Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
