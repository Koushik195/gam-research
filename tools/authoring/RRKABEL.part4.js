// R R Kabel report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./RRKABEL.ctx');
const { C, D, F, A, b, n0, n1, n2, pc, Q1, SQ, ST, ttmOI, segM } = X;
const OH = D.ownership, MG = C.management, F26 = C.fy26, OI = F26.otherIncome;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +54%, EBITDA doubled, FMEG at breakeven',
  blocks: [
    { p: `Revenue rose ${n1(Q1.revenueYoY)}% to ₹${n0(Q1.revenue)} cr: W&C +${n1(Q1.wcYoY)}% to ₹${n0(Q1.wcRev)} cr on volume +${Q1.volume}% (cables >${Q1.cableVol}%, wires ~${Q1.wireVol}%) and metal prices up ~40%; FMEG +${n1(Q1.fmYoY)}% to ₹${n0(Q1.fmRev)} cr. Exports were ~${Q1.exportPct}% of revenue (~₹${n0(Q1.exports)} cr, +54%; PL Capital) as Middle East shipments normalised in May-June. EBITDA was ₹${n0(Q1.ebitdaScr)} cr before other income (8.9% on Screener's definition; the company's ₹${n1(Q1.ebitdaCo)} cr, ${Q1.ebitdaCoMargin}%, includes the JV) vs 6.9% a year earlier. W&C EBIT margin ${Q1.wcMargin}% (${Q1.wcMarginPrev}%); FMEG EBIT ₹0.0 cr (loss ₹${n1(-Q1.fmResPrev)} cr). Net profit ₹${n1(Q1.pat)} cr (+${Q1.patYoY}%; EPS ₹${Q1.eps}) included two items we treat as non-recurring: exchange-driven other income of ₹${n1(Q1.otherIncome)} cr (₹${n1(Q1.otherIncomePrev)} cr a year earlier) and a ₹${n1(Q1.exceptional)} cr exceptional reversal of the Q3FY26 labour-code provision. Excluding the exceptional item, profit rose ~113% (brokers' adjusted figure). Working capital was 50 days. Motilal Oswal put the revenue beat at ~12% and adjusted profit ~20% above its estimate.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 27-Jul-2026; Q4FY26 call, 30-Apr-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Volume', 'FY27 W&C volume ~18% (16-18%), ahead of industry growth of 10-12%; H2 normally stronger than H1'],
      ['Revenue', '"Mathematically" ~30% revenue growth in FY27 if metal prices hold (Q4FY26 call); Q2FY27 metal pricing ~+30% YoY'],
      ['W&C margin', '~9.5% in FY27 (Q4FY26 call); 10.5% by FY28 maintained "since it is early in the year"; 100bp a year improvement'],
      ['FMEG', '~20% growth; breakeven for FY27 as a whole; Q2 (seasonally weak) may not break even; profitable within 2-3 years'],
      ['Capex', 'Rs1,200 cr over FY26-28, ~Rs300 cr spent in FY26, Rs600-650 cr in FY27; 80% cables; Silvassa wires and Waghodia cables lines this year'],
      ['Utilisation', C.profile.utilisationQ1],
      ['Competition', '"We have not seen anything special" in pricing from new entrants; 2-3% of the market moves from unorganised to organised each year'],
      ['Exports', 'Europe and the Middle East largest; Middle East normal from May-June; US approvals in hand, waiting for tariff clarity'],
    ], source: 'Q1FY27 and Q4FY26 call transcripts and presentations (BSE, rrkabel.com)' } },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹142 cr (Q1FY26) to ₹283 cr (Q1FY27)', unit: 'EBITDA before other income (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'EBITDA margin: 4.7% (Q2FY25) to 8.9% (Q1FY27)', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 3, max: 10, source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts; exchange gains and copper-driven working capital need watching',
  blocks: [
    { p: `There are no minorities. Exceptional items were small: −₹19.0 cr in Q3FY26 (provision for the new labour codes) and +₹13.8 cr in Q1FY27 (part reversed). Other income was ₹${n1(OI.total)} cr in FY26 (7% of pre-tax profit), of which exchange gains were ₹${n1(OI.fx)} cr (₹${n1(OI.fy25Fx)} cr in FY25); interest and mutual-fund gains are small now that cash has been spent. Exchange gains are booked inside segment results, so the reported W&C margin includes them (we model them separately). Q1FY27 other income of ₹${n1(Q1.otherIncome)} cr came from the rupee's fall; management called it "not the normal run rate" (Q1FY27 call). Other income was ₹${n0(ttmOI)} cr in the four quarters to Jun-2026 on Screener (including the JV and the exceptional reversal). Cash conversion follows copper: operating cash flow was ₹295 cr in FY26 (38% of EBITDA) as inventory rose ₹760 cr, after ₹494 cr (101%) in FY25.` },
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Item', 'Finding'], wide: [1], rows: [
      ['Auditor and opinion', F26.auditor],
      ['One-offs', '−₹19.0 cr (Q3FY26) and +₹13.8 cr (Q1FY27), labour codes; ~₹1.2-1.7 a share'],
      ['Other income', `₹${n1(OI.total)} cr in FY26 vs ₹${n1(OI.fy25Total)} cr in FY25; exchange gains ₹${n1(OI.fx)} cr; Q1FY27 ₹${n1(Q1.otherIncome)} cr`],
      ['Working capital', 'Inventory 81 days, receivables 37 days, payables 63 days (FY26, Screener); 50 days net at Jun-2026 (company)'],
      ['Related parties', `Executive directors' pay ₹${n1(F26.directorsPay)} cr (₹${n1(F26.directorsCommission)} cr commission), ~2.4% of profit; sales to the Bangladesh JV ₹${n1(F26.jvSales)} cr; rent to a promoter family member`],
      ['Group holdings', `₹${n0(F26.rrwStake)} cr stake in group company Ram Ratna Wires (FVOCI: gains go to equity, not profit)`],
    ], source: 'AR FY26 notes 3, 22, 24, 36, 38 and corporate governance report; Screener.in; company presentations' } },
    { callout: '**Accounting flag: GREEN**, with amber notes: exchange gains inside segment results flatter the W&C margin in a weak-rupee quarter, and copper drives working capital. The profit itself is simply measured and audited by a large firm.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Kabra family holds ${n2(OH.promoters)}% (Jun-2026), unpledged. ${OH.named} At Jun-2026 FIIs held ${n2(OH.fiis)}%, domestic institutions ${n2(OH.diis)}% (mutual funds ${n2(OH.mfs)}%) and the public ${n2(OH.public)}% across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders. Foreign funds have been the buyers in 2026 (9.1% at Mar-2026 to 10.7%), domestic funds sellers (13.3% to 11.9%). The free float is only ~39%, which limits index weights and can amplify price moves.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family business in its second generation, with group links to watch',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.md}; ${MG.jmd}; ${MG.coo}; ${MG.cfo}`, 'Good'],
      ['Succession', `${MG.succession}; ${MG.chair}`, 'Good'],
      ['Execution', 'W&C volume ~16% in FY26 and 17% in Q1FY27 as guided; W&C margin +143bp in FY26; FMEG breakeven a year late', 'Good, FMEG late'],
      ['Capital allocation', 'Self-funded capex; IPO mostly an exit for existing holders; 20-23% payout; ₹163 cr held in a group company\'s shares', 'Fair'],
      ['Pay', `Executive directors ₹${n1(F26.directorsPay)} cr in FY26 (~2.4% of profit); the MD ₹${n1(F26.mdPay)} cr`, 'Reasonable'],
      ['Board', `${MG.board}; the MD also runs Ram Ratna Wires`, 'Amber'],
      ['Promoter behaviour', 'Stake 61.4% at Jun-2026 (62.8% at Dec-2023); zero pledge; personal guarantees on bank lines', 'Good'],
      ['Disclosure', 'Quarterly segment results, volume growth and export share; no wire/cable split by quarter', 'Fair'],
    ], source: 'AR FY26 (corporate governance report, notes 3, 24, 36); calls; Screener.in shareholding' } },
  ],
};

const withEps = ST.filter(s => s.eps && s.current);
const sdc = d => `${+d.slice(8)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+d.slice(5, 7) - 1]}`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}}; at the top of the street\'s range',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (W&C EBIT ${segM('wc').map(n1).join(' / ')}%, FMEG ${segM('fm').map(n1).join(' / ')}%); depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (mostly exchange gains, high in FY27 after Q1); interest ₹{{F.interest.0|num}} / ₹{{F.interest.1|num}} / ₹{{F.interest.2|num}} cr; tax {{as.taxRate.0|pct}}. EPS grows ${pc((F.eps[0] / A.eps[b] - 1) * 100)}, ${pc((F.eps[1] / F.eps[0] - 1) * 100)} and ${pc((F.eps[2] / F.eps[1] - 1) * 100)}: FY27 gets the metal-price lift, the full-year W&C margin step-up and FMEG at breakeven; FY28-29 depend on volume and the W&C margin.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; cash net of debt in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates in notes published after Q1FY27)', head: ['', 'GAM', ...withEps.map(s => `${s.broker} (${sdc(s.date)})`)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|num}}', ...withEps.map(s => n2(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|num}}', ...withEps.map(s => n2(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'Motilal Oswal and PL Capital (27-Jul-2026) and Choice Institutional (28-Jul-2026) notes, read in full.' } },
    { callout: '**Where we differ:** on earnings, little: our FY28E EPS is close to Motilal Oswal\'s (₹84.8) and above PL (₹74.2) and Choice (₹72.9), because we take management\'s ~30% FY27 revenue growth and a W&C margin near 10% by FY28. If anything our numbers are generous. The disagreement with the street is the multiple: brokers apply 35-40x FY28E, well above the stock\'s own forward history since 2024 once the 2024 IPO-era rating is set against the 2025 trough.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
