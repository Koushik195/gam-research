// Jubilant Pharmova report, part 3: the businesses (radiopharma, CDMO sterile injectables, allergy, CRDMO + generics +
// novel drugs) and competitive advantage. Model tables read the segment build in assumptions.json via the built model.
const X = require('./JUBLPHARMA.ctx');
const { D, F, AS, n0, n1, SA, SQ, Q1, YRS, SPK, MTL, cdmoRev, cdmoE } = X;
const { SHORT } = require('./JUBLPHARMA.part2');
const QL = SQ.map(q => q.q), f25 = SA.find(s => s.fy === 'FY25'), f26 = SA.find(s => s.fy === 'FY26');
const SEG = Object.fromEntries(AS.segments.map(s => [s.key, s]));
const qm = k => SQ.map(q => Math.round(q[k + 'Ebitda'] / q[k + 'Rev'] * 1000) / 10);
const chartPair = (keys, mMin = 0, mMax = 60) => ({ pair: [
  { type: 'column', title: `Revenue, quarterly`, unit: '₹ crore', x: QL, series: keys.map(k => ({ name: SHORT[k], values: SQ.map(q => q[k + 'Rev']), fmt: 'num' })), labels: keys.length > 1 ? 'none' : 'all', highlight: 'Q1FY27', source: 'Company decks (Q1FY26-Q1FY27; Q1FY25-Q4FY25 comparatives)' },
  { type: 'line', title: 'EBITDA margin, quarterly', unit: 'Segment EBITDA ÷ revenue (%), company basis', x: QL, series: keys.map(k => ({ name: SHORT[k], values: qm(k), fmt: 'pct' })), labels: 'last', min: mMin, max: mMax, source: 'Company decks; GAM' },
] });
const model = (k, title) => { const s = SEG[k], fs = F.seg[k]; return { exhibit: { type: 'table', title: title || `${SHORT[k]}: what we model and why`, head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
  ['Revenue (₹ cr)', n0(f25[k + 'Rev']), n0(f26[k + 'Rev']), ...fs.revenue.map(n0)],
  ['Growth', '', `${n1((f26[k + 'Rev'] / f25[k + 'Rev'] - 1) * 100)}%`, ...s.growth.map(v => `${n1(v)}%`)],
  ['EBITDA margin', `${n1(f25[k + 'Ebitda'] / f25[k + 'Rev'] * 100)}%`, `${n1(f26[k + 'Ebitda'] / f26[k + 'Rev'] * 100)}%`, ...s.marginPct.map(v => `${n1(v)}%`)],
  { hl: true, cells: ['**EBITDA (₹ cr)**', n0(f25[k + 'Ebitda']), n0(f26[k + 'Ebitda']), ...fs.adjEbitda.map(v => `**${n0(v)}**`)] },
], source: 'Company (FY25-26); GAM (assumptions.json segments, run through the model)' } }; };
const why = k => ({ bullets: [`**Growth:** ${SEG[k]._why}`, `**Margin:** ${SEG[k]._marginWhy}`] });

const radio = {
  id: 'radiopharma', nav: 'Radiopharma', kicker: 'Radiopharmaceuticals and radiopharmacies', title: `Radiopharma: ₹${n0(f26.rpharmRev + f26.rphcyRev)} cr of revenue; the margin fell from 50% to 34% because Montreal could not make SPECT kits`,
  blocks: [
    { p: `**Radiopharmaceuticals** (₹${n0(f26.rpharmRev)} cr in FY26) are made at the Jubilant DraxImage plant in Montreal: SPECT "cold kits" (MAA for lung scans, DTPA, MDP-type bone agents and others) that hospitals combine with a radioactive isotope, sodium iodide I-131 for thyroid disease, and Ruby-Fill, a rubidium-82 generator for cardiac PET scans (US market ~US$200 m, +10-12% a year; Jubilant's share 25-30% against Bracco; install base +35% in FY26). The segment's EBITDA margin was 50% in FY24 and 47% in FY25; it fell to 41% in FY26 and ${Math.round(q1Of('rpharm'))}% in Q1FY27 because the same Montreal site's sterile operations were shut for FDA remediation and SPECT kits ran short (~US$7 m of revenue lost in Q1, ~US$14 m expected for H1FY27). Management says commercial SPECT batches have restarted and all products will be back in H2FY27, and is moving production of seven new PET/SPECT products (peak sales ~US$140 m) to outside contract makers for launches in FY28-29. An NDA for MIBG (I-131, neuroblastoma) is planned for H2FY27.` },
    { p: `**Radiopharmacies** (₹${n0(f26.rphcyRev)} cr): Jubilant owns the No.2 network of US nuclear pharmacies, which dispense patient doses (its own products and others', including Pylarify and Pluvicto) to hospitals. It is the largest business by revenue and the smallest by margin (${n1(f26.rphcyEbitda / f26.rphcyRev * 100)}% in FY26). Six new PET sites (US$60 m+ of revenue, fully operational FY28) are meant to lift the margin to 7-8% by FY30.` },
    chartPair(['rpharm', 'rphcy']),
    model('rpharm'), why('rpharm'),
    model('rphcy'), why('rphcy'),
    { callout: `**Our read:** this is the best business in the group, and a supply problem, not a demand problem. We assume radiopharma margins recover to ${SEG.rpharm.marginPct[1]}-${SEG.rpharm.marginPct[2]}%, not to the 47-50% of FY24-25, because Ruby-Fill (lower margin) is a bigger share and new launches carry costs. MIBG is not in our numbers.` },
  ],
};
function q1Of(k) { const q = SQ.find(x => x.q === 'Q1FY27'); return q[k + 'Ebitda'] / q[k + 'Rev'] * 100; }

