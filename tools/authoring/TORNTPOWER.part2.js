// Torrent Power report, part 2: what the company is, how it got here, and the industry it works in.
const X = require('./TORNTPOWER.ctx');
const { C, D, SA, yr, A26, n0, n1 } = X;
const B = C.business;
const fy = ['FY23', 'FY24', 'FY25', 'FY26'];
const licMu = ['Ahmedabad', 'Surat', 'DNH&DD', 'Dahej'].reduce((s, c) => s + A26.mu[c], 0), frMu = ['Bhiwandi', 'Agra', 'SMK'].reduce((s, c) => s + A26.mu[c], 0);
const tot = A26.genEb + A26.tdEb + A26.reEb, sh = v => `${Math.round(v / tot * 100)}%`;

const business = {
  id: 'business', nav: 'The business', kicker: 'Company', title: 'A city utility first: distribution earns ~60% of profit; gas, coal and renewables sell into it and around it',
  blocks: [
    { p: `Torrent Power is an integrated private utility controlled by the Ahmedabad-based Torrent group (Mehta family, 51.09%). It holds distribution licences for Ahmedabad-Gandhinagar, Surat, Dahej SEZ, Dholera and the union territory of Dadra & Nagar Haveli and Daman & Diu (${n0(licMu)} MU sold in FY26), runs three distribution franchises for state utilities in Bhiwandi, Agra and Shil-Mumbra-Kalwa (${n0(frMu)} MU), and owns 4.5 GW of thermal plants (gas 2,730 MW; coal 362 MW at AMGEN plus 1,400 MW at Nabha since June 2026) and ~2.1 GWp of wind and solar. About a third of its thermal power and ~44% of its renewables are sold to its own discoms. FY26: revenue ₹28,966 cr, operating EBITDA ₹5,577 cr, profit to owners ₹2,416 cr.` },
    { exhibit: { type: 'table', title: 'The businesses and how each earns', head: ['Business', 'Size (FY26 / Jun-26)', 'How it earns', 'FY26 PBDIT (₹ cr)'], wide: [2], rows: [
      ['Licensed distribution', `~30 lakh consumers; ${n0(licMu)} MU; losses 0.5-3.4%`, 'Regulated: tariff recovers costs plus up to 15.5% RoE on network equity (GERC MYT 2024), plus incentives for beating loss norms; DNH&DD under JERC', `${n0(A26.tdEb)} (T&D segment, ${sh(A26.tdEb)})`],
      ['Distribution franchises', `~13 lakh consumers; ${n0(frMu)} MU (Bhiwandi ${n0(A26.mu.Bhiwandi)})`, 'Buys power from the state utility at an agreed input rate, keeps what it collects above that: profit comes from cutting theft and losses', 'inside T&D'],
      ['Transmission', '952 ckm 400 kV + 388 ckm 220 kV; Khavda (Feb-2026), Solapur (H1FY27)', 'CERC 15% RoE or a 35-year bid tariff', 'inside T&D'],
      ['Gas power', '2,730 MW (SUGEN, UNOSUGEN, DGEN)', 'Tied capacity (1,163 MW) earns cost-plus fixed charges; the rest sells merchant or to government schemes when LNG is cheap; LNG cargoes are resold when power does not pay', `${n0(A26.genEb)} (Generation, ${sh(A26.genEb)})`],
      ['Coal power', 'AMGEN 362 MW; Nabha 1,400 MW (from 25-Jun-2026)', 'AMGEN cost-plus to own discom (licence to Dec-2030); Nabha 25-year two-part PPA with PSPCL', 'inside Generation'],
      ['Renewables', '2,072 MWp operating (Jun-26); ~4.6 GWp under construction', '25-year PPAs at ₹2.94-4.87/kWh (SECI, MSEDCL, own discom, C&I), plus some merchant', `${n0(A26.reEb)} (${sh(A26.reEb)})`],
      ['Under development', 'Raigad 3 GW pumped storage; Anuppur 1.6 GW coal; green hydrogen pilot', '40-year storage contract (~₹1,680 cr a year); 25-year PPA at ₹5.829/kWh', '–'],
    ], source: 'AR FY26 (segment note 53, MD&A, note 70); Q1FY27 presentation. Segment PBDIT includes other income allocated to segments; unallocated −₹261 cr.' } },
    { pair: [
      { type: 'stacked', title: 'Segment revenue (gross, before inter-segment eliminations)', unit: '₹ crore', x: fy, series: [{ name: 'T&D', values: fy.map(f => yr(f).tdRev), fmt: 'num' }, { name: 'Generation', values: fy.map(f => yr(f).genRev), fmt: 'num' }, { name: 'Renewables', values: fy.map(f => yr(f).reRev), fmt: 'num' }], labels: 'none', source: 'Annual reports FY24-FY26 (segment notes)' },
      { type: 'line', title: 'Segment margins: renewables ~80%, distribution 12-15%, generation 14-26%', unit: 'PBDIT ÷ gross segment revenue (%)', x: fy, series: [{ name: 'Renewables', values: fy.map(f => Math.round(yr(f).reEb / yr(f).reRev * 1000) / 10), fmt: 'pct' }, { name: 'Generation', values: fy.map(f => Math.round(yr(f).genEb / yr(f).genRev * 1000) / 10), fmt: 'pct' }, { name: 'T&D', values: fy.map(f => Math.round(yr(f).tdEb / yr(f).tdRev * 1000) / 10), fmt: 'pct' }], labels: 'last', min: 0, max: 100, source: 'Annual reports FY24-FY26' },
    ] },
    { callout: '**Why the integration matters:** Torrent\'s own discoms buy SUGEN, UNOSUGEN and AMGEN power at regulated cost-plus tariffs and a growing share of its renewables. That captive demand keeps the older plants paid even when merchant markets are weak, and gives the renewables a buyer with a good payment record. The flip side: the gas plants\' fixed costs are recovered from Ahmedabad and Surat consumers, a regulatory relationship that has to be managed every tariff year.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From two city licences to a national utility: franchises, a stranded gas plant, DNH&DD, renewables and now Nabha',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['Pre-2006', 'Torrent group owns the century-old Ahmedabad and Surat licences (Ahmedabad Electricity Co., Surat Electricity Co.)', 'The low-loss, rich-city core that still earns most of the profit'],
      ['2006-07', 'Bhiwandi franchise (MSEDCL; agreement Dec-2006, renewed for 10 years from Jan-2017)', 'Proved the turnaround model: AT&C losses 58% → ~9%'],
      ['2009-2014', 'SUGEN (2009), UNOSUGEN (2013), DGEN (2014) gas plants built for ~2.7 GW', 'Built for cheap domestic gas that never came; DGEN has no long-term buyer'],
      ['2010 / 2020', 'Agra franchise (UPPCL, to 2030); Shil-Mumbra-Kalwa franchise (MSEDCL, Mar-2020, to 2040)', 'Franchise model exported'],
      ['FY20, FY22', 'DGEN impaired (₹2,300 cr cumulative; FY22 ₹928 cr after tax)', 'The cost of the gas bet, written off'],
      ['Apr-2022', '51% of DNH&DD distribution acquired', '~10,000 MU of industrial load; revenue +80% in FY23 with RLNG sales'],
      ['FY23-FY26', 'Renewables from ~1.1 GWp to 2.0 GWp; RE capex ₹6,010 cr in FY26', 'Growth moves to contracted renewables'],
      ['Oct-2024 / Dec-2024', 'LoA for 2,000 MW/16,000 MWh pumped storage (MSEDCL); ₹3,500 cr QIP at ₹1,503', 'Storage platform; balance sheet reset before the build'],
      ['2025-26', '1,600 MW Anuppur PPA with MPPMCL at ₹5.829/kWh; Newzone India land (Sep-2025)', 'Return to coal on a 25-year contract'],
      ['25-Jun-2026', 'Nabha Power (1,400 MW) bought from L&T at EV ₹6,889 cr', '~₹1,000 cr of contracted EBITDA a year; ~₹6,500 cr of debt'],
    ], source: 'Annual reports FY23-FY26; Q1FY27 presentation; press coverage of the 2016 Bhiwandi renewal' } },
    { callout: '**The pattern:** Torrent is excellent where it controls the outcome (distribution losses, collections, plant availability) and has lost money where it bet on a commodity (domestic gas for SUGEN/DGEN). The new plan is mostly contracted (renewables, storage, Anuppur, Nabha), which is the right lesson, but it is the largest capital programme in its history.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Distribution is regulated and mostly state-owned; gas power depends on LNG; storage and thermal are back in demand',
  blocks: [
    { p: `${D.industry.distribution} ${D.industry.gas}` },
    { p: `${D.industry.demand} ${D.competition}` },
    { exhibit: { type: 'table', title: 'What drives each business', head: ['Business', 'Main driver', 'What can go wrong'], wide: [1, 2], rows: [
      ['Licensed distribution', 'Network capex (regulated equity) × allowed RoE; loss incentives; volume', 'Regulator lowers returns or delays true-ups; parallel licences; rooftop solar and open access take large customers'],
      ['Franchises', 'Losses cut below the input-rate assumption; collections', 'Contracts end (Bhiwandi Jan-2027); state utilities revise input rates'],
      ['Gas power', 'Spot LNG price vs power price; government peak-demand schemes', 'Expensive LNG (Q1FY27); no long-term buyer for DGEN'],
      ['Coal (Nabha, AMGEN, Anuppur)', 'Plant availability under two-part PPAs', 'Coal supply, PSPCL payments, construction cost overruns at Anuppur'],
      ['Renewables and storage', 'Commissioning on time at bid tariffs; land and grid connection', 'Delays, transmission curtailment, module prices'],
    ], source: 'GAM Research; company filings' } },
  ],
};

module.exports = { business, history, industry };
