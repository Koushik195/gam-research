// JSW Cement report, part 3: GGBS, cement and the North (the business-line build, EBITDA per tonne, sensitivities), moat.
const X = require('./JSWCEMENT.ctx');
const { F, SA, QS, Q1, bld, EPT, MULT, shares, n0, n1, NCI_MV, yr, C } = X;
const yrs = SA.map(a => a.fy);
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple
const A26 = yr('FY26'), A25 = yr('FY25');

const ggbs = {
  id: 'ggbs', nav: 'GGBS', kicker: 'The niche', title: `GGBS: ~84% of India's market, ₹3,700 a tonne, ${n1(A26.ggbsMt)} MT in FY26; growth cut to high single digits for FY27`,
  blocks: [
    { p: `GGBS (ground granulated blast-furnace slag) replaces part of the OPC in ready-mix concrete: Indian standards allow up to 50% (vs ~35% for fly ash), and it gives lower heat, fewer cracks and better durability, which is why metro, bridge and coastal projects specify it (Aug-2026 presentation). JSW pioneered it in India, sells ~84% of the market (company estimate, FY26) and grew volume from 1.38 MT (FY16) to ${n1(A26.ggbsMt)} MT (FY26). Realisation has been steady: ₹${n0(yr('FY23').ggbsNsr)} (FY23), ₹${n0(yr('FY24').ggbsNsr)} (FY24), ₹${n0(A25.ggbsNsr)} (FY25), ₹${n0(A26.ggbsNsr)} (FY26), ₹${n0(Q1.ggbsNsr)} in Q1FY27. It is priced against OPC + fly ash in a concrete mix, not against steel prices: management says higher steel prices bring 'no windfall' (Q4FY26 call). Slag comes from JSW Steel's South and West plants under a five-year contract from Oct-2024 with a price reset every 2.5 years. The company does not disclose GGBS margins; it calls GGBS the higher-margin line.` },
    { pair: [
      { type: 'column', title: 'GGBS volume: 3.85 MT (FY23) → 5.78 MT (FY26) → 7.3 MT (FY29E)', unit: 'GGBS sold (MT)', x: [...yrs, ...F.years], series: [{ name: 'GGBS', values: [...SA.map(a => a.ggbsMt), ...bld.map(r => r.gv)], fmt: 'n1' }], labels: 'all', source: 'Abridged prospectus; AR FY26; GAM estimates' },
      { type: 'column', title: 'Quarterly GGBS volume: the FY26 growth stalled in Q4FY26-Q1FY27', unit: 'GGBS sold (MT)', x: QS.map(q => q.q), series: [{ name: 'GGBS', values: QS.map(q => q.ggbsMt), fmt: 'n2' }], labels: 'all', source: 'Company presentations' },
    ] },
    { p: `**Why growth slowed.** In Q4FY26 slag availability at JSW Steel's Dolvi plant fell short (~0.12 MT of sales lost) and RMC plants in Mumbai and Pune were shut on pollution rules; in Q1FY27 RMC closures, aggregate shortages in the South and labour migration around state elections held GGBS to +2.6% (Q1FY27 call). Management cut FY27 guidance from mid-teens to high single digits; we model ${n1(bld[0].gv)} MT (+${n1((bld[0].gv / A26.ggbsMt - 1) * 100)}%), then +9% a year.` },
    { callout: '**So what:** GGBS is the part of JSW Cement that looks like a moat: one supplier of a by-product with few substitutes in high-spec concrete. But it is not ours to grow at will: volumes follow RMC activity and JSW Steel\'s furnaces, and the slag price is set with a related party. It was ~41% of FY26 volume and will be ~33% by FY29E on our numbers, so its weight in the story falls.' },
  ],
};

