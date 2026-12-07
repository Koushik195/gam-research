// GMDC report, part 4: Q1FY27 and momentum, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./GMDCLTD.ctx');
const { C, D, F, A, AS, b, n0, n1, pc, pc1, ttmOI, oiRows, NUV, owcAdd, bld, tre0, T } = X;
const Q = C.q1fy27, G = C.guidance, Y = C.fy26, OI = Y.otherIncome, QS = X.SG.quarterly;
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q1Net26 = QS[4].sales;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: volume +22%, revenue +39% net of cess, margin down; the big price rises came after',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Lignite sold (MT)', Q.ligniteMtQ1fy26.toFixed(2), Q.ligniteMt.toFixed(2), yoy(Q.ligniteMt, Q.ligniteMtQ1fy26)],
      ['Revenue as reported', n0(QS[4].grossSales), n0(Q.revenue), yoy(Q.revenue, QS[4].grossSales)],
      ['Revenue net of GST cess', n0(q1Net26), n0(Q.revenue), yoy(Q.revenue, q1Net26)],
      ['Mining segment revenue (Q1FY26 incl. ₹79 cr cess)', n0(Q.miningRevenueQ1fy26), n0(Q.miningRevenue), yoy(Q.miningRevenue, Q.miningRevenueQ1fy26)],
      ['Mining segment result', n0(Q.miningResultQ1fy26), n0(Q.miningResult), yoy(Q.miningResult, Q.miningResultQ1fy26)],
      ['Power segment result', 'n.a.', n0(Q.powerResult), `Q4FY26: ${n0(Q.powerResultQ4fy26)}`],
      ['Unallocated corporate cost', n0(Q.unallocableQ1fy26), n0(Q.unallocable), yoy(Q.unallocable, Q.unallocableQ1fy26)],
      { hl: true, cells: ['**EBITDA**', `**${n0(QS[4].ebitda)}**`, `**${n0(Q.ebitda)}**`, yoy(Q.ebitda, QS[4].ebitda)] },
      ['EBITDA margin on net revenue', QS[4].margin + '%', n1(Q.ebitdaMargin) + '%', `${Math.round((Q.ebitdaMargin - QS[4].margin) * 100)} bps`],
      ['Net profit', n0(Q.patQ1fy26), n0(Q.pat), yoy(Q.pat, Q.patQ1fy26)],
    ], source: 'Results of 31-Jul-2026 as reported by Cofacto, MarketsMojo and Angel One; volumes from CARE and press; Screener.in; cess from the filing as reported' } },
    { p: `Read the quarter in two halves. Volume and price both rose, so revenue net of cess grew ${yoy(Q.revenue, q1Net26)}. But overburden and loading cost rose ${n1(Q.overburdenCostYoY)}% and royalty ${n1(Q.royaltyYoY)}%, corporate cost rose to ₹${n0(Q.unallocable)} cr, and EBITDA grew only ${yoy(Q.ebitda, QS[4].ebitda)}; depreciation and interest rose with the revamped power plant and profit was flat. ${Q.note}` },
    { exhibit: { type: 'table', title: 'What was known about FY27 on 30-Sep-2026', head: ['Topic', 'Fact', 'Source'], wide: [1], rows: [
      ['Volume', `Despatch target ${G.fy27DespatchMt} MT (FY26: 7.88 MT against a target of 8.14 MT); Q1 ${Q.ligniteMt} MT`, 'AR FY26; CARE'],
      ['Price', 'Average lignite prices 50-60% above 31-Mar-2026 by 17-Sep-2026; CARE expects FY27 realisation +30-40%', 'CARE, 28-Sep-2026'],
      ['Cost', 'Diesel-linked overburden cost rose faster than prices in Q1; price rises quickened in Q2 to recover it', 'CARE'],
      ['Power', `Akrimota PLF ~${Q.thermalPlf}% in Q1FY27 (nil a year earlier); the segment loss should shrink in FY27`, 'CARE'],
      ['Capex and debt', G.capex.split(';')[0] + '; CARE expects gearing below 0.2x and net debt below 0.75x operating profit in FY29', 'CARE'],
      ['Management', 'New Managing Director from 28-Sep-2026; no earnings call or presentation since May-2025', 'DeshGujarat; Screener documents'],
    ], source: 'As cited. GMDC gives no formal earnings guidance.' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash up front, but 39% of FY26 profit was a one-off tax credit and over half of the rest came from other income',
  blocks: [
    { exhibit: { type: 'table', title: 'What to adjust in the reported numbers', head: ['Item', 'FY26 (₹ cr)', 'Our treatment'], wide: [2], rows: [
      ['GST input-credit gain (exceptional)', n0(Y.exceptional.total), `One-off: ₹${n0(Y.exceptional.afterTax)} cr after tax, 39% of reported profit. EPS before it ₹${Y.pat.epsBeforeExceptional} vs ₹${Y.pat.eps} reported. Our own-P/E history uses EPS before exceptional items`],
      ['GST compensation cess inside revenue', n0(Y.cess), 'A pass-through until 21-Sep-2025; Screener\'s annual revenue is net of it, its quarterly revenue is not. We use net revenue throughout'],
      ['Other income', n0(OI.total), `${Math.round(OI.total / (A.pbt[b] - Y.exceptional.total) * 100)}% of profit before tax and exceptional items: deposit interest ₹${n0(OI.depositInterest)} cr, escrow interest ₹${n0(OI.escrowInterest)} cr (cash GMDC cannot touch), tax-refund interest ₹${n0(OI.incomeTaxInterest)} cr, write-backs ₹${n0(OI.writeBacks)} cr. We repeat only part of the last two`],
      ['Mine-closure charges', n0(Y.costs.mineClosure), `₹${n0(Y.costs.mineClosureFy25)} cr in FY25; the jump is Rajpardi's final closure. Recurring level ~₹50-100 cr, inside our EBITDA per tonne`],
      ['Earlier-year tax reversals', '50', 'FY26 tax rate 24% (25% in FY25) is flattered; we use 25.5%'],
    ], source: 'AR FY26 notes 2.28-2.36; Screener.in' } },
    { exhibit: { type: 'table', title: 'Other income, built (₹ crore)', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Opening net treasury (engine basis)', '', '', ...oiRows.map(r => n0(r.open))],
      [`Treasury income at ${AS.treasuryYield[0]}% (FY25-26: deposit interest and dividends)`, n0(OI.fy25Detail.depositInterest + 12.3), n0(OI.depositInterest + OI.dividends), ...oiRows.map(r => n0(r.tInt))],
      ['Escrow interest, tax-refund interest, write-backs and other', n0(OI.fy25 - OI.fy25Detail.depositInterest - 12.3), n0(OI.total - OI.depositInterest - OI.dividends), ...oiRows.map(r => n0(r.nonT))],
      { hl: true, cells: ['**Other income before exceptional items**', `**${n0(OI.fy25)}**`, `**${n0(OI.total)}**`, ...oiRows.map(r => `**${n0(r.total)}**`)] },
    ], source: `AR FY26 note 2.29; GAM estimates. Year to Jun-2026: ₹${n0(ttmOI)} cr; Q1FY27: ₹${n0(Q.otherIncome)} cr (₹${n0(Q.otherIncome * 4)} cr annualised). FY27E is below FY26 because we do not repeat ₹65 cr of write-backs and half the tax-refund interest; later years fall as cash is spent on capex.` } },
    { callout: '**Accounting flag: AMBER.** Nothing suggests the accounts are wrong: customers pay in advance, cash conversion is good, and the auditors\' key matters (stripping cost, mine-closure provisions) are the right ones. The flag is for presentation and dependence: reported FY26 EPS overstates the run-rate by two-thirds, reported revenue changed definition in September 2025, and ₹1,599 cr of the cash sits with one state-owned finance company.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Government of Gujarat owns ${OH.categories.promoters.toFixed(2)}% (Jun-2026), unchanged for years. Foreign portfolio investors own ${OH.categories.fii}%, domestic institutions ${OH.categories.dii}% and individuals and others ${OH.categories.public}% across ${n0(OH.shareholders)} shareholders (64,000 in 2017). No institution held 1% at March 2026; mutual funds together held ${OH.mutualFundsPct}%. Nothing is pledged.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders (31-Mar-2026, the latest named list)', head: ['Holder', 'Stake'], wide: [0], rows: OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), source: OH.src } },
  { callout: '**Our read:** this is a retail-owned stock with one controlling holder. Institutions that do fundamental work own under 5%, one broker covers it, and the shareholder count has quadrupled since 2017. That is the ownership of a theme, and themes reverse quickly. At 74% the state is one point below the 75% cap, so a stake sale is always possible; we found no report of one by 30-Sep-2026.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a state company run by officers on posting, with its cash in a state finance company',
  blocks: [
    { p: `Management: ${C.management.map(m => `${m.name}, ${m.role}`).join('; ')}.` },
    { verdicts: [
      ['Audit and accounts', 'Moderate', D.governance.audit, 'No red flags; old state-directed losses are provided for.'],
      ['Board and management', 'Weak', D.governance.board, 'A ₹8,750 cr plan needs continuity it may not get.'],
      ['Related parties', 'Watch', D.governance.related, 'Cash and tariffs are decided inside the state family.'],
      ['Capital allocation', 'Watch', `Payout 32% of reported FY26 EPS (₹${Y.dps} a share); capex plan about three times net cash; diversification into coal, rare earths, copper, cement and gasification at once`, 'Replacement lignite is sensible; the rest is unproven.'],
      ['Disclosure', 'Weak', D.governance.disclosure, 'Investors price the story on press releases.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: D.governance.src },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; EBITDA doubles in FY27E, then holds',
  blocks: [
    { p: `Revenue comes from the business-line build (lignite ${AS.build.ligniteMt.join(' / ')} MT at ₹${AS.build.ligniteReal.map(n0).join(' / ₹')} a tonne; other minerals; power; Odisha coal ${AS.build.coalMt.slice(1).join(' / ')} MT in FY28-29E), EBITDA from mining EBITDA per tonne, power, coal and corporate cost, capex of ₹${AS.capex.map(n0).join(' / ₹')} cr, depreciation at ${AS.depRateOnGrossBlock}% of gross block, other income as built in the earnings-quality chapter, tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%. One engine limit: the model grows working capital with revenue (39% of FY26 revenue, because the ₹1,167 cr mine-closure escrow sits there), adding ₹${n0(owcAdd)} cr over FY27-29E. Escrow deposits and retained interest were ~₹190 cr in FY26, so the three-year total is ~₹280 cr too high (about ₹9 a share); we leave it as a margin of safety and note it.` },
    { exhibit: { type: 'table', title: 'The build (₹ crore unless stated)', head: ['', 'FY26', ...F.years], rows: [
      ['Lignite sold (MT)', n1(AS.build.base.ligniteMt), ...bld.map(r => n1(r.mt))], ['Lignite realisation (₹/t, net of cess)', n0(AS.build.base.ligniteReal), ...bld.map(r => n0(r.real))],
      ['Lignite revenue', n0(AS.build.base.ligniteRev), ...bld.map(r => n0(r.lig))], ['Other minerals', n0(AS.build.base.mineralsRev), ...bld.map(r => n0(r.min))], ['Power', n0(AS.build.base.powerRev), ...bld.map(r => n0(r.pow))],
      ['Odisha coal', '–', ...bld.map(r => r.coal ? n0(r.coal) : '–')], ['Less inter-segment (lignite to own power plant)', `(${AS.build.base.interSeg})`, ...bld.map(r => `(${n0(r.inter)})`)],
      { hl: true, cells: ['**Revenue**', `**${n0(A.sales[b])}**`, ...F.sales.map(v => `**${n0(Math.floor(v + 0.4999))}**`)] },
      ['Mining EBITDA (lignite and minerals)', '–', ...bld.map(r => n0(r.eMin))], ['Power EBITDA', '–', ...bld.map(r => n0(r.ePow))], ['Coal EBITDA', '–', ...bld.map(r => r.eCoal ? n0(r.eCoal) : '–')], ['Corporate cost', '–', ...bld.map(r => `(${n0(-r.corp)})`)],
      { hl: true, cells: ['**EBITDA**', `**${n0(A.ebitda[b])}**`, ...F.ebitda.map(v => `**${n0(Math.floor(v + 0.4999))}**`)] },
    ], source: 'AR FY26 (FY26 split approximate); GAM estimates. The build is checked against model revenue and EBITDA in the authoring script.' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (FY26 incl. ₹523 cr exceptional)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates. FY27E EPS falls against reported FY26 (₹30.1) but rises 39% against EPS before the one-off (₹18.3).' } },
    { exhibit: { type: 'table', title: 'GAM vs the only published estimates (Nuvama, Nov-2025; not updated for the 2026 price rises)', head: ['', 'GAM FY27E', 'Nuvama FY27E', 'GAM FY28E', 'Nuvama FY28E'], rows: [
      ['Lignite volume (MT)', n1(bld[0].mt), n1(NUV.volumeMt.FY27E), n1(bld[1].mt), n1(NUV.volumeMt.FY28E)],
      ['EBITDA (₹ cr)', '{{F.ebitda.0|num}}', n0(NUV.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(NUV.ebitda.FY28E)],
      ['EPS (₹)', '{{F.eps.0|n1}}', n1(NUV.eps.FY27E), '{{F.eps.1|n1}}', n1(NUV.eps.FY28E)],
    ], source: 'Nuvama result update (17-Nov-2025); GAM Research. Nuvama assumed realisation falling to ~₹2,750 in FY27E; prices have since risen ~50-60%. Its FY26E EBITDA of ₹685 cr compares with ₹443 cr delivered.' } },
    { callout: `**Where we differ:** our FY27E EBITDA is close to Nuvama's old number for a different reason: lower volume (${n1(bld[0].mt)} vs ${n1(NUV.volumeMt.FY27E)} MT) and a much higher price. For FY28E we are ${pc((F.ebitda[1] / NUV.ebitda.FY28E - 1) * 100)}: Nuvama had power and coal ramping faster and costs lower than FY26 and Q1FY27 turned out. There is no consensus to compare with.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
