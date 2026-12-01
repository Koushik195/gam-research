// HUL report, part 3: one chapter per segment (Home Care, Beauty & Wellbeing, Personal Care, Foods), the parent (royalty,
// related parties) and the competitive-advantage scorecard.
const X = require('./HINDUNILVR.ctx');
const { C, F, AS, n0, n1, fy24, fy25, fy26, SQ, SEGF, YRS, segMargin, segCagr } = X;
const SEG = Object.fromEntries(AS.segments.map(s => [s.key, s]));
const usgQ = SQ.filter(q => q.hcUsgPct != null);
const em = (a, k) => Math.round(a[`${k}Ebit`] / a[`${k}Rev`] * 1000) / 10;
const segCharts = (k, name, extra) => ({ pair: [
  { type: 'column', title: `${name}: revenue ₹${n0(fy26[`${k}Rev`])} cr in FY26, ₹${n0(SEGF[k].revenue[2])} cr in FY29E (${n1(segCagr(k))}% a year)`, unit: `₹ crore; FY24 as reported${k === 'fd' ? ' (incl. ice cream)' : ''}, FY25-26 continuing; FY27-29E = GAM`, x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Revenue', values: [fy24[`${k}Rev`], fy25[`${k}Rev`], fy26[`${k}Rev`], ...SEGF[k].revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY25-26 note 48; GAM' },
  { type: 'column', title: `${name}: underlying sales growth by quarter`, unit: 'USG, YoY (%)', x: usgQ.map(q => q.q), series: [{ name: 'USG', values: usgQ.map(q => q[`${k}UsgPct`]), fmt: 'pct' }], labels: 'all', source: 'HUL results decks and calls (Q2FY26-Q1FY27)', ...extra },
] });
const segTable = k => ({ exhibit: { type: 'table', title: 'Margins and our assumptions', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
  ['Revenue growth', '–', k === 'fd' ? 'n.m.' : `${n1((fy25[`${k}Rev`] / fy24[`${k}Rev`] - 1) * 100)}%`, `${n1((fy26[`${k}Rev`] / fy25[`${k}Rev`] - 1) * 100)}%`, ...SEG[k].growth.map(g => g + '%')],
  ['EBIT margin (reported)', `${em(fy24, k)}%`, `${em(fy25, k)}%`, `${em(fy26, k)}%`, '–', '–', '–'],
  ['EBITDA margin (EBIT + segment depreciation)', '–', '–', `${n1(fy26[`${k}Ebitda`] / fy26[`${k}Rev`] * 100)}%`, ...YRS.map((_, i) => `${n1(segMargin(k, i))}%`)],
], source: 'AR FY25-26 note 48 (FY24 Foods incl. ice cream); GAM (assumptions.json)' } });

const homecare = {
  id: 'homecare', nav: 'Home Care', kicker: 'Segment', title: 'Home Care (37% of revenue): volume leader again at 14% USG, but liquids competition and crude costs cut the margin',
  blocks: [
    { p: `Home Care is fabric wash (Surf Excel, Rin, Wheel, Comfort; bars, powders and liquids) and household care (Vim). It is HUL's largest segment (₹${n0(fy26.hcRev)} cr) and its volume engine: FY26 USG was only 4% because HUL cut prices to pass on lower crude costs, but underlying volume grew high single digits. Q1FY27 USG was 14%, the best in three years, with high-single-digit volume; liquids (₹4,000 cr+, double-digit growth, rising share) and Vim liquid lead. The catch is margin: Home Care EBIT fell from 19.3% (FY25) to 19.1% (FY26) and ~17% in Q1FY27 as crude derivatives (linear alkyl benzene, soda ash, packaging) rose after Mar-2026 while HUL raised prices only in "calibrated" steps, and as value players compete in liquid detergents.` },
    segCharts('hc', 'Home Care'),
    segTable('hc'),
    { callout: `**Our view:** ${SEG.hc.growth.join('% / ')}% growth for FY27-29E (volume ~7% then 6-7%, price 1-4%) and EBITDA margin ${SEG.hc.marginPct.join('% / ')}%, below FY26's ${n1(fy26.hcEbitda / fy26.hcRev * 100)}% until pricing catches up. Liquid detergents are the long-term prize (13% household penetration in India vs ~3x that in Indonesia, HUL deck; washing-machine households use ~1.2x more detergent), but liquids need heavy sampling and carry lower margins at first. Risk: crude above $100 for long would force bigger price increases into a competitive market.` },
  ],
};

