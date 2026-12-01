// Hindustan Copper report, part 4: Q1FY27 and momentum, earnings quality, ownership, governance, forecasts vs street.
const X = require('./HINDCOPPER.ctx');
const { C, D, F, A, AS, BL, b, n0, n1, pc, pc1, ttmOI, q1OI, oiRows, AR, HD } = X;
const Q = C.q1fy27, G = C.guidance, Y = C.fy26;
const yoy = (a, p) => pc1((a / p - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: the best first quarter ever, on a 40% higher copper price; Q2 prices were higher still',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'vs Q1FY26'], rows: [
      ['LME copper (US$/t, quarter average)', '9,515', '12,831', n0(Q.lmeUsd), yoy(Q.lmeUsd, 9515)],
      ['Revenue from operations (₹ cr)', n0(Q.revenueQ1fy26), n0(Q.revenueQ4fy26), n1(Q.revenue), yoy(Q.revenue, Q.revenueQ1fy26)],
      ['EBITDA before other income (₹ cr, Screener)', n0(Q.ebitdaQ1fy26), n0(Q.ebitdaQ4fy26), n0(Q.ebitda), yoy(Q.ebitda, Q.ebitdaQ1fy26)],
      ['EBITDA margin', '41%', '54%', '54%', '+13 pts'],
      { hl: true, cells: ['**Net profit (₹ cr)**', `**${n0(Q.patQ1fy26)}**`, `**${n0(Q.patQ4fy26)}**`, `**${n0(Q.pat)}**`, `**${yoy(Q.pat, Q.patQ1fy26)}**`] },
      ['Ore mined (Mt)', '', '', n1(Q.oreMt), ''],
    ], source: 'Screener.in; PSUWatch (10-Aug-2026); Anand Rathi (17-Aug-2026); World Bank Pink Sheet' } },
    { bullets: [
      `**Price did most of the work.** Anand Rathi attributes the beat to a ~39.5% higher blended copper price, a ~10.6% weaker rupee, lower TC/RCs and better volume and grade (Malanjkhand ${Q.grades.MCP}%, Khetri ${Q.grades.KCC}%, Jharkhand ${Q.grades.ICC}%). HCL does not disclose MIC by quarter; on Anand Rathi's ${n0(Q.micEstT)} t estimate volume was up ~39%.`,
      '**Sequentially lower:** revenue −19% and EBITDA −19% vs Q4FY26, the strongest quarter, which always carries the March production push (management: "third and fourth quarters are very good").',
      '**Since then:** LME averaged $13,543 in July and $14,326 in August and set a record $14,875 on 10-Sep; the 3-month price was ~$14,416 on 30-Sep. Q2FY27 should therefore be strong on price, against a monsoon quarter for volume.',
      `**New CMD:** Anupam Misra (ex-Director Marketing, FACT) took over on 1-Jul-2026. The ₹7,189 cr plan and ~32,000 t FY27 MIC guidance were restated in August.`,
    ] },
    { callout: `**Why it matters:** Q1FY27 annualised is ~₹${n0(Q.ebitda * 4)} cr of EBITDA at $13,349. Our FY27E EBITDA of ₹{{F.ebitda.0|num}} cr assumes a strong Q2 and an LME of ~$12,500 in H2; our FY28E of ₹{{F.ebitda.1|num}} cr assumes $${n0(BL.lmeUsd[1])}. If the LME stays at ~$14,400, FY28E EBITDA would be roughly ₹${n0(X.F.ebitda[1] + (14416 - BL.lmeUsd[1]) * BL.micT[1] * BL.usdInr[1] * (1 - BL.royaltyPct[1] / 100) / 1e7)} cr even before any bonus from negative TC/RCs.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: simple accounts; watch provisional pricing and inventory valued at cost',
  blocks: [
    { bullets: [
      `**Cash conversion improved.** Operating cash flow ₹${n0(A.cfo[b - 1])} cr (FY25) and ₹${n0(A.cfo[b])} cr (FY26) against net profit of ₹${n0(A.pat[b - 1])} cr and ₹${n0(A.pat[b])} cr; customers pay by LC or in advance and receivables were ₹133 cr at Mar-26.`,
      '**Provisional pricing.** Concentrate is invoiced provisionally and settled on later LME prices; in a rising market this adds to revenue (exports included "differential/settlement" debits, AR FY26 note 10). When prices fall, the same mechanism reverses.',
      '**Inventory.** ₹527 cr of ore and concentrate in process is carried at cost (AR FY26 note 35); it rose from ₹461 cr to ₹527 cr in FY26, so ₹66 cr of cost went into stock rather than the P&L.',
      `**Other income** was ₹${n0(Y.otherIncome)} cr in FY26 before the ₹95.75 cr exceptional provision: ₹17 cr of deposit interest, ₹24 cr of provisions written back, ₹7 cr other interest, ₹20 cr other. We forecast ₹${oiRows.map(r => n0(r.total)).join(' / ₹')} cr for FY27-29E (6.5% on opening net cash plus ₹25 cr), against ₹${n0(q1OI)} cr in Q1FY27; the trailing four quarters (₹${n0(ttmOI)} cr on Screener) include the exceptional charge.`,
      '**Contingencies.** A ₹246.5 cr terminal-tax demand from Malanjkhand municipal council is under the Government\'s dispute-resolution mechanism (AMRCD); an arbitration with former contractor IVRCL is pending (AR FY26 note 42).',
    ] },
    { callout: '**Accounting flag: GREEN.** Unqualified accounts, a single product, cash customers and a clearly disclosed one-off. The risk in HCL\'s earnings is the copper price, not the accounting.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the President of India (Government) owned ${OH.categories.promoters}%, foreign portfolio investors ${OH.categories.fii}%, domestic institutions ${OH.categories.dii}% and individuals and others ${OH.categories.public}%, across ~${n0(OH.shareholders)} shareholders (3.6 lakh in Dec-2023). Nothing is pledged. ${OH.trend}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding by category (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['President of India (Government, promoter)', `${OH.categories.promoters.toFixed(2)}%`], ['Foreign portfolio investors', `${OH.categories.fii.toFixed(2)}%`], ['Domestic institutions (funds, insurers, banks)', `${OH.categories.dii.toFixed(2)}%`],
    ['Individuals and others', `${OH.categories.public.toFixed(2)}%`], ['Memo: after the Aug-2026 OFS (if fully sold)', 'Government ~60.14%'],
  ], source: `${OH.src}. Named holders above 1% are not in our sources (see gaps).` } },
  { callout: '**Our read:** the register has become a retail stock (13 lakh holders) while domestic institutions sold out. The Government has room to sell more (it must keep 51%) and sold at a 10% discount in August; a QIP of up to ~10% was on the 23-Sep AGM agenda. Both add supply after a strong run.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a Government company with too few independent directors and a weak delivery record',
  blocks: [
    { p: `Management: ${C.management.map(([n, r]) => `${n}, ${r}`).join('; ')}. ${C.governance.text}` },
    { verdicts: D.governance.score.map(([a, v, e]) => [a, v, e, { 'Board independence': 'Minority shareholders have no independent voice on a ₹7,189 cr plan and a QIP.', 'Government control': 'The owner sets strategy and sells shares when the price is high.', 'Execution record': 'Discount the plan until the winders are ordered and capex rises.', 'Disclosure': 'Hard to track volume and price each quarter.', 'Accounting': 'No red flags.' }[a] || '']),
      head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: D.governance.src },
  ],
};

const gap = (g, s) => Math.round((g / s - 1) * 100);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, well below the one up-to-date broker',
  blocks: [
    { p: `Revenue and EBITDA come from the business-line build: copper sold ${BL.micT.map(n0).join(' / ')} t at LME $${BL.lmeUsd.map(n0).join(' / ')}, USD/INR ${BL.usdInr.join(' / ')} and ${BL.realPctLme.join(' / ')}% of LME; royalty ${BL.royaltyPct[0]}% of MIC revenue; cash cost ₹${BL.cashCostRsT.map(v => n1(v / 1e5)).join(' / ')} lakh a tonne; other operating revenue ₹${BL.otherRev[0]} cr. The build is checked against the engine in our files. Capex ₹${AS.capex.map(n0).join(' / ₹')} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block; other income 6.5% on opening net cash plus ₹25 cr; tax ${AS.taxRate[0]}%; payout ${AS.payout[0]}%. No QIP and no Rakha volume are included.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'Anand Rathi', 'GAM FY28E', 'Anand Rathi', 'HDFC Sec. (Nov-25)'], rows: [
      ['MIC sold (t)', n0(BL.micT[0]), n0(AR.micT.FY27E), n0(BL.micT[1]), n0(AR.micT.FY28E), 'n.d.'],
      ['LME (US$/t)', n0(BL.lmeUsd[0]), n0(AR.lme.FY27E), n0(BL.lmeUsd[1]), n0(AR.lme.FY28E), 'n.d.'],
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(AR.sales.FY27E), '{{F.sales.1|num}}', n0(AR.sales.FY28E), 'n.d.'],
      { hl: true, cells: ['**EBITDA (₹ cr)**', '**{{F.ebitda.0|num}}**', n0(AR.ebitda.FY27E), '**{{F.ebitda.1|num}}**', n0(AR.ebitda.FY28E), n0(HD.ebitda.FY28E)] },
      ['GAM EBITDA vs broker', '', pc(gap(F.ebitda[0], AR.ebitda.FY27E)), '', pc(gap(F.ebitda[1], AR.ebitda.FY28E)), pc(gap(F.ebitda[1], HD.ebitda.FY28E))],
      ['EPS (₹)', '{{F.eps.0|n1}}', n1(AR.eps.FY27E), '{{F.eps.1|n1}}', n1(AR.eps.FY28E), n1(HD.eps.FY28E)],
    ], source: 'Anand Rathi (17-Aug-2026); HDFC Securities (26-Nov-2025, stale). SBI Securities and BP Wealth estimates are not in our sources.' } },
    { callout: `Our FY28E EBITDA is ${pc(Math.abs(gap(F.ebitda[1], AR.ebitda.FY28E)))} below Anand Rathi's. Most of the gap is volume (we model ${n0(BL.micT[1])} t, it models ${n0(AR.micT.FY28E)} t, well above management's FY27 trajectory) and price (we use ${n0(BL.lmeUsd[1])} and a 96 rupee; it uses ${n0(AR.lme.FY28E)} and 96.8); the rest is the share of LME we assume HCL keeps as treatment charges normalise. Our EPS falls after FY27E as the LME eases and depreciation rises with the expansion; HCL's profit is not a growth story until the new mines deliver.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
