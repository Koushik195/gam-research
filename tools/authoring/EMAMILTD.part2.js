// Emami report, part 2: what the company does, history and corporate actions, industry, and the GST tailwind test.
const X = require('./EMAMILTD.ctx');
const { C, D, SQ, QL, n0, n1, rup, PEERS, shortName, derate, EXTRA, BL, FY26, Q1, SET_FACTOR } = X;
const PR = C.profile, G = C.gst, AQ = C.acquisitions;
const bySym = s => PEERS.find(p => p.symbol === s);
const HIMP = {
  '1974': '–',
  '2008': 'Healthcare (Zandu) is 26% of domestic sales in Q1FY27; the Zandu brands are fully written off',
  '2015': 'D&A ₹34 cr (FY15) → ₹255 cr (FY16) → ₹367 cr (FY21); EPS ₹10.7 (FY15) → ₹6.7 (FY19-20). The write-off ended in FY23: D&A ₹177 cr in FY26',
  '2018-19': 'Share count doubled by the bonus; promoter holding 54.84% today, 16% of it pledged',
  '2019': 'International is 18% of revenue; Creme 21 is one of its main brands',
  '2022': 'Brands of ₹432 cr written off at ~₹62 cr a year to Mar-2029; talc and prickly-heat powder ~10% of domestic sales',
  '2024': 'Start-ups consolidated in full: ₹241 cr of revenue and ₹69 cr of net losses in FY26',
  '2025': 'FY26 revenue −1%, EBITDA −5%; domestic volume down in three of four quarters',
  '2026': 'Tax rate ~26% from FY27 (8.4% in FY26); net treasury falls from ₹929 cr to ~₹400 cr before FY27 cash flow',
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Emami does: niche personal-care and Ayurvedic brands for the mass market, plus a growing shelf of digital-first start-ups',
  blocks: [
    { p: `${rup(PR.what)} ${rup(PR.founded)}. Distribution: ${rup(PR.reach)}. ${rup(PR.portfolioMix)}` },
    { pair: [
      { type: 'hbar', title: 'Q1FY27 net sales: four domestic categories and international', unit: '₹ crore, Q1FY27 (company categories)', x: ['Hair and scalp care', 'Skin care', 'Healthcare', 'Strategic investments', 'International'], series: [{ name: 'Net sales', values: [Q1.hairRev, Q1.skinRev, Q1.healthRev, Q1.strategicRev, Q1.intlRev], fmt: 'num' }], labels: 'all', highlight: 'Strategic investments', source: 'Q1FY27 performance update (4-Aug-2026)' },
      { type: 'hbar', title: 'FY26 revenue: three-quarters is the old domestic business', unit: '₹ crore, FY26', x: ['Core domestic brands', 'International', 'Strategic investments (The Man Company, Brillare)'], series: [{ name: 'Revenue', values: [BL.base.coreDom, BL.base.intl, BL.base.strategic], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 3.40 and Board report; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'The portfolio: brands, season and recent trend', head: ['Category', 'Main brands', 'Season', 'Trend (company)'], wide: [1, 3], rows: [
      ['Hair and scalp care (30% of domestic, Q1FY27)', 'Navratna cooling oils, Kesh King (Ayurvedic hair-fall oil, shampoo), 7 Oils in One', 'Navratna peaks in summer', 'Q1FY27 +11%: Navratna strong double digit, Kesh King mid single digit (+14% in Q4FY26 after nine quarters of decline), 7 Oils in One +34% in Q4FY26'],
      ['Skin care (27%)', 'BoroPlus (antiseptic cream, lotions), Navratna Cool Talc, Dermicool (prickly-heat powder), Smart And Handsome (male grooming; Fair And Handsome until FY25)', 'Talc: summer; BoroPlus: winter', 'Q1FY27 +3%: talc high single digit on a base that had collapsed, BoroPlus and male grooming low single digit. FY26: Navratna and Dermicool range −15%, male grooming −5%'],
      ['Healthcare (26%)', 'Zandu Balm, Mentho Plus, Fast Relief (pain management); Zandu Pancharishta, Nityam, Chyavanprash, honey (OTC); Zandu medico range; Zanducare (online)', 'Balms and Chyavanprash: winter', 'Q1FY27 +2%: OTC high teens, pain management hit by a late monsoon. FY26: pain management +7%, healthcare +5%'],
      ['Strategic investments (18%)', 'The Man Company, Brillare, Axiom Ayurveda (AloFrut), IncNut (Vedix, SkinKraft)', 'AloFrut: summer; D2C brands: festive season', 'Q1FY27 ₹160 cr, +61% like-for-like; about EBITDA-neutral in aggregate'],
      ['International (12% of Q1FY27; 18% of FY26)', '7 Oils in One, BoroPlus, Zandu balms, Creme 21, Navratna', '–', 'FY26 +3%; Q4FY26 −5%, Q1FY27 −12% (West Asia conflict)'],
    ], source: 'Q4FY26 and Q1FY27 performance updates and calls; Feb-2026 overview deck' } },
    { callout: '**So what:** Emami is three businesses now. A cash machine of old, niche brands (about three-quarters of revenue) that is seasonal and barely grows; an international arm (18%) concentrated in the Gulf and South Asia; and a start-up portfolio (6% of FY26 revenue, ~16% of FY27E) that grows fast and earns nothing. The investment case turns on what the third does to the first one\'s cash.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: fifty years of buying and building niche brands; each big purchase reshaped the reported numbers for years',
  blocks: [
    { p: `Emami is run by the two founding families: R.S. Goenka is chairman, and the next generation (Harsha V. Agarwal, Mohan Goenka and three other family directors) manage it day to day. Its growth has come from creating small categories (cooling oil, antiseptic cream, men's fairness cream) and from acquisitions: Zandu (2008), Kesh King (2015), Creme 21 (2019), Dermicool (2022) and, since 2017, stakes in start-ups that are now subsidiaries. The acquisitions matter for reading the accounts: brands are written off over seven years, so reported EPS was depressed for seven years after Kesh King and is still ~₹2 a share below cash earnings. ${rup(AQ.axiom)} ${rup(AQ.incnut)}` },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: C.history.map(([d, e]) => [d, rup(e), HIMP[d] || '–']), source: rup(C.historySrc) } },
  ],
};

const peerRow = s => { const p = bySym(s); return p ? [shortName(s) + (EXTRA.includes(s) ? ' (outside the factor set)' : s === 'EMAMILTD' ? ' (the company)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), derate[s] == null ? '–' : `${derate[s] >= 0 ? '+' : '−'}${Math.abs(Math.round(derate[s]))}%`, n1(p.evEbitda), p.roe + '%'] : null; };
const TAB = ['EMAMILTD', 'DABUR', 'MARICO', 'HINDUNILVR', 'COLPAL', 'GODREJCP', 'TATACONSUM', 'BRITANNIA', 'ITC', 'PGHH', 'GILLETTE', 'NESTLEIND'].map(bySym).filter(Boolean), ME = bySym('EMAMILTD');
const ord = k => ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'][k];
const mRank = ord(TAB.filter(p => p.ebitdaMargin > ME.ebitdaMargin).length), peRank = ord(TAB.filter(p => p.pe > 0 && p.pe < ME.pe).length);
const VOL = { x: ['HUL', 'Dabur', 'Britannia', 'Colgate', 'Marico', 'Godrej Consumer', 'Nestle', 'Emami'], q4: [6, 6, 6, 5, 8, 8, 10, -7], q2: [0, 2, -3, -8, 7, 3, 8, -16] };
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: small categories that Emami leads, crude-linked costs, and a consumer who is moving to channels where its edge is thinner',
  blocks: [
    { p: rup(D.industry.structure) },
    { p: `${rup(D.industry.demand)} ${rup(D.industry.channels)}` },
    { p: `${rup(D.industry.inputs)} ${rup(D.industry.seasonality)}` },
    { pair: [
      { type: 'column', title: 'Volume growth, Q4FY26: every large peer grew; Emami fell 7%', unit: 'Domestic volume growth YoY, Q4FY26 (%)', x: VOL.x, series: [{ name: 'Q4FY26', values: VOL.q4, fmt: 'pct0' }], labels: 'all', highlight: 'Emami', source: 'Emkay FMCG 1QFY27 preview (company data, 5-Jul-2026)' },
      { type: 'column', title: 'Volume growth, Q2FY26 (the GST quarter): Emami hit hardest', unit: 'Domestic volume growth YoY, Q2FY26 (%)', x: VOL.x, series: [{ name: 'Q2FY26', values: VOL.q2, fmt: 'pct0' }], labels: 'all', highlight: 'Emami', source: 'Emkay FMCG 1QFY27 preview (company data, 5-Jul-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Listed FMCG peers at the 30-Sep-2026 close (trailing)', head: ['Company', 'Market value (₹ cr)', 'Revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: ['EMAMILTD', 'DABUR', 'MARICO', 'HINDUNILVR', 'COLPAL', 'GODREJCP', 'TATACONSUM', 'BRITANNIA', 'ITC', 'PGHH', 'GILLETTE', 'NESTLEIND'].map(peerRow).filter(Boolean), source: 'Screener.in, multiples scaled to the NSE close on 30-Sep-2026 (asof-peers.js); five-year medians from Screener\'s P/E series' } },
    { callout: `**So what:** Emami's EBITDA margin (${ME.ebitdaMargin}%) ranks ${mRank} of the ${TAB.length} companies in the table, yet its P/E (${n1(ME.pe)}x) is the ${peRank} lowest. That discount is old (small categories, weather, promoter pledge) and the tax holiday flattered the "E". Its closest peers are Dabur (Ayurvedic health and hair oils) and Marico (hair oils, digital brands). The sector as a whole sits ${Math.abs(SET_FACTOR)}% below its five-year medians at 30-Sep-2026.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test: GST cut', kicker: 'Tailwind test', title: 'Does the GST cut reach Emami? On paper more than anyone (93% of the portfolio at 5%); in the numbers, the weather drowned it',
  blocks: [
    { p: `${rup(G.change)} ${rup(G.passThrough)} ${rup(G.disruption)}` },
    { p: rup(G.benefit) },
    { pair: [
      { type: 'column', title: 'Domestic volume growth: −16% in the GST quarter, +9%, −7%, then +8% like-for-like', unit: 'Domestic volume growth YoY (%); Q1FY27 like-for-like', x: QL.slice(4), series: [{ name: 'Volume', values: SQ.slice(4).map(q => q.domVolLflPct ?? q.domVolPct), fmt: 'pct0' }], labels: 'all', highlight: 'Q2FY26', source: 'Company updates; Motilal Oswal (4-Aug-2026)' },
      { type: 'hbar', title: 'Q2FY26: what took 10.5% off net sales', unit: 'Contribution to net sales growth (percentage points)', x: ['Non-GST portfolio (+10%)', 'GST-hit portfolio (−8%)', 'Deferred winter loading (−30%)', 'Talc and prickly-heat powder (−76%)'], series: [{ name: 'Impact', values: [2.5, -4.1, -4.4, -4.5], fmt: 'n1' }], labels: 'all', source: 'Q2FY26 performance update (10-Nov-2025)' },
    ] },
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach Emami?', 'Evidence (to 30-Sep-2026)'], wide: [2], rows: [
      ['GST 12%/18% → 5% on cool oils, balms, antiseptic creams, talc, Ayurvedic medicines (22-Sep-2025)', 'Yes on price (MRPs cut 7-13%); not yet visible in volume', 'Q3FY26 volume +9%, but Q4FY26 −7% and FY26 domestic sales −1%; Q1FY27 like-for-like volume +8% on a −3% base'],
      ['Unorganised players squeezed (costs, GST gap narrowed)', 'Yes in hair oils', 'Management: unorganised hair-oil makers "unviable"; Kesh King +14% and 7 Oils in One +34% in Q4FY26'],
      ['Rural recovery (nearly half the business)', 'Partly', 'Rural led FMCG growth in FY26, but Emami\'s rural-heavy summer range fell 16%'],
      ['Quick commerce, modern trade, e-commerce', 'Yes', 'Organised channels 32% of domestic sales (12% in FY20); quick commerce +70% in Q4FY26, 35% of e-commerce in Q1FY27'],
      ['Lower input costs', 'No: reversed in 2026', 'Gross margin 69.9% in FY26, 65.8% in Q1FY27 (crude, packaging, West Asia)'],
    ], source: 'Q2FY26-Q1FY27 updates and calls; AR FY26' } },
    { callout: '**Verdict:** no listed FMCG company had more of its portfolio moved to 5% GST, and Emami passed all of it on. But a GST cut cannot sell talc in a wet summer: in the year of the cut Emami\'s domestic volume fell in three of four quarters while peers\' volumes recovered. The benefit is real but small next to the weather and the base; FY27 will show it only if summer and winter are both normal. We give it no separate credit in the forecasts.' },
  ],
};

module.exports = { business, history, industry, tailwind, _f: FY26 };
