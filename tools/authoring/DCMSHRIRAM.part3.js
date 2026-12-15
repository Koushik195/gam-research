// DCM Shriram report, part 3: Chemicals & Vinyl, Sugar & ethanol, the other businesses, competitive advantage.
const X = require('./DCMSHRIRAM.ctx2');
const { n0, n1, C, SQ, fy26, fy25, SEGF, YRS, AS, sep } = X;
const QL = SQ.map(q => q.q), segRow = k => ['FY25', 'FY26', ...YRS];
const eb = k => [fy25[k + 'Ebitda'], fy26[k + 'Ebitda'], ...SEGF[k].adjEbitda].map(Math.round);
const rv = k => [fy25[k + 'Rev'], fy26[k + 'Rev'], ...SEGF[k].revenue].map(Math.round);
const mg = k => AS.segments.find(s => s.key === k).marginPct;

const chemicals = {
  id: 'chemicals', nav: 'Chemicals & Vinyl', kicker: 'Segment', title: `Chemicals & Vinyl: more tonnes, a flat ECU and new downstream products; we model PBDIT of ₹${n0(SEGF.chem.adjEbitda[0] + SEGF.vinyl.adjEbitda[0])} / ${n0(SEGF.chem.adjEbitda[1] + SEGF.vinyl.adjEbitda[1])} / ${n0(SEGF.chem.adjEbitda[2] + SEGF.vinyl.adjEbitda[2])} cr, still below the FY22-23 peak`,
  blocks: [
    { p: `Chemicals sold 7.86 lakh tonnes of caustic in FY26 (+12%) at an ECU of ₹${n0(fy26.ecu)}/t (+1.6%), for revenue of ₹${n0(fy26.chemRev)} cr (+38%, including HSCL's epoxy from August) and PBDIT of ₹${n0(fy26.chemEbitda)} cr (+50%). ₹87 cr of that PBDIT was a Gujarat state incentive (₹23 cr in FY25), booked as other income in the accounts: without it the margin was 17.3%, not 19.6%. Q1FY27 was strong (revenue ₹1,205 cr, +33%; PBDIT ₹274 cr, +24%) on an ECU of ₹35,761 (+7%; +15% on the quarter) and the new ECH and epoxy lines, but management said the ECU was back "just below ₹30,000" by late July, and energy costs rose with the West Asia conflict. Vinyl (PVC and carbide at Kota) runs flat out; its PBDIT swings with the import price: ₹115 cr (FY25), ₹93 cr (FY26), ₹43 cr in Q1FY27 alone after customs duty came back.` },
    { pair: [
      { type: 'line', title: 'ECU: ₹25,900-33,500 a tonne for two years, then ₹35,761 in Q1FY27', unit: 'Electrochemical unit realisation (₹ per tonne)', x: QL, series: [{ name: 'ECU', values: SQ.map(q => q.ecu), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations' },
      { type: 'column', title: 'Chemicals PBDIT by quarter: ₹86 cr (Q2FY25) to ₹274 cr (Q1FY27)', unit: 'Chemicals PBDIT (₹ crore); Vinyl shown separately', x: QL, series: [{ name: 'Chemicals', values: SQ.map(q => q.chemEbitda), fmt: 'num' }, { name: 'Vinyl', values: SQ.map(q => q.vinylEbitda), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Chemicals and Vinyl: actuals and our forecasts (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Chemicals revenue', ...rv('chem').map(n0)], ['Chemicals PBDIT', ...eb('chem').map(n0)], ['  margin', ...[fy25.chemEbitda / fy25.chemRev * 100, fy26.chemEbitda / fy26.chemRev * 100, ...mg('chem')].map(v => `${n1(v)}%`)],
      ['Vinyl revenue', ...rv('vinyl').map(n0)], ['Vinyl PBDIT', ...eb('vinyl').map(n0)], ['  margin', ...[fy25.vinylEbitda / fy25.vinylRev * 100, fy26.vinylEbitda / fy26.vinylRev * 100, ...mg('vinyl')].map(v => `${n1(v)}%`)],
    ], source: 'Q4FY26 presentation; GAM Research' } },
    { callout: `**What we assume and why.** ${AS.segments.find(s => s.key === 'chem')._why} Margin: ${AS.segments.find(s => s.key === 'chem')._marginWhy} **Sensitivity:** every ₹1,000/t of ECU on ~8 lakh tonnes is ~₹80 cr of EBITDA (~₹3.9 of EPS after tax, ~₹49 a share at our multiple). The chlorine problem is the other half: once aluminium chloride and calcium chloride run, ~50% of chlorine is used in-house and ~85% is tied up with pipeline customers (Q1FY27 call).` },
  ],
};

const sugar = {
  id: 'sugar', nav: 'Sugar & ethanol', kicker: 'Segment', title: 'Sugar & ethanol: stable, regulated, ₹414-438 cr of PBDIT; sugar prices are firm into FY27 but cane costs follow and ethanol prices have not moved in four years',
  blocks: [
    { p: `Four mills in central UP (Ajbapur, Rupapur, Hariawan, Loni) crushed for 50.9 lakh quintals of sugar in SS 2025-26 (−13%). FY26 segment revenue was ₹${n0(fy26.sugarRev)} cr net of excise on country liquor (₹726 cr) and PBDIT ₹${n0(fy26.sugarEbitda)} cr (11.6%; ₹15.5 cr of it a power-tariff arrear). Domestic sugar sold 58.1 lakh quintals at ₹4,071/qtl (+4%); ethanol 1,516 lakh litres at ₹59.5/l (−5%, more grain). In Q1FY27 sugar prices were ₹4,137/qtl and the call quoted ~₹4,450; closing stock was 20.8 lakh quintals valued at ₹3,907/qtl, so FY27 margins benefit from selling cheaper stock at higher prices. Against that, the UP cane price rose and the company has said it will not add distillery capacity. We model revenue of ₹${n0(SEGF.sugar.revenue[0])} / ${n0(SEGF.sugar.revenue[1])} / ${n0(SEGF.sugar.revenue[2])} cr at ${mg('sugar').join(' / ')}% margins.` },
    { pair: [
      { type: 'line', title: 'Sugar realisation: ₹3,836 → ₹4,137 a quintal in two years', unit: 'Domestic sugar realisation (₹/qtl)', x: QL, series: [{ name: 'Sugar', values: SQ.map(q => q.sugarReal), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations' },
      { type: 'column', title: 'Sugar & ethanol PBDIT: earned in the crushing quarters (Q3-Q4)', unit: 'Segment PBDIT (₹ crore)', x: QL, series: [{ name: 'Sugar & ethanol', values: SQ.map(q => q.sugarEbitda), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations' },
    ] },
  ],
};

const others = {
  id: 'others', nav: 'Fenesta, SFS, urea, Bioseed', kicker: 'Segments', title: 'The other four: Fenesta is the only growth brand (+28%), SFS is a good farm-input franchise, urea is ballast, Bioseed had a bad kharif',
  blocks: [
    { exhibit: { type: 'table', title: 'Revenue and PBDIT, FY25-FY29E (₹ crore)', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'What we assume'], wide: [6], rows: [
      ['Fenesta revenue', ...rv('fen').map(n0), AS.segments.find(s => s.key === 'fen')._why], ['Fenesta PBDIT', ...eb('fen').map(n0), AS.segments.find(s => s.key === 'fen')._marginWhy],
      ['SFS revenue', ...rv('sfs').map(n0), AS.segments.find(s => s.key === 'sfs')._why], ['SFS PBDIT', ...eb('sfs').map(n0), AS.segments.find(s => s.key === 'sfs')._marginWhy],
      ['Fertiliser revenue', ...rv('fert').map(n0), AS.segments.find(s => s.key === 'fert')._why], ['Fertiliser PBDIT', ...eb('fert').map(n0), AS.segments.find(s => s.key === 'fert')._marginWhy],
      ['Bioseed revenue', ...rv('bio').map(n0), AS.segments.find(s => s.key === 'bio')._why], ['Bioseed PBDIT', ...eb('bio').map(n0), AS.segments.find(s => s.key === 'bio')._marginWhy],
    ], source: 'Q4FY26 and Q1FY27 presentations; GAM Research' } },
    { p: `**Fenesta** booked orders of ₹1,498 cr in FY26 (+24%) and is adding aluminium extrusion (Kota), hardware (DNV), facades and wooden doors; capital employed went from ₹37 cr to ₹223 cr in a year and the margin fell from 17.7% to 13.5%. It is the business the March-2025 restructuring review most obviously concerns. **Shriram Farm Solutions** earned ₹296 cr of PBDIT on ₹34 cr of capital employed at Mar-26 (a seasonal low): research wheat, crop protection and specialty nutrition sold through its own channel. **Urea** earned ₹105 cr, ~₹33 cr of it arrears; the plant is not being expanded. **Bioseed** lost ₹9 cr in Q1FY27 as kharif sowing fell 15-20% in its markets; capital employed is ₹802 cr, the most of any of the four, for ₹57 cr of PBDIT in FY26.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'Competitive advantage: real cost advantages (captive power, integration, chlorine outlets), two genuine brands, no pricing power where most of the profit is',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source', 'Evidence', 'Strength'], rows: [
      ['Low-cost power', '383 MW coal + 166 MW co-gen + renewables rising to ~176 MW (peak); new 120 MW unit replaced old ones (2024)', 'Strong'],
      ['Integration', 'Salt → caustic/chlorine → H2O2, AlCl3, ECH → epoxy; carbide → PVC; carbide sludge → cement; cane → sugar → ethanol → power', 'Moderate-strong'],
      ['Chlorine disposal', '~50% captive after the Q2FY27 projects, ~85% tied up incl. Bharuch pipelines', 'Moderate'],
      ['Pricing power in caustic / PVC / sugar / urea', 'Prices set by imports or the government', 'None'],
      ['Brands', 'Fenesta (#1 branded uPVC windows); SFS research wheat and farm-input franchise', 'Moderate (≈24% of FY26 segment PBDIT)'],
      ['Scale', 'Caustic 2,749 TPD: a top-three Indian producer; small in PVC (220 TPD)', 'Moderate'],
    ], source: 'Company presentations; GAM Research' } },
    { callout: '**Verdict:** DCM Shriram is a well-run, low-cost commodity producer, not a moat business. Its advantages show up as surviving downturns with profit (FY24 group EBITDA ₹991 cr; chemicals PBIT stayed positive), not as returns above the cost of capital through the cycle: ROE averaged ~13% over FY21-FY26 (21% at the FY22 peak) and was 7-12% in FY24-26.' },
  ],
};

module.exports = { chemicals, sugar, others, moat };
