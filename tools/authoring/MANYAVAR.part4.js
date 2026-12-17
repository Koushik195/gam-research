// Vedant Fashions report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./MANYAVAR.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, OI26, FY26, Q1, BS, CF, mo, sa, sq, fcfAfterLeases } = X;
const G = C.guidance, GV = C.governance;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const [q1a, q4, q1] = [sq('Q1FY26'), sq('Q4FY26'), sq('Q1FY27')];
const m = q => n1(q.ebitda / q.revenue * 100) + '%';

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: customer sales +${n1((Q1.customerSales / Q1.customerSalesQ1FY26 - 1) * 100)}%, revenue +${n1((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%, profit +${Math.round((Q1.pat / Q1.patQ1FY26 - 1) * 100)}% with fewer wedding dates`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Customer sales (incl. GST)', n1(Q1.customerSalesQ1FY26), n0(q4.customerSales), n1(Q1.customerSales), yoy(Q1.customerSales, Q1.customerSalesQ1FY26)],
      ['Revenue', n1(Q1.revenueQ1FY26), n0(q4.revenue), n1(Q1.revenue), yoy(Q1.revenue, Q1.revenueQ1FY26)],
      ['Gross margin', Q1.grossMarginQ1FY26 + '%', '65.0%', Q1.grossMarginPct + '%', `${Math.round((Q1.grossMarginPct - Q1.grossMarginQ1FY26) * 100)} bp`],
      ['EBITDA (Screener basis)', n0(q1a.ebitda), n0(q4.ebitda), n0(q1.ebitda), yoy(q1.ebitda, q1a.ebitda)],
      ['EBITDA margin', m(q1a), m(q4), m(q1), ''],
      ['Other income', n1(Q1.otherIncomeQ1FY26), '–', n1(Q1.otherIncome), yoy(Q1.otherIncome, Q1.otherIncomeQ1FY26)],
      { hl: true, cells: ['**Net profit**', `**${n1(Q1.patQ1FY26)}**`, `**${n0(q4.pat)}**`, `**${n1(Q1.pat)}**`, `**${yoy(Q1.pat, Q1.patQ1FY26)}**`] },
      ['Same-store sales growth', Q1.sssgQ1FY26Pct + '%', q4.sssgPct + '%', Q1.sssgPct + '%', ''],
      ['Wedding dates (MOSL)', String(Q1.weddingDaysQ1FY26), String(q4.weddingDays), String(Q1.weddingDays), ''],
    ], source: 'Q1FY27 presentation (25-Jul-2026) and call (27-Jul-2026); Screener.in standalone quarterly results; MOSL 1QFY27 update (27-Jul-2026) for SSSG of Q1FY26 and wedding dates' } },
    { bullets: [
      `**Growth:** customer sales +3.4% on 24 wedding dates vs 29 and an Adhik maas month without weddings; SSSG ${Q1.sssgPct}% (half price, half volume, per MOSL). Revenue grew faster than customer sales (+7.2%); the gap reflects the timing of shipments to franchisees and returns (our reading; not explained by the company). Q1 is still ~16% below Q1FY23 customer sales (MOSL).`,
      `**Margins:** gross margin ${Q1.grossMarginPct}% vs ${Q1.grossMarginQ1FY26}% before the GST change; company EBITDA margin ${Q1.ebitdaCoMarginPct}% vs ${Q1.ebitdaCoMarginQ1FY26}% on lower staff and other costs; depreciation ₹${Q1.dep} cr (₹${Q1.depQ1FY26} cr).`,
      rs(`**Same-store sales:** ${G.sssg}`),
      rs(`**Calendar:** ${G.calendar}`),
      rs(`**Network:** ${G.network}`),
      rs(`**Costs and competition:** ${G.costs} ${G.competition}`),
    ] },
    { callout: '**Why it matters:** a quarter with fewer wedding dates still grew, margins held despite GST, and management is talking about high-single-digit SSSG for the rest of FY27. But Q2 is the off-season (with a late Navratri) and most of the improvement is promised for Q4FY27-Q1FY28, when the calendar is strongest. One good quarter after three flat years is a start, not proof.' },
  ],
};

const recDays = BS.receivables / FY26.revenue * 365, treShare = OI26.treasury / FY26.pbt * 100;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: clean audit and strong cash, but revenue is booked on shipment to franchisees and receivables are ${Math.round(recDays)} days`,
  blocks: [
    { bullets: [
      `**Revenue is recognised when goods reach the franchisee, not the customer.** Franchisees can return unsold goods, so Vedant estimates returns and holds a refund liability (₹${n1(BS.refundLiabilities)} cr at Mar-26, ₹${n1(BS.refundLiabilitiesMar25)} cr a year earlier) and a right-of-return asset (₹${n1(BS.rightOfReturnAsset)} cr). The auditor lists this as its key audit matter. If returns run above the estimate, past profit was overstated.`,
      `**Receivables are high and rising.** ₹${n0(BS.receivables)} cr at Mar-26 (₹${n1(BS.receivablesMar25)} cr at Mar-25), ${Math.round(recDays)} days of revenue; franchisees pay over the season. Against that, inventory fell to ₹${n1(BS.inventories)} cr (₹${n0(BS.inventoriesMar25)} cr) and inventory days were ${Q1.inventoryDaysTtm} (TTM, Jun-2026). A sales slowdown would show first in receivables or returns.`,
      `**Treasury income is ~${Math.round(treShare)}% of profit before tax.** FY26 other income ₹${n1(OI26.total)} cr: fixed deposits ₹${n1(OI26.fdInterest)} cr, bonds ₹${n1(OI26.bondInterest)} cr, fund gains ₹${n1(OI26.mfSaleGains + OI26.fvtplGains)} cr (₹${n1(OI26.fvtplGains)} cr of it fair-value gains on funds held, FVTPL), plus deposit unwinding ₹${n1(OI26.unwinding)} cr and write-backs. We forecast ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr as the cash pile grows; Q1FY27 was ₹${n1(Q1.otherIncome)} cr.`,
      `**Ind AS 116** moves store rent below EBITDA: FY26 lease payments ₹${n0(CF.FY26.leasePrincipal + CF.FY26.leaseInterest)} cr (principal ₹${n1(CF.FY26.leasePrincipal)} cr, interest ₹${n1(CF.FY26.leaseInterest)} cr). EBITDA overstates cash profit by that much; compare PBT or cash after rent.`,
      `**Franchisee deposits** are booked at a discount, so ₹${n1(FY26.depositInterest)} cr of notional interest sits in finance cost, offset by deferred income recognised over the deposit term. It nets to roughly nothing.`,
      `**Cash conversion is good.** Operating cash flow ₹${n0(CF.FY26.cfo)} cr in FY26 vs EBITDA ₹${n0(A.ebitda[b])} cr (${Math.round(CF.FY26.cfo / A.ebitda[b] * 100)}%); after capex and lease payments ₹${n0(fcfAfterLeases('FY26'))} cr (FY25 ₹${n0(fcfAfterLeases('FY25'))} cr), of which ₹${n0(CF.FY26.dividends)} cr was paid as dividends. Tax ${n1(FY26.tax / FY26.pbt * 100)}% (statutory 25.17%).`,
    ] },
    { callout: `**Accounting flag: AMBER.** Unmodified audit by ${GV.auditor.split(' (')[0]}, CRISIL AA, cash conversion close to profit. AMBER because profit is booked when franchisees take stock, with a large estimate for returns, and receivables of ~${Math.round(recDays)} days are high for a retailer. Watch receivables and the refund liability each half-year.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The founder's family (${OH.promoters}) owns ${OH.categories.promoters}% (Jun-2026). Domestic institutions own ${OH.categories.dii}% (all mutual funds ${OH.named.mutualFundsTotal}%), foreign investors ${OH.categories.fii}% and the public ${OH.categories.public}%. ${OH.trend}. The free float is only ~25%, so index weights and trading liquidity are limited.` },
  { p: rs(`**Promoter sales.** The founder's trust sold 1.82 cr shares in the Feb-2022 IPO (₹866 a share; the IPO was entirely an offer for sale, also by Rhine Holdings and Kedaara) and 9.88% of the company in a May-2023 offer for sale (floor ₹1,161) to meet the 25% minimum public shareholding rule. There have been no promoter sales since (shareholding patterns to Jun-2026; Business Standard, 28-Jan-2022 and 17-May-2023).`) },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [['Ravi Modi Family Trust (promoter)', '57.15%'], ['Ravi Modi HUF (promoter)', '16.00%'], ['Other promoters (Shilpi Modi, Ravi Modi)', '1.78%'], ...Object.entries(OH.named).filter(([k]) => k !== 'mutualFundsTotal').map(([k, v]) => [k, v.toFixed(2) + '%']), ['Foreign portfolio investors (all)', OH.categories.fii + '%'], ['Domestic institutions (all)', OH.categories.dii + '%'], ['Public and others', OH.categories.public + '%']], source: 'Shareholding pattern for the quarter ended 30-Jun-2026 (BSE; named holders via Trendlyne)' } },
  { callout: '**Our read:** the founder has kept 75% and sold only when the IPO and the minimum-public-shareholding rule required it. With a 25% float, any further promoter sale would need to come in size; none has been announced.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Clean accounts and no debt, but a family-run board and related franchisees',
  blocks: [
    { p: rs(`${C.management.map(x => `${x.name}: ${x.role}`).join('; ')}. ${GV.board} Auditor: ${GV.auditor}. Credit rating: ${GV.creditRating}.`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', GV.auditor + '.', 'Low accounting risk; revenue recognition on shipment is the judgement area.'],
      ['Board', 'Moderate', 'Six directors, three independent; executive promoter chairman. One independent director died (Jul-2026) and one retired (Sep-2026); two new ones joined on 2-Sep-2026.', 'Meets the rules; the founder controls strategy.'],
      ['Family in management', 'Moderate', 'CMD Ravi Modi, his wife Shilpi Modi (whole-time director) and son Vedant Modi (Chief Revenue Officer, who leads the earnings calls); CMD pay ₹3.42 cr, 81x the median employee.', 'Aligned with shareholders through a 75% stake; succession is within the family.'],
      ['Related parties', 'Moderate', rs(`Sales of ₹${n1(GV.relatedSales.FY26)} cr in FY26 (FY25 ₹${n1(GV.relatedSales.FY25)} cr, ~4.5% of revenue) to franchisees owned or influenced by relatives of key managers: ${GV.relatedSales.parties}; ₹${n1(GV.relatedSales.receivablesMar26)} cr receivable. Stated at arm's length.`), 'Small but worth tracking; they sit in the distribution chain.'],
      ['Capital allocation', 'Moderate', `No debt; capex ~₹10-20 cr a year; payout ~50% (₹${FY26.dps} a share for FY26); ₹${n0(X.cashMar26)} cr of cash and investments and no stated use.`, 'Conservative; a higher payout or a buyback would lift returns.'],
      ['Disclosure', 'Moderate', 'Quarterly presentations and calls with customer sales, SSSG and store data; no revenue by brand or channel, no numerical guidance.', 'Investors cannot see how Mohey and Twamev are doing.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (corporate governance report, note 45, AGM notice, board profiles); company calls' },
    { callout: '**Governance flag: AMBER** (matches the cover). Nothing in the accounts or the audit worries us. AMBER for the founder-family control of board and management, the related franchisees and the limited disclosure by brand and channel.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, 3-11% above MOSL on faster growth from FY28',
  blocks: [
    { p: `Revenue comes from the customer-sales build (+${AS.build.customerSalesGrowth.join('% / +')}%, ${AS.build.conversionPct[0]}% kept as revenue): {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin (Screener basis) {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}: gross margin held near 65.5-66%, advertising ~6% of revenue, operating leverage from FY28. Depreciation ${AS.depRateOnGrossBlock}% of gross block (₹{{F.dep.0|num}} cr in FY27E ≈ the Q1 run-rate), finance cost (leases and deposits) ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr, other income ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr, tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' }, { name: 'Capex (cash)', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs MOSL (the only broker estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM FY28E', 'MOSL FY28E', 'GAM FY29E', 'MOSL FY29E'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(mo.revenue.FY27E), '{{F.sales.1|num}}', n0(mo.revenue.FY28E), '{{F.sales.2|num}}', n0(mo.revenue.FY29E)],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', mo.ebitdaMarginPct.FY27E + '%', '{{F.ebitdaMargin.1|pct}}', mo.ebitdaMarginPct.FY28E + '%', '{{F.ebitdaMargin.2|pct}}', mo.ebitdaMarginPct.FY29E + '%'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${n1(mo.eps.FY27E)}**`, '**{{F.eps.1|n1}}**', `**${n1(mo.eps.FY28E)}**`, '**{{F.eps.2|n1}}**', `**${n1(mo.eps.FY29E)}**`] },
    ], source: 'MOSL 1QFY27 update (27-Jul-2026). No dated consensus on or before 30-Sep-2026 was found.' } },
    { callout: `Our FY27E is close to MOSL's; the gap widens in FY28-29E because we assume the 2027 wedding calendar and SSSG recovery lift revenue ~8% a year (MOSL ~6%) and treasury income keeps growing. EPS compounds ~${Math.round(X.epsCagr)}% a year over FY26-29E, and FY28E (₹{{F.eps.1|n1}}) passes FY23's ₹${n1(sa('FY23').eps)} for the first time.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
