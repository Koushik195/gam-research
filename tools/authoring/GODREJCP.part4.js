// GCPL report, part 4: Q1FY27, the CEO change and momentum; earnings quality; ownership.
const X = require('./GODREJCP.ctx');
const { C, D, F, n0, n1, Q1, FY26, SQ, debtLike, mcap } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27');
const g = (a, c) => `${c >= a ? '+' : '−'}${Math.abs((c / a - 1) * 100).toFixed(1)}%`;
const LD = C.leadership, AM = C.analystMeet;

const guidance = {
  id: 'guidance', nav: 'Q1FY27, the CEO change & momentum', kicker: 'Momentum', title: `Q1FY27: revenue +${Q1.nsGrowthPct}%, volume +${Q1.uvgPct}%, EBITDA +${Q1.ebitdaGrowthPct}%; three days later the CEO resigned, and the new CEO is resetting inventory and spending more on media`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Net sales (company, restated basis)', n0(q0.ns), n0(q1.ns), `${g(q0.ns, q1.ns)} (constant currency +${Q1.ccGrowthPct}%)`],
      ['Revenue from operations (Screener; Q1FY26 on the old basis)', n0(q0.revenue), n0(q1.revenue), g(q0.revenue, q1.revenue)],
      ['Underlying volume growth: consolidated / India', `${q0.uvgCons}% / ${q0.uvgIn}%`, `${q1.uvgCons}% / ${q1.uvgIn}%`, 'Best consolidated volume growth in the series we track'],
      ['EBITDA (before other income)', n0(q0.ebitda), n0(q1.ebitda), `${g(q0.ebitda, q1.ebitda)} (company +${Q1.ebitdaGrowthPct}%)`],
      ['  operating margin: consolidated / India', `${q0.mCons}% / ${q0.mIn}% (old basis)`, `${q1.mCons}% / ${q1.mIn}%`, `Gross margin ${Q1.grossMarginPct}% (${Q1.grossMarginChgBp}bp); India ${Q1.indiaGrossMarginPct}% (${Q1.indiaGrossMarginChgBp}bp)`],
      { hl: true, cells: ['**Net profit without exceptional and one-off items**', `**${n0(q0.patBei)}**`, `**${n0(q1.patBei)}**`, `**${g(q0.patBei, q1.patBei)}**`] },
      ['Reported net profit', n0(q0.pat), n0(q1.pat), `${g(q0.pat, q1.pat)}; below the ~₹530 cr consensus (press)`],
      ['EPS, reported (₹)', n1(q0.eps), n1(q1.eps), g(q0.eps, q1.eps)],
    ], source: 'Screener.in quarterly results; Q1FY27 deck and press release (7-Aug-2026); MOSL (7-Aug-2026) for gross margins' } },
    { bullets: [
      `**Geographies.** India +${Q1.segments.in.g}% (UVG ${Q1.segments.in.uvg}%, margin ${Q1.segments.in.m}%); Indonesia +${Q1.segments.id.g}% (constant currency ${Q1.segments.id.cc}%, UVG ${Q1.segments.id.uvg}%, margin ${Q1.segments.id.m}%); Africa/USA/ME +${Q1.segments.af.g}% (${Q1.segments.af.cc}%, UVG ${Q1.segments.af.uvg}%, margin ${Q1.segments.af.m}%); Latin America & others +${Q1.segments.ot.g}% (${Q1.segments.ot.cc}%, margin ${Q1.segments.ot.m}%).`,
      `**Costs.** India cost impact ~${Q1.indiaCostImpactPct}% over plan (LPG, kerosene, LABSA trebled) against ~${Q1.indiaPricePct}% price; media cut ${Q1.mediaCutPct}% (reach down only ~3%). Management: "Q2 will still not be good"; normative margins by H2.`,
      `**Guidance (11-May investor meet, reaffirmed 7-Aug and 11-Aug).** High-single-digit volume growth, double-digit revenue and EBITDA (profit) growth in FY27; revenue to "significantly" beat it, EBITDA perhaps "a little".`,
      `**The CEO change.** ${LD.events[0]}. ${LD.events[1]}. ${LD.events[2]}. ${LD.events[3]}.`,
    ] },
    { exhibit: { type: 'table', title: 'What the new CEO has said (to 30-Sep-2026)', head: ['Statement', 'Source'], wide: [0], rows: [
      ['Strategy unchanged; "candour and pace rather than direction"; priorities: broad-based volume growth, top-line growth that converts to profit, people', 'Aug-11-2026 call'],
      ...AM.items.map(t => [t, 'Analyst interaction, late Aug-early Sep 2026 (HSIE 3-Sep, MOSL 2-Sep, Emkay 31-Aug)']),
      ['Return to a Global CEO plus India CEO structure; hire a Global CFO', 'Aug-11-2026 call; Emkay (31-Aug-2026)'],
    ], source: 'Aug-11-2026 call transcript (godrejcp.com); HSIE (3-Sep-2026); DSIJ summary of MOSL (2-Sep-2026); Emkay (31-Aug-2026)' } },
    { callout: '**Why it matters:** the business momentum is the best in years, but the destocking tells us the old team was filling the trade, and the media step-up tells us the new team thinks the core was under-funded. Both reduce FY27 profit. The guidance has not been withdrawn, but we model EBITDA growth of {{F.ebitdaGrowth.0|pct}} for FY27, just below "double digit", and treat the leadership transition as a risk until the India CEO is in place.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash-backed operating profit, but exceptional items every year, a revenue restatement and unrecognised tax assets',
  blocks: [
    { bullets: [
      `**Exceptional items recur.** ₹2,477 cr (FY24: Africa impairment, East Africa sale losses, Raymond stamp duty), ₹63 cr (FY25: restructuring), ₹233 cr (FY26: restructuring ₹81 cr, US and other litigation ₹74 cr, labour codes ₹45 cr, Muuchstac costs ₹16 cr, further East Africa loss ₹28 cr), and ~₹16 cr pre-tax in Q1FY27. "Restructuring" has appeared in every year; we treat it as one-off in the multiple history but note that investors pay for it in cash.`,
      '**Tax noise.** FY24 tax ₹759 cr on ₹198 cr of profit before tax (no tax relief on the write-offs; ₹231 cr of DTA not recognised on losses); FY25 ₹373 cr deferred-tax charge incl. ₹51 cr of MAT credit derecognised; FY26 ₹37 cr prior-period tax. Underlying tax ~25%.',
      `**Revenue restatement.** From Q4FY26 customer promotional spends are netted from revenue (ICAI EAC opinion): FY25 revenue fell ₹${n0(C.fy26.restatementFy25)} cr (~2.6%) with no effect on EBITDA or cash. Margins look ~0.5pp better than before; history before FY25 is not comparable.`,
      `**Cash conversion is good.** Operating cash flow ₹${n0(FY26.cfo)} cr in FY26 (~95% of EBITDA before tax, Screener); capex ₹${n0(FY26.capex)} cr.`,
      `**Intangibles.** Goodwill ₹${n0(FY26.goodwill)} cr and brands ₹${n0(FY26.otherIntangibles)} cr are not amortised and are tested yearly; Indonesia and Africa carry most of it, so weak years there can bring more impairments.`,
      `**Contingencies.** Income-tax disputes ₹${n0(FY26.contingentIncomeTax)} cr; indirect taxes ₹${n0(FY26.contingentIndirect)} cr; Muuchstac contingent consideration ~₹${n0(debtLike)} cr; Strength of Nature hair-relaxer class action (not estimable).`,
      '**Auditor:** B S R & Co. LLP; FY26 accounts approved on 6-May-2026.',
    ] },
    { callout: '**Accounting flag: AMBER.** The operating accounts are conventional and the company publishes a reconciliation to "net profit without exceptional and one-off items" every quarter. But one-offs are a habit (restructuring every year, write-offs in FY24), tax has been noisy for three years, and the revenue line was restated. We value on EPS before exceptional items and forecast none, which flatters our EPS if restructuring continues at ~₹60-80 cr a year (~₹0.5 of EPS).' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Godrej family (Adi and Nadir Godrej branch, through Godrej Industries, Godrej Seeds & Genetics, family members and trusts) owns ${OH.promoters.toFixed(2)}% (Jun-2026). Indian institutions hold ${OH.diis}% (up from 9.6% in Sep-2024), foreign portfolio investors ${OH.fiis}% (down from 22.0%) and individuals and others ${OH.public}% (${n0(OH.shareholders)} shareholders). ${OH.trend.split(';')[0]}. Pledge data were not part of the sources we read. The free float (~47%) is worth ~₹${n0(mcap * 0.469)} cr at the 30-Sep close.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns GCPL', head: ['Holder', 'Stake', 'Comment'], wide: [2], rows: [
    { hl: true, cells: ['**Promoter group (Godrej family)**', `**${OH.promoters.toFixed(2)}%**`, '53.05% at Mar-26; 63.0% in Sep-2024, before the reclassification'] },
    ['Mutual funds (Mar-26)', '9.73%', 'Rising'], ['Insurers and pension funds (Mar-26)', '8.23%', 'LIC among the largest (company deck)'],
    ['Foreign portfolio investors', `${OH.fiis}%`, '13.94% at Mar-26; 22.4% in Jun-2024'], ['Bodies corporate (Mar-26)', '7.68%', 'Includes holdings reclassified from the promoter group in Dec-2024 (our inference)'],
    ['Individuals and others', `${OH.public}%`, `${n0(OH.shareholders)} shareholders`],
  ], source: 'BSE shareholding pattern via Screener.in (Jun-2026); AR FY26 CG report (Mar-26 categories); Q1FY27 deck' } },
  { callout: '**Liquidity: good.** GCPL trades ~₹180 cr a day on average (six months to Sep-2026, HSIE), so liquidity is not a constraint. Foreign funds have sold steadily for two years as the sector de-rated; domestic funds bought.' },
] });

module.exports = { guidance, quality, ownership };