const cdmo = {
  id: 'cdmo', nav: 'CDMO sterile injectables', kicker: 'CDMO sterile injectables', title: 'CDMO injectables: Spokane is growing fast at a 27% margin; Montreal lost ~₹150 cr in FY26 and has an FDA warning letter',
  blocks: [
    { p: `Jubilant HollisterStier fills sterile injectable drugs into vials for drug companies at Spokane (US). Revenue was ₹${n0(f26.spokaneRev)} cr in FY26 (+48%) at a ${n1(f26.spokaneEbitda / f26.spokaneRev * 100)}% EBITDA margin; Line 3 began in FY26 (US$60-80 m of revenue expected in FY27, mostly technology transfers, with commercial batches from late FY27 once the FDA approves the products), and Line 4 is installed (tech transfers from Q4FY27; Lines 3+4 peak at US$160-180 m). The FDA audited Spokane in Q1FY27 (8 auditors, 8 days) and the company says no observations were made on sterility assurance. **Montreal** is the problem: its contract-manufacturing line was shut to fix FDA "OAI" observations, a warning letter followed in Q1FY27, and the plant lost ~₹150 cr of EBITDA in FY26 and ~₹72 cr in Q1FY27 alone (CDMO segment less Spokane). Management expects the FY27 loss to be similar to FY26 and a "meaningful reduction" in FY28; a new isolator line (Line 5) brings revenue from FY29.` },
    chartPair(['cdmo'], 0, 35),
    { exhibit: { type: 'table', title: 'CDMO sterile injectables = Spokane + Montreal (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Spokane revenue', n0(f26.spokaneRev), ...SPK.rev.map(n0), 'Line 3 commercial from late FY27; Line 4 from Q4FY27'],
      ['Spokane EBITDA margin', `${n1(f26.spokaneEbitda / f26.spokaneRev * 100)}%`, ...SPK.m.map(v => `${v}%`), 'Q1FY27 24% (maintenance shutdown); scale'],
      ['Montreal third-party revenue', n0(f26.cdmoRev - f26.spokaneRev), ...MTL.rev.map(n0), 'Line 5 from FY29'],
      ['Montreal EBITDA', n0(f26.cdmoEbitda - f26.spokaneEbitda), ...MTL.e.map(n0), 'Guided FY27 ≈ FY26; "meaningful reduction" FY28'],
      { hl: true, cells: ['**Segment revenue**', `**${n0(f26.cdmoRev)}**`, ...cdmoRev.map(v => `**${n0(v)}**`), ''] },
      { hl: true, cells: ['**Segment EBITDA**', `**${n0(f26.cdmoEbitda)}**`, ...cdmoE.map(v => `**${n0(v)}**`), `Margin ${F.seg.cdmo.adjEbitda.map((e, i) => n1(e / F.seg.cdmo.revenue[i] * 100)).join(' / ')}%`] },
    ], source: 'Q4FY26 press release and call; Q1FY27 deck p46-50, FAQ; GAM (checked against the model in JUBLPHARMA.ctx.js)' } },
    { callout: `**Our read:** Spokane is a good capacity business in a market that wants North American fill-finish. Our FY28-29E segment EBITDA of ₹${n0(F.seg.cdmo.adjEbitda[1])}-${n0(F.seg.cdmo.adjEbitda[2])} cr assumes Line 3 approvals on time and Montreal losses shrinking from ₹220 cr to ₹90 cr. A delay of a year at Montreal costs ~₹90-130 cr of EBITDA (our bear case).` },
  ],
};

