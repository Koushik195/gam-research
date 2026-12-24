// Aequs report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./AEQUS.ctx');
const { C, D, F, A, AS, AJ, n0, n1, pc1, b, FY26, Q1, BS, J, G, W, sa, sq } = X;
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q4 = sq('Q4FY26'), q1y = sq('Q1FY26'), q1 = sq('Q1FY27');
const GV = C.governance, gv = t => GV.find(x => x.topic.startsWith(t));
const cagr = (a, z, n) => ((z / a) ** (1 / n) - 1) * 100;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%, net loss ₹${n0(-Q1.pat)} cr; guidance kept at +${G.revenueGrowth[0]}-${G.revenueGrowth[1]}% revenue and 2x operational EBITDA`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue', n0(q1y.rev), n0(q4.rev), n0(q1.rev), yoy(q1.rev, q1y.rev)],
      ['Aerospace revenue', n0(q1y.aeroRev), n0(q4.aeroRev), n0(q1.aeroRev), yoy(q1.aeroRev, q1y.aeroRev)],
      ['Consumer revenue', n0(q1y.consRev), n0(q4.consRev), n0(q1.consRev), yoy(q1.consRev, q1y.consRev)],
      ['Aerospace segment EBITDA', n0(q1y.aeroE), n0(q4.aeroE), n0(q1.aeroE), yoy(q1.aeroE, q1y.aeroE)],
      ['Consumer segment EBITDA', n0(q1y.consE), n0(q4.consE), n0(q1.consE), '—'],
      ['Operational EBITDA (ex other income)', n0(q1y.opE), n0(q4.opE), n0(q1.opE), yoy(q1.opE, q1y.opE)],
      { hl: true, cells: ['**Net profit**', `**${n0(q1y.pat)}**`, `**${n0(q4.pat)}**`, `**${n0(q1.pat)}**`, '**—**'] },
      ['Order book (US$ mn)', '—', n0(q4.orderBookUsd), n0(q1.orderBookUsd), `+${Math.round((q1.orderBookUsd / q4.orderBookUsd - 1) * 100)}% q/q`],
    ], source: 'Q1FY27 presentation and results (29-Jul-2026); Q4FY26 presentation' } },
    { bullets: [
      `**Revenue:** FY27 +${G.revenueGrowth[0]}-${G.revenueGrowth[1]}% (aerospace +${G.aeroGrowth[0]}-${G.aeroGrowth[1]}%, consumer +${G.consGrowth[0]}-${G.consGrowth[1]}%).`,
      `**Profit:** operational EBITDA about ${G.opEbitdaMultiple}x FY26; consumer EBITDA breakeven in ${G.consBreakevenQtr}; group profit before tax breakeven in ${G.patBreakeven}; consumer profit breakeven in ${G.consPatBreakeven}.`,
      `**Consumer utilisation:** ${Q1.consUtil}% in Q1FY27, guided to ${G.consUtilQ4FY27[0]}-${G.consUtilQ4FY27[1]}% by Q4FY27.`,
      `**Capex and funding:** ₹${n0(G.capexFY27)} cr in FY27 (₹${G.capexSplit.cons} cr consumer, ₹${G.capexSplit.aero} cr aerospace); ~${G.nwcDays} days of net working capital; ${G.equityRaise}.`,
      `**Vision 2031 (Investor Day, 18-Jun-2026):** revenue ${C.vision2031.revenueMultipleOfFY26[0]}-${C.vision2031.revenueMultipleOfFY26[1]}x FY26, EBITDA margin ${C.vision2031.ebitdaMarginPct[0]}-${C.vision2031.ebitdaMarginPct[1]}%, ROCE ${C.vision2031.roce}%, capex US$${C.vision2031.capexUsdMn[0]}-${C.vision2031.capexUsdMn[1]} mn over FY27-31.`,
    ] },
    { callout: `**Why it matters:** the guide needs ₹${n0(FY26.opEbitda * 2 - Q1.opEbitda)} cr of operational EBITDA in Q2-Q4 after ₹${n0(Q1.opEbitda)} cr in Q1, which requires the consumer loss to shrink from ₹${n0(-Q1.consE)} cr a quarter to near zero by Q4. We model EBITDA of ₹{{F.ebitda.0|num}} cr for FY27E, below the guide.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: exchange gains inside company EBITDA, tax paid on losses, 450 days of inventory',
  blocks: [
    { bullets: [
      `**No profit history.** Net loss in every year FY23-FY26 (₹${n0(-A.pat[0])} / ${n0(-A.pat[1])} / ${n0(-A.pat[2])} / ${n0(-A.pat[3])} cr) and in Q1FY27 (₹${n0(-Q1.pat)} cr).`,
      `**Company EBITDA includes other income.** ${gv('Exchange').wording} We value on EBITDA before other income (₹${n0(A.ebitda[b])} cr in FY26).`,
      `**Tax on a loss.** ${gv('Tax').wording} The engine books no tax on a loss, so our FY27E net loss is understated by roughly ₹40-55 cr (about ₹0.7 a share); this does not change the EV-based target.`,
      `**Inventory.** ${A.inventoryDays[b]} inventory days at Mar-26 (Screener), as raw material is ${C.fy26.importedRmPct}% imported and aerospace parts move slowly through qualification; operating cash flow was negative in FY24, FY26 and Q1FY27 (₹${n0(Q1.ocf)} cr).`,
      `**Revenue recognition** is the auditor's key audit matter (timing of revenue at the period end, "particularly in light of pressures to achieve performance targets"), a standard KAM for a contract manufacturer.`,
      '**Perimeter:** Screener\'s FY22 column is standalone; we start the history at FY23 and use "Profit for EPS" (after minorities) for FY23-24 (AEQUS.patch.js).',
    ] },
    { callout: `**Accounting flag: AMBER** (matches the cover). Unmodified FY26 opinion from ${C.auditor.name}. AMBER because company EBITDA leans on exchange gains, tax leaks on consolidated losses, and cash conversion is poor; nothing we read suggests misreporting.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The founders control Aequs: promoters held ${OH.categories.promoters}% in Jun-2026 (Aequs Manufacturing Investments ${C.holdersMar26[0].pct}% and the Melligeri Private Family Foundation ${C.holdersMar26[1].pct}% at Mar-26). Amansa Holdings held ${C.holdersMar26[2].pct}%. Foreign portfolio investors held ${OH.categories.fii}%, domestic institutions ${OH.categories.dii}%, the public ${OH.categories.public}%. ${OH.trend} An ESOP trust holds about ${C.shares.esopTrustCr} cr shares.` },
  ...base.blocks,
  { callout: `**Our read:** the promoter is buying, not selling: ₹${n0(W.amountCr)} cr of warrants at ₹${W.pricePerWarrant} (${Math.round((1 - W.pricePerWarrant / X.price) * 100)}% below the 30-Sep close, priced under the SEBI formula on past prices). That is a vote of confidence and it funds capex; it also dilutes other holders by ~${n1(X.wCr / (X.shares + X.wCr) * 100)}% at a price below the market. We leave the warrants out of the base share count (not yet approved on 30-Sep) and show the effect in the valuation sensitivities.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Founder-led with a clean audit, but a CFO exit seven months after the IPO and a below-market promoter issue',
  blocks: [
    { p: 'Aravind Melligeri (founder, Chairman and CEO) and Rajeev Kaul (co-founder, Managing Director) run the company. CFO Dinesh Iyer stepped down at the end of June 2026; Harish Bang (VP Finance) leads finance in the interim. Auditor: B S R & Co. LLP, Bengaluru.' },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Verdict', 'Evidence', 'So what'], wide: [2], rows: [
      ['Ownership and control', 'Moderate', `Promoters ${OH.categories.promoters}%, adding through warrants`, 'Aligned founders; minority holders depend on their decisions'],
      ['Related-party capital', 'Moderate', `${gv('Promoter preferential').wording}`, gv('Promoter preferential').ourView],
      ['Management continuity', 'Weak', `"${gv('CFO').wording}" (Q1FY27 call)`, gv('CFO').ourView],
      ['Audit and accounts', 'Good', `${C.auditor.opinion}; KAM: ${C.auditor.kam}`, 'Clean opinion'],
      ['Credit standing', 'Moderate', C.rating.rating + ' (8-Jul-2026)', 'Investment grade but low; small rated facility'],
      ['Group structure', 'Moderate', C.rating.amalgamation, 'Simpler structure; may cut tax leakage'],
    ], source: 'AR FY26; Q1FY27 call transcript (filed 4-Aug-2026); CARE (8-Jul-2026); inc42 (26-Sep-2026)' } },
    { callout: '**Governance flag: AMBER** (matches the cover). No regulatory action or allegation of wrongdoing was found in the sources read. AMBER because the finance chief left soon after the IPO and the promoter is being issued shares below the market price.' },
  ],
};

const fy29c = (F.ebitda[2] + F.otherIncome[2]);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: first profit in FY28E, EPS ₹{{F.eps.1|n2}}; EBITDA well below Nuvama\'s',
  blocks: [
    { p: `Revenue follows the segment build: {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin (ex other income) {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}. Capex ₹${AS.capex.join(' / ')} cr; depreciation at ${AJ.depRateOnGrossBlock}% of gross block; finance cost ₹${AS.interest.join(' / ')} cr; tax ${AS.taxRate.join('% / ')}% (see earnings quality); no dividend. Net profit ₹{{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (ex other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Cash from operations', ref: 'fin.cfo' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the brokers: growth to FY29-30E', head: ['', 'Revenue CAGR', 'EBITDA CAGR', 'Date'], rows: [
      ['**GAM** (FY26-29E)', `**${n1(cagr(FY26.revenue, F.sales[2], 3))}%**`, `**${n1(cagr(FY26.coEbitda, fy29c, 3))}%** (incl. other income, company basis)`, '30-Sep-2026'],
      ['Nuvama (FY26-29E)', '42%', '84%', '7-Jul-2026'],
      ['JM Financial (FY26-30E)', '32%', '46%', '19-Mar-2026'],
    ], source: 'Business Today and Trade Brains (Nuvama, 7-Jul-2026); JM Financial initiation (19-Mar-2026); GAM estimates. No dated consensus EBITDA found.' } },
    { callout: `Nuvama's 84% EBITDA CAGR implies ~₹${n0(FY26.coEbitda * 1.84 ** 3)} cr of FY29E company EBITDA; ours is ~₹${n0(fy29c)} cr including other income. The gap is almost all consumer: we assume an ${AJ.segments.find(s => s.key === 'cons').marginPct[2]}% consumer margin in FY29E against management's 18-20% steady state.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
