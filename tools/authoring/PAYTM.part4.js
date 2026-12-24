// Paytm report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./PAYTM.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, FY26, Q1, BS, G, sa, sq, adjM } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q4 = sq('Q4FY26'), q1y = sq('Q1FY26'), q1 = sq('Q1FY27');
const cagr = (a, z, n) => ((z / a) ** (1 / n) - 1) * 100;
const REG = C.regulatory, find = re => REG.find(r => re.test(r.event));

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%, EBITDA ₹${Q1.ebitda} cr (8.3%), the best quarter yet; guidance points to more`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue', n0(q1y.revenue), n0(q4.revenue), n0(q1.revenue), yoy(q1.revenue, q1y.revenue)],
      ['of which PIDF subsidy', n0(Q1.pidfQ1FY26), '10', n0(Q1.pidf), yoy(Q1.pidf, Q1.pidfQ1FY26)],
      ['Payment services', n0(q1y.payments), n0(q4.payments), n0(q1.payments), yoy(q1.payments, q1y.payments)],
      ['Financial services', n0(q1y.finserv), n0(q4.finserv), n0(q1.finserv), yoy(q1.finserv, q1y.finserv)],
      ['Contribution profit', n0(q1y.cp), n0(q4.cp), n0(q1.cp), yoy(q1.cp, q1y.cp)],
      ['EBITDA', n0(q1y.ebitda), n0(q4.ebitda), n0(q1.ebitda), yoy(q1.ebitda, q1y.ebitda)],
      ['EBITDA margin', q1y.marginPct + '%', q4.marginPct + '%', q1.marginPct + '%', `${Math.round((q1.marginPct - q1y.marginPct) * 100)} bp`],
      ['Other income (Screener, net of exceptional items)', n0(q1y.otherIncome), n0(q4.otherIncome), n0(q1.otherIncome), yoy(q1.otherIncome, q1y.otherIncome)],
      { hl: true, cells: ['**Net profit**', `**${n0(q1y.pat)}**`, `**${n0(q4.pat)}**`, `**${n0(q1.pat)}**`, `**${yoy(q1.pat, q1y.pat)}**`] },
      ['Merchant GMV (₹ lakh cr)', n1(q1y.gmv), n1(q4.gmv), n1(q1.gmv), yoy(q1.gmv, q1y.gmv)],
      ['Subscription merchants (crore)', String(q1y.devices), String(q4.devices), String(q1.devices), yoy(q1.devices, q1y.devices)],
    ], source: 'Q1FY27 earnings release pp.11-13 (20-Jul-2026); Q4FY26 release; Screener.in consolidated quarterly results' } },
    { bullets: [
      rs(`**Revenue:** ${G.revenue}`),
      rs(`**Margin:** ${G.margin}`),
      rs(`**Costs:** ${G.esop} ${G.dep}`),
      rs(`**Other income:** ${G.otherIncome}`),
      rs(`**Payments:** ${G.ppm} ${G.mdr}`),
      rs(`**Credit:** ${G.postpaid}`),
    ] },
    { callout: `**Why it matters:** management's 15-20% EBITDA margin in "two and a half to three years" (said in May-2026) implies FY28-29; Q1FY27's 8.3% and costs growing at a quarter of the revenue rate make that credible even before MDR. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, reaching the range in FY28E with the help of MDR.` },
  ],
};

const fema = find(/ED show-cause/), sebi = find(/SEBI settlement/), canc = find(/cancels PPBL/), gst = find(/DGGI/);
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: a young profit with large one-offs either side of it, and interest income still bigger than EBITDA',
  blocks: [
    { bullets: [
      `**Profit is one year old.** Paytm lost money every year to FY25; FY26 was the first full profit year (₹${n0(FY26.pat)} cr), and other income before exceptional items (₹${n0(FY26.otherIncome)} cr, mostly interest on the cash pile) was larger than EBITDA (₹${n0(FY26.ebitda)} cr).`,
      `**One-offs both ways.** ${rs(FY26.oneOffFY25)} We use reported EPS; FY26 profit before exceptional items was ₹${n0(FY26.pat - FY26.exceptional)} cr.`,
      `**Subsidies have ended.** The PIDF device subsidy (₹${Q1.pidfQ1FY26} cr in Q1FY26) stopped in Dec-2025, and the FY26 UPI incentive was not finalised by May-2026. Our forecasts include neither.`,
      `**Stock pay has come down, and will rise again.** ESOP cost ₹1,466 cr in FY24, ₹815 cr in FY25 (plus ₹492 cr booked as exceptional when the founder gave up 2.1 cr options), ₹${FY26.esop} cr in FY26 (below the ₹250-275 cr guide because of lapses) and ₹250-300 cr guided for FY27. Fully diluted shares 67.9 cr vs 64.0 cr basic.`,
      '**Cash on the balance sheet is partly customers\' money.** Of ₹17,526 cr of cash and investments at Mar-26 (Screener), ₹4,211 cr sits in escrow/nodal accounts or belongs to Paytm Money clients. We count only the company-defined cash balance (₹13,315 cr).',
      '**Disclosure:** Paytm stopped publishing adjusted EBITDA (good) but also the value of loans distributed (after Q4FY25) and the quarterly ESOP charge (less good).',
    ] },
    { callout: '**Accounting flag: AMBER** (matches the cover). Unmodified opinion from S. R. Batliboi & Associates (EY network) on FY26; contingent liabilities only ₹42 cr. AMBER because profit is new and small next to interest income, because large one-offs sit in each of the last three years, and because loan-volume disclosure was withdrawn.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: rs(`${OH.trend} At Jun-2026 foreign portfolio investors held ${OH.categories.fii}%, domestic institutions ${OH.categories.dii}% (mutual funds ${OH.categories.mf}%, per PTI) and the public, including the founder, ${OH.categories.public}%.`) },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding categories: Mar-2026 vs Jun-2026', head: ['Category', 'Mar-26', 'Jun-26'], rows: [['Foreign portfolio investors', OH.categoriesMar26.fii + '%', OH.categories.fii + '%'], ['Domestic institutions', OH.categoriesMar26.dii + '%', OH.categories.dii + '%'], ['Public and others (incl. founder and SAIF)', OH.categoriesMar26.public + '%', OH.categories.public + '%']], source: 'BSE shareholding patterns via Screener.in; PTI 16-Jul-2026; named holders from AR FY26 (Jun-2026 named holders not retrieved)' } },
  { callout: '**Our read:** the foreign-to-domestic handover has largely happened (Antfin and SoftBank are out). The founder\'s 19% stake is classified as public: Paytm has no promoter. The Sep-2026 pattern was not out by our as-of date.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A founder-run company with no promoter, a cleaner board and disclosure, and a long regulatory record',
  blocks: [
    { p: rs(`${C.management.ceo}. CFO: ${C.management.cfo}. ${C.management.gc}. Company secretary: ${C.management.cs}. Auditor: ${C.management.auditor}.`) },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Verdict', 'Evidence', 'So what'], wide: [2], rows: [
      ['Ownership and control', 'Moderate', 'No promoter; the founder holds 19.25% (directly and via Resilient Asset Management) and runs the company as Chairman, MD and CEO; "Indian owned and controlled" since Mar-2026', 'Founder control without a promoter\'s obligations'],
      ['Regulatory record', 'Weak', rs(`RBI action against the associate Payments Bank (Jan-2024); the RBI cancelled its licence on ${canc?.date || '24-Apr-2026'}, citing, among other grounds, that "the general character of the management" was prejudicial to depositors' interests (RBI press release, as summarised); liquidation ordered 8-Jul-2026. Paytm (OCL) itself is not named in that finding.`), 'The licensed businesses now sit in PPSL; any repeat would be costly'],
      ['Pending matters', 'Moderate', rs(`ED show-cause notice under FEMA (${fema?.date || 'Feb-2025'}): "The SCN alleged contraventions ... The aggregate value of the contraventions included in the SCN is approximately INR 611" (₹ cr); the RBI compounded ~₹54 cr and found ~₹485 cr compliant (AR FY26 note 49). DGGI's proposed ₹5,712 cr GST demand is against the First Games JV, which is contesting it in the Supreme Court.`), 'Open items, but small against ₹13,500 cr of cash'],
      ['Stock pay', 'Moderate', rs(`The founder's 2.1 cr options were surrendered in Apr-2025; SEBI's case on the grant was settled in May-2025 "without admitting or denying the findings" (AR FY26 secretarial audit). ${C.management.pay}.`), 'Lower stock pay since; employee ESOP still ₹250-300 cr a year'],
      ['Audit and disclosure', 'Good', 'Unmodified opinion; adjusted metrics dropped; four new directors in a year; contingent liabilities ₹42 cr', 'Cleaner than in 2022-24'],
    ], source: 'AR FY26 (notes 10, 44-49, secretarial audit, remuneration annexure); RBI press releases 31-Jan-2024, 24-Apr-2026, 28-Jul-2026; Q1FY27 release p.9' } },
    { callout: '**Governance flag: AMBER** (matches the cover). Nothing we read suggests misreporting at Paytm itself, and disclosure has improved. AMBER because the group\'s regulatory record (the Payments Bank, the FEMA notice, the SEBI settlement) is long, and because a founder-CEO with 19% and no promoter label faces fewer formal checks.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; below the street because we take less UPI MDR',
  blocks: [
    { p: `Revenue follows the line build: {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (FY26 ${n1(sa('FY26').marginPct)}%). Depreciation at ${AS.depRateOnGrossBlock}% of gross block (₹{{F.dep.0|num}} cr in FY27E, inside the ₹550-600 cr guide); treasury yield ${AS.treasuryYield.join('% / ')}% on the company's cash balance; tax ${AS.taxRate.join('% / ')}% (unused tax losses); no dividend. PAT ₹{{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (after ESOP)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Cash from operations', ref: 'fin.cfo' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the brokers (figures as reported)', head: ['', 'FY27E', 'FY28E', 'Note', 'Date'], rows: [
      ['**GAM revenue / EBITDA / PAT (₹ cr)**', '**{{F.sales.0|num}} / {{F.ebitda.0|num}} / {{F.pat.0|num}}**', '**{{F.sales.1|num}} / {{F.ebitda.1|num}} / {{F.pat.1|num}}**', `MDR ₹${AS.build.mdr[0]} / ${AS.build.mdr[1]} cr`, '30-Sep-2026'],
      ['Motilal Oswal revenue / EBITDA / PAT', '10,770 / 1,010 / 1,020', '13,670 / 2,080 / 1,920', 'Before MDR', '21-Jul-2026'],
      ['Macquarie PAT; EPS', '–', '2,870; ₹45', '~₹1,000 cr MDR revenue', '30-Sep-2026'],
      ['Implied Visible Alpha consensus PAT', '–', '~2,380', 'Our arithmetic from Macquarie', '30-Sep-2026'],
      ['JM Financial MDR revenue', '210', '470', 'FY28E MDR EBITDA ₹440 cr', '17-Sep-2026'],
      ['Emkay MDR revenue', '–', '1,120', '10 bp realised take', '16-Sep-2026'],
    ], source: 'Broker views as reported in the press (see Street view); GAM estimates. No full dated consensus on or before 30-Sep-2026 was found.' } },
    { callout: `Our FY28E revenue is close to Motilal Oswal's pre-MDR figure, and our pre-MDR EBITDA is similar; the gap to Macquarie and the implied consensus is mostly MDR. If MDR revenue were ₹1,000 cr in FY28E (Macquarie) rather than our ₹${AS.build.mdr[1]} cr, at 85% conversion and our tax rate FY28E EPS would be ~₹${n1(F.eps[1] + (1000 - AS.build.mdr[1]) * 0.85 * (1 - AS.taxRate[1] / 100) / F.shares)}, ${Math.round((1000 - AS.build.mdr[1]) * 0.85 * (1 - AS.taxRate[1] / 100) / F.shares / F.eps[1] * 100)}% above ours.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
