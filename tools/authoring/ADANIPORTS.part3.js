// Adani Ports report, part 3: the segments (domestic ports, international ports, logistics and marine) and the moat.
const X = require('./ADANIPORTS.ctx');
const { C, F, AS, SA, QS, Q1, n0, n1, yr, MULT, shares, SEGK } = X;
const Q = C.q1fy27, G = C.guidance;
const segName = Object.fromEntries(AS.segments.map(s => [s.key, s.name]));
const hk = { dom: ['domRev', 'domEbitda'], intl: ['intlRev', 'intlEbitda'], log: ['logRev', 'logEbitda'], mar: ['marRev', 'marEbitda'], sez: ['sezRev', 'sezEbitda'] };
const qs = QS.filter(q => q.domEbitda != null);
const segTable = {
  exhibit: { type: 'table', title: 'Segment build (₹ crore; checked against the model)', head: ['Segment', '', 'FY25', 'FY26', 'Q1FY27', ...F.years], rows: SEGK.flatMap(k => [
    [`**${segName[k]}**`, 'Revenue', n0(yr('FY25')[hk[k][0]]), n0(yr('FY26')[hk[k][0]]), n0(Q1[hk[k][0]]), ...F.seg[k].revenue.map(n0)],
    ['', 'EBITDA', n0(yr('FY25')[hk[k][1]]), n0(yr('FY26')[hk[k][1]]), n0(Q1[hk[k][1]]), ...F.seg[k].adjEbitda.map(n0)],
    ['', 'Margin', ...['FY25', 'FY26'].map(f => n1(yr(f)[hk[k][1]] / yr(f)[hk[k][0]] * 100) + '%'), n1(Q1[hk[k][1]] / Q1[hk[k][0]] * 100) + '%', ...F.seg[k].adjEbitda.map((e, i) => n1(e / F.seg[k].revenue[i] * 100) + '%')],
  ]).concat([{ hl: true, cells: ['**Group**', '**EBITDA**', `**${n0(yr('FY25').coEbitda)}**`, `**${n0(yr('FY26').coEbitda)}**`, `**${n0(Q1.coEbitda)}**`, ...F.ebitda.map(v => `**${n0(v)}**`)] }]),
  source: 'Company segment disclosure (FY25 on Screener\'s basis, without the ₹603 cr Ennore stake gain); GAM estimates. Our reasons for each driver are in the Excel Assumptions sheet.' },
};