const beauty = {
  id: 'beauty', nav: 'Beauty & Wellbeing', kicker: 'Segment', title: 'Beauty & Wellbeing (23%): the most profitable segment and the acquisition target; hair care strong, mass skin care weak',
  blocks: [
    { p: `Beauty & Wellbeing (₹${n0(fy26.bwRev)} cr) is hair care (Dove, Sunsilk, Clinic Plus, TRESemmé), skin care and colour cosmetics (Glow & Lovely, Pond's, Vaseline, Lakme, Simple) and health & wellbeing (OZiva supplements, Liquid I.V.). Revenue rose 10.8% in FY26 but only ~6% underlying: the rest was Minimalist (₹652 cr, bought Apr-2025). Hair care grows double digit by volume and HUL keeps widening its lead; premium skin care (sun care, light moisturisers, face cleansers) grows double digit; mass skin care (Glow & Lovely, talc) is weak. The masstige platform (Minimalist, Simple, OZiva, Nexxus) runs at ~₹1,400 cr a year; Minimalist alone ~₹850 cr (Apr-2026), ~€100 mn on H1 calendar-2026 sales. Q1FY27 USG was 12% with high-single-digit volume. The EBIT margin fell from 31.0% (FY25) to 27.8% (FY26) as digital-first brands with heavy online spending entered the mix.` },
    segCharts('bw', 'Beauty & Wellbeing'),
    segTable('bw'),
    { callout: `**Our view:** ${SEG.bw.growth.join('% / ')}% growth (USG ~9-10% plus Minimalist) at an EBITDA margin of ~${SEG.bw.marginPct[1]}%. This is where HUL's growth premium has to come from. Watch-points: OZiva's soft Q1FY27 after a strong FY26 (~80% growth), whether Minimalist keeps its momentum offline, and whether mass skin care stabilises.` },
  ],
};

const personal = {
  id: 'personal', nav: 'Personal Care', kicker: 'Segment', title: 'Personal Care (15%): two years of palm-oil inflation price the mass soap buyer out; premium bars and bodywash grow',
  blocks: [
    { p: `Personal Care (₹${n0(fy26.pcRev)} cr) is skin cleansing (Lux, Lifebuoy, Pears, Dove bars, bodywash, handwash) and oral care (Close-up, Pepsodent). It is the segment most exposed to one commodity: palm oil has been inflationary for two years, HUL and the industry raised soap prices, and volumes fell. Q1FY27 USG was 4% with a low-single-digit volume decline even though GST on soaps fell from 18% to 5% in Sep-2025 (the cut was passed to consumers, so consumer prices are roughly flat year on year). Inside the decline, Dove and Pears grow double digit by volume and HUL gained ~400bp of bodywash share in FY26 (a category with 2% penetration). Oral care grows mid-single digit. Margins improved: EBIT 17.8% (FY25) → 18.9% (FY26) → ~20% in Q1FY27, because prices caught up with costs.` },
    segCharts('pc', 'Personal Care'),
    segTable('pc'),
    { callout: `**Our view:** ${SEG.pc.growth.join('% / ')}% growth (price-led in FY27, volumes turning slightly positive later) at a ${SEG.pc.marginPct[0]}% EBITDA margin. This is the weakest segment and the one analysts pressed hardest on the Q1FY27 call (is HUL losing mass share?). An El Nino year could lift palm oil again; a fall in palm oil would bring price cuts and volume recovery.` },
  ],
};

const foods = {
  id: 'foods', nav: 'Foods', kicker: 'Segment', title: 'Foods (22%): Horlicks and Boost finally growing, coffee strong, tea steady; ice cream gone',
  blocks: [
    { p: `Foods (₹${n0(fy26.fdRev)} cr after the ice-cream demerger) is beverages (Brooke Bond and Lipton tea; Bru coffee), Lifestyle Nutrition (Horlicks, Boost), and packaged foods (Kissan, Knorr, mayonnaise, Unilever Food Solutions). For years nutrition drinks shrank as consumers questioned sugar and price; HUL rebuilt price-pack architecture, relaunched Horlicks as "Superfoods", added protein, ready-to-drink and biscuits, and Lifestyle Nutrition has grown by volume for five straight quarters (Boost crossed ₹1,000 cr). Coffee grows double digit; tea volumes grow low single digit, and the early 2026 tea season is inflationary. Q1FY27 USG was 7% with mid-single-digit volume; EBIT margin ~20%. FY24 Foods (₹${n0(fy24.fdRev)} cr) included ~₹1,800 cr of ice cream, which earned almost nothing (₹43 cr of EBIT in FY25).` },
    segCharts('fd', 'Foods'),
    segTable('fd'),
    { callout: `**Our view:** ${SEG.fd.growth.join('% / ')}% growth at a ~22% EBITDA margin. Demerging ice cream removed a capital-hungry, seasonal, low-margin business (₹1,793 cr of revenue, a ₹135 cr loss before tax in eight months of FY26). Risks: tea inflation, milk prices in an El Nino year (Horlicks is often drunk with milk), and the sustainability of the nutrition revival.` },
  ],
};

module.exports = { homecare, beauty, personal, foods };
