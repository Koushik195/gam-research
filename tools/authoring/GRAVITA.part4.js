// Gravita India report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./GRAVITA.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, oiCheck, BL, bld, ST, SQ } = X;
const Q = C.q1fy27, G = C.guidance, rup = s => String(s).replace(/Rs ?/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q1 = SQ.find(r => r.q === 'Q1FY27'), q0 = SQ.find(r => r.q === 'Q1FY26');
const mosl = ST.find(s => s.broker === 'Motilal Oswal'), emk = ST.find(s => s.broker === 'Emkay Global');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue +42% on copper; lead volumes −5%, lead spread +11%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue (₹ cr)', n0(Q.revenueQ1FY26), n0(Q.revenue), yoy(Q.revenue, Q.revenueQ1FY26)],
      ['of which copper (RMIL)', '–', '376', 'new'],
      ['Lead volume (t) / EBITDA per t (₹)', `${n0(q0.leadT)} / ${n0(q0.leadEpt)}`, `${n0(q1.leadT)} / ${n0(q1.leadEpt)}`, `${yoy(q1.leadT, q0.leadT)} / ${yoy(q1.leadEpt, q0.leadEpt)}`],
      ['Aluminium volume (t) / EBITDA per t (₹)', `${n0(q0.alT)} / ${n0(q0.alEpt)}`, `${n0(q1.alT)} / ${n0(q1.alEpt)}`, `${yoy(q1.alT, q0.alT)} / ${yoy(q1.alEpt, q0.alEpt)}`],
      ['Plastics volume (t) / EBITDA per t (₹)', `${n0(q0.plT)} / ${n0(q0.plEpt)}`, `${n0(q1.plT)} / ${n0(q1.plEpt)}`, `${yoy(q1.plT, q0.plT)} / ${yoy(q1.plEpt, q0.plEpt)}`],
      ['Adjusted EBITDA, company (₹ cr)', n1(Q.ebitdaAdjQ1FY26), n1(Q.ebitdaAdj), yoy(Q.ebitdaAdj, Q.ebitdaAdjQ1FY26)],
      ['EBITDA, Screener basis (₹ cr)', n0(Q.ebitdaScreenerQ1FY26), n0(Q.ebitdaScreener), yoy(Q.ebitdaScreener, Q.ebitdaScreenerQ1FY26)],
      ['Other income (₹ cr; ₹35 cr "operational" hedging)', '30', n0(Q.otherIncome), yoy(Q.otherIncome, 30)],
      { hl: true, cells: ['**Net profit (₹ cr)**', `**${n1(Q.patQ1FY26)}**`, `**${n1(Q.pat)}**`, `**${yoy(Q.pat, Q.patQ1FY26)}**`] },
    ], source: 'Q1FY27 presentation slide 9 (27-Jul-2026); Q1FY27 call (28-Jul-2026); Screener.in' } },
    { bullets: [
      `**In line on EBITDA, helped by other income on profit.** ${rup(Q.street)}`,
      '**Copper did the growing.** RMIL added ₹376 cr of revenue and ~₹22 cr of EBITDA at ~50% utilisation; without it revenue grew ~6%.',
      '**Lead volumes fell** 5% YoY and 10% QoQ: Gulf scrap (15-20% of imports) "hardly" arrived, and the new Mundra and Phagi lines ran at ~45-50%. Management expects Q2 to be affected too.',
      '**The shortage raised margins:** lead EBITDA ₹24.2/kg, aluminium ₹25.2/kg (price gains), plastics ₹10.2/kg.',
      '**Working capital** rose to ~95 days (copper inventory, material in transit); net debt ~₹150 cr.',
    ] },
    { exhibit: { type: 'table', title: 'What management said (May-2026 to Sep-2026)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Vision 2030', rup(G.vision)], ['Volumes', rup(G.volumes)], ['Margins (EBITDA per kg)', rup(G.margins)], ['Capex', rup(G.capex)], ['Copper', rup(G.copper)], ['Balance sheet', rup(G.balanceSheet)], ['Profit', rup(G.pat)],
    ], source: 'Q4FY26 call (8-May-2026); Q1FY27 call (28-Jul-2026); Q1FY27 presentation' } },
    { callout: '**Why it matters:** management\'s targets (20-25% volume growth, 25-30% PAT growth) have been missed for two years running on lead volumes, while the spread has done better than guided. Our FY27E (PAT +{{F.patGrowth.0|n1}}%) is close to Q1 × 4; FY28-29E assume volumes recover but not to the target.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit; watch the hedging gains in other income and the working capital',
  blocks: [
    { bullets: [
      `**Hedging gains sit in other income.** Gravita hedges metal back to back; gains on commodity forwards are booked in other income (FY25 ₹76 cr, FY26 ₹15 cr, Q1FY27 ~₹35 cr) and the matching losses in operating costs. The company's "adjusted EBITDA" adds them back, so its FY25 EBITDA was ₹404 cr against ₹328 cr on Screener's basis. Profit is not affected; EBITDA margins and EV/EBITDA comparisons are. We model both (hedging gains ₹${BL.hedgeInOI.join(' / ')} cr in other income).`,
      `**Treasury income is shrinking.** FY26 other income of ₹${n0(oiCheck.fy26)} cr (Screener) included ₹57 cr of interest and mutual-fund gains on the QIP money; that cash went into RMIL and working capital. We assume ₹${BL.treasuryInc.join(' / ')} cr.`,
      `**Cash conversion is weak because of working capital.** Cash from operations was ${Math.round(A.cfoToPat[b - 1])}% of profit in FY25 and ${Math.round(A.cfoToPat[b])}% in FY26 (₹${n0(A.cfo[b])} cr); free cash flow was ₹${n0(A.fcf[b - 1])} cr and ₹${n0(A.fcf[b])} cr. Over FY22-26 cumulative free cash flow was ~₹105 cr against ~₹1,280 cr of profit.`,
      '**No exceptional items** in the audited FY26 P&L (Screener tags ₹25 cr of other income as exceptional; we treat FY26 as clean). One subsidiary reports under hyperinflation accounting (Ind AS 29), with small effects.',
      '**Customer concentration:** two customers bought ₹1,657 cr (39%) of FY26 revenue.',
    ] },
    { callout: '**Accounting flag: GREEN.** Walker Chandiok (Grant Thornton network) gave an unmodified opinion; the key audit matter is revenue recognition. The issues are economic: a working-capital-heavy model that turns little profit into free cash while it grows, and an "adjusted EBITDA" that mixes in hedging gains.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The founder, Rajat Agrawal, holds 32.4% directly and 23.5% through the Agrawal Family Private Trust (55.9% in all, Jun-2026). Foreign portfolio investors own ${OH.categories.fii}%, Indian institutions ${OH.categories.dii}% and the public ${OH.categories.public}% across ~1.58 lakh shareholders. ${rup(OH.trend)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders we can name', head: ['Holder', 'Stake'], wide: [0], rows: OH.named.map(([h, p]) => [h, p != null ? p + '%' : 'n.d.']), source: rup(OH.namedNote) } },
  { callout: '**Our read:** a founder-controlled company with a thin institutional base for its size (Indian mutual funds ~3%). The founder has sold ~17 points in three years (to institutions, "for some liquidity", Q4FY26 call), including 25 lakh shares in FY26. Legal and disclosed; but steady promoter selling and low domestic-fund ownership mean the stock can swing on flows.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder-led with a professional CEO and CFO; pay is high for the size',
  blocks: [
    { p: rup(`${C.management.cmd} ${C.management.ceo} ${C.management.board} ${C.management.esop}`) },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Walker Chandiok; unmodified opinion; KAM revenue recognition', 'No accounting red flags'],
      ['Board', 'Moderate', '50% independent; founder is chairman and MD', 'Typical promoter-led board'],
      ['Capital allocation', 'Good, watch', 'QIP used as stated (₹530 cr debt, ₹250 cr working capital); RMIL bought at ~7x EBITDA; 25% ROIC / 3-year payback rule', 'Copper must prove the rule'],
      ['Pay', 'Watch', 'CMD ₹6.93 cr (277x median employee), CEO ₹4.76 cr incl. ₹3.75 cr incentive (FY26)', 'High for ₹378 cr of profit'],
      ['Promoter conduct', 'Watch', 'Promoter stake 73% → 55.9% since 2023', 'Steady supply of stock'],
      ['Disclosure', 'Good', 'Quarterly volumes and EBITDA per tonne by segment; candid calls', 'Easy to track'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, remuneration annexure, auditors\' report, QIP utilisation)' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n0}} / ₹{{F.eps.1|n0}} / ₹{{F.eps.2|n0}}, ~20% below the street for FY28E',
  blocks: [
    { p: `We build revenue and EBITDA from volumes, revenue per kg and EBITDA per tonne (segment chapters): lead ${BL.leadT.map(t => n0(t / 1000)).join(' / ')} kt at ₹${BL.leadEpt.map(n0).join(' / ')}/t; copper ${BL.cuT.map(t => n1(t / 1000)).join(' / ')} kt at ₹${BL.cuEpt.map(n0).join(' / ')}/t; aluminium ${BL.alT.map(t => n0(t / 1000)).join(' / ')} kt; plastics ${BL.plT.map(t => n0(t / 1000)).join(' / ')} kt. Company-basis EBITDA ₹${bld.map(r => n0(r.adj)).join(' / ')} cr; less hedging gains booked in other income (₹${BL.hedgeInOI.join(' / ')} cr) = Screener-basis EBITDA ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr. Capex ₹${AS.capex.join(' / ')} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block; interest ₹${AS.interest.join(' / ')} cr; other income ₹${AS.otherIncome.join(' / ')} cr; tax ${AS.taxRate.join(' / ')}%; payout ${AS.payout[0]}%. Shares 7.37 cr (no issue after the Dec-2024 QIP).` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (Screener basis)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (incl. hedging gains)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'Revenue FY27E', 'Revenue FY28E', 'EBITDA FY28E (company basis)', 'EPS FY27E (₹)', 'EPS FY28E (₹)', 'EPS FY29E (₹)'], rows: [
      ['Emkay (28-Jul-2026)', n0(emk.revenue.FY27E), n0(emk.revenue.FY28E), n0(emk.ebitda.FY28E), n1(emk.eps.FY27E), n1(emk.eps.FY28E), n1(emk.eps.FY29E)],
      ['Motilal Oswal (28-Jul-2026)', n0(mosl.revenue.FY27E), n0(mosl.revenue.FY28E), n0(mosl.ebitda.FY28E), n1(mosl.eps.FY27E), n1(mosl.eps.FY28E), 'n.d.'],
      { hl: true, cells: ['**GAM Research**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', `**${n0(bld[1].adj)}**`, '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**'] },
    ], source: 'Emkay result note (28-Jul-2026, ₹ mn converted); Motilal Oswal result note (28-Jul-2026); GAM Research' } },
    { callout: `**Where we differ:** FY27E is close to the street (Q1 × 4 is ~₹58 of EPS). For FY28E our company-basis EBITDA (₹${n0(bld[1].adj)} cr) is ~${Math.round((1 - bld[1].adj / emk.ebitda.FY28E) * 100)}% below Emkay's and ~${Math.round((1 - bld[1].adj / mosl.ebitda.FY28E) * 100)}% below Motilal Oswal's: lead volumes of ${n0(BL.leadT[1] / 1000)} kt vs Emkay's 265 kt (we extrapolate the last 15 months, not the target), a lead spread of ₹${n0(BL.leadEpt[1])}/t vs ₹22,500, and lower aluminium margins (Emkay assumes ₹44/kg). We also carry less treasury income and more interest as the QIP cash is spent. If lead volumes grew at management's 22.5% a year midpoint from FY26 (~${n0(185560 * 1.225 ** 2 / 1000)} kt in FY28E) at our spread, FY28E EPS would be ~₹${n0(F.eps[1] + (185560 * 1.225 ** 2 - BL.leadT[1]) * BL.leadEpt[1] / 1e7 * (1 - AS.taxRate[1] / 100) / X.shares)}.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