const ports = {
  id: 'ports', nav: 'Domestic ports', kicker: 'The core business', title: `Domestic ports: 73% EBITDA margins on ${n0(C.business.capacity.total)} MMT of capacity; pricing grew faster than volume in Q1FY27`,
  blocks: [
    { p: `Domestic ports earned ₹${n0(yr('FY26').domEbitda)} cr of EBITDA in FY26, ${n0(yr('FY26').domEbitda / yr('FY26').coEbitda * 100)}% of the group, on ₹${n0(yr('FY26').domRev)} cr of revenue. In Q1FY27 revenue rose ${n0((Q1.domRev / QS.find(q => q.q === 'Q1FY26').domRev - 1) * 100)}% to ₹${n0(Q1.domRev)} cr while volume rose only ${n1((Q.domVol / Q.domVolPrev - 1) * 100)}% to ${n1(Q.domVol)} MMT: Mundra +${n1((Q.mundraVol / Q.mundraVolPrev - 1) * 100)}%, the other ports ${n1((Q.nonMundraVol / Q.nonMundraVolPrev - 1) * 100)}% (Krishnapatnam ${Q.krishnapatnam}). The gap is price and services: storage on Gulf-bound containers held at Mundra, emergency and fuel surcharges, and more value-added services. Some of it (storage, surcharges) may not last once Gulf shipping normalises.` },
    { exhibit: { type: 'table', title: 'Port clusters, Q1FY27 vs Q1FY26 (₹ crore)', head: ['Cluster', 'Revenue Q1FY27', 'Revenue Q1FY26', 'EBITDA Q1FY27', 'EBITDA Q1FY26', 'Margin Q1FY27'], rows: Q.clusters.map(c => [c[0], n0(c[1]), n0(c[2]), n0(c[3]), n0(c[4]), n1(c[3] / c[1] * 100) + '%']), source: `Q1FY27 presentation (29-Jul-2026). ${Q.clustersNote}` } },
    { pair: [
      { type: 'column', title: 'Domestic ports EBITDA by quarter: ₹4,600-5,200 cr', unit: 'EBITDA (₹ crore)', x: qs.map(q => q.q), series: [{ name: 'Domestic ports', values: qs.map(q => q.domEbitda), fmt: 'num' }], labels: 'all', source: 'Company segment disclosure (quarters where published)' },
      { type: 'line', title: 'All-India cargo share: 27-28%, containers ~45%', unit: '% of India\'s port cargo', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'All cargo', values: [yr('FY25').share, yr('FY26').share, Q1.share], fmt: 'pct' }, { name: 'Containers', values: [yr('FY25').contShare, yr('FY26').contShare, Q1.contShare], fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: 'Company presentations' },
    ] },
    { callout: `**Our view:** we forecast domestic ports revenue +${AS.segments[0].growth.join('% / +')}% in FY27-29E (volume ~5-7% plus price and services) at a ${AS.segments[0].marginPct.join(' / ')}% margin: ₹${F.seg.dom.adjEbitda.map(n0).join(' / ')} cr of EBITDA. Management's Ambition 2031 aims for 1,000 MMT of domestic capacity by Dec-2030 and 850 MMT of volume (from 451 MMT): that needs ~13% a year, double what APSEZ has delivered in FY25-26. We do not assume it.` },
  ],
};

