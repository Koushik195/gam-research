// Jyothy Labs report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./JYOTHYLAB.ctx');
const { C, D, F, n0, n1, pc1, sa, BL, LINES, LBL, build, coreGrowth, Q1, FY26, HK, P, PEERS, SET, shortName, dr5 } = X;
const path = require('path');
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const PR = C.profile, f26 = sa('FY26'), f22 = sa('FY22');
const share = k => Math.round(f26[k] / f26.revenue * 100);
const gr = l => `+${BL.growth[l].join('% / +')}%`;
const cagr4 = k => (Math.pow(f26[k] / f22[k], 1 / 4) - 1) * 100;

const business = {
  id: 'business', nav: 'What Jyothy Labs does', kicker: 'The business', title: `Ujala, Exo, Henko, Maxo and Margo: ${share('fabric')}% fabric care, ${share('dish')}% dishwash, and about 90% of sales tied to crude-linked inputs`,
  blocks: [
    { p: `Jyothy Labs makes and sells everyday home-care and personal-care products for the Indian mass market. **Fabric care** (${share('fabric')}% of FY26 revenue) is Ujala fabric whitener, which the company says has led its category since launch four decades ago, plus detergents under Ujala, Henko, Mr. White and Morelight. **Dishwashing** (${share('dish')}%) was Exo (bars, scrubbers, powders, and now liquid) and Pril (liquid). **Household insecticides** (${share('hi')}%) is Maxo coils, liquid vaporisers, aerosols and, from July 2026, incense sticks. **Personal care** (${share('personal')}%) is Margo neem soap and, until May 2026, Fa. The rest (${share('others')}%) is laundry services, incense and cleaners. ${PR.positions}.` },
    { p: `It sells through ${PR.outletsMn} million outlets, ${PR.directOutletsMn} million of them reached directly, with ${PR.channelPartners} channel partners and ${PR.plants} plants (Q1FY27 presentation). General trade is still the bulk of sales and was "muted" in Q1FY27; modern trade, e-commerce and quick commerce grew 26% in FY26 and 25-30% in Q1FY27. From Q1FY27 the company reports three segments: Fabric Care (incl. laundry), Home Care (dishwash, insecticides, incense, cleaners) and Personal Care.` },
    { exhibit: { type: 'table', title: 'From segments to revenue: our build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Growth FY27-29E'], wide: [5], rows: [
      ...LINES.map(l => [LBL[l], n0(BL.base[l]), ...build.map(r => n0(r[l])), gr(l)]),
      ['Pril and Fa (licences ended 31-May-2026)', `~${n0(BL.base.prilFa)}`, ...build.map(r => n0(r.prilFa)), 'our inference; not disclosed'],
      ['Growth excluding Pril and Fa', '', ...coreGrowth.map(g => pc1(g)), `Q1FY27 +${Q1.growthExPrilFaPct}%; guidance: double digit`],
      { hl: true, cells: ['**Revenue (= model)**', `**${n0(FY26.revenue)}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'Q1FY27 presentation and AR FY26 note 30 (FY26 segments); GAM estimates (assumptions.json "businessLines", checked against the model in JYOTHYLAB.ctx.js). The Pril and Fa line is inferred from the Q1FY27 growth rates with and without the two brands.' } },
    { pair: [
      { type: 'column', title: 'Fabric care has done the growing; insecticides have shrunk', unit: 'Revenue by old segment (₹ crore)', x: X.SA.map(r => r.fy), series: [{ name: 'Fabric care', values: X.SA.map(r => Math.round(r.fabric)), fmt: 'num' }, { name: 'Dishwashing', values: X.SA.map(r => Math.round(r.dish)), fmt: 'num' }, { name: 'Personal care', values: X.SA.map(r => Math.round(r.personal)), fmt: 'num' }, { name: 'Household insecticides', values: X.SA.map(r => Math.round(r.hi)), fmt: 'num' }], labels: 'none', source: 'Company presentations (FY22-23), AR FY26 (FY25-26); FY24 derived from reported growth rates' },
      { type: 'column', title: 'Segment profit FY26: fabric care and dishwash earn it all', unit: 'Segment result (₹ crore)', x: ['Fabric care', 'Dishwashing', 'Personal care', 'Insecticides', 'Others'], series: [{ name: 'FY25', values: [sa('FY25').fabricEbit, sa('FY25').dishEbit, sa('FY25').personalEbit, sa('FY25').hiEbit, sa('FY25').othersEbit], fmt: 'n1' }, { name: 'FY26', values: [f26.fabricEbit, f26.dishEbit, f26.personalEbit, f26.hiEbit, f26.othersEbit], fmt: 'n1' }], labels: 'all', source: 'AR FY26 note 30 (standalone)' },
    ] },
    { callout: `**So what:** two businesses earn the profit. In FY26 fabric care made ₹${n0(f26.fabricEbit)} cr (${n1(f26.fabricEbit / f26.fabric * 100)}% of its sales) and dishwashing ₹${n0(f26.dishEbit)} cr (${n1(f26.dishEbit / f26.dish * 100)}%); insecticides lost ₹${n1(-f26.hiEbit)} cr and personal care made ₹${n0(f26.personalEbit)} cr. Dishwashing has now lost Pril, its premium liquid brand, and both profit engines run on surfactants and plastic whose prices follow crude.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A whitener maker that bought the Henkel India brands in 2011 and, in 2026, lost the two that were only licensed',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened'], wide: [1], rows: C.corporateActions.map(h => [h.year, rs(h.event)]), source: 'Company presentations and filings as cited in the research file; AR FY26; Screener.in; JM Financial (9-May-2026) for the licence terms' } },
    { h: 'The Henkel exit, in the company\'s own words' },
    { exhibit: { type: 'table', title: 'What has been disclosed about Pril and Fa', head: ['Source', 'What it says'], wide: [1], rows: HK.facts.map(f => [f.published, rs(f.fact)]), source: 'Exchange filings, AR FY26, Q1FY27 call transcript, JM Financial; dates are publication dates' } },
    { callout: rs(`**Impact on the numbers:** (1) **Revenue.** ${HK.size.gamInference} (2) **Profit.** Not disclosed. JM Financial says Pril's share of EBIT is above its share of sales; dishwashing as a whole made a ${n1(f26.dishEbit / f26.dish * 100)}% segment margin in FY26, so at a 16-20% margin Pril would have earned ~₹35-45 cr a year, about 8-10% of FY26 segment profit. That range is our estimate. (3) **Royalty saved** is small: ${HK.royaltyNote} (4) **The dispute.** The company says it is asserting contractual rights on the "exit and transition mechanism" and that the matter is before a court; the court, the claim and any amount are not public. We put no value on it. (5) **Basis.** With the Bangladesh subsidiary sold, accounts are standalone only from Q1FY26; see Earnings quality.`) },
  ],
};

const rowOf = s => { const p = P[s]; return [s === 'JYOTHYLAB' ? '**Jyothy Labs**' : shortName(s), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.roe != null ? p.roe + '%' : '–', p.pe > 0 ? n1(p.pe) : '–', dr5[s] != null ? X.pc(dr5[s]) : '–']; };
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Home care in India: large, slow-growing categories where giants set the price and crude sets the cost',
  blocks: [
    { p: rs(D.industry.summary) },
    { exhibit: { type: 'table', title: 'What the company and the rating agency say about the market', head: ['Published', 'Evidence'], wide: [1], rows: D.industry.points.map(p => [p.published, rs(p.fact)]), source: 'Sources as named in each row' } },
    { exhibit: { type: 'table', title: 'Jyothy Labs against the listed FMCG set', head: ['Company', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'ROE', 'Trailing P/E (30-Sep-2026)', 'P/E vs five-year median'], rows: ['JYOTHYLAB', ...SET].map(rowOf), source: 'Screener.in, last full year published by 30-Sep-2026 (P&G Hygiene and Gillette on their own year-ends); multiples at the NSE close on 30-Sep-2026. Jyothy Labs on the standalone basis.' } },
    { callout: `**So what:** Jyothy is the smallest company in the set (FY26 revenue ₹${n0(FY26.revenue)} cr against ₹${n0(P.GILLETTE.revenue)} cr for Gillette India, ₹${n0(P.EMAMILTD.revenue)} cr for Emami and ₹${n0(P.HINDUNILVR.revenue)} cr for Hindustan Unilever). Its FY26 EBITDA margin (${n1(FY26.ebitdaMarginPct)}%) was the lowest in the set after Tata Consumer (${P.TATACONSUM.ebitdaMargin}%), before the Q1FY27 fall to ${Q1.ebitdaMarginPct}%. In its categories it follows the leaders' prices: when they cut, it cuts; when costs rise, it can raise prices only as far as they do.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do the sector\'s tailwinds reach Jyothy? Volume yes, pricing and premium products no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind by tailwind', head: ['Tailwind', 'Does it reach Jyothy?', 'Evidence'], wide: [2], rows: [
      ['Rural and mass-market volume growth', '**Yes**', `Volume grew 6.4% in FY25 and 6% in FY26; fabric care volume +9.5% in FY26 and +10% in Q1FY27. Direct reach rose by ~1 lakh outlets in FY26 to ${PR.directOutletsMn} million.`],
      ['Powder-to-liquid shift in detergents and dishwash', '**Partly**', 'Liquid detergents doubled in FY26, but the CMD says liquids now sell below powders in price and margin. In dishwash liquid the company has swapped an established premium brand (Pril, 13.1% share in FY25) for a four-month-old Exo liquid.'],
      ['Premiumisation', '**No**', 'CMD, Q1FY27 call: "all the premium brands are at a discount today"; "majority of India, it is the lower prices that still captures the market". Henko is the only premium brand left.'],
      ['Modern trade, e-commerce, quick commerce', '**Yes, from a small base**', 'These channels grew 26% in FY26 and 25-30% in Q1FY27; Pril was the brand that "sustained leadership in Modern Trade and e-commerce" (Q4FY26 presentation), so part of this strength has gone.'],
      ['Lower input costs when crude falls', '**Yes, with a lag, and it cuts both ways**', `Gross margin went from ${C.margins5y.grossMarginPct[2]}% (FY23) to ${C.margins5y.grossMarginPct[4]}% (FY25) as inputs fell, and to ${Q1.grossMarginPct}% in Q1FY27 as they rose 30-35%. Competitors pass cost savings into prices, so margins above ~17% have not lasted.`],
      ['Household insecticides moving from coils to newer formats', '**Not yet**', `Segment revenue fell from ₹${n0(f22.hi)} cr (FY22) to ₹${n0(f26.hi)} cr (FY26); a loss of ₹${n1(-sa('FY25').hiEbit)} cr in FY25 and ₹${n1(-f26.hiEbit)} cr in FY26. Maxo incense sticks launched in July 2026.`],
    ], source: 'Company presentations and calls (May-2025 to Aug-2026); AR FY26; CARE Ratings (23-Sep-2026)' } },
    { callout: `**Verdict:** the volume tailwind is real (fabric care revenue has grown ${n1(cagr4('fabric'))}% a year since FY22) and it is why revenue excluding Pril and Fa can grow ~9% a year. The value tailwinds, premium products and pricing, mostly pass Jyothy by: it sells mass brands against much larger rivals, and dishwashing revenue grew only ${n1(cagr4('dish'))}% a year over the same four years even with Pril.` },
  ],
};

module.exports = { business, history, industry, tailwind };