const cement = {
  id: 'cement', nav: 'Cement & the North', kicker: 'The core build', title: `Cement: ${n1(A26.cementMt)} MT in FY26, ~${n1(bld[0].cv)} MT in FY27E with Nagaur; EBITDA per tonne ₹${bld.map(r => n0(r.ept)).join(' / ')} in FY27-29E`,
  blocks: [
    { p: `We forecast JSW Cement as one consolidated business built from its lines: cement volume × realisation, GGBS volume × realisation, clinker sold, RMC revenue and ~₹60-80 cr of other operating revenue; EBITDA = total volume × operating EBITDA per tonne (company basis, before other income and the JV share). Cement in the existing South, West and East markets grows ~7% a year (+8% ex-North in Q1FY27). The North adds the rest: Nagaur ran at 55% in Q1FY27 and 68% in June; the extra 1 MTPA starts at the end of Sep-2026 and 2.5 MTPA more by Q4FY28; Fujairah's 1.65-1.7 MTPA grinding unit (within 12 months of the Jul-2026 groundbreaking) and Dolvi's 4 MTPA (15 months from start) follow. Management says the North should earn ₹600-700 a tonne more than the South once stable, and reach EBITDA break-even in Q2FY27.` },
    { exhibit: { type: 'table', title: 'The business-line build (checked against the model)', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Cement volume (MT)', n1(A25.cementMt), n1(A26.cementMt), ...bld.map(r => n1(r.cv))],
      ['Cement realisation (₹/t, presentation basis)', '–', n0(A26.cementNsr), ...bld.map(r => n0(r.cn))],
      ['GGBS volume (MT)', n1(A25.ggbsMt), n1(A26.ggbsMt), ...bld.map(r => n1(r.gv))],
      ['GGBS realisation (₹/t)', n0(A25.ggbsNsr), n0(A26.ggbsNsr), ...bld.map(r => n0(r.gn))],
      ['Clinker sold (MT)', n1(A25.clinkerMt), n1(A26.clinkerMt), ...bld.map(r => n1(r.kv))],
      ['RMC revenue (₹ cr)', n0(A25.rmcRevenue), n0(A26.rmcRevenue), ...bld.map(r => n0(r.rmc))],
      ['Revenue from operations (₹ cr)', n0(A25.revenue), n0(A26.revenue), ...bld.map(r => n0(r.rev))],
      ['Total volume (MT)', n1(A25.totalMt), n1(A26.totalMt), ...bld.map(r => n1(r.vol))],
      ['Operating EBITDA per tonne (₹)', n0(A25.opEbitdaPerT), n0(A26.opEbitdaPerT), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**Operating EBITDA (₹ cr)**', `**${n0(A25.opEbitda)}**`, `**${n0(A26.opEbitda)}**`, ...bld.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'AR FY26 and prospectus KPIs; Q4FY26 call (FY26 realisations); GAM estimates. FY25 cement realisation was published only on the KPI basis (₹4,518/t).' } },
    { pair: [
      { type: 'column', title: 'Cement realisation by quarter (₹/t): ₹4,450-4,950, highest in Q1FY27 on the North mix', unit: '₹ per tonne', x: QS.map(q => q.q), series: [{ name: 'Cement', values: QS.map(q => q.cementNsr), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Cement volume by quarter (MT): +26.5% YoY in Q1FY27 with Nagaur', unit: 'Cement sold (MT)', x: QS.map(q => q.q), series: [{ name: 'Cement', values: QS.map(q => q.cementMt), fmt: 'n2' }], labels: 'all', source: 'Company presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹100', `±₹${perT(100)} cr`, `±₹${perSh(100)}`],
      ['Cement volume ±1 MT (at ~₹1,000/t)', '±₹100 cr', `±₹${n0(100 * MULT.base / shares)}`],
      ['Cement price ±1% (~₹49/t) with costs unchanged', `±₹${n0(49 * (bld[1].cv + bld[2].cv) / 2 / 10)} cr`, `±₹${n0(49 * (bld[1].cv + bld[2].cv) / 2 / 10 * MULT.base / shares)}`],
      ['Rajasthan incentive ±₹50 cr a year', '±₹50 cr', `±₹${n0(50 * MULT.base / shares)}`],
      ['Multiple ±1x', '–', `±₹${n0(1 * (bld[1].ebitda + bld[2].ebitda) / 2 / shares)}`],
    ], source: 'GAM Research' } },
    { callout: `**Our view:** ₹${n0(bld[1].ept)}/t in FY28E assumes Nagaur reaches ~75% utilisation at a North margin, fuel normalises and green power reaches ~60%; against that, three new grinding units start up and GGBS falls as a share of the mix. Kotak sits at ₹1,080; PL's and BOBCAPS' FY28E EBITDA bracket ours. Each ₹100/t is worth ~₹${perSh(100)} a share.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real but narrow moat in GGBS; the cement business has none yet',
  blocks: [
    { verdicts: [
      ['GGBS franchise', 'Strong', '~84% market share; slag from JSW Steel under a five-year contract; plants co-located with the steel works; BIS and project approvals in place.', 'Steady prices and volumes, but supply and price set with a related party.'],
      ['Cost and carbon', 'Moderate-Strong', 'Clinker factor 51-55% vs ~70% for the industry; CO2 268-269 kg/t, the lowest in India; green power 30% → 60%+.', 'Lower fuel exposure; no proven price premium.'],
      ['Cement brand and distribution', 'Weak-Moderate', '9,800+ dealers; trade share 51%; only now an \'A-category\' brand in the North after heavy marketing (~₹130 cr in FY27).', 'Price-taker against UltraTech, Shree, Ambuja.'],
      ['Scale', 'Weak', '24.1 MTPA incl. GGBS vs ~200 MTPA (UltraTech) and ~109 MTPA (Adani group).', 'Plans to reach 43.5 MTPA by FY30.'],
      ['Group synergies', 'Moderate', 'Slag (JSW Steel), power (JSW Energy), ports (JSW Infrastructure), captive RMC for group projects.', 'Real cost help; also a governance watch-point.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls' },
    { callout: '**Honest verdict:** the GGBS business has a narrow moat built on access to slag, and JSW Cement has the best carbon profile in Indian cement. Neither has yet shown up as superior returns: operating ROCE was 9.6% in FY26 (company), below the cost of capital. The cement business has no moat: it is a new brand fighting for share in the North with heavy marketing.' },
  ],
};

module.exports = { ggbs, cement, moat };
