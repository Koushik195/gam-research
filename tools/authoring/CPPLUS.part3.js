// Aditya Infotech report, part 3: brands and revenue build (CP PLUS vs Dahua), capacity and localisation, moat.
const X = require('./CPPLUS.ctx');
const { C, D, F, SA, SQ, n0, n1, LINES, cpShare, BL } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const hist = SA;

const segments = {
  id: 'brands', nav: 'Brands & revenue build', kicker: 'Revenue build', title: 'CP PLUS carries the company; Dahua is being run down',
  blocks: [
    { p: `The company reports one segment, so we build revenue from the two parts management talks about: the CP PLUS own brand and "other" revenue, mostly Dahua distribution. ${rup(BL._cpplusWhy)}` },
    { exhibit: { type: 'table', title: 'Revenue build (₹ crore)', head: ['', ...hist.map(a => a.fy), ...F.years], rows: [
      ['CP PLUS own brand', ...hist.map(a => (a.cpplusPct ? n0(a.rev * a.cpplusPct / 100) : '–')), ...LINES.cpplus.map(n0)],
      ['  share of revenue', ...hist.map(a => (a.cpplusPct ? a.cpplusPct + '%' : '–')), ...cpShare.map(v => n1(v) + '%')],
      ['Other (mainly Dahua distribution)', ...hist.map(a => (a.cpplusPct ? n0(a.rev * (1 - a.cpplusPct / 100)) : '–')), ...LINES.other.map(n0)],
      ['  Dahua, % of revenue (MOSL chart, approx.)', ...hist.map(a => (a.dahuaPct != null ? '~' + a.dahuaPct + '%' : '–')), '–', '–', '–'],
      { hl: true, cells: ['**Revenue**', ...hist.map(a => `**${n0(a.rev)}**`), ...F.sales.map(v => `**${n0(v)}**`)] },
      ['  growth', ...hist.map((a, i) => (i ? `${Math.round((a.rev / hist[i - 1].rev - 1) * 100)}%` : '–')), ...F.salesGrowth.map(v => n1(v) + '%')],
      { hl: true, cells: ['**Operating EBITDA margin**', ...hist.map(a => n1(a.opm) + '%'), ...F.ebitdaMargin.map(v => n1(v) + '%')] },
    ], source: 'Screener.in; company calls (CP PLUS share); MOSL initiation (Dahua share from RHP-based chart); GAM estimates. No brand-level margins are disclosed.' } },
    { exhibit: { type: 'table', title: 'Quarterly record', head: ['Quarter', 'Revenue (₹ cr)', 'YoY', 'Op. margin', 'CP PLUS share', 'IP share of CP PLUS', 'Capacity (mn/month)'], rows: SQ.map((q, i) => [q.q, n0(q.rev), i >= 4 ? `+${Math.round((q.rev / SQ[i - 4].rev - 1) * 100)}%` : '–', n1(q.opm) + '%', q.cpplusPct ? q.cpplusPct + '%' : '–', q.ipPct ? q.ipPct + '%' : '–', q.capacityMnMo ?? '–']), source: 'Screener.in; Q1FY26-Q1FY27 calls' } },
    { callout: `**So what:** with Dahua close to gone, from FY28 almost all growth must come from CP PLUS selling more cameras into a market growing 15-17% a year in units. Our FY28E (+{{F.salesGrowth.1|pct0}}) and FY29E (+{{F.salesGrowth.2|pct0}}) assume the share gains slow sharply from a ~45% base; MOSL assumes the share keeps rising to 58%+ by FY28E.` },
  ],
};

const capacity = {
  id: 'capacity', nav: 'Capacity & localisation', kicker: 'Manufacturing', title: 'Capacity: 2.5 mn units a month, ~90% used; doubling by FY28 with the QIP money',
  blocks: [
    { exhibit: { type: 'table', title: 'Manufacturing and localisation (status at 30-Sep-2026)', head: ['Project', 'What we know (dated sources)'], wide: [1], rows: [
      ['Kadapa camera plant (AIL Dixon)', 'Installed 24 mn to 30 mn units a year by Q2FY27 (AR FY26); 2.5 mn a month, 85-90% utilised in Aug-2026; 42 assembly, 4 MI and 12 SMT lines by end-Aug-2026 (Q1FY27 call)'],
      ['Capacity plan', 'About 2x by FY28: Kadapa Phase III (land being acquired), Greater Noida cluster (land applied for), leased Noida Sector 68 site by Q4FY27; HD-analogue job work (~0.5 mn a month) moved to EMS partners (Q4FY26 and Q1FY27 calls)'],
      ['Housings and enclosures', '30 mn parts a year at Kadapa; Phase 1 by Q2FY27 / Q3FY27, Phase 2 by Q4FY27; ~₹75 cr (MOSL)'],
      ['Lenses', 'Assembly line of 0.5 mn a month (to 1 mn); trials; a fully automated plant under study (Q4FY26 and Q1FY27 calls)'],
      ['Cables (JV with Orient Cables)', 'Corelink Cable Technology, 50:50, ~1 lakh sq ft in Rajasthan, production by Mar-2027; LAN/coaxial cables ~5% of CP PLUS revenue as attached sales (Q1FY27 call)'],
      ['Chips', 'L&T Semiconductor: 9 mn IP cameras on its Indian-designed vision SoC over three years; Qualcomm: AI edge platform (Q4FY26 call)'],
      ['QIP-funded capex', `${rup(C.qip.use)}; ₹1,500 cr raised on 25-Sep-2026. Our capex: ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr for FY27-29E`],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls; MOSL (19-Aug-2026); Bar & Bench (30-Sep-2026)' } },
    { pair: [
      { type: 'column', title: 'Kadapa capacity: 1.5 to 2.5 mn units a month in four quarters', unit: 'mn units a month', x: SQ.filter(q => q.capacityMnMo).map(q => q.q), series: [{ name: 'Capacity', values: SQ.filter(q => q.capacityMnMo).map(q => q.capacityMnMo), fmt: 'n1' }], labels: 'all', source: 'Company calls' },
      { type: 'column', title: 'Annual capacity: 10 mn (FY23) to 30 mn units (FY27)', unit: 'mn units a year', x: [...SA.map(a => a.fy), 'FY27E'], series: [{ name: 'Capacity', values: [...SA.map(a => a.capacityMnYr), 30], fmt: 'n1' }], labels: 'all', source: 'MOSL Exhibit 13 (company data); AR FY26' },
    ] },
    { callout: '**So what:** the plant is nearly full, so FY27 growth comes partly from price. The QIP gives the company money to double capacity, but it also changes the business: from a brand that leaned on Dixon\'s manufacturing know-how to one that runs several plants and makes its own parts. Execution risk rises with the capex.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: brand and dealers are real; the rest is regulation',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Verdict'], wide: [1], rows: [
      ['Brand', rup(D.moat.brand)], ['Distribution and service', rup(D.moat.distribution)], ['Regulation (STQC)', rup(D.moat.regulation)], ['Scale and purchasing', rup(D.moat.scale)], ['Technology', rup(D.moat.technology)],
    ], source: 'GAM Research, from AR FY26 and company calls' } },
    { callout: `**Verdict: ${rup(D.moat.verdict)}** Management says the same: "it's not as if there is no competition" (Q1FY27 call).` },
  ],
};

module.exports = { segments, capacity, moat };
