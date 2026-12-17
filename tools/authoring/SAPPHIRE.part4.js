// Sapphire Foods report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./SAPPHIRE.ctx');
const { C, D, F, AS, Q1, FY26, SQ, n0, n1, n2, pc, medOf, latest, f26 } = X;
const L1 = 'Q1FY27 release and presentation (24-Jul-2026); call transcript (30-Jul-2026)', q0 = Q1.q1fy26, s0 = SQ.find(q => q.q === 'Q1FY26');
const rup = s => String(s).replace(/Rs ?/g, '₹'), mn = v => String(v).replace('-', '−'), gp = (a, c) => `+${n0((a / c - 1) * 100)}%`;
const TAX = [].concat(AS.taxRate)[0], EX = FY26.exceptionalFY26, CO = FY26.consolidated, BS = FY26.balance;

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue +${Q1.revenueGrowthPct}% (best in 11 quarters), EBITDA after rent +${Q1.adjEbitdaGrowthPct}%, profit ₹${n1(Q1.pat)} cr against a small loss`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Comment'], wide: [4], rows: [
      ['Revenue from operations', n0(Q1.revenue), n0(q0.revenue), `+${Q1.revenueGrowthPct}%`, `${Q1.netAdds} net new stores in the quarter; ~${Q1.priceIncreasePct}% price increase`],
      ['  KFC India', n0(Q1.kfc.rev), n0(s0.kfcRev), `+${Q1.kfc.growthPct}%`, `SSSG +${Q1.kfc.sssg}%; ${Q1.kfc.netAdds} net new stores; restaurant margin ${Q1.kfc.romPct}% (+1.2 pts)`],
      ['  Pizza Hut India', n0(Q1.ph.rev), n0(s0.phRev), `+${Q1.ph.growthPct}%`, `SSSG +${Q1.ph.sssg}%; restaurant margin ${mn(Q1.ph.romPct)}% (−1.1 pts) on gas costs`],
      ['  Sri Lanka', n0(Q1.sl.rev), n0(s0.slRev), `+${Q1.sl.growthInrPct}%`, `SSSG +${Q1.sl.sssg}%; restaurant margin ${Q1.sl.romPct}% (−0.7 pts) on wages and energy`],
      ['Gross margin', '69.0%', '67.6%', '+1.4 pts', 'Lower discounts and the price increase'],
      ['EBITDA (after Ind AS 116, company basis)', n1(Q1.ebitdaCompany), n1(q0.ebitdaCompany), gp(Q1.ebitdaCompany, q0.ebitdaCompany), `${Q1.ebitdaMarginPct}% of revenue (${n1(q0.ebitdaCompany / q0.revenue * 100)}%)`],
      ['Adjusted EBITDA (after rent)', n1(Q1.adjEbitda), n1(q0.adjEbitda), `+${Q1.adjEbitdaGrowthPct}%`, `${Q1.adjEbitdaMarginPct}% (${q0.adjEbitdaMarginPct}%); best growth in 15 quarters`],
      ['Profit before tax', n1(Q1.pbt), mn(n1(q0.pbt)), '–', 'A small loss a year earlier'],
      ['Net profit', n1(Q1.pat), mn(n1(q0.pat)), '–', `EPS ₹${n2(Q1.pat / X.shares)} for the quarter`],
    ], source: `${L1}; Motilal Oswal result update (24-Jul-2026) for the brand table` } },
    { bullets: C.guidance.map(g => `**${rup(g.what)}** (${g.src.replace('q1call', 'Q1FY27 call').replace('q1ppt', 'Q1FY27 presentation').replace('q4call', 'Q4FY26 call').replace('mosl', 'Motilal Oswal, 24-Jul-2026').replace('mergerPpt', 'merger presentation')}).`) },
    { callout: `**What we take from it:** ${rup(Q1.commentary)} The improvement is KFC's; Pizza Hut and Sri Lanka lost margin in the quarter. Management is explicit that it wants transactions before margins, so we do not model a quick return to the old 18-20% KFC restaurant margin.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Clean audit and no debt; adjust for rent outside EBITDA, recurring "one-offs" and a ₹127 cr deferred tax asset',
  blocks: [
    { bullets: [
      `**EBITDA excludes rent.** Ind AS 116 moves ₹${n0(X.rent26)} cr of FY26 rent into depreciation and interest; operating cash flow (₹${n0(FY26.cashFlow.FY26.cfo)} cr) therefore overstates cash earnings by the ₹${n0(f26.leasePayments)} cr of lease payments shown under financing. We treat lease principal as capex in the forecasts and show EBITDA after rent.`,
      `**Two EBITDA definitions.** The company's EBITDA (₹${n1(CO.ebitdaCompany)} cr in FY26) includes interest income on security deposits and similar items; Screener's (₹${n1(CO.ebitdaScreener)} cr) does not. The model and the multiple history use Screener's basis; adjusted EBITDA after rent (₹${n1(CO.adjEbitdaPreIndAs)} cr) is the company's.`,
      `**Exceptional items recur.** FY26: ₹${n1(CO.exceptional)} cr (merger costs ₹${n1(EX.merger)} cr, of which ₹5.9 cr for extending the exercise period of employee options; Labour Code ₹${n1(EX.labourCode)} cr). FY25: ₹${n1(FY26.fy25.exceptional)} cr. Screener nets these into other income, which is why its FY26 other income is only ₹4 cr against the company's ₹${n0(CO.otherIncome)} cr.`,
      `**Deferred tax.** FY23's net profit of ₹233 cr included a deferred tax asset recognised on past losses (profit before tax ₹108 cr). The asset stood at ₹${n0(BS.deferredTaxAsset)} cr at Mar-2026 and rests on future taxable profits; FY26 had a tax credit of ₹${n1(-CO.tax)} cr on the loss. We tax forecast profits at ${TAX}%.`,
      `**Share-based pay** was ₹${n0(FY26.costs.esop)} cr in FY26 (inside employee costs), large against a pre-exceptional loss before tax of ₹${n1(-CO.pbtBeforeExceptional)} cr.`,
      `**Goodwill** of ₹${n0(BS.goodwill)} cr from the 2015 purchases is the auditors' key audit matter; the Maldives investment was impaired in FY25.`,
    ] },
    { callout: '**Accounting flag: AMBER.** Deloitte Haskins & Sells gave an unmodified opinion on FY26 and we found nothing improper; disclosure by brand is among the best in the sector. The amber reflects reported EBITDA that excludes rent, profit close to zero after depreciation, charges labelled exceptional in each of the last two years, and a deferred tax asset equal to 9% of equity.' },
  ],
};

