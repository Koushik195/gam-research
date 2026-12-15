// Jubilant Pharmova report, part 2: what the company does, history & corporate actions, industry and the tailwind test.
const X = require('./JUBLPHARMA.ctx');
const { C, D, n0, n1, SA, Q1, FY26, OPS, SEGNAME, SQ } = X;
const IND = D.industry, PR = C.profile;
const f25 = SA.find(s => s.fy === 'FY25'), f26 = SA.find(s => s.fy === 'FY26'), f24 = SA.find(s => s.fy === 'FY24');
const q1 = SQ.find(q => q.q === 'Q1FY27'), q0 = SQ.find(q => q.q === 'Q1FY26');
const g = (k, a = f25, z = f26) => Math.round((z[k + 'Rev'] / a[k + 'Rev'] - 1) * 100);
const SHORT = { rpharm: 'Radiopharmaceuticals', rphcy: 'Radiopharmacies (US)', allergy: 'Allergy immunotherapy', cdmo: 'CDMO sterile injectables', dds: 'Drug discovery services', api: 'CDMO - API', gen: 'Generics' };
const WHAT = {
  rpharm: 'Diagnostic and therapeutic radioactive medicines made at Montreal: SPECT cold kits (lung, bone, kidney scans), I-131 (thyroid), Ruby-Fill rubidium-82 generators for cardiac PET',
  rphcy: 'A network of US nuclear pharmacies (No.2 in the US) that prepare and deliver patient doses to ~1,800 hospitals; adding PET sites',
  allergy: 'HollisterStier (Spokane): allergen extracts for allergy shots; the only US supplier of venom extracts',
  cdmo: 'Contract fill-finish of sterile injectables for drug companies at Spokane (US) and Montreal (Canada)',
  dds: 'Contract drug-discovery research for biotech and pharma (India, and France since FY25), under the Jubilant Biosys brand',
  api: 'Active ingredients made at Nanjangud (India), moving into custom manufacturing; moved to Jubilant Biosys in FY26',
  gen: 'Solid-dosage generic medicines for the US and other markets, made at Roorkee (India) and by contract makers',
};

