// Dabur report, part 2: what the company does, history and corporate actions, industry, and the GST tailwind test.
const X = require('./DABUR.ctx');
const { C, D, SA, n0, n1, rup, PEERS, shortName, derate, EXTRA, BL, intl26, fy26s } = X;
const PR = C.profile, G = C.gst;
const bySym = s => PEERS.find(p => p.symbol === s);
const sh = v => Math.round(v / fy26s.totRev * 1000) / 10;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Dabur does: Ayurvedic health and personal care for India\'s mass market, with a quarter of sales abroad',
  blocks: [
    { p: `${rup(PR.what)} ${rup(PR.leadership)}. Distribution: ${rup(PR.reach)}. Manufacturing: ${rup(PR.plants)}.` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by vertical: HPC is the biggest, international a quarter', unit: '₹ crore, FY26 (management split; Badshah shown separately)', x: ['India HPC', 'International', 'India Healthcare', 'India F&B (ex-Badshah)', 'Badshah spices', 'Retail, guar gum, pharma, other'], series: [{ name: 'Revenue', values: [BL.base.hpc, intl26, BL.base.hc, BL.base.fnb, BL.base.badshah, BL.base.oth + BL.base.ccbOther].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 MD&A and note 54; quarterly decks; GAM' },
      { type: 'hbar', title: 'India FMCG by category (FY26, % of India FMCG sales)', unit: '% of India FMCG revenue', x: ['Hair care', 'Oral care', 'Beverages', 'Health supplements', 'Home care', 'OTC & ethicals', 'Digestives', 'Foods', 'Skin care'], series: [{ name: 'Share', values: [20, 19, 15, 14, 8, 8, 6, 6, 4], fmt: 'pct0' }], labels: 'all', source: 'AR FY26 MD&A chart 4' },
    ] },
    { exhibit: { type: 'table', title: 'The portfolio: brands, size and FY26-Q1FY27 trend', head: ['Vertical', 'Main brands', 'FY26 revenue', 'Trend (company)'], wide: [1, 3], rows: [
      ['Home & Personal Care (India)', 'Dabur Amla, Vatika, Anmol, Almond (hair oils, shampoo); Dabur Red, Meswak, Herb\'l, Lal Dant Manjan (oral); Gulabari, OxyLife, Fem (skin); Odonil, Odomos, Sanifresh (home)', `₹${n0(BL.base.hpc)} cr (${sh(BL.base.hpc)}%)`, 'Q1FY27 +12.3%; hair oils +18% (~8% volume), shampoo +23%, toothpaste near double digit; share gains in hair oils (+102bp) and air fresheners'],
      ['Healthcare (India)', 'Chyawanprash, Honey, Glucose (supplements); Hajmola, Pudin Hara, Isabgol (digestives); Honitus, Lal Tail, health juices, Siens (OTC & ethicals)', `₹${n0(BL.base.hc)} cr (${sh(BL.base.hc)}%)`, 'Q1FY27 +5.5% (glucose hit by April rain; ex-glucose ~+7%); honey +HSD with +150bp share; Honitus +25%'],
      ['Foods & Beverages (India)', 'Real, Real Activ, coconut water, Hajmola fizz (beverages); Dabur culinary oils and fats, Hommade; Badshah (spices, 51% owned)', `₹${n0(BL.base.fnb + BL.base.badshah)} cr incl. Badshah ₹${n0(BL.base.badshah)} cr`, 'Q1FY27 +7.2% ex-Badshah (May-June mid-to-high teens after a wet April); culinary high-20s; Badshah +13.3%'],
      ['International', 'Dabur Amla, Vatika (hair), Miswak (oral), Hobi (Turkey), ORS and Hair Food (Namaste, US)', `₹${n0(intl26)} cr (27%)`, 'FY26 +6.2% in constant currency; Q1FY27 +15.5% INR / +7.2% CC; Middle East hit by the war'],
    ], source: 'AR FY26 MD&A; Q1FY27 deck and call (29-Jul-2026); AGM deck (6-Aug-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a 140-year-old family company that bought its way abroad in 2010-11 and into spices in 2023; both deals carry baggage',
  blocks: [
    { p: 'Dabur is controlled by the Burman family (66.24% at Jun-2026, through nine investment companies) and run by professional managers; four Burmans sit on the board as non-executive directors, including the chairman (Mohit Burman). The modern shape came from three moves: building a Middle East and Africa business on the back of Indian brands; buying Hobi (Turkey) and Namaste (US) in 2010-11, which made international about a quarter of sales; and buying 51% of Badshah Masala in 2022-23 to enter spices. Each has had costs: an impairment in Turkey, product-liability suits in the US and continuing amortisation and minority losses at Badshah.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ...C.history.map(([d, e]) => [d, rup(e), ({ '1884': '–', 'Oct-2010 / Jan-2011': 'International ~27% of revenue; ₹229 cr of goodwill (Hobi + Namaste) still on the books', 'FY22': 'FY22 owners\' PAT ₹1,739 cr reported vs ₹1,824 cr before the impairment', 'Jan-2023': 'Brands and distribution network of ₹916 cr gross on the books (mostly Badshah), amortised ~₹88 cr a year; minorities absorb 49% of Badshah\'s post-amortisation loss', 'Oct-2023': 'No provision; defence costs inside other expenses (not disclosed)', 'FY25': 'Revenue +1.3%, owners\' PAT −4%; working capital fell to 2.3 days by FY26', '22-Sep-2025': 'Q2FY26 sales hit by ~₹100 cr (3-4%); volumes recovered to 5-6% by Q4FY26-Q1FY27', 'Feb-May 2026': 'Input inflation ~10%; ~4% price taken in Q1FY27; international growth cut to 2.5% in Q4FY26', 'Mar-2026': 'Small so far (₹60 cr); Sesa adds ~₹317 cr of debt at merger' })[d] || '–']),
    ], source: rup(C.historySrc) } },
  ],
};