const allergy = {
  id: 'allergy', nav: 'Allergy', kicker: 'Allergy immunotherapy', title: `Allergy: a ${n1(f26.allergyEbitda / f26.allergyRev * 100)}% margin niche growing faster than its market`,
  blocks: [
    { p: `HollisterStier makes allergen extracts used in allergy shots (subcutaneous immunotherapy) at Spokane and is the only US supplier of venom extracts. The US market is concentrated (three players) and grows ~3-5% a year; new products need a full biologics licence, which protects incumbents. Revenue grew ${Math.round((f26.allergyRev / f25.allergyRev - 1) * 100)}% in FY26 and ${Math.round((SQ.find(q => q.q === 'Q1FY27').allergyRev / SQ.find(q => q.q === 'Q1FY26').allergyRev - 1) * 100)}% in Q1FY27 on US share gains and growth outside the US; ~90% of revenue is US. Q1FY27 margin dipped to 31% on lower production. Management targets a 35-40% margin by FY30.` },
    chartPair(['allergy'], 0, 60),
    model('allergy'), why('allergy'),
  ],
};

const crdmo = {
  id: 'crdmo', nav: 'Discovery, API, generics', kicker: 'CRDMO, generics and novel drugs', title: 'Drug discovery grows; API and generics are commodity businesses; novel drugs cost ~₹20-30 cr a year',
  blocks: [
    { p: `**Drug discovery services** (Jubilant Biosys; ₹${n0(f26.ddsRev)} cr, ${n1(f26.ddsEbitda / f26.ddsRev * 100)}% margin) does contract chemistry and biology for biotech and pharma clients; capacity is to double to 2,000 scientists by FY28 (US$150 m of capex phased to FY30). Q1FY27 growth slowed to 8% as large pharma companies compete for the same work. **API** (₹${n0(f26.apiRev)} cr) shrank 3% in FY26 on industry pricing pressure and faces higher raw-material costs in FY27; the plan is to shift to custom manufacturing. **Generics** (₹${n0(f26.genRev)} cr) recovered from losses (−18% margin in FY24) to ${n1(f26.genEbitda / f26.genRev * 100)}% in FY26 after Salisbury closed; Q1FY27 margin was 2%. **Proprietary novel drugs** (JBI-802, JBI-778) cost ₹${n0(-f26.pndEbitda)} cr in FY26; management wants to license them or bring in outside money.` },
    chartPair(['dds', 'api', 'gen'], -20, 40),
    model('dds'), why('dds'), model('api'), why('api'), model('gen'), why('gen'),
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real in allergy and radiopharma, a capacity race in injectables, none in API and generics',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Business', 'Source of advantage', 'Evidence', 'Strength'], wide: [2], rows: [
      ['Allergy', 'Licences (BLA barrier), three-player market, sole US venom supplier', `Margin ${n1(f26.allergyEbitda / f26.allergyRev * 100)}%; growth above market`, '**Strong**'],
      ['Radiopharmaceuticals', 'Approved products, isotope logistics, Ruby-Fill installed base', 'Margin 47-50% when supply is normal; Ruby-Fill share 25-30%', '**Moderate-strong, but one plant**'],
      ['Radiopharmacies', 'US network scale (No.2), hospital contracts', `Margin ${n1(f26.rphcyEbitda / f26.rphcyRev * 100)}%`, '**Weak on returns**'],
      ['CDMO sterile (Spokane)', 'FDA-approved North American capacity; long client qualification cycles', 'Margin 27%; 10+ molecules on Line 3 (Nuvama)', '**Moderate**'],
      ['Drug discovery', 'Integrated chemistry-biology platform, India cost base', 'Growth 15% FY26, 8% Q1FY27', '**Moderate**'],
      ['API, generics', 'None beyond cost', 'Margins 2-15%, price erosion', '**Weak**'],
    ], source: `${D.moat.src}; Q1FY27 deck; Nuvama via ET Now (24-May-2026)` } },
    { exhibit: { type: 'table', title: 'Returns (Screener; FY27-29E GAM)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY29E'], rows: [
      ['ROCE', '{{A.roce.7|pct}}', '{{A.roce.8|pct}}', '{{A.roce.9|pct}}', '{{A.roce.10|pct}}', '{{A.roce.11|pct}}', '{{F.roce.0|pct}}', '{{F.roce.2|pct}}'],
      ['ROE', '{{A.roe.7|pct}}', '{{A.roe.8|pct}}', '{{A.roe.9|pct}}', '{{A.roe.10|pct}}', '{{A.roe.11|pct}}', '{{F.roe.0|pct}}', '{{F.roe.2|pct}}'],
      ['EBITDA margin', '{{A.ebitdaMargin.7|pct}}', '{{A.ebitdaMargin.8|pct}}', '{{A.ebitdaMargin.9|pct}}', '{{A.ebitdaMargin.10|pct}}', '{{A.ebitdaMargin.11|pct}}', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.2|pct}}'],
    ], source: 'Screener.in; GAM. FY25 ROE includes the SOFIE gain. Company ROCE (TTM Q1FY27): 11%' } },
    { callout: `**Verdict:** ${D.moat.verdict}` },
  ],
};

module.exports = { radio, cdmo, allergy, crdmo, moat };
