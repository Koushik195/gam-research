// PG Electroplast report, part 3: verticals (revenue build), new capacity and incentives, competitive advantage.
const X = require('./PGEL.ctx');
const { C, D, F, SA, SQ, LINES, BL, n0, n1, A, b, FY26 } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const CAP = C.capacity, hist = SA.filter(a => ['FY24', 'FY25', 'FY26'].includes(a.fy));
const g = k => BL.growth[k].map(v => `+${v}%`).join(' / ');

const segments = {
  id: 'segments', nav: 'Verticals', kicker: 'Verticals', title: 'Room ACs drive the numbers; washing machines and refrigerators are the diversification',
  blocks: [
    { p: `**Room air conditioners** (62% of FY26 revenue). Revenue ₹1,317 cr (FY24), ₹3,009 cr (FY25, +128%), ₹3,288 cr (FY26, +9%) and ₹1,401 cr in Q1FY27 (+38%: volume +20-22%, price +10-12%). Management expects 20%+ volume growth in FY27 and to beat the industry by 4-5 points; the average realisation is ~₹21,000 a unit. The FY26 quarters are distorted both ways (Q3 pre-buying before the BEE rating change, Q4 LPG and truck disruption), so the FY27 base is uneven. We forecast ${g('rac')} for FY27-29E. **Washing machines** (13%): ₹313 cr, ₹448 cr, ₹679 cr over FY24-26 and ₹211 cr in Q1FY27 (+67%). The new DMIC plant (1.8 mn) takes capacity to ~3 mn units; management expects 70-80% utilisation by FY28 and 30-35%+ growth in FY27. We forecast ${g('wm')}.` },
    { p: `**Electronics** (PCB assembly, 7%) is job work with stable margins: ₹367 cr in FY26, ₹108 cr in Q1FY27 (+65%); we forecast ${g('electronics')}. **Plastic moulding and components** (17%), the original business, grew 7.5% in Q1FY27 and is being consolidated into one campus at Salarpur; we forecast ${g('plastic')}. **Coolers** (₹63 cr) stay small (${g('coolers')}). **New lines**: refrigerators from Sri City (1.2 mn units, Q4FY27) and external compressor sales add ₹${n0(LINES.newLines[0])} cr / ₹${n0(LINES.newLines[1])} cr / ₹${n0(LINES.newLines[2])} cr in our model. Management gives no revenue number; our figure assumes ~0.6 mn refrigerators in FY28 at ~₹11,000 ex-factory (an assumption) and modest compressor sales.` },
    { pair: [
      { type: 'column', title: `Room ACs: ₹${n0(BL.base.rac)} cr in FY26, ₹${n0(LINES.rac[2])} cr in FY29E`, unit: 'Revenue (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Room ACs', values: [...hist.map(a => a.rac), ...LINES.rac.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company presentations, AR FY26; GAM estimates' },
      { type: 'column', title: `Non-AC revenue: ₹${n0(A.sales[b] - BL.base.rac)} cr in FY26, ₹${n0(F.sales[2] - LINES.rac[2])} cr in FY29E`, unit: 'Revenue (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Washing machines', values: [...hist.map(a => a.wm), ...LINES.wm.map(Math.round)], fmt: 'num' }, { name: 'New lines (refrigerators, compressors)', values: [0, 0, 0, ...LINES.newLines], fmt: 'num' }, { name: 'Electronics', values: [...hist.map(a => a.electronics), ...LINES.electronics.map(Math.round)], fmt: 'num' }, { name: 'Plastic & others', values: [...hist.map(a => Math.round(a.plastic + a.moulds)), ...LINES.plastic.map(Math.round)], fmt: 'num' }], labels: 'none', source: 'AR FY26; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Revenue build by vertical (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Room air conditioners', ...hist.map(a => n0(a.rac)), ...LINES.rac.map(n0)],
      ['Washing machines', ...hist.map(a => n0(a.wm)), ...LINES.wm.map(n0)],
      ['Air coolers', ...hist.map(a => n0(a.coolers)), ...LINES.coolers.map(n0)],
      ['Electronics (PCBA)', ...hist.map(a => n0(a.electronics)), ...LINES.electronics.map(n0)],
      ['Plastic moulding, components, tools', ...hist.map(a => n0(a.plastic + a.moulds)), ...LINES.plastic.map(n0)],
      ['New lines (refrigerators, compressors)', '–', '–', '–', ...LINES.newLines.map(n0)],
      { hl: true, cells: ['**Revenue**', ...hist.map(a => n0(a.rev)), ...F.sales.map(n0)] },
      { hl: true, cells: ['**Operating EBITDA margin**', ...hist.map(a => n1(a.ebitdaOpMargin) + '%'), ...F.ebitdaMargin.map(v => n1(v) + '%')] },
    ], source: 'AR FY26; Q4FY25 presentation (FY24 RAC and WM back-calculated from FY25 growth); GAM estimates. No vertical margins are disclosed; we model one group margin.' } },
    { exhibit: { type: 'table', title: 'Quarterly vertical record (₹ crore)', head: ['Quarter', 'Revenue', 'Products', 'Room ACs', 'Washing machines', 'Electronics', 'Plastic', 'Op. margin'], rows: SQ.slice(4).map(q => [q.q, n0(q.rev), q.products != null ? n0(q.products) : '–', n0(q.rac), n0(q.wm), q.electronics != null ? n0(q.electronics) : '–', q.plastic != null ? n0(q.plastic) : '–', n1(q.opm) + '%']), source: 'Company presentations and calls; BOB Capital (7-Aug-2026) for Q1FY26 and Q1FY27 electronics and plastic; Screener.in for revenue and margin' } },
  ],
};