const peerRow = s => { const p = bySym(s); return p ? [shortName(s) + (EXTRA.includes(s) ? ' (outside the factor set)' : s === 'DABUR' ? ' (the company)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), derate[s] == null ? '–' : `${derate[s] >= 0 ? '+' : '−'}${Math.abs(Math.round(derate[s]))}%`, n1(p.evEbitda), p.roe + '%'] : null; };
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: Ayurveda is a real consumer preference, but most of Dabur\'s categories are crowded, seasonal or both',
  blocks: [
    { p: rup(D.industry.structure) },
    { p: `${rup(D.industry.demand)} ${rup(D.industry.inputs)}` },
    { p: rup(D.industry.seasonality) },
    { exhibit: { type: 'table', title: 'Listed FMCG peers at the 30-Sep-2026 close (trailing)', head: ['Company', 'Market value (₹ cr)', 'Revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: ['DABUR', 'HINDUNILVR', 'MARICO', 'EMAMILTD', 'COLPAL', 'GODREJCP', 'TATACONSUM', 'BRITANNIA', 'ITC', 'PGHH', 'GILLETTE', 'NESTLEIND'].map(peerRow).filter(Boolean), source: 'Screener.in, trailing multiples scaled to the NSE close on 30-Sep-2026 (asof-peers.js). Nestlé India has no usable five-year P/E median on Screener. Patanjali Foods, Himalaya (unlisted) and Baidyanath (unlisted) are not shown' } },
    { callout: '**So what:** Dabur\'s closest peers are Marico (hair oils, foods), Emami (Ayurvedic personal care) and Colgate and HUL (toothpaste). Dabur trades at a lower P/E than HUL, Marico and Colgate and above Emami, and it has de-rated more than any of them except P&G Hygiene and Gillette against its own five-year median. The sector as a whole sits ~27% below its five-year medians at 30-Sep-2026.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test: GST cut', kicker: 'Tailwind test', title: 'Does the GST cut reach Dabur? Yes: 86% of the portfolio is now at 5%, and volumes turned, but the benefit went to consumers, not margins',
  blocks: [
    { p: `${rup(G.change)} ${rup(G.passThrough)} ${rup(G.disruption)} ${rup(G.benefit)}` },
    { pair: [
      { type: 'column', title: 'India volume growth: −1% → 2% → 3% → 6% → 5%', unit: 'India FMCG volume growth YoY (%)', x: ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Volume', values: [-1, 2, 3, 6, 5], fmt: 'pct0' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly calls and decks' },
      { type: 'column', title: 'India FMCG revenue growth: 5.7% → 6% → 9.5% → 9.5%', unit: 'India FMCG revenue growth YoY (%, ex-Badshah)', x: ['Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Growth', values: [5.7, 6, 9.5, 9.5], fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Quarterly decks' },
    ] },
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach Dabur?', 'Evidence (to 30-Sep-2026)'], wide: [2], rows: [
      ['GST 18%/12% → 5% on hair oils, shampoo, toothpaste, juices, glucose, Ayurvedic medicines (22-Sep-2025)', 'Yes, as lower MRPs and extra grammage (LUPs ~27% of sales)', 'Volume −1% (Q1FY26) to 6% (Q4FY26) and 5% (Q1FY27); hair oils +19-28% a quarter since Q2FY26'],
      ['Ayurveda / herbal preference', 'Yes', 'Herbal toothpaste outgrew non-herbal by 440-550bp a quarter; healthcare ex-glucose +12.5% in Q4FY26'],
      ['Rural recovery', 'Yes, but the gap is narrowing', 'Rural ahead of urban for eight quarters; Dabur GT rural lead ~550bp in Q1FY27; a 14-15% monsoon deficit in late July'],
      ['Quick commerce and e-commerce', 'Yes', 'New-age channels 21% of sales; e-commerce ~9% (QC ~75% of it), QC +56% in FY26'],
      ['Lower input costs', 'No: reversed in 2026', 'Inflation ~10% (May) and ~8% (July) after the Middle East war; growth turning price-led'],
    ], source: 'Q2FY26-Q1FY27 calls and decks; AGM deck (6-Aug-2026)' } },
    { callout: '**Verdict:** the GST cut reached Dabur in volumes, and in a portfolio where 86% of sales now carry 5% GST the price gap with unorganised Ayurvedic brands has narrowed. But the cut was passed on in full, so it did not lift margins, and from March 2026 inflation took over as the growth driver. FY27 revenue growth will look strong (management: double digit) while volume growth slows: the quality of growth is lower than the headline.' },
  ],
};

module.exports = { business, history, industry, tailwind };
