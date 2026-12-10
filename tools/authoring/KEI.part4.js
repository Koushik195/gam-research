// KEI Industries report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./KEI.ctx');
const { C, D, F, A, b, n0, n1, n2, pc, Q1, SQ, ST, ttmOI, segM } = X;
const OH = D.ownership, MG = C.management, F26 = C.fy26, OI = F26.otherIncome;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +23%, profit +40%; a record margin, but growth behind peers',
  blocks: [
    { p: `Revenue rose ${n1(Q1.revenueYoY)}% to ₹${n0(Q1.revenue)} cr: domestic cables and wires +${n1(Q1.cwDomesticYoY)}% to ₹${n0(Q1.cwDomestic)} cr, exports ${n1(Q1.cwExportsYoY)}% to ₹${Q1.cwExports} cr, EHV +47% to ₹${Q1.ehv} cr, EPC (other than cable) ₹${Q1.epcExCable} cr (₹${Q1.epcExCablePrev} cr a year earlier). EBITDA before other income was ₹${Q1.ebitdaScr} cr (12.4% margin, Screener; the company's figure including other income was ₹${n0(Q1.ebitdaCo)} cr, ${Q1.ebitdaCoMargin}%), up from 10.0% a year earlier. Net profit rose ${n1(Q1.patYoY)}% to ₹${n0(Q1.pat)} cr (EPS ₹${Q1.eps}). Other income fell to ₹${n1(Q1.otherIncome)} cr as QIP deposits were spent (interest income ₹${Q1.interestIncome} cr vs ₹${Q1.interestIncomePrev} cr). Inventory rose by ~₹600 cr (Sanand stocking; unshipped export invoices reversed under Ind AS) and net cash fell to ₹${n0(Q1.netCash)} cr. Brokers' estimates were beaten: JM Financial put the EBITDA beat at 19% over consensus. The order book was ₹${n0(Q1.orderBook)} cr (domestic ₹${n0(Q1.orderDomestic)} cr, exports ₹${Q1.orderExport} cr, EHV ₹${Q1.orderEhv} cr, EPC ₹${Q1.orderEpc} cr).` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 4-Aug-2026; Q4FY26 call, 5-May-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Growth', `${Q1.guidance.split(';')[0]}; FY27 volume growth 17-18% (Sanand cables, Chinchpada wires); "we are not comparing anyone else"`],
      ['Margin', 'Has "crossed the hurdle" of 11%; expects an 11-12% operating margin; EHV ~15%, retail ~11%, institutional ~10.5%, exports >11%'],
      ['Sanand', Q1.sanandRamp],
      ['Capex', `₹${Q1.capexPaid} cr paid in Q1 (₹${Q1.sanandCapex} cr Sanand; ₹${n0(Q1.sanandSpent)} cr spent there to date); ${Q1.salarpur}; ₹600-700 cr a year for 3-4 years`],
      ['Exports', `${Q1.exportNote}; target ~20% of sales`],
      ['Utilisation', C.profile.utilisationQ1],
      ['Competition', 'Few new players in cables (pre-qualification needed); in wires, brands take 5-7 years and outsourcing models will not work (Q3FY26 call)'],
    ], source: 'Q1FY27, Q4FY26 and Q3FY26 call transcripts and presentations (BSE, kei-ind.com)' } },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹258 cr (Q1FY26) to ₹396 cr (Q1FY27)', unit: 'EBITDA before other income (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'EBITDA margin: 12.4% in Q1FY27, a record', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 8, max: 14, source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean profit; weak cash conversion and other income that is falling',
  blocks: [
    { p: `There are no exceptional items in FY21-FY26 and no minorities. Other income was ₹${n1(OI.total)} cr in FY26 (13% of pre-tax profit): interest on deposits ₹${n1(OI.interest)} cr (mostly QIP money), exchange gains ₹${n1(OI.fx)} cr and insurance claims ₹${n1(OI.insurance)} cr; ₹${n0(ttmOI)} cr in the four quarters to Jun-2026. The interest part is shrinking as Sanand is paid for, and the exchange gains are not a business line. Cash conversion is the weak point: operating cash flow was −₹32 cr in FY25 and ₹840 cr in FY26 (68% of EBITDA), against ₹514-610 cr in FY23-FY24; inventory days rose from 79 (FY23) to 100 (FY26) and another ~₹600 cr of inventory was added in Q1FY27. KEI also recognises export and institutional sales only on delivery, so quarter-end shipments can swing reported revenue (Q1FY27 call).` },
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Item', 'Finding'], wide: [1], rows: [
      ['Auditor and opinion', `${MG.auditor}`],
      ['One-offs', 'None reported FY21-FY26'],
      ['Other income', `₹${n1(OI.total)} cr in FY26 vs ₹${n1(OI.fy25Total)} cr in FY25: +₹38 cr interest (QIP cash), +₹46 cr exchange gains`],
      ['Working capital', 'Inventory 100 days, receivables 57 days (FY26); acceptances ₹735 cr (Mar-26) and ₹565 cr (Jun-26)'],
      ['Related parties', `CMD pay ₹${n1(F26.cmdPay)} cr in FY26 (₹${n1(F26.cmdCommission)} cr commission); family directors' pay; no large related-party trade disclosed`],
      ['Capitalisation', '₹1,002 cr of CWIP at Mar-2026 (Sanand); depreciation will step up as it is capitalised'],
    ], source: 'AR FY26 notes 25, 34, 38 and corporate governance report; Screener.in' } },
    { callout: '**Accounting flag: GREEN**, with amber notes on cash conversion and other income. The profit is real and simply measured; the question is how much capital each rupee of growth now needs.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Gupta family holds ${n2(OH.promoters)}% (Jun-2026), unpledged. ${OH.named} At Jun-2026 FIIs held ${n2(OH.fiis)}%, domestic institutions ${n2(OH.diis)}% and the public ${n2(OH.public)}% across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders. Domestic funds have been the buyers since the QIP (16.0% in Dec-2023, 25.9% in Jun-2026). We could not find named institutional holders for Jun-2026 (see data gaps).` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a conservative, delivering family management that pays itself well',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.cmd}; ${MG.cfo}; ${MG.wtd}`, 'Good'],
      ['Execution', 'Revenue ~20% a year for a decade; debt repaid; EPC wound down as promised; Sanand phase 1 six months late', 'Good, with a delay'],
      ['Capital allocation', 'Equity raised once (Nov-2024) for capacity, not acquisitions; payout under 5%; ROE fell to 15%', 'Fair'],
      ['Pay', `CMD ₹${n1(F26.cmdPay)} cr in FY26 (₹${n1(F26.cmdCommission)} cr commission), +32% and ~7% of net profit; ${F26.cmdRatio}`, 'Amber'],
      ['Board', `${MG.archana}; ${MG.wtd.split(' (')[0]} is the CMD's son`, 'Amber'],
      ['Promoter behaviour', 'No promoter selling; 35% stake (diluted only by the QIP); zero pledge', 'Good'],
      ['Disclosure', 'Quarterly channel, EHV, export and order-book figures; volume only occasionally', 'Good'],
    ], source: 'AR FY26 (Annexure E, corporate governance report, note 34); calls' } },
  ],
};

