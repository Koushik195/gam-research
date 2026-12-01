// Aegis Vopak Terminals report, part 3: liquids, gas terminals (LPG and ammonia), capacity pipeline, moat.
const X = require('./AEGISVOPAK.ctx');
const { C, D, F, AS, SA, SQ, yr, BL, thG, n0, n1, pc } = X;
const A26 = yr('FY26'), A25 = yr('FY25');
const yrs = [...SA.map(a => a.fy), ...F.years];

const liquids = {
  id: 'liquids', nav: 'Liquid terminals', kicker: 'Segment', title: `Liquids: rent per cbm, ~71% margins, and JNPA doubles the rate on new tanks`,
  blocks: [
    { p: `Liquid revenue fell slightly in FY25 (₹${n0(A25.liqRev)} cr vs ₹356 cr) and then rose ${pc((A26.liqRev / A25.liqRev - 1) * 100)} to ₹${n0(A26.liqRev)} cr in FY26 as new Mangalore tanks (75,000 cbm) and JNPA plot 1 filled; Q1FY27 was ₹${n1(SQ[4].liqRev)} cr (+31% y/y) with no new capacity, on mix and JNPA maturing. Management says liquids earn on capacity, not occupancy: customers hire tanks whether or not they use them, and ₹3,000 per cbm a year is a good blended rate. JNPA earns ~₹6,000. EBITDA margin rose from ${A25.liqMargin}% to ${A26.liqMargin}%.` },
    { p: `We model average capacity of ${BL.liqCapAvg.map(n0).join(' / ')}k cbm in FY27-29E (JNPA phase 1 of ~100,000 cbm in Q3FY27 and the rest of 318,100 cbm by early FY28; Kochi +49,577 cbm and Kandla CRL-4 +94,148 cbm in FY28; part of Mangalore's 60,000 cbm in FY29) at ₹${BL.liqRate.map(n0).join(' / ₹')} per cbm: revenue ₹{{F.seg.liq.revenue.0|num}} / {{F.seg.liq.revenue.1|num}} / {{F.seg.liq.revenue.2|num}} cr at a ${AS.segments[0].marginPct.join(' / ')}% margin. Management talks of ~2.2 mn cbm in FY27 and "close to 3" by FY28; that needs projects not yet announced, so we leave it out.` },
    { pair: [
      { type: 'column', title: 'Liquid revenue: ₹440 cr in FY26, ₹{{F.seg.liq.revenue.2|num}} cr by FY29E', unit: 'Liquid revenue (₹ crore)', x: yrs, series: [{ name: 'Liquids', values: [...SA.map(a => a.liqRev), ...F.seg.liq.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company (FY25-26 restated); GAM estimates' },
      { type: 'column', title: 'Average liquid capacity: +30% by FY29E on announced projects', unit: 'Average capacity (000 cbm)', x: ['FY26', ...F.years], series: [{ name: 'Capacity', values: [1630, ...BL.liqCapAvg], fmt: 'num' }], labels: 'all', source: 'Company presentations (1,674k cbm at Mar-26; FY26 average ~1,630k estimated); GAM estimates' },
    ] },
  ],
};

const gas = {
  id: 'gas', nav: 'Gas terminals (LPG, ammonia)', kicker: 'Segment', title: 'Gas terminals: a ₹1,200-a-tonne toll on LPG imports; the war cut volumes, not the fee',
  blocks: [
    { p: `The gas division earns a throughput fee of ~₹1,175 a tonne (₹1,200 from the promoters), the same at every terminal. LPG stays in the tank three or four days, so the business is about turns: AVTL's new cryogenic terminals at Mangalore (82,000 t, able to handle ~6 mn t a year) and Pipavav (48,000 t, ~4 mn t) can turn 70-100 times a year against 26-30 for older terminals, and Kandla became VLGC-compliant in Dec-2025. Throughput was 3.3 mn t in FY25 and ${n1(A26.throughput / 1000)} mn t in FY26 (restated with Haldia), about a tenth of India's LPG demand; gas EBITDA ₹${n0(A26.gasEbitda)} cr at ${A26.gasMargin}%. The war cut India's imports: Q1FY27 throughput was ~0.9 mn t and gas revenue ₹${n1(SQ[4].gasRev)} cr (−3.5% y/y), though AVTL lost less than the market because its terminals sit on several coasts and its group partner's ships were not stuck in the Gulf.` },
    { p: `We model throughput of ${BL.throughput.map(t => n1(t / 1000)).join(' / ')} mn t (${thG.map(pc).join(' / ')}) in FY27-29E, below management's "at least 25%" a year for FY27 because imports were still 15-20% short in August, and ahead of it in FY28E as the Kandla-Gorakhpur and Haldia-Panagarh pipelines and the Pipavav VLGC jetty work through. Revenue per tonne ₹${BL.gasRate.map(n0).join(' / ₹')}; ammonia revenue ₹${BL.ammonia.join(' / ')} cr (36,000 t terminal, ~1 mn t a year theoretical, 20-25% use in year one, 2.5-3x LPG's realisation). Gas revenue ₹{{F.seg.gas.revenue.0|num}} / {{F.seg.gas.revenue.1|num}} / {{F.seg.gas.revenue.2|num}} cr at an 84% margin.` },
    { pair: [
      { type: 'column', title: `Throughput: ${n1(A26.throughput / 1000)} mn t in FY26, ${n1(BL.throughput[2] / 1000)} mn t by FY29E in our model`, unit: 'LPG throughput (mn t)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Throughput', values: [3.3, 3.9, ...BL.throughput.map(t => t / 1000)], fmt: 'n1' }], labels: 'all', source: 'Company (restated with HALPG); GAM estimates' },
      { type: 'column', title: 'Gas EBITDA: ₹415 cr in FY26, ₹{{F.seg.gas.adjEbitda.2|num}} cr by FY29E', unit: 'Gas segment EBITDA (₹ crore)', x: yrs.slice(2), series: [{ name: 'Gas EBITDA', values: [A25.gasEbitda, A26.gasEbitda, ...F.seg.gas.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY26 MD&A and Note 35; GAM estimates' },
    ] },
    { callout: '**Why throughput is the swing factor:** each 0.5 mn t of LPG is ~₹61 cr of revenue and ~₹51 cr of EBITDA, about 4% of our Sep-28E EBITDA. Management has hit 30-40% growth before (FY25-26), but in the war year every rupee of the ramp is a forecast, not a result.' },
  ],
};

const growth = {
  id: 'growth', nav: 'Capacity pipeline', kicker: 'Growth', title: 'The pipeline: JNPA, Kochi, CRL-4, ammonia, and a US$5 bn plan that is mostly unnamed',
  blocks: [
    { exhibit: { type: 'table', title: 'Projects announced by 30-Sep-2026', head: ['Port', 'Project', 'Timing (latest guidance)'], wide: [1], rows: C.projects, source: 'Q4FY26 and Q1FY27 calls and presentations' } },
    { p: `Management says gross block will reach ~₹10,000 cr (US$1.2 bn) by Mar-2027, that capex runs at ₹4,000-5,000 cr a year for two years, and that US$5 bn will be invested by 2030-31, entering five more ports (to 12), inland depots, strategic storage and industrial terminals; it also says it is "very close" to closing several organic and inorganic deals. We model capex of ₹${AS.capex.map(n0).join(' / ')} cr (announced projects and maintenance) and only the EBITDA those projects earn. The rest of the plan is neither in our capex nor in our EBITDA: it could add value if new terminals earn ~13-15% EBITDA on cost, but management's own funding plan (at most US$3 bn of debt; equity to US$2 bn from ~US$0.5 bn at Mar-26) implies ~US$1.5 bn (~₹13,000 cr) of new equity and retained profit.` },
    { callout: '**Execution has slipped once already:** in Jun-2026 management expected most of JNPA\'s 318,100 cbm to run for six months of FY27; in Aug-2026 the first ~100,000 cbm was put at Q3FY27. Each quarter of delay on the full 318,100 cbm costs up to ~₹45-50 cr of revenue at JNPA\'s ~₹6,000/cbm.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: a real infrastructure franchise, but a capital-heavy one with ~8% returns today',
  blocks: [
    { verdicts: [
      ['Port locations and permits', 'Strong', D.moat.location, 'Hard to replicate quickly; protects volumes.'],
      ['LPG scale and speed', 'Strong', D.moat.lpg, 'Incremental imports flow to AVTL first.'],
      ['Parents', 'Moderate', D.moat.parents, 'Customer access and know-how; also related-party dependence.'],
      ['Pricing power', 'Weak', 'LPG tariff standardised (~₹1,200/t) and did not rise in the war; liquids priced by port and product against IMC, JSW and port tanks', 'Growth comes from volume and capacity, not price.'],
      ['Contract terms', 'Moderate', 'Mostly open-access, not long-term (management prefers it); HPCL at Haldia to 2038; Hindustan Zinc ammonia and a Pipavav liquids take-or-pay for 15 years', 'Less locked-in revenue than a typical terminal owner.'],
      ['Returns', 'Weak (so far)', 'ROCE 8-9% in FY23-26, below the ~11% cost of capital', 'The moat has not yet shown up in returns.'],
    ], head: ['Source', 'Strength', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Company; GAM Research' },
    { callout: `**Verdict:** ${D.moat.verdict}` },
  ],
};

module.exports = { liquids, gas, growth, moat };
