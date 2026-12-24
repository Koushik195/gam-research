// Delhivery report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./DELHIVERY.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, FY26, Q1, BS, CF, G, em, pl, jm, sa, sq } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q4 = sq('Q4FY26'), q1y = sq('Q1FY26'), q1 = sq('Q1FY27');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}% but EBITDA flat and profit −${Math.round((1 - Q1.pat / Q1.patQ1FY26) * 100)}%: fuel and wages arrived before prices`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue', n0(q1y.revenue), n0(q4.revenue), n0(q1.revenue), yoy(q1.revenue, q1y.revenue)],
      ['EBITDA (Screener)', n0(q1y.ebitda), n0(q4.ebitda), n0(q1.ebitda), yoy(q1.ebitda, q1y.ebitda)],
      ['EBITDA margin', n1(q1y.marginPct) + '%', n1(q4.marginPct) + '%', n1(q1.marginPct) + '%', `${Math.round((q1.marginPct - q1y.marginPct) * 100)} bp`],
      ['Adjusted EBITDA (company)', n0(q1y.adjEbitda), n0(q4.adjEbitda), n0(q1.adjEbitda), yoy(q1.adjEbitda, q1y.adjEbitda)],
      ['Ecom integration cost', '0', '22', n0(Q1.integrationCost), '–'],
      { hl: true, cells: ['**Net profit**', `**${n0(q1y.pat)}**`, `**${n0(q4.pat)}**`, `**${n0(q1.pat)}**`, `**${yoy(q1.pat, q1y.pat)}**`] },
      ['Express parcels (mn)', n0(Q1.expressShipmentsQ1FY26Mn), n0(q4.expressShipmentsMn), n0(Q1.expressShipmentsMn), yoy(Q1.expressShipmentsMn, Q1.expressShipmentsQ1FY26Mn)],
      ["PTL tonnage ('000 t)", n0(Q1.ptlTonnesQ1FY26K), n0(q4.ptlTonnesK), n0(Q1.ptlTonnesK), yoy(Q1.ptlTonnesK, Q1.ptlTonnesQ1FY26K)],
    ], source: 'Q1FY27 earnings presentation (8-Aug-2026); Screener.in consolidated quarterly results' } },
    { bullets: [
      rs(`**Why margins fell:** ${Q1.note}`),
      rs(`**Volumes:** express ${G.expressVolumeGrowthFY27}; PTL ${G.ptlTonnageGrowthFY27}.`),
      rs(`**Margins:** ${G.expressServiceMargin}. ${G.ptlServiceMargin}. ${G.fy27Margins}.`),
      rs(`**Pricing:** ${G.pricing}.`),
      rs(`**Capex and integration:** ${G.capex}. ${G.integrationCost}.`),
    ] },
    { callout: '**Why it matters:** Q1 is the first quarter since the turnaround in which revenue grew fast and EBITDA did not. Management calls the causes external and temporary (fuel pass-through from Q2, wage pass-through under negotiation). After the results PL cut its FY27E EBITDA by 24% and Emkay its target by 9%. We model a recovery to 6.9% for the year, which needs H2 margins of ~8.5%, above Q4FY26\'s 7.5%.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit, but profit leans on treasury income, add-backs and an untaxed loss pool',
  blocks: [
    { bullets: [
      `**Treasury income is bigger than operating profit.** FY26 other income ₹${n0(FY26.otherIncomeAR)} cr (AR) against EBIT of −₹${n0(A.dep[b] - A.ebitda[b])} cr. Delhivery's net profit is, so far, the interest on its IPO cash.`,
      `**"Adjusted" numbers add back real costs.** The company's headline PAT for FY26 (₹${n0(FY26.patExIntegrationMgmt)} cr) excludes ₹${n0(FY26.integrationCost)} cr of integration cost and the related depreciation; reported PAT was ₹${n0(FY26.pat)} cr. Adjusted EBITDA excludes the ESOP charge (₹${n0(FY26.esop)} cr; ₹139 cr guided for FY27). We use reported numbers.`,
      rs(`**No tax charge.** ${C.tax.note} We assume no tax to FY29E; a normal 25% rate would cut FY29E EPS by a quarter.`),
      `**Leases sit below EBITDA:** lease payments ₹${n0(CF.FY26.leaseCash)} cr in FY26; new right-of-use assets ₹${n0(CF.FY26.rouAdditions)} cr. We treat lease liabilities (₹${n0(BS.leaseTotal)} cr) as debt.`,
      `**Depreciation lives changed in FY25** (₹230 cr lower depreciation, per the Q4FY26 presentation), which flattered FY25 profit.`,
      `**Ecom fair values were provisional:** goodwill rose from ₹969 cr to ₹${n0(C.ecom.goodwill)} cr during the measurement period.`,
      `**Cash conversion is improving:** operating cash ₹${n0(CF.FY26.cfo)} cr vs EBITDA ₹${n0(A.ebitda[b])} cr in FY26; receivable days 48 (77 in FY23).`,
    ] },
    { callout: `**Accounting flag: AMBER** (matches the cover). Unmodified audit by ${C.management.auditor.split(' (')[0]}; nothing suggests aggressive accounting. AMBER because the profit that matters (operating, after tax and stock pay) is still negative or near zero, and the company's preferred measures leave out recurring costs.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: rs(`Delhivery has no promoter: it is a professionally managed company owned by institutions. Domestic institutions own ${OH.categories.dii}%, foreign investors ${OH.categories.fii}% and the public ${OH.categories.public}% (Jun-2026). ${OH.trend}`) },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest named holders (31-Mar-2026) and categories (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...Object.entries(OH.named).sort((a, c) => c[1] - a[1]).map(([k, v]) => [k + ' (Mar-26)', v.toFixed(2) + '%']), ['Foreign portfolio investors (all, Jun-26)', OH.categories.fii + '%'], ['Domestic institutions (all, Jun-26)', OH.categories.dii + '%'], ['Public and others (Jun-26)', OH.categories.public + '%']], source: 'AR FY26 standalone note 14(c) (holders above 5% plus SBI MF and Nexus); Screener.in / BSE shareholding pattern Jun-2026. Named holdings at Jun-2026 not found (gap).' } },
  { callout: '**Our read:** the pre-IPO venture funds are leaving and domestic mutual funds are buying. SoftBank\'s remaining 8% is the main supply overhang; a block sale would weigh on the price for days, not change the business.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN. A founder-run company with no controlling shareholder and a Big Four auditor',
  blocks: [
    { p: rs(`${C.management.ceo}. ${C.management.cofounder}. CFO: ${C.management.cfo}. Auditor: ${C.management.auditor}.`) },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Verdict', 'Evidence', 'So what'], wide: [2], rows: [
      ['Audit and accounts', 'Strong', 'Deloitte Haskins & Sells, unmodified opinion FY26', 'Low accounting risk'],
      ['Ownership and control', 'Strong', 'No promoter; no single holder above ~8%', 'No related-party group to favour'],
      ['Related parties', 'Good', rs(C.governance[3].item), 'Small; disclosed'],
      ['Compliance', 'Good', rs(C.governance[0].item), 'Minor and fixed'],
      ['Management pay and dilution', 'Moderate', rs(`CEO fixed pay up to ₹7.5 cr plus 450,000 options proposed at the 2026 AGM; ESOP charge ₹139 cr in FY27; ${C.governance[2].item}`), 'Stock pay is a real cost to shareholders'],
      ['Disclosure', 'Strong', 'Service-line revenue and EBITDA every quarter, volumes, ESOP schedule, adjusted-EBITDA bridge', 'Better than most listed peers'],
    ], source: 'AR FY26 (directors\' report, AGM notice, notes); Q1FY27 presentation' } },
    { callout: '**Governance flag: GREEN** (matches the cover). Nothing in the filings we read concerns us. Watch the size of new option grants and the pace of SoftBank\'s selling.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EBITDA ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr, close to Emkay and PL and well below JM',
  blocks: [
    { p: `Revenue comes from the service-line build (express +${AS.build.growth.express.join('% / +')}%, PTL +${AS.build.growth.ptl.join('% / +')}%): {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (FY26 ${n1(sa('FY26').marginPct)}%, Q1FY27 ${n1(sq('Q1FY27').marginPct)}%). Capex including new leases ₹${AS.capex.map(n0).join(' / ')} cr; no tax; no dividend. EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex (incl. new leases from FY27E)', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Historical capex is cash capex only; FY27-29E adds new right-of-use assets (₹409 cr in FY26).' } },
    { exhibit: { type: 'table', title: 'GAM vs the brokers (₹ crore; EPS ₹)', head: ['', 'GAM FY27E', 'Emkay FY27E', 'PL FY27E', 'GAM FY28E', 'Emkay FY28E', 'PL FY28E', 'JM FY28E (Jun)'], rows: [
      ['Revenue', '{{F.sales.0|num}}', n0(em.revenue.FY27E), n0(pl.revenue.FY27E), '{{F.sales.1|num}}', n0(em.revenue.FY28E), n0(pl.revenue.FY28E), n0(jm.revenue.FY28E)],
      ['EBITDA', '{{F.ebitda.0|num}}', n0(em.ebitda.FY27E), n0(pl.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(em.ebitda.FY28E), n0(pl.ebitda.FY28E), n0(jm.ebitda.FY28E)],
      { hl: true, cells: ['**EPS**', '**{{F.eps.0|n1}}**', `**${n1(em.eps.FY27E)}**`, `**${n1(pl.eps.FY27E)}**`, '**{{F.eps.1|n1}}**', `**${n1(em.eps.FY28E)}**`, `**${n1(pl.eps.FY28E)}**`, `**${n1(jm.eps.FY28E)}**`] },
    ], source: 'Emkay 9-Aug-2026 (adjusted EPS); PL 10-Aug-2026; JM 19-Jun-2026 (pre-Q1). No dated consensus on or before 30-Sep-2026 was found.' } },
    { callout: 'Our EBITDA is within a few per cent of Emkay and PL, the two post-Q1 notes with full tables. Our FY27E EPS is lower than theirs because we keep the integration cost and use reported (not adjusted) profit. JM\'s June numbers (FY28E EBITDA ~50% above ours) predate the Q1 margin miss.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