const withEps = ST.filter(s => s.eps);
const sdc = d => `${+d.slice(8)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+d.slice(5, 7) - 1]}`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}}; in line with the street',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (C&W EBIT ${segM('cw').map(n1).join(' / ')}%); depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr as Sanand is capitalised; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr; interest ₹{{F.interest.0|num}} / ₹{{F.interest.1|num}} / ₹{{F.interest.2|num}} cr; tax {{as.taxRate.0|pct}}. EPS grows ${pc((F.eps[0] / A.eps[b] - 1) * 100)}, ${pc((F.eps[1] / F.eps[0] - 1) * 100)} and ${pc((F.eps[2] / F.eps[1] - 1) * 100)}: FY27 gets the margin step-up seen in Q1, FY28-29 depend on filling Sanand.` },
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
    ], source: 'Motilal Oswal, PL Capital, BOB Capital (4-Aug-2026) and JM Financial (3-Aug-2026) notes, read in full; JM\'s 2-Sep downgrade gave no new EPS in the summaries we saw.' } },
    { callout: '**Where we differ:** hardly at all on earnings. Our FY28E EPS sits inside the ₹136-148 range of the four notes we read (BOB lowest, PL highest). Our revenue is a little below Motilal Oswal and PL (they expect the Sanand ramp and metal prices to lift FY28E sales to ₹17,300-18,550 cr vs our ₹{{F.sales.1|num}} cr) and our margin a little higher. The disagreement with the street is the multiple, not the earnings.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
