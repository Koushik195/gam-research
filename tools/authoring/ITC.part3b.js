// ITC report, part 3b: FMCG-Others; Agri Business and Paperboards (incl. Century Pulp and Paper).
const X = require('./ITC.ctx');
const { C, n0, n1, pc, ann, qq, SQ, SEG, YRS, AS } = X;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const mg = (fy, r, e) => Math.round(ann(fy)[e] / ann(fy)[r] * 1000) / 10;
const sa = k => AS.segments.find(s => s.key === k);
const q1 = qq('Q1FY27'), q1p = qq('Q1FY26');

const fmcg = {
  id: 'fmcg', nav: 'FMCG-Others', kicker: 'Segment: FMCG-Others', title: 'FMCG-Others: a ₹24,000 cr business growing ~11-15% at a 7-8% EBIT margin; real progress, still a small part of the value',
  blocks: [
    { p: `FMCG-Others revenue grew from ₹${n0(ann('FY21').fmcgRev)} cr (FY21) to ₹${n0(ann('FY26').fmcgRev)} cr (FY26), ~${n1((Math.pow(ann('FY26').fmcgRev / ann('FY21').fmcgRev, 0.2) - 1) * 100)}% a year, and EBIT from ₹${n0(ann('FY21').fmcgEbit)} cr to ₹${n0(ann('FY26').fmcgEbit)} cr. ITC says segment EBITDA margin expanded ~862 bp between FY17 and FY24, fell in FY25 on wheat, edible oil, potato and cocoa inflation, and recovered to ~10.2% in FY26 (FAQ Q14). Q1FY27: revenue +12% standalone (+16% excluding staples: dairy, snacks, noodles and frozen snacks grew 20%+, personal care mid-teens; atta was hurt by heat waves, an LPG shortage and benign wheat prices), EBIT +21%, EBITDA margin 10.0% excluding Sresta (9.7% reported). Consolidated, with Yoga Bar now a subsidiary, revenue rose ${pc((q1.fmcgRev / q1p.fmcgRev - 1) * 100)}. The digital-first and organic brands (Yoga Bar, 24 Mantra, Mother Sparsh, Prasuma, Meatigo) run at ~₹1,500 cr a year.` },
    { pair: [
      { type: 'column', title: 'Revenue ₹14,757 cr to ₹24,322 cr in five years', unit: 'FMCG-Others revenue, consolidated (₹ crore); FY27E-29E GAM', x: [...yrs, ...YRS], series: [{ name: 'Revenue', values: [...yrs.map(f => ann(f).fmcgRev), ...SEG.fmcg.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
      { type: 'line', title: 'EBIT margin: 5.7% (FY21) to 8.5% (FY24), 7.5% (FY26)', unit: 'FMCG-Others EBIT ÷ revenue (%); FY27E-29E GAM', x: [...yrs, ...YRS], series: [{ name: 'EBIT margin', values: [...yrs.map(f => mg(f, 'fmcgRev', 'fmcgEbit')), ...sa('fmcg').marginPct], fmt: 'pct' }], labels: 'all', min: 0, max: 12, source: 'AR segment notes; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Acquisitions in FMCG (verified from filings)', head: ['Target', 'Brands', 'What ITC did', 'Source'], wide: [2], rows: C.acquisitions.filter(a => !/Century/.test(a.name)).map(a => [a.name.replace(/ \(.*/, ''), (a.name.match(/\((.*)\)/) || [])[1] || '–', a.detail, a.src]), source: 'ITC Q1FY27 FAQ (Q13), AR FY26 note 30, Q1FY27 deck' } },
    { callout: `**Our view:** this is a genuine consumer business with leading brands in atta, cream biscuits, bridges snacks and notebooks, a distribution reach 2.1x pre-pandemic and 34% of sales through e-commerce, quick commerce and modern trade. But after two decades the segment EBITDA margin is ~10% (EBIT ~7.5%) against FY26 EBITDA margins of ${X.PR.BRITANNIA.ebitdaMargin}-${X.PR.HINDUNILVR.ebitdaMargin}% at Britannia, Nestle and HUL (Screener), and ITC does not disclose returns on the capital (₹13,359 cr of segment assets). We model revenue +${sa('fmcg').growth.join('% / +')}% and EBIT margin ${sa('fmcg').marginPct.join('% / ')}%; at ${X.PE.fmcg.base}x P/E the segment is worth ~₹${n0(X.part(/^FMCG - Others/).perShare)} a share, ~${Math.round(X.part(/^FMCG - Others/).perShare / X.V.tp * 100)}% of our target.` },
  ],
};

const agriPaper = {
  id: 'agri-paper', nav: 'Agri & Paperboards', kicker: 'Segments: Agri and Paperboards', title: 'Agri is a sourcing arm with trading volatility; paperboards are past the trough of a price war, and Century Pulp doubles down on the cycle',
  blocks: [
    { p: `**Agri Business** (₹${n0(ann('FY26').agriRev)} cr incl. ₹8,301 cr sold to other ITC segments; EBIT ₹${n0(ann('FY26').agriEbit)} cr) sources leaf tobacco for ITC's cigarettes and for export, wheat for Aashirvaad (95% of the season's requirement secured, ~40% through the ITCMAARS farmer platform), and spices, coffee, fruit and frozen marine products; ITC IndiVision makes nicotine products and turned PBIT-positive in the last two quarters. Q1FY27 revenue fell ${pc((q1.agriRev / q1p.agriRev - 1) * 100)} (West Asia trade disruption, wheat timing, weak domestic and export leaf demand); underlying growth was +9% (company). Margins swing with crop cycles and trading: EBIT margin ${yrs.map(f => mg(f, 'agriRev', 'agriEbit')).join('%, ')}% in FY21-FY26. We model revenue ${sa('agri').growth.map(g => (g > 0 ? '+' : '') + g + '%').join(' / ')} and margin ${sa('agri').marginPct.join('% / ')}%.` },
    { p: `**Paperboards, Paper & Packaging** went through a full cycle: EBIT ₹${n0(ann('FY23').paperEbit)} cr in FY23 (25% margin, the import-starved post-Covid peak) to ₹${n0(ann('FY26').paperEbit)} cr in FY26 (8.6%) as Chinese and Indonesian board flooded in and wood prices rose. Q1FY27 showed the turn: revenue +9%, EBIT +38%, margin up ~200 bp (better realisations, softer wood, MIP protection). **Century Pulp and Paper** (completed 1-Aug-2026; up to ₹3,500 cr cash-free debt-free; 4.8 lakh tpa) had revenue of ₹3,062.54 cr in FY26 and ₹3,147.90 cr in FY25 under its seller; profit is not disclosed. ITC says its own mills are full and CPP adds scale, a second location and capacity to expand. We include CPP from August: paper revenue +${sa('paper').growth[0]}% in FY27E and +${sa('paper').growth[1]}% in FY28E, with a blended EBIT margin of ${sa('paper').marginPct.join('% / ')}% (CPP assumed ~5%).` },
    { pair: [
      { type: 'column', title: 'Paper EBIT: the cycle in one chart', unit: 'Paperboards, Paper & Packaging EBIT, consolidated (₹ crore); FY27E-29E GAM incl. Century Pulp', x: [...yrs, ...YRS], series: [{ name: 'EBIT', values: [...yrs.map(f => ann(f).paperEbit), ...SEG.paper.adjEbitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR segment notes; GAM estimates' },
      { type: 'column', title: 'Agri revenue swings with the wheat season', unit: 'Agri revenue by quarter, consolidated (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.agriRev), fmt: 'num' }], labels: 'all', source: 'MOSL 1QFY27 update (Exhibit 3)' },
    ] },
    { callout: '**Our view:** both businesses matter more for ITC\'s cigarette economics (leaf and cartons) than for its valuation: together ~₹18-19 a share in our SOTP. Paper is the swing factor. If the anti-dumping duty is imposed and prices recover, paper EBIT could get back toward ₹1,500 cr; if imports keep pricing down, Century Pulp will have been bought at the wrong time. We use P/E multiples from listed paper makers, where trough earnings make today\'s P/E high and peak-cycle forward P/Es low (valuation chapter).' },
  ],
};

module.exports = { fmcg, agriPaper };
