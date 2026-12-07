// Tejas report, part 3: the revenue lines we model (BSNL, the rest of the business, AMC), the order book and the BSNL
// add-on, competitive advantage.
const X = require('./TEJASNET.ctx');
const { C, D, F, SQ, bld, n0, n1, tcsNet } = X;
const BS = C.bsnl, rup = s => String(s).replace(/Rs ?/g, '₹');
const rows = k => bld.map(r => n0(r[k]));

const lines = {
  id: 'lines', nav: 'Revenue lines', kicker: 'Business lines', title: 'Two businesses in one: BSNL programmes in waves, and a ₹1,100-1,800 cr equipment business that has to carry the costs',
  blocks: [
    { p: 'Tejas does not report segments or a wireless/wireline split ("we don\'t give that", Q1FY27 call). We model three lines. **BSNL supplies** (via TCS): ₹7,329 cr of revenue in FY25, ₹28 cr in FY26; the add-on LoI (₹1,537 cr, 18,685 sites) is the next wave. **The rest of the business** (optical, FTTx and routers to Indian telcos, utilities and BharatNet; international radios and optical): roughly all of FY26\'s ₹1,103 cr and Q1FY27\'s ₹402 cr. **BSNL AMC**: an 8-year maintenance stream that starts after acceptance and warranty, size undisclosed.' },
    { exhibit: { type: 'table', title: 'Our revenue and EBITDA build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Non-BSNL equipment and services', '~1,075', ...rows('nonBsnl')],
      ['BSNL 4G add-on supplies (TCS LoI ₹1,537 cr)', '28', ...rows('bsnl')],
      ['BSNL AMC (assumption)', '0', ...rows('amc')],
      { hl: true, cells: ['**Revenue**', '**1,103**', ...rows('rev').map(v => `**${v}**`)] },
      ['Contribution (42-43% non-BSNL, 28% BSNL, 60% AMC)', 'n.m.', ...rows('contrib')],
      ['Fixed costs (R&D net, people, overheads, warranty)', '~1,100', ...rows('fixed')],
      { hl: true, cells: ['**EBITDA (excl. other income)**', '**−682**', ...rows('ebitda').map(v => `**${v}**`)] },
    ], source: 'AR FY26 (TCS revenue ₹28.29 cr in FY26); GAM estimates. FY26 EBITDA includes ₹279 cr of inventory and warranty provisions.' } },
    { pair: [
      { type: 'stacked', title: 'Our revenue lines: BSNL adds ₹800 cr and ₹737 cr, then stops', unit: '₹ crore', x: F.years, series: [{ name: 'Non-BSNL', values: bld.map(r => r.nonBsnl), fmt: 'num' }, { name: 'BSNL add-on', values: bld.map(r => r.bsnl), fmt: 'num' }, { name: 'BSNL AMC', values: bld.map(r => r.amc), fmt: 'num' }], minLabel: 150, source: 'GAM estimates' },
      { type: 'column', title: 'Revenue by quarter: the bust and the first steps back', unit: '₹ crore', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { callout: '**So what:** even with the add-on, FY27-29E revenue of ₹2,590-3,077 cr stays below the ~₹3,500 cr Tejas needs to cover depreciation. The non-BSNL line has to grow ~25% a year for three years for EBITDA to reach ~4%. That is plausible (Q1 was +99%) but unproven: international radio wins so far are first orders, and management will not quantify them.' },
  ],
};

const orders = {
  id: 'orders', nav: 'Order book & BSNL', kicker: 'Orders', title: 'Order book ₹1,529 cr (93% India) plus a BSNL LoI that took a year to arrive',
  blocks: [
    { exhibit: { type: 'table', title: 'BSNL: what has been ordered, delivered and paid', head: ['Item', 'Value / status', 'Source'], wide: [1], rows: [
      ['Original order (TCS, Aug-2023)', `₹${n0(BS.original.valueCr)} cr for ~100,000 sites; supplies completed in FY25; pan-India 4G live in FY26`, 'Communications Today (1-Sep-2026); AR FY26'],
      ['Receivables from TCS at Mar-26', `₹2,800 cr, against a ₹1,336 cr TCS advance: ₹${n0(tcsNet)} cr net, paid as acceptance milestones and "deferred features" complete; "a significant portion" expected in FY27`, 'AR FY26 related-party note; Q4FY26 and Q1FY27 calls'],
      ['Add-on APO (Oct-2025)', '₹1,500 cr for 18,000 sites: "TCS has received the APO", PO awaited until BSNL was ready to deploy', 'Q2FY26 call (17-Oct-2025)'],
      ['BSNL Phase IX.2 add-on (15-Jul-2026)', `₹${n0(BS.phaseIX2.valueCr)} cr for ${n0(BS.phaseIX2.sites)} sites to TCS and ITI; ITI also ₹856 cr for 7,613 West-zone sites (16-Jul-2026)`, 'CXO Digital Pulse; ANI'],
      ['TCS LoI to Tejas (27-Aug-2026)', `₹${n0(BS.tcsLoi.valueCr)} cr, ${n0(BS.tcsLoi.sites)} sites: RAN equipment, accessories and installation material; PO "in due course"`, 'Tejas filing as reported (29-Aug-2026)'],
      ['AMC', 'Starts after acceptance and warranty, "next few quarters"; 8 years; circle-by-circle POs; "much higher margin"; size not disclosed', 'Q1FY27 call'],
    ], source: 'As listed' } },
    { pair: [
      { type: 'column', title: 'Order book (excl. BSNL add-on): +50% in five quarters', unit: '₹ crore', x: SQ.filter(q => q.orderBook).map(q => q.q), series: [{ name: 'Order book', values: SQ.filter(q => q.orderBook).map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Company presentations and calls' },
      { type: 'donut', title: 'Order book mix at Jun-2026: 93% India', unit: '% of ₹1,529 cr', x: ['India', 'International'], series: [{ name: 'Share', values: [93, 7], fmt: 'pct0' }], source: 'Q1FY27 presentation' },
    ] },
    { callout: '**So what:** the add-on is worth about one year of today\'s non-BSNL revenue and the inventory for it is already on the balance sheet, so it releases cash (inventory → receivable → cash) more than it adds profit (28% contribution on our numbers). Two cautions: the APO took ~11 months to become an LoI, and BSNL\'s earlier payments came only with acceptance milestones. We assume ₹800 cr of deliveries in H2FY27 and the rest in FY28E.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real technology, no scale; protected mainly by policy',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Verdict'], wide: [0], rows: D.moat.scores.map(([a, v]) => [a, v]), source: 'GAM Research, from AR FY26 and company calls' } },
    { p: '**For:** 25 years of in-house optical and access design; a 4G/5G RAN stack proven on ~100,000 BSNL sites (management: "an endorsement of our product scalability and reliability"); 722 patent filings, 380 granted; Tata ownership and trusted-source status; an installed base that brings AMC and upgrade revenue. **Against:** Tejas\'s whole revenue in FY26 was smaller than one large tender; R&D of ~₹600 cr a year is tiny next to global vendors\'; Indian private operators have not bought its radios; and its biggest win depended on a government policy to use a domestic stack.' },
    { callout: `**Verdict: ${rup(D.moat.verdict)}**` },
  ],
};

module.exports = { lines, orders, moat };
