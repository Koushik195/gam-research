// GIC Re report, part B-3: industry and P/B, tailwind test, underwriting by line and geography.
const X = require('./GICRE.ctx');
const { C, D, n0, n1, n2, chg, PB, PBLICI, PBSTAR, OWN, HPB, K, Q1, mult } = X;
const { NM } = require('./GICRE.part2');
const MX = C.mix.product, GEO = C.mix.combinedRatioByGeo, G = Object.fromEntries(C.guidance.map(g => [g.item, g.text]));
const extra = s => PBLICI.rows.concat(PBSTAR.rows).find(r => r.s === s);

const industry = {
  id: 'industry', nav: 'Reinsurance and P/B', kicker: 'Industry', title: 'Insurers are valued on book; the listed ones have de-rated against their own history',
  blocks: [
    { p: '**How a reinsurer is valued.** A general insurer or reinsurer earns an underwriting margin (premium less claims and costs, usually negative for reinsurers in India) and a return on the investments that back its reserves and capital. The market values it on price to book: above 1x when the return on book beats the cost of equity, below when it does not. For GIC Re and New India Assurance, which hold large unrealised equity gains, brokers add the fair value change account to book ("adjusted book"); the private insurers carry little.' },
    { p: `**What changed in 2025-26.** Insurance stocks fell against their own history: on 30-Sep-2026 ICICI Lombard\'s P/B was ${chg(PB.rows[0].move)} against its median since April 2021 and the three listed private life insurers ${PB.rows.slice(2).map(r => chg(r.move)).join(', ')}. New India Assurance is the exception (${chg(PB.rows[1].move)}): it trades above its own median. GIC Re\'s own P/B is ${chg(OWN.move)} against its median.` },
    { exhibit: { type: 'table', title: 'The insurance set on 30-Sep-2026 (trailing P/B, Screener book)', head: ['Insurer', 'Close (₹)', 'P/B now', 'Median since Apr-2021', 'Move', 'In our sector move?'], rows: [
      ...PB.rows.map(r => [NM[r.s], n1(r.close), `${n2(r.cur)}x`, `${n2(r.med)}x`, chg(r.move), 'Yes']),
      { hl: true, cells: ['**Sector move (median of five)**', '', '', '', `**${chg(PB.f)}**`, ''] },
      ['GIC Re (the stock valued)', n1(OWN.close), `${n2(OWN.cur)}x`, `${n2(OWN.med)}x`, chg(OWN.move), 'No'],
      ['LIC (sensitivity)', n1(extra('LICI').close), `${n2(extra('LICI').cur)}x`, `${n2(extra('LICI').med)}x`, chg(extra('LICI').move), 'No: listed May-2022'],
      ['Star Health (sensitivity)', n1(extra('STARHEALTH').close), `${n2(extra('STARHEALTH').cur)}x`, `${n2(extra('STARHEALTH').med)}x`, chg(extra('STARHEALTH').move), 'No: listed Dec-2021'],
    ], source: 'Screener.in weekly closes and book value; NSE close 30-Sep-2026; set per the non-life note (STARHEALTH.ctx.js) and NIACL. Go Digit and Niva Bupa listed in 2024: too recent. Screener\'s book includes shareholders\' but not policyholders\' unrealised gains, so GIC Re\'s P/B here differs from the adjusted-book P/B we value on' } },
    { callout: `**Why life insurers are in the set.** Only two listed non-life insurers have five years of history besides GIC Re (ICICI Lombard and New India). Two names are too few for a sector move, so, as for New India, we widen to the listed life insurers, which are priced on book by the same market for the same regulatory and rate risks. On non-life names alone the move is ${chg(X.PBNL.f)} and the target ₹${n0(X.sens[1].tp)} (HOLD): the widening changes the rating, and we show both in the valuation.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does India\'s insurance growth reach GIC Re\'s shareholders? Only partly: premium follows the market, profit does not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach GIC Re?', 'Evidence'], wide: [2], rows: [
      ['Growth in Indian general and health insurance', '**Yes, through volume**', `The 4% obligatory cession and first refusal tie GIC Re to market growth; domestic premium +${Q1.domesticGrowth}% in Q1FY27`],
      ['Health and life reinsurance', '**Yes**', `Health ${MX.health[0]}% → ${MX.health[1]}% of GWP (FY24 → FY25), ${MX.q1fy27.health}% in Q1FY27; life ${MX.q1fy27.life}%`],
      ['Pricing in domestic fire and property', '**No: against it**', 'Discounts up to 99% to benchmark rates (Q1 call); IRDAI advisories of 22-Jul and 17-Aug-2026; domestic combined ratio 107.5%'],
      ['Foreign markets after the A- rating', '**Not yet**', `Foreign premium ${Q1.intlGrowth}% in Q1FY27 while it reprices; combined ratio near ${Q1.intlCR}%`],
      ['Regulation (foreign reinsurers, the cession)', '**Against it**', 'Foreign reinsurance branches and cross-border reinsurers compete for treaties; HSIE flags 15-20% of domestic premium if the cession ends'],
    ], source: 'Q1FY27 call (20-Aug-2026); BOBCAPS (2-Mar-2026); HSIE (18-Aug-2026)' } },
    { callout: '**Verdict:** the market grows and GIC Re grows with it, but reinsurance prices in India are set by a soft, crowded market and the protected share is shrinking at the edges. Premium growth is likely; profit growth depends on underwriting discipline, not on the tailwind.' },
  ],
};

const underwriting = {
  id: 'underwriting', nav: 'Underwriting', kicker: 'Underwriting', title: 'Underwriting: the foreign book is fixed; the domestic book has turned the wrong way',
  blocks: [
    { exhibit: { type: 'table', title: 'Product mix (% of GWP)', head: ['Line', ...MX._cols, 'Q1FY27'], rows: [['Fire', ...MX.fire, '—'], ['Health', ...MX.health, MX.q1fy27.health], ['Motor', ...MX.motor, '—'], ['Agriculture', ...MX.agriculture, '—'], ['Life', ...MX.life, MX.q1fy27.life], ['Other (marine, aviation, engineering, liability)', ...MX.misc, '—']].map(r => r.map((c, i) => i && c !== '—' ? `${c}%` : c)), source: 'BOB Capital Markets (2-Mar-2026, Fig 2); HSIE (18-Aug-2026) for Q1FY27. Exact FY26 mix not extracted (gap)' } },
    { exhibit: { type: 'table', title: 'Combined ratio by geography', head: ['', 'FY23', 'FY25', 'FY26', 'Q1FY27', 'Medium-term target'], rows: [
      ['International', `${GEO.international.FY23}%`, '—', `${GEO.international.FY26}%`, `~${GEO.international.Q1FY27}%`, '~95%'], ['Domestic', '—', `${GEO.domestic.FY25}%`, `<${GEO.domestic.FY26}%`, `${GEO.domestic.Q1FY27}%`, '~103%'], { hl: true, cells: ['**Total**', `${K[2].combinedRatio}%`, `${K[4].combinedRatio}%`, `${K[5].combinedRatio}%`, `${Q1.combinedRatio}%`, '1-2 points better a year'] },
    ], source: 'Q4FY26 call (8-Jun-2026) p.7; Q1FY27 call (20-Aug-2026) pp.4-9; company decks' } },
    { p: `**Guidance.** Premium: ${G['Premium growth'].replace(/'/g, '"')}. Combined ratio: ${G['Combined ratio']}. Mix: ${G.Mix}. Obligatory cession: ${G['Obligatory cession'].replace(/'/g, '"')}.` },
    { callout: '**What to watch.** The foreign book went from a 138% combined ratio to about 95% by repricing and shrinking; that is done. The domestic book is now the problem: fire rates are falling and Q1 carried a ₹440 cr flood provision. Our base keeps the loss ratio near 85% and the combined ratio at 106-104% (FY27-29E), short of the company\'s targets.' },
  ],
};
module.exports = { industry, tailwind, underwriting };