const business = {
  id: 'business', nav: 'What Jubilant does', kicker: 'The business', title: 'Seven businesses, ~81% of revenue from the US: radiopharma, allergy and US injectables earn the money; radiopharmacies, generics and API are low-margin',
  blocks: [
    { p: `Jubilant Pharmova is the pharmaceutical arm of the Bhartia family's Jubilant group. It reports seven businesses plus a small clinical-stage drug programme. The core is North American: **radiopharmaceuticals** made in Montreal and distributed through its own chain of US **radiopharmacies**; **allergy** extracts and **contract sterile injectables** made in Spokane, Washington; and a second injectables plant in Montreal that has been under FDA remediation since 2025. In India it runs **contract drug discovery** (Jubilant Biosys), an **API** plant and **generics** made at Roorkee. ${PR.usShareQ1FY27Pct}% of Q1FY27 revenue was from the US and ~${PR.usdRevenueShareQ1FY27Pct}% was in US dollars; ${PR.originOfUsSales}. About ${n0(PR.employees)} employees.` },
    { pair: [
      { type: 'hbar', title: 'Revenue by business, FY26', unit: '₹ crore', x: OPS.map(k => SHORT[k]), series: [{ name: 'FY26', values: OPS.map(k => f26[k + 'Rev']), fmt: 'num' }], labels: 'all', source: 'Q4FY26 press release (22-May-2026)' },
      { type: 'hbar', title: 'EBITDA margin by business, FY26', unit: 'Segment EBITDA ÷ revenue (%), company basis', x: OPS.map(k => SHORT[k]), series: [{ name: 'FY26', values: OPS.map(k => Math.round(f26[k + 'Ebitda'] / f26[k + 'Rev'] * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 press release; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'The seven businesses', head: ['Business', 'What it does', 'FY26 revenue (₹ cr)', 'FY26 EBITDA (margin)', 'Q1FY27 revenue (YoY)'], wide: [1], rows: [
      ...OPS.map(k => [SHORT[k], WHAT[k], n0(f26[k + 'Rev']), `${n0(f26[k + 'Ebitda'])} (${n1(f26[k + 'Ebitda'] / f26[k + 'Rev'] * 100)}%)`, `${n0(q1[k + 'Rev'])} (${q1[k + 'Rev'] >= q0[k + 'Rev'] ? '+' : '−'}${Math.abs(Math.round((q1[k + 'Rev'] / q0[k + 'Rev'] - 1) * 100))}%)`]),
      ['Proprietary novel drugs', 'Two clinical-stage cancer programmes (JBI-802, JBI-778); management wants to license them or fund them from outside', '–', `${n0(f26.pndEbitda)}`, `EBITDA ${n0(q1.pndEbitda)}`],
      { hl: true, cells: ['**Group (company basis)**', 'Segment EBITDA includes ₹67 cr of other income; corporate costs −₹78 cr', `**${n0(f26.consRev)}**`, `**${n0(f26.ebitdaCompany)} (${n1(f26.ebitdaCompany / f26.consRev * 100)}%)**`, `**${n0(q1.consRev)} (+${Math.round((q1.consRev / q0.consRev - 1) * 100)}%)**`] },
    ], source: 'Q4FY26 press release (22-May-2026); Q1FY27 deck (10-Aug-2026) p5-11; AR FY26' } },
    { callout: `**So what:** three businesses (radiopharmaceuticals, allergy and Spokane injectables) produced about ₹1,220 cr of the ₹1,326 cr FY26 EBITDA. Radiopharmacies are the largest by revenue (30%) but earn 1-2%. Value and risk are concentrated in two plants, Montreal and Spokane, both regulated by the US FDA.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Since the 2021 demerger: a write-down cycle (FY23-25), an asset sale, then a capex cycle funded with debt',
  blocks: [
    { p: `The company was Jubilant Life Sciences until Feb-2021, when the life-science chemicals business was demerged into Jubilant Ingrevia (separately listed) and the rest renamed Jubilant Pharmova. Since then the story has had three phases. **FY23-25, clean-up:** US generics prices fell, the Salisbury (US) solid-dosage plant was closed (impairment ₹169 cr in FY24, more in FY25) and slow-moving generics inventory written off. **FY25, an asset sale:** the 25.8% stake in SOFIE Biosciences was sold for ~US$143 m (₹672 cr gain). **FY26 onward, a build-out:** Spokane Line 3, Line 4, Montreal Line 5, new PET sites and discovery capacity, while the Montreal plant was shut for FDA remediation and then received a warning letter.` },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['Feb-2021', 'Life-science chemicals business demerged into Jubilant Ingrevia', 'History before FY22 not comparable'],
      ['FY24', 'Salisbury (US) solid-dosage plant closed', `Exceptional −₹169 cr; normalised PAT ₹${n0(C.fy24.normalisedPat)} cr vs reported ₹${n0(C.fy24.reportedPat)} cr`],
      ['FY25', 'SOFIE Biosciences stake (25.8%) sold, ~US$143 m incl. US$25.8 m contingent', 'Exceptional +₹672 cr; net debt fell to ₹1,299 cr'],
      ['FY25', 'Montreal CDMO suspension; generics inventory, litigation and other write-offs', 'Exceptional −₹312 cr in total (AR FY26 note 43)'],
      ['Jun-2025', 'Promoter-group entities sold ~3% of the company in bulk deals (Kotak MF bought 2.06%)', 'Promoters 50.7% → 47.7% (Outlook Business, 14-Jun-2025)'],
      ['Q2-Q3FY26', 'Montreal shut to fix FDA "OAI" observations; SPECT kits ran short', 'Radiopharma margin 47% (FY25) → 41% (FY26); Montreal loss ~₹150 cr'],
      ['FY26', 'Spokane Line 3 started; API business moved to Jubilant Biosys (subsidiary); closed Salisbury plant sold', 'Spokane revenue +48%; +₹24 cr gain'],
      ['Sep-2025 / May-2026', 'Group CFO (Arvind Chokhany) left; his successor as CFO (Arun Kumar Sharma, from Oct-2025) left; Ashish Mukkirwar CFO from 23-May-2026', 'Two finance heads in eight months (AR FY26)'],
      ['Q1FY27', 'FDA warning letter for Montreal (inspection Oct 20-Nov 3, 2025)', 'Q1 EBITDA −11%, PAT −45%; SPECT supply back by H2FY27 (company)'],
    ], source: 'Company decks (Q4FY24, Q4FY25, Q4FY26, Q1FY27); AR FY26 notes 43 and Board\'s report; Outlook Business (14-Jun-2025)' } },
    { callout: '**Our read:** management has cleaned up the weakest parts (Salisbury, generics inventory) and sold a minority stake well, but it has also spent heavily before the new capacity earns, and the Montreal problems have cost two years of radiopharma growth. Execution at two FDA sites is the whole thesis.' },
  ],
};

const TW = [
  ['Radiopharmaceuticals', `US market ~US$6.3 bn (2025) → ~US$9.7 bn (2029), ~11% a year; Ruby-Fill market +10-12%`, `+${g('rpharm')}% FY26, +${Math.round((q1.rpharmRev / q0.rpharmRev - 1) * 100)}% Q1FY27 (despite missing SPECT kits); Ruby-Fill installs +35%`, '**Yes, but supply-limited**'],
  ['Radiopharmacies', 'PET growth (Pylarify, Pluvicto); SPECT flat with price pressure', `+${g('rphcy')}% FY26, +${Math.round((q1.rphcyRev / q0.rphcyRev - 1) * 100)}% Q1FY27; margin 1-2%`, '**Revenue yes, profit no**'],
  ['Allergy immunotherapy', 'US market +3-5% a year; three suppliers; new entrants need a BLA', `+${g('allergy')}% FY26, +${Math.round((q1.allergyRev / q0.allergyRev - 1) * 100)}% Q1FY27`, '**Yes, ahead**'],
  ['CDMO sterile injectables', 'Fill-finish market ~US$13 bn (2023) → US$20 bn (2027), ~11% a year; tariffs and the Biosecure Act push work to North America', `+${g('cdmo')}% FY26 (Spokane +48%); +${Math.round((q1.cdmoRev / q0.cdmoRev - 1) * 100)}% Q1FY27`, '**Yes, ahead (Spokane)**'],
  ['Drug discovery services', 'Market ~US$8 bn (2023) → US$10 bn (2028), ~5% a year; Biosecure Act helps Indian CROs', `+${g('dds')}% FY26, +${Math.round((q1.ddsRev / q0.ddsRev - 1) * 100)}% Q1FY27`, '**Yes, slowing**'],
  ['API', 'Pricing pressure across the industry', `${g('api')}% FY26, ${Math.round((q1.apiRev / q0.apiRev - 1) * 100)}% Q1FY27`, '**No**'],
  ['Generics', 'US generics +~2%, with price erosion', `+${g('gen')}% FY26, +${Math.round((q1.genRev / q0.genRev - 1) * 100)}% Q1FY27`, 'Neutral'],
];
const industry = {
  id: 'industry', nav: 'Industry & tailwind test', kicker: 'Industry', title: 'Industry: Jubilant grows faster than its markets in allergy, injectables and radiopharma; the tailwind does not reach radiopharmacy profits or API',
  blocks: [
    { p: `${IND.radiopharma} ${IND.cdmoSterile} ${IND.allergy}` },
    { exhibit: { type: 'table', title: 'Tailwind scorecard: does the market\'s growth reach Jubilant?', head: ['Business', 'Market', 'Jubilant', 'Reaches it?'], wide: [1, 2], rows: TW, source: `${IND.src}; Q4FY26 press release; Q1FY27 deck. Market sizes are the company's citations of industry data` } },
    { pair: [
      { type: 'column', title: 'Revenue growth by business, FY26', unit: 'YoY (%)', x: OPS.map(k => SHORT[k]), series: [{ name: 'FY26', values: OPS.map(k => g(k)), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 press release; GAM' },
      { type: 'column', title: 'FY24 → FY26: margin by business', unit: 'EBITDA margin (%)', x: OPS.map(k => SHORT[k]), series: [{ name: 'FY24', values: OPS.map(k => f24.marginsPct[k]), fmt: 'pct' }, { name: 'FY26', values: OPS.map(k => Math.round(f26[k + 'Ebitda'] / f26[k + 'Rev'] * 1000) / 10), fmt: 'pct' }], labels: 'none', source: 'Q1FY27 deck Vision-2030 pages (FY24, rounded); Q4FY26 press release' },
    ] },
    { callout: `**Verdict:** the end-markets are growing ~5-11% a year and Jubilant is gaining share where it has capacity. The constraint is supply, not demand: SPECT kits from Montreal and fill-finish capacity at Spokane. ${IND.generics}` },
  ],
};

module.exports = { business, history, industry, SHORT };
