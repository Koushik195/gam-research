// Balrampur report, part 3b: the PLA bioplastics project (capacity, capex, timeline, economics, incentives, our build) and the
// competitive-advantage scorecard.
const X = require('./BALRAMCHIN.ctx2');
const { n0, n1, n2, C, D, YRS, PLA, BP, SEGF, rup, ebSepBase, plaSep, MULT, SHARES } = X;
const PL = C.pla;
const plaShare = i => SEGF.pla.adjEbitda[i] / X.F.ebitda[i] * 100;

const pla = {
  id: 'pla', nav: 'PLA bioplastics', kicker: 'Segment: PLA', title: `PLA: India's first 80,000-tonne bioplastic plant, ₹3,080 cr (three-quarters of net worth), starting December 2026; we model ${n0(PLA[2].t / 1000)},000 tonnes and ₹${n0(PLA[2].e)} cr of EBITDA by FY29E, below management's 35% margin`,
  blocks: [
    { p: `Polylactic acid is a plastic made by fermenting sugar into lactic acid and polymerising it. It is compostable under industrial conditions and replaces petroleum plastics in packaging films, carry and garbage bags, straws, cutlery, cups, bottles and 3D-printing filament. Balrampur announced the project in February 2024 and has kept enlarging it: capacity was optimised from 75,000 to **${n0(PL.capacityTpa)} tonnes a year** and the budget rose by ₹${PL.capexRevision} cr in April 2026 to **₹${n0(PL.capexCr)} cr**, funded by ₹${n0(PL.funding.debt)} cr of term loans and ₹${n0(PL.funding.equityAndAccruals)} cr of equity and internal cash (including the ₹450 cr preferential issue). Spend went from ₹${n0(PL.spent[0][1])} cr (Oct-2025) to ₹${n0(PL.spent[1][1])} cr (Apr-2026) and ₹${n0(PL.spent[2][1])} cr (Jul-2026); committed purchase orders were ₹${n0(PL.committedPurchases)} cr. By July civil works were ~92% and equipment erection ~68% complete. **Timeline:** lactic acid in October 2026 and PLA in December 2026 (CMD, 12-Aug-2026), with saleable production from January and ~40% average utilisation in January-March 2027 ('should be easily achievable'). **Economics, as management describes them:** ~₹2,000 cr of revenue at full capacity (~₹2.5 lakh a tonne) and a 35% EBITDA margin without counting subsidies, helped by captive sugar, steam and power at Kumbhi. **Market:** 175+ customers targeted and 100+ served with imported PLA (₹${n1(X.fy26.plaRev)} cr of trading revenue in FY26), 25+ of 30+ customer trials completed, BIS standards for PLA straws and bags, a first government order (Lucknow Cantonment Board), and talks on pan-masala packaging that 'could largely' absorb the capacity if rules require compostable pouches. The segment lost ₹${n1(-PL.segmentPbit.FY26)} cr in FY26 and ₹${n1(-PL.segmentPbit.Q1FY27)} cr in Q1FY27 (business development, samples, swap marked to market).` },
    { exhibit: { type: 'table', title: 'The UP Bio Plastic Industrial Policy 2024: what Balrampur can claim (Letter of Comfort from Invest UP)', head: ['Incentive', 'Terms', 'In our numbers?'], wide: [1], rows: [
      ['Capital subsidy', '50% of eligible investment, paid over 7 years after commercial production; needs ≥40% utilisation in year 1 and ≥75% after; booked as a reduction of the asset (company policy)', 'No (upside; eligible amount not disclosed)'],
      ['SGST', '100% of net SGST reimbursed for 10 years', 'No'],
      ['Interest subvention', '5% a year for 7 years on project loans', 'Yes, from commissioning: PLA loans cost ~1.5% net'],
      ['Stamp duty, electricity duty', 'Exemption on land bought after 4-Oct-2024; electricity duty exempt for 10 years', 'Implicitly (small)'],
      ['Cap', 'Total incentives ≤ 200% of eligible investment', '–'],
    ], source: 'Q4FY26 and Q1FY27 presentations (p.23)' } },
    { pair: [
      { type: 'column', title: `PLA spend: ₹1,093 cr (Oct-25) to ₹2,180 cr (Jul-26) of a ₹3,080 cr budget`, unit: '₹ crore spent (company)', x: PL.spent.map(r => r[0].slice(0, 7)), series: [{ name: 'Spent', values: PL.spent.map(r => r[1]), fmt: 'num' }], labels: 'all', lines: [{ v: PL.capexCr, text: 'Budget ₹3,080 cr', color: '#cf8f1f' }], source: 'JM Financial (Nov-2025); Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: `Our PLA path: ₹${n0(PLA[0].rev)} / ${n0(PLA[1].rev)} / ${n0(PLA[2].rev)} cr revenue; EBITDA ₹${n0(PLA[0].e)} / ${n0(PLA[1].e)} / ${n0(PLA[2].e)} cr`, unit: '₹ crore; GAM', x: YRS, series: [{ name: 'Revenue', values: PLA.map(p => Math.round(p.rev)), fmt: 'num' }, { name: 'EBITDA', values: PLA.map(p => Math.round(p.e)), fmt: 'num' }], labels: 'all', source: 'GAM Research (assumptions.build.pla)' },
    ] },
    { exhibit: { type: 'table', title: 'Our PLA build', head: ['', 'FY27E', 'FY28E', 'FY29E', 'At full capacity (management)'], wide: [4], rows: [
      ['PLA sold (tonnes)', ...PLA.map(p => n0(p.t)), '80,000'],
      ['Utilisation (full-year basis; ~40% in Jan-Mar 2027)', ...PLA.map(p => `${n1(p.util)}%`), '100%'],
      ['Price (₹ lakh a tonne)', ...BP.price.map(p => n2(p / 1e5)), '~2.5'],
      ['Revenue incl. traded PLA (₹ cr)', ...PLA.map(p => n0(p.rev)), '~2,000'],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...PLA.map(p => `**${n0(p.e)}**`), '**~700**'] },
      ['EBITDA margin', ...PLA.map(p => `${n1(p.e / p.rev * 100)}%`), '35% (before subsidies)'],
      ['Share of group EBITDA', ...[0, 1, 2].map(i => `${n1(plaShare(i))}%`), ''],
      ['Sugar used (lakh qtl, transferred at market)', ...PLA.map(p => n1(p.sugar)), '~11'],
    ], source: 'GAM Research; company presentations and Q1FY27 call' } },
    { callout: `**Our view.** The plant will very likely be built; the question is how fast it sells 80,000 tonnes at ₹2.4-2.5 lakh a tonne in a market that Balrampur is creating almost from scratch in India, against imported PLA and against cheap petroleum plastics wherever the rules do not force a switch. We therefore model a slower ramp and a lower margin than management (20% in FY28E, 27% in FY29E vs 35% at scale). Even so PLA is ~${n0(plaSep / ebSepBase * 100)}% of our Sep-28E EBITDA (₹${n0(plaSep)} cr) and, at our ${MULT.base}x group multiple, ~₹${n0(plaSep * MULT.base / SHARES)} a share of the target. The street values it at 15x EV/EBITDA (Elara, JM Financial) before a tonne has been sold. The lacto-gypsum plant (₹160 cr, ~76 lakh gypsum boards a year from PLA by-product) is in our capex but not our revenue.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: an efficient, integrated UP miller with a strong balance sheet; no pricing power; PLA first-mover status is real but unproven. Verdict: a narrow cost moat, not a franchise',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(([a, e, v]) => [a, rup(e), v]), source: 'Company presentations and AR FY26; GAM Research' } },
    { callout: '**Honest verdict.** Balrampur is one of the better-run sugar companies in India: high recoveries, full integration, an AA+ balance sheet and a record of returning cash. That earns it a cost advantage over weaker UP mills, which shows up as higher EBITDA per kilo through the cycle. It does not earn it pricing power: the government sets or caps every price it receives and pays. If PLA works, the company acquires a product with real differentiation and an early lead in India; until it has sold a year of output, that is an option, not a moat.' },
  ],
};

module.exports = { pla, moat };
