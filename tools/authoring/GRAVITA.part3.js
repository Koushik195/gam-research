// Gravita India report, part 3: the segments (lead; copper/RMIL; aluminium and plastics) with quarterly KPIs and our
// build, and the competitive-advantage scorecard.
const X = require('./GRAVITA.ctx');
const { D, SA, SQ, QL, n0, n1, BL, bld, yr } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const q = k => SQ.map(r => r[k]);
const kt = t => n1(t / 1000);
const pctg = (a, b0) => `${n1((a / b0 - 1) * 100)}%`;
const segTable = (key, name, hist) => ({ exhibit: { type: 'table', title: `${name}: history and our build`, head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
  ['Volume (kt)', ...hist.map(f => yr(f)[key + 'T'] ? kt(yr(f)[key + 'T']) : '–'), ...BL[key + 'T'].map(kt)],
  ['Revenue per kg (₹)', ...hist.map(f => yr(f)[key + 'T'] ? n0(yr(f)[key + 'Rev'] * 1e4 / yr(f)[key + 'T']) : '–'), ...BL[key + 'Rpk'].map(n0)],
  ['Revenue (₹ cr)', ...hist.map(f => n0(yr(f)[key + 'Rev'])), ...bld.map(r => n0(r.rev[key]))],
  ['EBITDA per tonne (₹, company basis)', ...hist.map(f => yr(f)[key + 'Ept'] ? n0(yr(f)[key + 'Ept']) : '–'), ...BL[key + 'Ept'].map(n0)],
  { hl: true, cells: ['**EBITDA (₹ cr, company basis)**', ...hist.map(f => yr(f)[key + 'Ept'] ? `**${n0(yr(f)[key + 'T'] * yr(f)[key + 'Ept'] / 1e7)}**` : '–'), ...bld.map(r => `**${n0(r.eb[key])}**`)] },
], source: 'AR FY26 segment note (revenue); quarterly presentations (volumes, EBITDA per tonne; annual = volume-weighted); GAM estimates (assumptions.json build, checked against the model in GRAVITA.ctx.js)' } });

const l25 = yr('FY25'), l26 = yr('FY26');
const lead = {
  id: 'lead', nav: 'Lead', kicker: 'Segment 1', title: 'Lead: 88% of revenue and ~90% of profit; the spread is high, the tonnes are not',
  blocks: [
    { p: `Gravita's lead business buys used lead-acid batteries and lead scrap, breaks and smelts them, and refines the lead into pure lead, alloys made to each battery maker's recipe, oxides and products (sheets, powder). It sold ${kt(l26.leadT)} kt in FY26 (+${pctg(l26.leadT, l25.leadT).replace('%', '')}%), at ₹${n0(l26.leadRev * 1e4 / l26.leadT)} per kg of revenue and ₹${n0(l26.leadEpt)} of EBITDA per tonne (FY25 ₹${n0(l25.leadEpt)}). Lead capacity was raised by 80,300 t at Mundra (Feb-2026) and 40,500 t at Phagi (Jun-2026), but Q1FY27 volumes fell 5% YoY to 43,897 t because 15-20% of scrap imports come from or through the Gulf. The shortage pushed the spread to ₹24,181/t; management says ₹19-20/kg is sustainable "without any crisis or arbitrage", rising slowly with value-added products, and that volumes will recover as US scrap yards open by FY27-end.` },
    { pair: [
      { type: 'column', title: 'Quarterly lead volume: 42-49 kt for nine quarters', unit: 'Tonnes', x: QL, series: [{ name: 'Lead', values: q('leadT'), fmt: 'num' }], labels: 'all', source: 'Quarterly presentations' },
      { type: 'line', title: 'Lead EBITDA per tonne: ₹19,030-24,181', unit: '₹ per tonne', x: QL, series: [{ name: 'Lead', values: q('leadEpt'), fmt: 'num' }], labels: 'all', min: 15000, max: 26000, source: 'Quarterly presentations (company adjusted EBITDA)' },
    ] },
    segTable('lead', 'Lead', ['FY25', 'FY26']),
    { callout: `**So what:** we assume lead volumes of ${BL.leadT.map(kt).join(' / ')} kt (+${n1((BL.leadT[0] / l26.leadT - 1) * 100)}% / +${n1((BL.leadT[1] / BL.leadT[0] - 1) * 100)}% / +${n1((BL.leadT[2] / BL.leadT[1] - 1) * 100)}%), below management's 20-25% a year and the street (Emkay 203 / 265 / 284 kt), because the last 15 months delivered +7% and −5% with ample capacity. We keep the spread above the 'sustainable' ₹19-20k (₹${BL.leadEpt.map(x => n0(x)).join(' / ')} per t) as value-added products rise; every ₹1,000/t on FY28E lead volume is ~₹${n0(BL.leadT[1] * 1000 / 1e7)} cr of EBITDA.` },
  ],
};

