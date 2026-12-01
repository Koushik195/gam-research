// Tata Consumer report, part 4: Q1FY27 & momentum, earnings quality, ownership.
const X = require('./TATACONSUM.ctx2');
const { C, D, F, n0, n1, Q1, FY26, SQ, TR, mcap, debtLike, debtLikePs } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), Q0 = Q1.q1fy26;
const g = (a, c) => `${c >= a ? '+' : '−'}${Math.abs((c / a - 1) * 100).toFixed(1)}%`;
const mg = (a, b) => `${(a / b * 100).toFixed(1)}%`;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: revenue +12%, India volumes +13%, growth businesses +47%, EBITDA +19%, margin +70bp; guidance of double-digit growth and +50-70bp margin kept',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue from operations', n0(Q0.revenue), n0(Q1.revenue), g(Q0.revenue, Q1.revenue) + ` (${Q1.ccGrowthPct}% constant currency)`],
      ['India Business revenue / segment result', `${n0(Q0.segIndiaRev)} / ${Q0.segIndiaRes}`, `${n0(Q1.segIndiaRev)} / ${Q1.segIndiaRes}`, `${g(Q0.segIndiaRev, Q1.segIndiaRev)} / ${g(Q0.segIndiaRes, Q1.segIndiaRes)}`],
      ['International revenue / segment result', `${n0(Q0.segIntlRev)} / ${Q0.segIntlRes}`, `${n0(Q1.segIntlRev)} / ${Q1.segIntlRes}`, `${g(Q0.segIntlRev, Q1.segIntlRev)} / ${g(Q0.segIntlRes, Q1.segIntlRes)}`],
      ['Non-branded revenue / segment result', `${Q0.segNbRev} / ${Q0.segNbRes}`, `${Q1.segNbRev} / ${Q1.segNbRes}`, `${g(Q0.segNbRev, Q1.segNbRev)} / ${g(Q0.segNbRes, Q1.segNbRes)}`],
      ['EBITDA (company) and margin', `${Q0.ebitdaCompany} (${mg(Q0.ebitdaCompany, Q0.revenue)})`, `${Q1.ebitdaCompany} (${mg(Q1.ebitdaCompany, Q1.revenue)})`, `${g(Q0.ebitdaCompany, Q1.ebitdaCompany)}, +${Q1.marginChangeBp}bp`],
      ['PBT before exceptional items', Q0.pbtBei, Q1.pbtBei, g(Q0.pbtBei, Q1.pbtBei)],
      { hl: true, cells: ['**Group net profit (attributable)**', `**${Q0.gnp}**`, `**${Q1.gnp}**`, `**${g(Q0.gnp, Q1.gnp)}**`] },
      ['EPS reported / adjusted for brand amortisation (₹)', `${n1(q0.eps)} / ${C.eps.adjusted.q1fy26}`, `${Q1.eps} / ${Q1.adjEps}`, `${g(q0.eps, Q1.eps)} / ${g(C.eps.adjusted.q1fy26, Q1.adjEps)}`],
    ], source: 'Q1FY27 investor presentation and results (24-Jul-2026); Screener.in quarterly results' } },
    { bullets: [
      `**India lines.** Tea & coffee ₹${n0(Q1.teaCoffeeRev)} cr (${Q1.teaCoffeeGrowthPct}%; tea volume +${Q1.teaVolPct}%, coffee +${Q1.coffeeGrowthPct}%); salt ₹${n0(Q1.saltRev)} cr (+${Q1.saltGrowthPct}%, volume +${Q1.saltVolPct}%); growth businesses ₹${n0(Q1.growthBizRev)} cr (+${Q1.growthBizGrowthPct}%: Sampann +${Q1.sampannGrowthPct}%, RTD +${Q1.rtdGrowthPct}%, Capital Foods +${Q1.cfGrowthPct}%, Organic India +${Q1.oiGrowthPct}%), now ${Q1.growthBizShareOfIndiaPct}% of the India business.`,
      `**Margins.** Gross margin +257bp YoY to 42.7% on lower tea costs (BOBCAPS); EBITDA margin +70bp. India margins fell ~250bp sequentially (June price increases came late, A&P stepped up, FX losses) while international margins rose as coffee costs eased.`,
      `**International and non-branded.** International +${Q1.intlGrowthPct}% reported, +${Q1.intlCcPct}% CC (US +${Q1.usCcPct}%, UK ${Q1.ukCcPct}%, Canada flat). Non-branded ${Q1.nbGrowthPct}% (${Q1.nbCcPct}% CC) as Robusta fell ${Math.abs(Q1.robustaChangePct)}%.`,
      '**Market reaction.** The stock was ₹1,088 before the results and rose to ~₹1,123 two sessions later; it then slid with the FMCG sector to ₹949.5 at the 30-Sep close (−13% from the results day).',
    ] },
    { exhibit: { type: 'table', title: 'What management says about the future', head: ['Statement', 'When'], wide: [0], rows: C.guidance.map(x => [x.what, x.when]), source: C.guidanceSrc + '; BOBCAPS (26-Jul-2026)' } },
    { callout: '**Why it matters:** Q1FY27 was the cleanest quarter in two years: double-digit volume growth in India, growth businesses accelerating, and margin up despite a rising-cost environment. But it was flattered by the lag between tea deflation (passed on) and tea inflation (only beginning), and by a weak Q1FY26 base for Starbucks. The test is H2FY27: whether tea price increases stick without losing volume, and whether the growth businesses hold 30%.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash-backed operating profit; the noise is acquisition accounting (brand amortisation, earn-outs, write-downs) and a loss-making JV',
  blocks: [
    { bullets: [
      `**Brand amortisation is a real but non-cash cost.** Intangibles amortisation was ₹${n0(FY26.amortisation)} cr in FY26 (brands ₹${n0(FY26.brandAmortisation)} cr). The company's "adjusted EPS" (₹${C.eps.adjusted.fy26} for FY26 vs ₹${FY26.eps} reported) adds back the Capital Foods and Organic India part. We forecast and value on reported EPS and show the adjusted basis as a sensitivity.`,
      `**Exceptional items every year.** FY24 −₹327 cr (deal and scheme costs), FY25 −₹5 cr, FY26 −₹20 cr (write-downs of ₹69 cr, labour codes ₹26 cr and Bangladesh goodwill ₹16 cr, against earn-out fair-value gains of ₹56 cr and an asset sale of ₹35 cr). Earn-out gains (₹120 cr in FY25) mean the acquired businesses missed the targets the sellers were paid for. We value on EPS before exceptional items.`,
      `**Cash conversion is high.** Operating cash flow ₹${n0(FY26.cfo)} cr in FY26 (107% of EBITDA on Screener's basis); capex only ₹${FY26.capexCash} cr.`,
      `**Below-the-line drag.** Tata Starbucks and plantation associates cost ₹${n0(-FY26.jvAssociates)} cr in FY26 (6% of profit); minorities are now negligible (₹${FY26.nci} cr).`,
      `**Debt-like items outside debt.** Capital Foods 25% purchase commitment ₹${n0(TR.mar26.purchaseCommitment)} cr and contingent consideration ₹${n0(TR.mar26.contingentConsideration)} cr (₹${n0(debtLike)} cr, ~₹${n0(debtLikePs)} a share). The commitment is remeasured each year through equity.`,
      `**Other income.** ₹${n0(C.otherIncomeNote.fy26.total)} cr in FY26 (8% of PBT), mostly interest on deposits and inter-corporate deposits; finance cost ₹${n0(FY26.finance)} cr, ₹41 cr of it on leases.`,
      '**Auditor:** Deloitte Haskins & Sells LLP.',
    ] },
    { callout: '**Accounting flag: GREEN (with an asterisk).** The operating accounts are straightforward and cash-backed. The asterisk is acquisition accounting: ₹19,000 cr of goodwill and brands, annual impairment tests (Bangladesh written off in FY26), remeasured earn-outs and a put/call liability booked through equity. None of it is aggressive, but it makes "reported", "before exceptional items" and "adjusted" EPS three different numbers.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Tata group owns ${OH.promoters}% (Tata Sons ${OH.tataSons}%, the rest through other Tata companies). Indian institutions hold ${OH.diis}% (LIC ${OH.lic}% at Mar-26), foreign portfolio investors ${OH.fiis}% (down from 25.6% in Dec-2023) and individuals and others ${OH.public}% (${n0(OH.shareholders)} shareholders, Jun-2026). There is no pledge. The free float (${n1(100 - OH.promoters)}%) is worth ~₹${n0(mcap * (100 - OH.promoters) / 100)} cr at the 30-Sep close.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Tata Consumer (Jun-2026)', head: ['Holder', 'Stake', 'Comment'], wide: [2], rows: [
    ['Tata Sons Pvt Ltd', `${OH.tataSons}%`, 'Holding company of the Tata group (Mar-26)'], ['Other Tata group companies', `${n1(OH.promoters - OH.tataSons)}%`, 'Part of the promoter group'],
    { hl: true, cells: ['**Promoter group**', `**${OH.promoters}%**`, 'Was 34.4% before the Jan-2024 Tata Coffee share issue'] },
    ['Domestic institutions', `${OH.diis}%`, `Up from 17.1% (Dec-2023); LIC ${OH.lic}%`], ['Foreign portfolio investors', `${OH.fiis}%`, 'Down from 25.6% (Dec-2023)'], ['Individuals and others', `${OH.public}%`, `${n0(OH.shareholders)} shareholders`],
  ], source: 'BSE shareholding pattern via Screener.in (Jun-2026); AR FY26 note 14' } },
  { callout: '**Liquidity: deep.** Tata Consumer trades ~US$25 mn of average daily trading (three months to Jul-2026, BOBCAPS). Foreign selling since 2024 and domestic buying mirror the rest of the sector.' },
] });

module.exports = { guidance, quality, ownership };
