// IGIL report, part 3b: ownership (extends the Part A base), governance scorecard (matches the cover flag), forecasts (category
// revenue build, other-income build, vs guidance). As of 30-Sep-2026.
const X = require('./IGIL.ctx');
const { C, F, A, b, n0, n1, n2, BUILD, OI, OB, ASJ, YRS, KEYS, RB, grossEnd, epsCagrFwd } = X;
const SH = C.shareholdingJun26, G = C.governance, PR = C.promoter;

const ownership = base => ({ ...base, blocks: [
  { p: `**A private-equity promoter.** ${PR.name} holds ${PR.pctJun26}% (Jun-2026). ${PR.acquired} It sold ₹${n0(C.ipo.ofsCr)} cr of shares in the Dec-2024 IPO and received ₹1,300 cr more for the Belgium and Netherlands businesses it sold to the company. FIIs held ${SH.fii}%, DIIs ${SH.dii}% and the public ${SH.public}% at Jun-2026; named holders above 1% were ${SH.named.map(([h, v]) => `${h} (${v}%)`).join(', ')}.` },
  ...base.blocks,
  { callout: `**Supply:** with ${PR.pctJun26}% held by a fund that bought in 2023, the question is when, not whether, Blackstone sells more. Minimum public shareholding rules also require the promoter to come down to 75% within the period allowed after listing. Each sale adds supply but also lifts the free float (${n1(100 - PR.pctJun26)}% today), which limits index weights and fund ownership now.` },
] });

const scoreRows = [
  ['Board', `${PR.board}`, 'GREEN'],
  ['Promoter', `Blackstone (${PR.pctJun26}%), a financial owner with a finite holding period; three nominee directors`, 'AMBER'],
  ['Related parties', G.relatedParty, 'AMBER'],
  ['Regulators and litigation', 'No regulatory action, material litigation or auditor qualification found in the Annual Report 2025-26 or exchange filings we read', 'GREEN'],
  ['Auditor and disclosure', `${G.auditor}; quarterly reports, price per report and category mix disclosed; ${G.monitoring}`, 'GREEN'],
  ['Minority dilution', G.esop, 'AMBER'],
  ['Capital allocation', 'Debt-free; cash ~₹800 cr (Mar-2026); dividend ₹5 per share (~38% payout); one small acquisition (AGL, US$13.2 m)', 'GREEN'],
];
const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Governance', title: 'Governance: a clean audit and an independent chair, but a private-equity owner that has already sold a business to the company',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Assessment', 'Score'], wide: [1], rows: scoreRows, source: 'Annual Report 2025-26 (Board\'s report, corporate governance report, notes); Q1FY27 presentation (shareholding, board); offer-document summaries in press' } },
    { exhibit: { type: 'table', title: 'Management', head: ['Name', 'Role', 'Background'], wide: [2], rows: C.management, source: C.managementSrc || 'Annual Report 2025-26; company announcements' } },
    { callout: '**Verdict: AMBER (as on the cover).** Nothing we read points to misconduct: the audit is unmodified, related-party dealings are stated to be at arm\'s length and IPO money was spent as the offer document said. The amber is structural: a 76.55% financial owner that sold assets into the company it listed, ~3.4% dilution from options with a bonus element, and a short public record (listed Dec-2024).' },
  ],
};