const copper = {
  id: 'copper', nav: 'Copper (RMIL)', kicker: 'Segment 2', title: 'Copper: RMIL doubles the revenue growth, but at ~6% EBITDA and 90 days of working capital',
  blocks: [
    { p: 'Rashtriya Metal Industries (founded 1946; Sarigam, Gujarat; 31,200 t a year) makes copper and copper-alloy sheets, strips, brass cups and foils for electrical, defence and auto customers, with ~40% of revenue exported. Gravita bought ~99% in Mar-2026 for ~₹560 cr; RMIL earned ₹82 cr of EBITDA on ₹1,040 cr of revenue in FY26. In Q1FY27, its first full quarter, it sold 4,055 t (~50% utilisation) for ₹376 cr at ₹55,151 EBITDA per tonne (~6% of revenue). The plan: debottleneck to 60%+ utilisation by FY27-end, build a 29,400 t copper scrap recycling plant (₹160 cr, within 12 months) so RMIL melts Gravita\'s own scrap instead of buying cathode and scrap through traders, set up scrap yards in the US, double capacity to ~60,000 t in three years and lift EBITDA to ₹60/kg by FY27-end and ₹70-75/kg in 2-2.5 years, for a ~25% ROIC.' },
    { pair: [
      { type: 'column', title: 'Copper: our volume build (kt)', unit: 'Copper volume (kt)', x: ['Q4FY26 (20 days)', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Copper', values: [0.7, 4.1, ...BL.cuT.map(t => Math.round(t / 100) / 10)], fmt: 'n1' }], labels: 'all', source: 'Presentations; GAM estimates' },
      { type: 'column', title: 'Copper EBITDA per kg: ₹55 now, ₹70-75 targeted', unit: '₹ per kg', x: ['Q1FY27', 'FY27E', 'FY28E', 'FY29E', 'Target (2-2.5 yrs)'], series: [{ name: 'EBITDA per kg', values: [55.2, ...BL.cuEpt.map(x => x / 1000), 72.5], fmt: 'n1' }], labels: 'all', highlight: 'Target (2-2.5 yrs)', source: 'Q1FY27 call; GAM estimates' },
    ] },
    segTable('cu', 'Copper (RMIL)', ['FY25', 'FY26']),
    { callout: '**So what:** copper is a good use of Gravita\'s sourcing skills but a lower-return business today: ~₹560 cr for ₹82 cr of EBITDA (about a 15% pre-tax return before working capital), ~₹1,000 cr of working capital at 70% utilisation (management), and an analyst on the Q4FY26 call (Kotak) estimated copper ROCE at no more than 11-12% on current margins (management: 20%+ once integrated with the recycling plant). We assume ₹56 / 62 / 66 per kg, short of the ₹70-75 target in our horizon, and volumes of ' + BL.cuT.map(kt).join(' / ') + ' kt (Emkay 17.2 / 22.4 / 35.5 kt).' },
  ],
};

const other = {
  id: 'other', nav: 'Aluminium & plastics', kicker: 'Segments 3-4', title: 'Aluminium and plastics: small, volatile, waiting for a hedge',
  blocks: [
    { p: `**Aluminium** (₹${n0(l26.alRev)} cr in FY26, ${kt(l26.alT)} kt, ₹${n0(l26.alEpt)}/t) melts aluminium scrap into alloys, now mostly at overseas plants. Volumes fell in FY26 because Gravita cannot hedge aluminium alloy in India and sells selectively; it has applied for an MCX contract in the ADC12 alloy, still pending with the exchange. Q1FY27 earned ₹25,175/t on price gains; management's sustainable range is ₹15-17/kg overseas, ₹13-14/kg with Indian plants. **Plastics** (₹${n0(l26.plRev)} cr, ${kt(l26.plT)} kt) turns battery cases and other scrap into polypropylene granules at ~₹10-12/kg. Together they are ~${Math.round((l26.alRev + l26.plRev) / l26.consRev * 100)}% of revenue and ~${Math.round((l26.alT * l26.alEpt + l26.plT * l26.plEpt) / 1e7 / 452.5 * 100)}% of EBITDA. Rubber (tyre pyrolysis in Africa and Romania) is on hold in favour of copper; lithium-ion is a 6,000 t black-mass pilot with no volume in management's FY29 plan.` },
    { pair: [
      { type: 'column', title: 'Aluminium volume: 2.5-6.3 kt a quarter', unit: 'Tonnes', x: QL, series: [{ name: 'Aluminium', values: q('alT'), fmt: 'num' }], labels: 'all', source: 'Quarterly presentations' },
      { type: 'line', title: 'EBITDA per tonne: aluminium swings, plastics steady at ~₹10k', unit: '₹ per tonne', x: QL, series: [{ name: 'Aluminium', values: q('alEpt'), fmt: 'num' }, { name: 'Plastics', values: q('plEpt'), fmt: 'num' }], labels: 'last', source: 'Quarterly presentations (Q4FY26 plastics ₹17,714/t as reported)' },
    ] },
    segTable('al', 'Aluminium', ['FY25', 'FY26']),
    segTable('pl', 'Plastics', ['FY25', 'FY26']),
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a narrow moat in licences and sourcing; no pricing power',
  blocks: [
    { verdicts: [
      ...D.moat.map(([dim, v, ev]) => [dim, v, ev, { 'Licences and approvals': 'Slows new entrants; does not stop battery makers\' captive smelters', 'Procurement network': 'The real edge: scrap is the constraint', 'Cost position': 'Good, but a spread business', 'Pricing power': 'Customers set terms', 'Regulation (EPR)': 'Helps formal recyclers as a group' }[dim] || '']),
      ['Customer concentration', 'Weak', 'Two customers ₹1,657 cr (39%) of FY26 revenue', 'A lost contract would hurt volumes'],
      ['Disclosure', 'Good', 'Volumes and EBITDA per tonne by segment every quarter; segment results annually', 'Easy to track the thesis'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (annual reports, presentations and calls to Sep-2026)' },
    { callout: '**Honest verdict:** Gravita has a narrow moat: licences, a global scrap-sourcing network that took 30 years to build, and plants where scrap is. It does not have pricing power; its spread rises and falls with scrap availability and the informal sector. A well-run spread business with regulatory tailwinds deserves a fair multiple, not a scarcity premium.' },
  ],
};

module.exports = { lead, copper, other, moat };
