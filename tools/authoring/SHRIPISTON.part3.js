// SPR Auto Technologies report, part 3: the three business lines and how we build them, the acquisitions (Antolin and
// the earlier deals) with minorities, and the moat.
const X = require('./SHRIPISTON.ctx');
const { C, D, SQ, QL, BL, bld, oiB, legacyShare, n0, n1, pc, TAX } = X;
const AN = C.antolin, ST = C.standalone, Q = X.Q1;
const yr = ['FY27E', 'FY28E', 'FY29E'];

const lines = {
  id: 'lines', nav: 'The three businesses', kicker: 'Business lines', title: 'Legacy engine parts grow ~10% at ~21% margins; interiors and moulding add growth at lower margins',
  blocks: [
    { h: 'Legacy engine parts (79% of FY26 revenue)' },
    { p: `Standalone revenue was ₹${n0(ST.fy26.sales)} cr in FY26 (+${n0((ST.fy26.sales / ST.fy25.sales - 1) * 100)}%) and ₹${ST.q1fy27.sales} cr in Q1FY27 (+${n1((ST.q1fy27.sales / ST.q1fy26.sales - 1) * 100)}%). Standalone EBITDA including other income was ₹${n0(ST.fy26.ebitdaInclOI)} cr in FY26 (₹${ST.fy26.otherIncome} cr of it other income), so the operating margin was ~${n0((ST.fy26.ebitdaInclOI - ST.fy26.otherIncome) / ST.fy26.sales * 100)}%. Q1FY27 was weaker: ₹${ST.q1fy27.ebitdaInclOI} cr incl. ₹${ST.q1fy27.otherIncome} cr other income (~${n0((ST.q1fy27.ebitdaInclOI - ST.q1fy27.otherIncome) / ST.q1fy27.sales * 100)}% operating margin) after a ₹30 cr commodity hit, and standalone profit fell to ₹${ST.q1fy27.pat} cr (−${n0((1 - ST.q1fy27.pat / ST.q1fy26.pat) * 100)}%) as the NCD interest sits in the parent. We model legacy growth of ${BL.growth.legacy.join(' / ')}% and a margin of ${BL.margin.legacy.join(' / ')}% for FY27-29E.` },
    { pair: [
      { type: 'column', title: 'Standalone revenue per quarter: +11-13% a year', unit: 'Standalone revenue (₹ crore)', x: QL, series: [{ name: 'Standalone', values: SQ.map(q => q.standalone), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: 'Standalone EBITDA incl. other income: flat in Q1FY27', unit: '₹ crore', x: QL, series: [{ name: 'EBITDA incl. other income', values: SQ.map(q => q.standaloneEbitdaInclOI), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { h: 'Interiors & lighting (ex-Antolin) and moulding, EV motors & others' },
    { p: `The Antolin companies make headliners, door panels, consoles, trims and ambient lighting for most Indian car makers. Pro forma FY26 revenue was ₹${n0(AN.fy26ProForma.total)} cr with ₹${AN.fy26ProForma.pat} cr of profit; margins were ${AN.marginBefore.split(' (')[0]} before the deal and, the CEO says, "early teens" in Q1FY27. We derive ~₹${Q.interiorsDerived} cr of interiors revenue in Q1FY27 from his "ex-Antolin growth over 16%". The other subsidiaries (Takahata and TGPEL moulding, EMFi motors, Karna) had ₹${n0(BL.base.others)} cr of revenue in FY26 and ~₹${Q.othersDerived} cr in Q1FY27; Takahata and TGPEL each earned ~₹28-29 cr, EMFi lost ₹11 cr. We model interiors at ₹${BL.interiors.map(n0).join(' / ')} cr (margin ${BL.margin.interiors.join(' / ')}%) and the others growing ${BL.growth.others.join(' / ')}% (margin ${BL.margin.others.join(' / ')}%).` },
    { exhibit: { type: 'table', title: 'Our build (₹ crore)', head: ['', 'FY26', ...yr], rows: [
      ['Legacy engine parts', n0(BL.base.legacy), ...bld.map((r, i) => `${n0(r.legacy)} (${pc(BL.growth.legacy[i])})`)],
      ['Interiors & lighting', `${n0(BL.base.interiors)} (from 8-Jan)`, ...bld.map(r => n0(r.interiors))],
      ['Moulding, EV motors & others', n0(BL.base.others), ...bld.map((r, i) => `${n0(r.others)} (${pc(BL.growth.others[i])})`)],
      { hl: true, cells: ['**Revenue (= model)**', '**4,459**', ...bld.map(r => `**${n0(r.rev)}**`)] },
      ['EBITDA: legacy / interiors / others', '–', ...bld.map(r => `${n0(r.e.legacy)} / ${n0(r.e.interiors)} / ${n0(r.e.others)}`)],
      { hl: true, cells: ['**EBITDA margin (= model)**', '19.6%', ...bld.map(r => `**${n1(r.margin)}%**`)] },
      ['Legacy share of revenue', '79%', ...legacyShare.map(v => n0(v) + '%')],
    ], source: `GAM estimates. ${X.AS.build._why}` } },
    { exhibit: { type: 'table', title: 'Other income and minorities in the model (₹ crore)', head: ['', 'FY26', ...yr], rows: [
      ['Recurring other income (treasury, export incentives; pre-tax)', '113', ...oiB.map(r => n0(r.rec))],
      ['Minority interests (Takahata 38%, EMFi ~27%; post-tax)', '9', ...oiB.map(r => n0(r.mi))],
      { hl: true, cells: [`**Other income in the model (recurring − minorities ÷ (1 − ${Math.round(TAX * 100)}%))**`, '85 (Screener, after the ₹27 cr exceptional)', ...oiB.map(r => `**${n0(r.model)}**`)] },
    ], source: 'Company (FY26); GAM estimates. The engine has no minority line: minorities enter other income grossed up for tax so that net profit equals owners\' profit.' } },
  ],
};

const ev = r => AN.consideration.total / (AN.fy26ProForma.total * r / 100);
const deals = {
  id: 'deals', nav: 'The acquisitions', kicker: 'Acquisitions', title: 'Antolin India: ₹1,708 cr for ₹1,314 cr of revenue and ₹9 cr of profit; it has to reach mid-teens margins',
  blocks: [
    { p: `SPR's board approved the Antolin purchase on 24-Nov-2025 and completed it on 8-Jan-2026: Grupo Antolin India (₹${AN.consideration.interiorSolutions} cr), Antolin Lighting India (₹${AN.consideration.lighting} cr) and Antolin Chakan (₹${AN.consideration.chakan} cr), ₹${n0(AN.consideration.total)} cr in all, of which ₹1,186 cr was booked as goodwill. It was paid for with ${AN.funding.replace(/Rs ?/g, '₹')} and cash. At a 9-10% EBITDA margin on pro forma revenue the price was ~${n1(ev(10))}-${n1(ev(9))}x EBITDA (~1.3x revenue); at a mid-teens margin it would be ~${n1(ev(15))}x. Earlier deals were smaller: Takahata Precision India (moulding, 62%), TGPEL Precision Engineering (moulding, 100%), EMF Innovations (EV motors and controllers, 72.58%) and Karna Intertech (₹5 cr).` },
    { exhibit: { type: 'table', title: 'The Antolin companies (₹ crore)', head: ['Company', 'Consideration', 'Goodwill', 'FY26 revenue (pro forma)', 'FY26 revenue consolidated (from 8-Jan)'], rows: [
      ['SPR Auto Interior Solutions (ex-Grupo Antolin India)', n0(AN.consideration.interiorSolutions), n0(AN.goodwill.interiorSolutions), n0(AN.fy26ProForma.interiorSolutions), n0(AN.fy26Contributed.interiorSolutions)],
      ['SPR Auto Interior Lighting Solutions', n0(AN.consideration.lighting), n0(AN.goodwill.lighting), n0(AN.fy26ProForma.lighting), n0(AN.fy26Contributed.lighting)],
      ['SPR Auto Interior Solutions Chakan', n0(AN.consideration.chakan), n0(AN.goodwill.chakan), n0(AN.fy26ProForma.chakan), n0(AN.fy26Contributed.chakan)],
      { hl: true, cells: ['**Total**', `**${n0(AN.consideration.total)}**`, '**1,186**', `**${n0(AN.fy26ProForma.total)}**`, `**${n0(AN.fy26Contributed.total)}**`] },
    ], source: 'AR FY26 note 48 (₹ million converted); pro forma FY26 profit after tax of the three companies ₹8.6 cr' } },
    { callout: `**Why it matters:** interiors add ~₹1,500 cr of revenue in FY27E but at ~12-13% margins and with ~₹${n0(AN.consideration.total)} cr of capital, so the after-tax return on the money paid is in single digits on our estimates. The CEO's target is mid-teens margins; we model ${BL.margin.interiors.join(' / ')}% for FY27-29E. The ₹1,000 cr QIP is partly for more deals: shareholders are being asked to trust that acquired margins move towards the legacy business's ~21%, which management guides to "over time" but has not shown yet in the consolidated numbers.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real moat in pistons and rings, none yet in the new businesses',
  blocks: [
    { verdicts: D.moat.map(r => r.map(s => String(s).replace(/Rs ?/g, '₹'))), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (AR FY26, presentations and calls to Aug-2026; Motilal Oswal, 24-Sep-2026)' },
    { callout: '**Verdict: a narrow moat in a shrinking long-term market, plus businesses without one.** In pistons, rings and valves SPR is the domestic leader with proven technology partners and OEM validation that takes years to replicate; margins (~21%) show it. That moat protects cash flows whose long-term volume depends on how fast engines disappear. Interiors, moulding and EV motors are competitive, lower-margin businesses where SPR is a new owner, not a leader.' },
  ],
};

module.exports = { lines, deals, moat };
