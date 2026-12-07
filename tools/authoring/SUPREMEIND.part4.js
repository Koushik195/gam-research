// Supreme Industries report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./SUPREMEIND.ctx');
const { C, D, F, AS, SQ, LINES, n0, n1, n2, pc, Q1, FY26, AC, ASSOC, TREAS_INC, treas0, cashPart, ST } = X;
const OH = D.ownership, G = C.guidance, MG = C.management, INV = C.inventory, OI = C.otherIncomeFy26;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: volume −14%, profit +39%; guidance kept',
  blocks: [
    { p: `Revenue rose ${n1(Q1.revenueYoY)}% to ₹${n0(Q1.revenue)} cr on volume ${n1(Q1.volumeYoY)}% (${n0(Q1.volume)} t): PVC fell ~30% in April after a 32% jump in March, dealers destocked, and agri pipe (polyethylene and PVC) took the worst of it. Piping volume fell ${n1(-Q1.seg.pipingVolYoY)}%, packaging 10%, industrial 6%, consumer 22%, while realisations rose 14-31%. EBITDA rose 25% to ₹${n0(Q1.ebitda)} cr, a ${n1(Q1.ebitdaMargin)}% margin (${n1(Q1.ebitdaMarginLy)}% a year earlier) and ₹${n1(Q1.ebitdaPerKg)}/kg: management credits mix (fewer low-margin pipes) and denies an inventory gain but would not quantify any loss. Standalone profit rose 17% to ₹${n0(Q1.patStandalone)} cr; with Supreme Petrochem's ₹${n0(Q1.associateShare)} cr (₹25 cr a year earlier) consolidated profit rose ${n1(Q1.patYoY)}% to ₹${n0(Q1.patConsolidated)} cr, EPS ₹${n2(Q1.eps)}. The cash surplus fell to ₹${Q1.cashSurplus} cr (₹648 cr at Mar-2026).` },
    { exhibit: { type: 'table', title: 'What management said (Q4FY26 call 27-Apr-2026; Q1FY27 call 28-Jul-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Volume', G.volume], ['Margin', G.margin], ['Capex', G.capex], ['New plants', G.plants], ['New lines', G.newLines], ['Exports', G.exports], ['Returns', G.returns], ['Q2 so far', G.q2], ['Industry', G.industry], ['Wavin', C.wavin.fy27Guide],
    ], source: 'Q4FY26 and Q1FY27 call transcripts; Q1FY27 investor presentation' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹2,394-3,528 cr; Q4 is the peak season', unit: 'Revenue (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly volume: 232k t in Q4FY26, 158k t in Q1FY27', unit: 'Volume (thousand tonnes)', x: SQ.map(q => q.q), series: [{ name: 'Volume', values: SQ.map(q => Math.round(q.vol / 1000)), fmt: 'num' }], labels: 'all', source: 'Company; Motilal Oswal' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean books; the noise is PVC inventory and the associate',
  blocks: [
    { exhibit: { type: 'table', title: 'What sits between EBITDA and profit (FY26, ₹ crore)', head: ['Item', 'FY26', 'Comment'], rows: [
      ['EBITDA (Screener, after the ₹14.4 cr labour-code charge)', '1,553', 'PL shows ₹1,568 cr before it'],
      ['Other income, consolidated', n1(OI.total), `Mutual-fund gains ₹${OI.mfFairValue} cr, deposit interest ₹${OI.depositInterest} cr, tax-refund interest ₹${OI.taxRefundInterest} cr (one-off), other ₹${n1(OI.ppeGain + OI.misc)} cr`],
      ['Share of profit of Supreme Petrochem', n1(FY26.associateShare), `Equity-accounted; cash received was the ₹${AC.dividendReceivedFy26} cr dividend`],
      ['Inventory result inside EBITDA', '≈ −30 to −50', '₹100-120 cr loss in 9M, ₹70-80 cr gain in Q4 (calls)'],
      { hl: true, cells: ['**Net profit / EPS**', '**954 / ₹75.10**', 'No minorities; 12.70 crore shares'] },
    ], source: 'AR FY26 consolidated notes 24, 31, 32; calls; PL Capital (29-Jul-2026)' } },
    { p: `Cash conversion is good: operating cash flow before tax was 91-115% of EBITDA in FY21-FY26 except FY22 (61%, inventory build in the PVC boom) on Screener's measure. Screener labels mutual-fund gains and asset-sale profits as 'exceptional items' inside other income (₹28 cr in FY26, ₹50 cr in FY25); they are treasury income, not one-offs, and we leave them in. The only true one-off in FY26 is the ₹14.4 cr labour-code charge (1.5% of profit), left in. The real quality issue is cyclicality, not accounting: inventory gains and losses run through EBITDA undisclosed quarter by quarter, and the associate share swings with styrene.` },
    { callout: '**Accounting flag: GREEN.** Long-tenured auditor (Lodha & Co, to be replaced by MSKA from the 2026 AGM on rotation), no qualifications, no related-party leakage beyond normal trade with SPL, no minorities, no debt. Read the EPS as cyclical, not as manipulated.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group (the Taparia family) holds ${n2(OH.promoter)}% (Jun-2026), unpledged. Foreign institutions hold ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}% (mutual funds ${n2(OH.mutualFunds)}%, PL Capital), the public ${n2(OH.public)}%, ${n0(OH.shareholders)} holders. ${OH.trend} ${OH.named}` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family that runs it conservatively and pays itself well',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.cmd}; ${MG.eds}; ${MG.cfo}; ${MG.cs}`, 'Good'],
      ['Pay', MG.pay, 'Amber'],
      ['Capital allocation', 'Debt-free, 45-48% payout, 25% ROCE hurdle, first acquisition (Wavin) small and in the core; but capex has run ahead of demand and returns fell to 21-22%', 'Good'],
      ['Related parties', 'Supreme Petrochem is an associate chaired by the CMD; purchases and sales with it are in the normal course (AR FY26)', 'Watch'],
      ['Disclosure', 'Quarterly volume and value by segment, capex and capacity; but no inventory-gain/loss figure each quarter and curt answers on calls', 'Amber'],
      ['Auditor', MG.auditor, 'Good'],
      ['Credit', MG.credit, 'Good'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls' } },
  ],
};

const withEps = ST.filter(s => s.current && s.eps && s.eps.FY28E);
const col = s => `${s.broker.replace(/ \(.*\)/, '')} (${+s.date.slice(8)}-${['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][+s.date.slice(5, 7)]})`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; at or below the street',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (volume ${LINES.map(r => n0(r.vol / 1000)).join(' / ')}k tonnes); EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr. Other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr = treasury income ₹${TREAS_INC.map(n0).join(' / ')} cr (~6% on ~₹${n0(cashPart)} cr of net cash at the start) + Supreme Petrochem ₹${ASSOC.map(n0).join(' / ')} cr grossed up for tax + ₹5 cr other. Tax {{as.taxRate.0|pct}}. FY27E EPS rises ${pc((F.eps[0] / FY26.eps - 1) * 100)} on FY26 (volume recovery after Q1 and SPL's Q1 spike); FY28E only ${pc(F.epsGrowth[1])} because we assume SPL's profit falls back to its FY23-26 average (₹${n0(ASSOC[0] - ASSOC[1])} cr less associate share) and pipe prices ease 2%.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (incl. associate)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash + investments (gross to FY26; net of leases incl. SPL at book in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: `Company, Screener.in, GAM Research estimates. Treasury opens at ₹${n0(treas0)} cr incl. the ₹734 cr SPL book value.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n2(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n2(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'PL Capital (29-Jul), Motilal Oswal (28-Jul) and ICICI Direct (29-Jul-2026) notes, all read. HSIE (3-Jul) FY28E profit ex-associate ₹1,297 cr.' } },
    { callout: '**Where we differ.** Our FY27E is in line (PL ₹96.6, Motilal ₹95.6, ICICI Direct ₹88.9). Our FY28E is below everyone because we do not keep SPL at its Q1FY27 run-rate and we take guidance-level margins (14.5%) rather than PL\'s and ICICI Securities\' 14.6-14.8%, and volume growth of 9-11% rather than 15%.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