const capacity = {
  id: 'capacity', nav: 'New plants & incentives', kicker: 'Capacity and policy', title: 'Three new plants in FY27; the PLI scheme ends as they start',
  blocks: [
    { exhibit: { type: 'table', title: 'Capacity being added (status at 30-Sep-2026)', head: ['Project', 'What we know (dated sources)'], wide: [1], rows: [
      ['Washing machines', rup(CAP.washingMachines)], ['Refrigerators', rup(CAP.refrigerators)], ['Rotary compressors', rup(CAP.compressors)],
      ['Compressor and copper-tube import curbs', rup(CAP.compressorPolicy)], ['Other', rup(CAP.other)], ['Capex and returns', `FY27 capex ~₹${CAP.capexFy27} cr; ${rup(CAP.assetTurnTarget)}`],
    ], source: 'Q4FY26 call (28-May-2026); Q1FY27 presentation and call (6/7-Aug-2026)' } },
    { exhibit: { type: 'table', title: 'Government incentives in the numbers (₹ crore)', head: ['Scheme', 'FY24', 'FY25', 'FY26', 'What happens next'], wide: [4], rows: [
      ['White-goods PLI (AC components; PG Technoplast)', '15.0', '30.0', '37.5', 'Recognised a year in arrears; ₹71 cr for FY26 (incl. NGM) expected in FY27; scheme period FY23-FY27, so the last payment relates to FY27'],
      ['Maharashtra PSI-2019 (SGST refund; Supa)', '–', '–', '91.2', 'Recognised on in-principle approval for investment made Jan-2022 to Mar-2025; ceiling ₹28.08 cr a year to Dec-2033; whole amount receivable at Mar-2026'],
      ['Maharashtra Electronic Policy 2016 (SGST refund)', 'n.d.', '6.2', '6.2', 'Ceiling ₹6.18 cr a year to Oct-2028'],
      { hl: true, cells: ['**Total in operating revenue**', 'n.d.', '**36.2**', '**134.9**', `FY26: ${n1(X.incentShare)}% of operating EBITDA`] },
    ], source: 'AR FY26 consolidated note 21 (v)-(vii) and the incentive-recoverable disclosures; Q4FY26 call (PLI ₹71 cr in FY27)' } },
    { callout: `**So what:** FY27 and FY28 should benefit from incentives (₹71 cr of PLI expected in FY27, and possibly further PSI accruals), but from FY29 the white-goods PLI is gone and the new plants must stand on their own. Excluding incentives, FY26's operating margin was ~${n1(X.opExIncent)}%, which is why we model the margin peaking at {{F.ebitdaMargin.1|pct}} in FY28E and easing to {{F.ebitdaMargin.2|pct}} in FY29E. The compressor plant is the swing factor: a 2 mn line at ~₹2,850 a unit is ~₹570 cr of output at full use, mostly for its own ACs; if it works it lowers the cost of every AC it makes and gives an edge few rivals have.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: cost and integration, not pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Verdict'], wide: [0], rows: D.moat.items, source: 'GAM Research, from AR FY26 and company calls; ICICI Direct (10-Aug-2026) on compressors' } },
    { callout: `**Verdict: ${rup(D.moat.verdict)}**` },
  ],
};

module.exports = { segments, capacity, moat };