const OH = D.ownership, SH = X.M.shareholding.rows;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoters held ${OH.promoterPct}%, Indian institutions ${OH.diiPct}%, foreign investors ${OH.fiiPct}% and others ${OH.publicPct}%. The promoters are financial investors: Sapphire Foods Mauritius (Samara Capital) and QSR Management Trust. Their combined holding was ${SH.Promoters[0]}% in Dec-2023 and has been ${OH.promoterPct}% since Mar-2025; the annual report records that Arinjaya (Mauritius) ceased to have significant influence from 7-Aug-2024. Foreign holdings fell from ${SH.FIIs.at(-2)}% in Mar-2026 to ${OH.fiiPct}% in Jun-2026 while Indian institutions rose from ${SH.DIIs.at(-2)}% to ${OH.diiPct}%. If the merger completes, Sapphire's holders will own ${OH.postMerger.sapphireHoldersPct}% of a company in which the RJ Corp group holds ${OH.postMerger.rjCorpGroupPct}%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Promoters and the largest named holders (31-Mar-2026)', head: ['Holder', 'Type', '% of shares'], rows: OH.named.map(h => [h.name, h.type, n2(h.pct)]), source: rup(OH.src) } },
  { callout: '**Our read:** an institutionally owned stock with no controlling shareholder: two-thirds of the shares are with funds, led by HDFC and Nippon India mutual funds and the Government of Singapore. That changes with the merger, when the same holders become minority shareholders of a promoter-controlled company.' },
] });

const SOWHAT = ['No promoter-versus-minority conflict today', 'Investor nominees outnumber independents', 'Nothing to adjust for', 'KFC-only expansion now; watch Pizza Hut capital', 'Control passes to the RJ Corp group on completion', 'Numbers can be trusted and tracked by brand'];
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Professionally run and well disclosed; amber because the sponsors are exiting and control passes to another group in the merger',
  blocks: [
    { p: `Management: ${C.management.map(m => `${m.name} (${m.role})`).join('; ')}. ${C.board} Auditor: ${C.auditor} Related parties: ${rup(C.relatedParties)}` },
    { verdicts: D.governance.scorecard.map(([a, ev, fl], i) => [a, fl === 'GREEN' ? 'Good' : fl === 'AMBER' ? 'Watch' : 'Weak', rup(ev), SOWHAT[i]]), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; corporate presentation (11-Aug-2026); shareholding patterns; exchange filings; GAM Research' },
    { bullets: D.governance.points.map(rup) },
    { callout: `**Overall: ${D.governance.flag}.** Nothing improper, negligible related-party dealings and good disclosure. The amber is for three scorecard lines: a board on which investor nominees outnumber independent directors, a Pizza Hut expansion in FY22-FY24 that lost money, and a merger in which today's dispersed owners become a 31.6% minority in a promoter-controlled company on terms negotiated by financial sponsors.` },
  ],
};

