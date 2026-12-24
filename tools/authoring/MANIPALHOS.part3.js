// Manipal report, part 3: network KPIs and regions, Sahyadri, expansion pipeline, competitive advantage scorecard.
const X = require('./MANIPALHOS.ctx');
const { C, D, SG, n0, n1, Q1, AK, NW, BL, YRS, F } = X;
const R = SG.regions;

const network = {
  id: 'network', nav: 'Network & KPIs', kicker: 'Operations', title: 'Volume-led growth: in-patients +39% in Q1FY27, occupancy 65%, stays of 2.7 days',
  blocks: [
    { p: `Revenue is beds in use × occupancy × revenue per occupied bed-day (ARPOB). In Q1FY27: ${n0(Q1.operationalBeds)} operational beds (Q1FY26 ${n0(Q1.operationalBedsPrior)}), occupancy ${Q1.occupancyPct}% (${Q1.occupancyPriorPct}%), ARPOB ₹${n0(Q1.arpob)} (₹${n0(Q1.arpobPrior)}); ₹${n0(Q1.arpobExSahyadri)} excluding Sahyadri (+8.7%). In-patients rose to ${Q1.ipVolumeK}k (+39%) and out-patients to ${n0(Q1.opVolumeK)}k (+26%). Oncology rose from ${Q1.oncologyPriorPct}% to ${Q1.oncologyPct}% of in-patient revenue, growing 62%.` },
    { exhibit: { type: 'table', title: 'Region scorecard, Q1FY27 vs Q1FY26 (hospital business)', head: R.cols, rows: R.rows.map(r => [r[0], n0(r[1]), n0(r[2]), `+${r[3]}%`, n0(r[4]), n0(r[5]), `${r[6]}%`, `${r[7]}%`]), source: R.src } },
    { pair: [
      { type: 'column', title: 'In-patient volumes: +26% a year FY24-26', unit: 'In-patients (\'000)', x: SG.annual.map(a => a.fy), series: [{ name: 'In-patients', values: SG.annual.map(a => a.ipVolumeK), fmt: 'num' }], labels: 'all', source: 'RHP KPI table' },
      { type: 'line', title: 'Average stay: 2.93 → 2.7 days', unit: 'ALOS (days)', x: [...SG.annual.map(a => a.fy), 'Q1FY27'], series: [{ name: 'ALOS', values: [...SG.annual.map(a => a.alos), Q1.alos], fmt: 'n1' }], labels: 'all', min: 2, max: 3.5, source: 'RHP; Q1FY27 presentation' },
    ] },
    { callout: '**Reading the regions:** Karnataka (the home market, ~45% of revenue) grew 23% with new Bengaluru greenfields; Maharashtra-Goa quadrupled because of Sahyadri; East India (AMRI, Medica) grew 17% with flat beds, i.e. better occupancy and price. The rest of India runs at 72% occupancy: little spare capacity there.' },
  ],
};

const S = Q1.sahyadri;
const sahyadri = {
  id: 'sahyadri', nav: 'Sahyadri', kicker: 'The big acquisition', title: 'Sahyadri: ~11% of revenue at 17.5% margin; the swing factor for FY27-28',
  blocks: [
    { p: `Manipal bought a majority of Sahyadri Hospitals (Pune region; seven hospitals in Pune plus Nashik and others) from Ontario Teachers' on ${S.acquired === '2025-10-03' ? '3-Oct-2025' : S.acquired}, funded with ₹5,553 cr of NCDs subscribed by DBS Bank (repaid from the IPO). About 10% is still held by minority shareholders; the IPO earmarks ₹574 cr to buy them out. In Q1FY27 Sahyadri earned revenue of ₹${S.revenue} cr (+${S.growthPct}%) and EBITDA of ₹${S.ebitda} cr (${S.marginPct}% margin, +19%); ARPOB ₹${n0(S.arpob)} (+14.7%), occupancy ${S.occupancyPct}%, ALOS ${S.alos} days (−7.6%).` },
    { p: `The plan (integration over ${S.integration}): central procurement, the Manipal clinical playbook (moving up the complexity of CONGO-R cases), 82 clinicians added and 58 working across both brands, digital channels, and rebranding. Nashik added 103 beds plus a LINAC and PET-CT in Q1; a Wakad (Pune) greenfield is under construction. Management will not give a margin target or timeline: closing the gap to the network "is sometime away".` },
    { exhibit: { type: 'table', title: 'What Sahyadri is worth to the numbers (GAM estimates)', head: ['Sahyadri margin', 'Sahyadri EBITDA, FY28E (₹ cr)', 'Group FY28E EBITDA effect', 'Per share at our multiple'], rows: [17.5, 20, 22.5, 25].map(m => { const rev = 1650, e = rev * m / 100, d = e - rev * 0.21; return [`${m}%`, n0(e), `${d >= 0 ? '+' : '−'}₹${n0(Math.abs(d))} cr vs our ~21%`, `${d >= 0 ? '+' : '−'}₹${Math.abs(Math.round(d * X.evMult / F.shares))}`]; }), source: 'GAM Research: Sahyadri FY28E revenue ~₹1,650 cr (Q1FY27 run-rate +13% a year); our base assumes ~21% by FY28E' } },
  ],
};

const expansion = {
  id: 'expansion', nav: 'Expansion', kicker: 'Growth plan', title: '~3,000 beds in 3-4 years for ~₹4,000 cr: mostly greenfield and brownfield',
  blocks: [
    { p: `Guidance (21-Aug-2026): ${C.guidance.beds}. Capex: ${C.guidance.capexFY27}; ${C.guidance.capexMulti}. Leverage: ${C.guidance.leverage}.` },
    { exhibit: { type: 'table', title: 'Our bed build (assumptions.json businessLines)', head: ['', ...YRS], rows: [
      ['Operational beds (year average)', ...NW.opBeds.map(n0)], ['Occupancy', ...NW.occupancyPct.map(v => `${v}%`)], ['ARPOB (₹/day)', ...NW.arpob.map(n0)],
      ['HealthMap and other (₹ cr)', ...BL.other.map(n0)], { hl: true, cells: ['**Revenue (₹ cr)**', ...X.bedRev.map(n0)] },
    ], source: 'GAM Research; FY26 actual: 6,227 beds, 64.5%, ₹68,938 (RHP)' } },
    { callout: `**Our view:** the bed plan is credible (two Bengaluru greenfields broke even in months 2 and 5 and ran at 13% margin in Q1FY27) and cheap per bed (~₹1.3 cr). We assume operational beds rise ~600 a year, slower than licensed beds, and occupancy only edges up to 66%. Kinder (₹130 cr for 100 beds, ~₹22 cr of revenue a year) is a capacity buy, not an earnings buy.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real scale and efficiency; pricing power still to prove',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'RHP; Q1FY27 presentation and call; GAM Research' } },
    { callout: '**Verdict:** a moderate moat. Network density in Bengaluru, Kolkata and Pune and very short stays give Manipal lower costs per patient than most peers. It does not yet earn premium prices, and its returns on capital are diluted by what it paid for acquisitions. Bengaluru, its biggest market, is also where brokers flag rising competition (Jefferies, 10-Sep-2026) and HSBC flags competition for top doctors.' },
  ],
};

module.exports = { network, sahyadri, expansion, moat };
