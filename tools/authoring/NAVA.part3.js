// Nava report, part 3: India power and ferro alloys, the growth projects (Phase II, solar, sugar, avocado), and moat.
const X = require('./NAVA.ctx');
const { C, D, F, AS, CB, yr, A26, qq, agri, n0, n1 } = X;
const B = C.business, fy = ['FY23', 'FY24', 'FY25', 'FY26'], yrs = F.years;
const sum = a => a.reduce((s, x) => s + x, 0);
const cbk = k => CB.map(c => c[k]);

const india = {
  id: 'india', nav: 'India: power & ferro alloys', kicker: 'India', title: 'India: 414 MW of merchant coal power earning more than the smelters it was built for',
  blocks: [
    { p: `**Power.** ${B.indiaPower} We put India power, Nava Energy's O&M and project services to Maamba and corporate cost together, because Nava does not split them: ₹${n0(A26.inpEb)} cr of FY26 EBITDA on ₹${n0(A26.inpRev)} cr of external revenue. Of this, we estimate ~₹325 cr is the plants (standalone power PBT + NBEIL PBT + their depreciation). We model ₹${F.seg.inp.adjEbitda.map(n0).join(' / ')} cr in FY27-29E: a full year of the Odisha IPP and the Singareni coal cut, against flat merchant prices.` },
    { p: `**Ferro alloys.** ${B.ferro} The business lost money in FY24 (segment EBITDA ₹${n0(yr('FY24').fapEb)} cr) and earned ₹${n0(yr('FY25').fapEb)} cr and ₹${n0(A26.fapEb)} cr in FY25-FY26 (3.4% of revenue); FY23 was ₹${n0(yr('FY23').fapEb)} cr. We model a 5.2-5.3% margin (₹${F.seg.fap.adjEbitda.map(n0).join(' / ')} cr), helped by exports and Odisha's restart.` },
    { pair: [
      { type: 'line', title: 'India plant load factors: up in FY26 and Q1FY27', unit: 'PLF (%)', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Telangana 114 MW', values: [yr('FY25').plfTelangana, A26.plfTelangana, qq('Q1FY27').plfTelangana], fmt: 'n1' }, { name: 'Odisha 150 MW', values: [yr('FY25').plfOdisha, A26.plfOdisha, qq('Q1FY27').plfOdisha], fmt: 'n1' }, { name: 'NBEIL 150 MW', values: [yr('FY25').plfNbeil, A26.plfNbeil, qq('Q1FY27').plfNbeil], fmt: 'n1' }], labels: 'last', min: 40, max: 100, source: 'AR FY26 MD&A; Q1FY27 presentation' },
      { type: 'column', title: 'Silico-manganese sales: 134,410 t in FY26 (+42%)', unit: 'Tonnes', x: fy, series: [{ name: 'Output', values: fy.map(f => yr(f).simnOut), fmt: 'num' }, { name: 'Sales', values: fy.map(f => yr(f).simnSales), fmt: 'num', grey: true }], labels: 'none', source: 'AR FY24 and AR FY26 (metals division)' },
    ] },
    { callout: '**Read-across:** India is the steadier half in cash terms but a price-taker: ~70% of its units are sold on exchanges or short bilateral deals, and daytime exchange prices are falling as solar capacity grows. The smelters are kept alive by captive power; the reason to own the Indian business is the plants, not the alloys.' },
  ],
};

const growth = {
  id: 'growth', nav: 'Growth projects', kicker: 'Growth', title: 'US$745 m of projects in Zambia: Phase II, solar, sugar and avocados; only the power projects earn inside our window',
  blocks: [
    { p: `**Phase II (US$400 m)** doubles Maamba's power capacity on the same site with the same mine and the same buyer. **Solar (US$90 m)** adds daytime output under a 7.80-cent PPA. **Sugar (US$200 m)** is a new business: 4,500 ha of cane, a 2,500 TCD mill, a 30 KLPD distillery and a 20 MW co-generation plant moved from Dharmavaram; the EPC contractor is the group's own Nava Bharat Projects; commissioning Q4FY28, revenue US$55-60 m a year at full output; US$100 m of debt being contracted. **Avocados (US$55 m)**: ${B.agri.split('. Kawambwa')[0].replace('Nava Avocado (100%): ', '')}.` },
    { exhibit: { type: 'table', title: 'Our capex build (₹ crore)', head: ['', ...yrs, 'FY27-29E'], rows: [
      ['Phase II 300 MW (remaining)', ...cbk('phase2').map(n0), n0(sum(cbk('phase2')))], ['Solar 100 MW (remaining)', ...cbk('solar').map(n0), n0(sum(cbk('solar')))],
      ['Kawambwa sugar', ...cbk('sugar').map(n0), n0(sum(cbk('sugar')))], ['Avocado farm and packhouse', ...cbk('avocado').map(n0), n0(sum(cbk('avocado')))],
      ['Maintenance (India, Maamba Phase I, mine)', ...cbk('maintenance').map(n0), n0(sum(cbk('maintenance')))],
      { hl: true, cells: ['**Capex**', ...F.capex.map(c => `**${n0(c)}**`), `**${n0(sum(F.capex))}**`] },
    ], source: `GAM estimates: remaining US$ spend at Mar-26 (${AS._capexWhy.split(': ')[1].split('; plus')[0]}) × ₹/US$. FY26 cash capex ₹1,807 cr; capital commitments ₹1,599 cr at Mar-26.` } },
    { exhibit: { type: 'table', title: 'What each project adds, and when', head: ['Project', 'Cost', 'At full output, a year of…', 'First full year (GAM)', 'In our SOTP'], wide: [2], rows: [
      ['Maamba Phase II 300 MW', 'US$400 m (debt US$290 m)', 'US$180-200 m revenue; ~US$76 m EBITDA at our 40% margin', 'FY29E', 'EBITDA × multiple'],
      ['Maamba solar 100 MW', 'US$90 m (debt US$63 m)', 'US$20-22 m revenue; ~US$18 m EBITDA', 'FY28E', 'EBITDA × multiple'],
      ['Kawambwa sugar', 'US$200 m (debt US$100 m)', 'US$55-60 m revenue (management); margin not guided', 'FY30E', `At cost (with avocados ₹${n0(agri)} cr)`],
      ['Avocado farm', 'US$55 m (equity)', '~25,000 t at maturity (early 2030s)', 'FY32E+', 'At cost'],
    ], source: 'AR FY26; Q1FY27 presentation and call; GAM estimates' } },
    { callout: '**The timing problem:** Phase II was guided for Q4FY27 in May-2026 and for Q2FY28 in August; each quarter of delay costs ~US$19 m of EBITDA and adds capitalised interest. The sugar and avocado money (~US$255 m) earns little before FY30. Our numbers include Phase II from mid-2027 at half a year in FY28E, and nothing material from sugar until FY29E.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: a mine-mouth plant in a hydro-short grid; but one customer, and price-taking in India',
  blocks: [
    { p: D.moat },
    { verdicts: [
      ['Maamba power and mine', 'Strong', 'Only large coal mine-to-power plant in Zambia; ~90% load factor; own fuel; 20-year US$ PPA', 'Earns through droughts; depends on ZESCO paying'],
      ['Phase II and solar', 'Moderate', 'Same site, shared mine and grid connection; contracted US$ tariffs (9.5 and 7.80 cents)', 'Cheap to build relative to greenfield; same customer risk'],
      ['India power', 'Weak', 'Old 114-150 MW units selling merchant; linkage coal', 'Earns in tight markets; no contracted floor beyond a 50 MW PPA'],
      ['Ferro alloys', 'Weak', 'Captive power is the only cost edge; commodity product', 'Thin, cyclical margins (−7% to +13% FY23-FY26)'],
      ['Agribusiness', 'Unproven', 'Large scale planned; no operating record', 'An option, valued at cost'],
    ], head: ['Business', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM Research; AR FY26; Q1FY27 presentation' },
  ],
};

module.exports = { india, growth, moat };