const nm = { lgd: 'Lab-grown loose', nd: 'Natural loose', ndj: 'Natural jewellery', lgdj: 'Lab-grown jewellery', gem: 'Gemstones', ooi: 'Other operating income' };
const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} (FY27-29E), +${n0(epsCagrFwd)}% a year`,
  blocks: [
    { p: `**How we build it.** Revenue by category from FY26 (sum of four quarters): loose lab-grown +${RB.growth.lgd.join('% / +')}%, natural loose +${RB.growth.nd[0]}% a year, natural jewellery +${RB.growth.ndj.join('% / +')}%, lab-grown jewellery +${RB.growth.lgdj.join('% / +')}%, gemstones +${RB.growth.gem.join('% / +')}% (FY27E includes a full year of AGL, bought Feb-2026). Total revenue grows ${F.salesGrowth.map(n1).join('% / ')}%. EBITDA margin ${F.ebitdaMargin.map(n1).join('% / ')}% (FY26 ${n1(A.ebitdaMargin[b])}%). Depreciation at ${ASJ.depRateOnGrossBlock}% of gross block, capex ₹${ASJ.capex.join(' / ')} cr, lease interest ₹${ASJ.interest.join(' / ')} cr, tax ${ASJ.taxRate[0]}%, payout ${ASJ.payout[0]}%. No acquisitions, no price rises.` },
    { exhibit: { type: 'table', title: 'Revenue build by category (₹ crore)', head: ['', 'FY26', ...YRS], rows: [
      ...KEYS.map(k => [nm[k], n1(RB.base[k]), ...BUILD.map(r => n1(r[k]))]),
      { hl: true, cells: ['**Total revenue**', `**${n1(X.BASE_TOT)}**`, ...BUILD.map(r => `**${n1(r.total)}**`)] },
      ['Growth', '', ...BUILD.map(r => `+${n1(r.growth)}%`)],
      ['Lab-grown share (loose + jewellery)', `${n1((RB.base.lgd + RB.base.lgdj) / X.BASE_TOT * 100)}%`, ...BUILD.map(r => `${n1(r.lgdShare)}%`)],
    ], source: 'Company presentations (FY26); GAM. IGIL.ctx.js checks that this build matches the model\'s revenue growth (rounded to 0.1 pt, so the totals differ from the model\'s revenue by up to ₹2 cr; the model\'s figures are used elsewhere).' } },
    { exhibit: { type: 'table', title: 'Below EBITDA: other income from parts (₹ crore)', head: ['', ...YRS], rows: [
      [`Gross cash at year-end (engine net cash + ₹${OB.leasesCr} cr of lease liabilities)`, ...grossEnd.map(n0)],
      [`Average gross cash (FY27E: Mar-26 ₹${n0(OB.grossCashMar26Cr)} cr to Mar-27E)`, ...OI.map(o => n0(o.avg))],
      { hl: true, cells: [`**Other income** (FY27E: Q1 ₹${OB.q1Fy27Cr} cr + ${OB.yieldPct}% for nine months; then ${OB.yieldPct}%)`, ...F.otherIncome.map(v => `**${n1(v)}**`)] },
      ['Finance cost (leases)', ...F.interest.map(n1)],
    ], source: 'Annual Report 2025-26 (₹59.8 cr of deposit interest in 15 months on ~₹700-800 cr); Q1FY27; GAM. Checked against the model in IGIL.ctx.js.' } },
    { exhibit: { type: 'table', title: 'GAM vs guidance (FY27E)', head: ['', 'Guidance', 'GAM'], rows: [
      ['Revenue growth', `~15% + ~2 pts AGL`, `+${n1(F.salesGrowth[0])}%`],
      ['EBITDA growth', '~20%', `+${n1((F.ebitda[0] / A.ebitda[b] - 1) * 100)}%`],
      ['EBITDA margin', '~+100 bp by year-end', `${n1(F.ebitdaMargin[0])}% (+${n0((F.ebitdaMargin[0] - A.ebitdaMargin[b]) * 100)} bp)`],
    ], source: 'Q4FY26 and Q1FY27 calls; GAM' } },
    { p: `**Where we differ.** We are slightly above revenue guidance because Q1FY27 grew ${C.q1fy27.revenueYoY}% and lab-grown jewellery and AGL are growing fast, and in line with the EBITDA guidance because we keep the margin rise to ~100 bp. No broker estimates dated before 30-Sep-2026 were available to us, so we cannot compare with the street's earnings (see the street chapter).` },
  ],
};

module.exports = { ownership, governance, forecasts };