const withEps = latest.filter(s => s.eps), lab = s => `${s.broker} (${s.date.slice(8, 10)}/${s.date.slice(5, 7)}/${s.date.slice(2, 4)})`;
const medE = y => medOf(withEps.map(s => s.eps[y]).filter(v => v != null)), medEb = medOf(withEps.map(s => s.postEbitda.FY28E));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EBITDA ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}',
  blocks: [
    { p: `India revenue +{{as.segments.0.growth.0|pct}} / +{{as.segments.0.growth.1|pct}} / +{{as.segments.0.growth.2|pct}} and Sri Lanka +{{as.segments.1.growth.0|pct0}} / +{{as.segments.1.growth.1|pct0}} / +{{as.segments.1.growth.2|pct0}}: consolidated revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}. EBITDA margin (after Ind AS 116) {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; after rent ${X.preEbitda.map((v, i) => n1(v / F.sales[i] * 100) + '%').join(' / ')} (FY26: ${n1(X.preEbitda26 / f26.revenue * 100)}%). Capex ₹${AS.capexBuild.cash.join(' / ')} cr in cash (management: FY27 similar to FY26's ₹320 cr) plus lease principal of ₹${AS.capexBuild.leasePrincipal.join(' / ')} cr, which the model treats as capex; depreciation ${AS.depRateOnGrossBlock}% of gross block; other income ₹${AS.otherIncome.join(' / ')} cr (FY26 company figure ₹${n0(CO.otherIncome)} cr; no exceptional items assumed); finance cost ₹${AS.interest.join(' / ')} cr (lease interest); tax ${TAX}%; no dividend. Profit stays small because depreciation (~12% of revenue) and lease interest (~4%) take most of the 16-17% EBITDA margin.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (after Ind AS 116)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (history: net of exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Capex (forecast incl. lease principal)', ref: 'fin.capex' }, { name: 'Free cash flow (forecast: after lease principal)', ref: 'fin.fcf' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(lab)], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', ...withEps.map(s => (s.revenue?.FY27E ? n0(s.revenue.FY27E) : '–'))],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', ...withEps.map(s => (s.revenue?.FY28E ? n0(s.revenue.FY28E) : '–'))],
      ['EBITDA FY27E, before rent (₹ cr)', '{{F.ebitda.0|num}}', ...withEps.map(s => (s.postEbitda?.FY27E ? n0(s.postEbitda.FY27E) : '–'))],
      ['EBITDA FY28E, before rent (₹ cr)', '{{F.ebitda.1|num}}', ...withEps.map(s => (s.postEbitda?.FY28E ? n0(s.postEbitda.FY28E) : '–'))],
      ['EBITDA FY28E, after rent (₹ cr)', n0(X.preEbitda[1]), ...withEps.map(s => (s.preEbitda?.FY28E ? n0(s.preEbitda.FY28E) : '–'))],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n2(s.eps.FY27E))], ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n2(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs street median, FY28E EPS**', `**${pc((F.eps[1] / medE('FY28E') - 1) * 100)}**`, ...withEps.map(() => '')] },
    ], source: 'Motilal Oswal (24-Jul-2026) and Emkay (26-Jul-2026) result updates; BOB Capital Markets (28-Apr-2026, before Q1); GAM Research' } },
    { callout: `**Where we differ:** not much on EBITDA. Our FY28E EBITDA (₹{{F.ebitda.1|num}} cr) is ${n0(Math.abs(1 - F.ebitda[1] / medEb) * 100)}% ${F.ebitda[1] < medEb ? 'below' : 'above'} the median of the three notes with estimates (₹${n0(medEb)} cr) and ${n0((1 - F.ebitda[1] / 709.8) * 100)}% below Emkay, the most optimistic; after rent we have ₹${n0(X.preEbitda[1])} cr against Motilal Oswal's ₹384 cr. Below EBITDA we are lower (FY28E EPS ₹{{F.eps.1|n2}} against ₹1.8-2.3) because we carry more depreciation on new stores. The EPS range is in any case close to zero: one point of margin moves FY28E EPS by about ₹${n2(F.sales[1] / 100 * (1 - TAX / 100) / X.shares)}. The disagreement with the street is about the multiple, not the numbers.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
