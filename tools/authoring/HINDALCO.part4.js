// HINDALCO report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./HINDALCO.ctx');
const { C, D, F, n0, n1, pc1, shortDate, withEps, epsMed, segSum, seg, shares } = X;
const Q = C.q1fy27, QC = Q.cons;
const yoy = (a, p) => pc1((a / p - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: record EBITDA (+73%) on war-time aluminium prices; Q2 guided lower',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore unless stated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue from operations', n0(QC.revenuePrior), n0(QC.revenue), yoy(QC.revenue, QC.revenuePrior)],
      ['Business segment EBITDA', n0(QC.segmentEbitdaPrior), n0(QC.segmentEbitda), yoy(QC.segmentEbitda, QC.segmentEbitdaPrior)],
      ['EBITDA (company, incl. other income)', n0(QC.companyEbitdaPrior), n0(QC.companyEbitda), yoy(QC.companyEbitda, QC.companyEbitdaPrior)],
      ['Novelis EBITDA (US$ m) / per tonne', `${Q.novelis.ebitdaUsdMPrior} / 432`, `${Q.novelis.ebitdaUsdM} / ${Q.novelis.usdT}`, yoy(Q.novelis.ebitdaUsdM, Q.novelis.ebitdaUsdMPrior)],
      ['Upstream EBITDA (₹ cr) / per tonne (US$)', `4,080 / ${Q.upstream.usdTPrior}`, `${n0(Q.upstream.ebitda)} / ${Q.upstream.usdT}`, yoy(Q.upstream.ebitda, 4080)],
      ['Copper EBITDA', '673', n0(Q.copper.ebitda), yoy(Q.copper.ebitda, 673)],
      ['Profit before exceptional items and tax', n0(QC.pbtBeiPrior), n0(QC.pbtBei), yoy(QC.pbtBei, QC.pbtBeiPrior)],
      ['Exceptional items (Oswego, Ind AS vs US GAAP)', '–', `(${n0(-QC.exceptional)})`, ''],
      { hl: true, cells: ['**Net profit / EPS (₹)**', `**${n0(QC.patPrior)} / ${QC.epsPrior}**`, `**${n0(QC.pat)} / ${QC.eps}**`, `**${yoy(QC.pat, QC.patPrior)}**`] },
      ['Net debt (₹ cr) / net debt to EBITDA', '34,257 / 1.02x', `${n0(QC.netDebt)} / ${QC.netDebtToEbitda}x`, ''],
    ], source: 'Q1FY27 media release and presentation (7-Aug-2026); Novelis Q1 FY27 release (5-Aug-2026)' } },
    { bullets: C.callPoints },
    { exhibit: { type: 'table', title: 'What management guided (May to Aug-2026)', head: ['When', 'Topic', 'What was said', 'Outcome so far'], wide: [2, 3], rows: C.guidance.map(g => [shortDate(g.date), g.item, g.said, g.outcome]), source: 'Q4FY26 call (22-May-2026), Q1FY27 call (7-Aug-2026, transcript 13-Aug-2026), Novelis Q1 FY27 release' } },
    { callout: '**Why it matters:** Q1 is likely the peak quarter of FY27. LME averaged ~US$3,250 in July-August and was US$3,160 on 30-Sep against ~US$3,577 in Q1; with costs up 5-6%, Q2 upstream EBITDA/t should be ~US$2,000, roughly 15% lower. Novelis should improve as Oswego ramps, but tariffs and the end-September leverage peak keep it a second-half story.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: two accounting standards, recurring "exceptional" accidents and a large GAAP bridge',
  blocks: [
    { bullets: [
      '**Exceptional items recur.** Sierre flood (FY25, −₹879 cr), Oswego fires (FY26, −₹7,357 cr after ₹716 cr of property insurance), and −₹2,299 cr in Q1FY27 (an Ind AS vs US GAAP difference on the Oswego insurance). We forecast none, so our EPS is "before exceptionals".',
      '**Two GAAPs.** Novelis reports under US GAAP; its segment EBITDA is "adjusted" (excludes start-up costs, metal price lag and fire losses) and differs from the Ind AS consolidation by "GAAP adjustments" of ₹(3,211) cr of revenue and +₹1,223 cr of EBITDA in Q1FY27. Screener\'s operating profit (our model basis) was ₹2,337 cr below segment EBITDA in FY26 and ₹451 cr above it in Q1FY27.',
      '**Insurance inside earnings.** Business-interruption insurance (US$47 m in Q1FY27; ₹483 cr in FY26 other income) props up reported profit while the plants recover.',
      '**Hedges.** Hedge ratio 1:1 to Apr-2029; a ₹7,324 cr net derivative liability at Mar-26 (mainly aluminium hedges written when prices were lower) will be realised as LME stays high.',
      '**Tax.** ETR falls to ~26% from FY27 as the standalone company moves to the s.115BAA regime (₹505 cr deferred-tax write-back in FY26).',
      '**Treasury shares.** 2.74 cr shares sit in two consolidated trusts; we use the 221.98 cr shares outside them, as Hindalco does for EPS (Screener uses 224.72 cr).',
    ] },
    { callout: '**Accounting flag: AMBER.** Clean audit (Price Waterhouse & Co; emphasis of matter on a coal-related CBI case), detailed segment and net-debt disclosure, but reported profit needs adjusting every year and the US GAAP to Ind AS bridge is large and volatile.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Birla family and group companies own ${OH.categories.promoters}% (Jun-2026), mainly through IGH Holdings (15.58%) and Birla Group Holdings (11.38%), with no pledge disclosed. Foreign investors hold ${OH.categories.fii}% (including GDRs), Indian institutions ${OH.categories.dii}% and the public ${OH.categories.public}%; ${n0(OH.shareholders)} shareholders. LIC is the largest outside holder (4.82% at Mar-2026).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (named list: 31-Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), source: OH.src } },
  { callout: '**Our read:** a family-controlled group flagship with a professional MD (Satish Pai since 2013). Foreign funds bought the aluminium story in 2026 (27.6% to 31.4% in the year to Jun-2026) while Indian funds sold (24.9% to 19.8%): the marginal holder is foreign and momentum-driven.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: Birla-group standards, with group cross-holdings and a new promoter royalty',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Audit and accounts', 'Moderate', 'Price Waterhouse & Co, unmodified; emphasis of matter on a CBI coal case; SRBC to take over after the 2027 AGM.', 'Good disclosure; complex two-GAAP accounts.'],
      ['Board', 'Moderate', '6 of 12 independent; four Birla family members; chairman Kumar Mangalam Birla.', 'Family-controlled; independence adequate, not strong.'],
      ['Promoter', 'Moderate', '34.67% for a decade; no pledge disclosed.', 'Patient owner, but a minority stake with full control.'],
      ['Management', 'Strong', 'MD Satish Pai (since 2013) runs Hindalco and chairs Novelis; experienced Novelis team (CEO Steve Fisher).', 'Operationally credible; execution on Bay Minette weaker.'],
      ['Related parties', 'Watch', D.governance.relatedParty, 'Royalty is small (≤₹450 cr a year in total) but flows to the promoter.'],
      ['Capital allocation', 'Weak-Moderate', 'Bay Minette cost doubled; ₹11.4K cr in group-company shares; dividend ₹5 (~8% payout).', 'Reinvestment-heavy with modest returns so far.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, notes 10, 30, 31); Q1FY27 call' },
  ],
};

const mos = withEps.find(s => /Motilal/.test(s.broker)), idir = withEps.find(s => /ICICI Direct/.test(s.broker)), pl = withEps.find(s => /PL/.test(s.broker));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} in FY27-29E: a peak, a dip, and new volume`,
  blocks: [
    { p: 'We build each segment from volumes and dollar margins per tonne: Novelis shipments × adjusted EBITDA per tonne, India upstream, downstream and copper shipments × EBITDA per tonne, all at ₹94.5 per US$ (the Q1FY27 rate). Revenue uses realisation per tonne. The bridge from segment EBITDA to Screener\'s operating profit (eliminations, corporate items, GAAP adjustments) is a separate line; other income is built from interest on treasury, investment gains and grants. Depreciation 3.9% of gross block, finance cost ₹4.0-5.2K cr (Bay Minette interest stops being capitalised in FY28), tax 26%, payout 8%. Exceptional items are not forecast. Every driver, with our reasoning, is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY24', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (Screener basis)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (actuals incl. exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'Street FY27E', 'GAM FY28E', 'Street FY28E'], rows: [
      ['EPS (₹), median of five houses', '{{F.eps.0|n1}}', n1(epsMed('FY27E')), '{{F.eps.1|n1}}', n1(epsMed('FY28E'))],
      ['EPS (₹), range', '', `${n1(Math.min(...withEps.map(s => s.eps.FY27E)))}-${n1(Math.max(...withEps.map(s => s.eps.FY27E)))}`, '', `${n1(Math.min(...withEps.map(s => s.eps.FY28E)))}-${n1(Math.max(...withEps.map(s => s.eps.FY28E)))}`],
      ['EBITDA (₹ cr): GAM segment sum vs Motilal Oswal consolidated', n0(segSum[0]), n0(mos.ebitda.FY27E), n0(segSum[1]), n0(mos.ebitda.FY28E)],
      ['Novelis EBITDA/t (US$), GAM vs ICICI Direct', '540', '572', '560', '600'],
      ['Upstream EBITDA/t (US$), GAM vs ICICI Direct', '2,050', '1,902', '1,800', '1,750'],
      ['EBITDA (₹ cr), GAM (Screener basis) vs PL', '{{F.ebitda.0|num}}', n0(pl.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(pl.ebitda.FY28E)],
    ], source: 'Motilal Oswal, PL Capital, BOB Capital (7-8 Aug-2026), ICICI Direct (11-Aug-2026), Emkay (7-Aug-2026) notes. No consensus dated before 30-Sep-2026 was found.' } },
    { callout: `Our FY27E EPS (₹${n1(F.eps[0])}) is above the street median (₹${n1(epsMed('FY27E'))}) mainly because our upstream margin is higher (US$2,050/t vs ICICI Direct's US$1,902): we keep LME near the 30-Sep level (~US$3,150) for H2 and take Q1's record as reported; FY28E (₹${n1(F.eps[1])}) is close to ICICI Direct and PL. The swing factor is LME: each US$100/t on unhedged upstream volume is ~₹${n0(1390 * 0.79 * 100 * 94.5 / 1e4)} cr of FY28E EBITDA, ~₹${n1(1390 * 0.79 * 100 * 94.5 / 1e4 * 0.74 / shares)} of EPS. We do not dispute the earnings much; we dispute the multiple.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