const beyond = {
  id: 'beyond', nav: 'International, logistics, marine', kicker: 'Beyond Indian ports', title: `International ports, logistics and marine: ${n0((yr('FY26').intlRev + yr('FY26').logRev + yr('FY26').marRev) / yr('FY26').sales * 100)}% of FY26 revenue, ${n0((yr('FY26').intlEbitda + yr('FY26').logEbitda + yr('FY26').marEbitda) / yr('FY26').coEbitda * 100)}% of EBITDA, most of the growth and most of the risk`,
  blocks: [
    { p: `**International ports.** ${C.business.intl.map(r => `${r[0]}${r[1] ? ` (${r[1]} MMT)` : ''}: ${r[2]}`).join('; ')}. Q1FY27 volume ${n1(Q.intlVol)} MMT (Australia ${Q.intlSplit.Australia}, Colombo ${Q.intlSplit.Colombo}, Tanzania ${Q.intlSplit.Tanzania}, Haifa ${Q.intlSplit.Haifa}); revenue ₹${n0(Q1.intlRev)} cr and EBITDA ₹${n0(Q1.intlEbitda)} cr (${n1(Q1.intlEbitda / Q1.intlRev * 100)}% margin, ${n1(yr('FY26').intlEbitda / yr('FY26').intlRev * 100)}% in FY26). ROCE was 8% in FY26 (company). NQXT is a coal export terminal in Queensland with long take-or-pay contracts; it was bought from the promoter group (related party). Haifa sits in a war zone: volume fell 24% in Q1FY27.` },
    { p: `**Logistics.** Rail container trains, multi-modal logistics parks, warehouses, trucking and freight forwarding: ₹${n0(yr('FY26').logRev)} cr of revenue in FY26 (${n1(yr('FY26').logEbitda / yr('FY26').logRev * 100)}% margin), ₹${n0(Q1.logRev)} cr in Q1FY27, flat. Rail TEUs fell to ${n0(Q.railTeu)} in Q1FY27 from ${n0(Q.railTeuPrev)} (−${n0((1 - Q.railTeu / Q.railTeuPrev) * 100)}%) as Morbi tile exports to the Gulf stopped; to August the fall was 33% (JM Financial: possible share loss). Ambition 2031 targets ₹${n0(G.fy31.logistics[1])} cr of logistics revenue and ₹${n0(G.fy31.logistics[3])} cr of EBITDA by FY31; we model ₹${n0(F.seg.log.revenue[2])} cr of revenue in FY29E.` },
    { p: `**Marine services.** ${Q.vessels} third-party vessels at Jun-2026 (${Q.vesselsPrev} a year earlier): harbour tugs, dredgers and offshore support vessels, after the Astro Offshore purchase. Revenue ₹${n0(yr('FY26').marRev)} cr in FY26 (+${n0((yr('FY26').marRev / yr('FY25').marRev - 1) * 100)}%), ₹${n0(Q1.marRev)} cr in Q1FY27; margin fell to ${n1(Q1.marEbitda / Q1.marRev * 100)}% from ${n1(yr('FY26').marEbitda / yr('FY26').marRev * 100)}% in FY26 as Gulf offshore work was disrupted. **Port development, SEZ and others** is lumpy land-lease and contract income (₹${n0(yr('FY26').sezRev)} cr in FY26, ₹${n0(Q1.sezRev)} cr in Q1FY27).` },
    segTable,
    { callout: `**Our view:** the new businesses are real and growing fast, but they earned 19-51% margins and 8-13% ROCE (company, FY26) against 73% and 23% in domestic ports. Every rupee of growth that comes from them lowers the group's margin and return. At ${MULT.base}x, each ₹100 cr of Sep-28E EBITDA is worth ~₹${n0(100 * MULT.base / shares)} a share whatever the segment; the street's sum-of-the-parts notes give logistics a higher multiple (10-20x) and international ports a lower one (12-16x).` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: location, scale and long concessions make a real moat in Indian ports; not abroad, and not in logistics',
  blocks: [
    { verdicts: [
      ['Location and draft', 'Strong', 'Mundra serves north-west India\'s hinterland with deep water and rail links; east-coast ports sit next to coal, steel and power plants.', 'Cargo owners build around the port and rarely move.'],
      ['Scale and network', 'Strong', `${n0(C.business.capacity.total)} MMT on three coasts; 27% of India\'s cargo and 45% of containers; can move cargo between coasts (CEO).`, 'Shipping lines and large shippers prefer one partner.'],
      ['Concessions', 'Moderate', 'Long (Mundra to 2031, West Basin to 2040); renewal terms not yet known; state governments decide.', 'A finite moat: watch the Gujarat renewals from 2028.'],
      ['Pricing power', 'Moderate-Strong', 'Domestic revenue +12% on volume +2% in Q1FY27; non-major ports set tariffs commercially.', 'Some of it is temporary (storage, surcharges).'],
      ['International ports', 'Weak-Moderate', 'Single assets in Australia, Sri Lanka, Israel, Tanzania; 8% ROCE; war and country risk.', 'Growth, not moat.'],
      ['Logistics and marine', 'Weak', 'Competitive markets (Concor and private rail operators; global vessel owners); rail share falling in 2026.', 'Feeders for the ports more than stand-alone franchises.'],
      ['Capital access', 'Strong', 'AAA in India; S&P BBB (upgraded Jul-2026), Moody\'s Baa3, Fitch BBB-; net debt 1.9x EBITDA.', 'Can fund ₹19,000 cr a year of capex and buy assets.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 presentations and call; rating agencies as reported by the company' },
    { callout: '**Honest verdict:** in Indian ports APSEZ has a wide moat: the best locations, the biggest network and 73% margins that have held for years. The moat is narrower than it looks for the whole group: nearly a third of revenue now comes from businesses without it, and the concessions that protect the core have end dates. Group ROCE of ~14-16% says the moat earns a premium, but only a modest one, because APSEZ keeps reinvesting at lower returns.' },
  ],
};

module.exports = { ports, beyond, moat };
