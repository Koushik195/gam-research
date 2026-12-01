// Dabur report, part 4: Q1FY27 and the outlook known by 30-Sep-2026, earnings quality and the other-income build, ownership,
// management and governance scorecard.
const X = require('./DABUR.ctx');
const { C, D, F, A, AS, n0, n1, rup, Q1, SQ, OIN, oi26, treas26, yieldOpen26, yieldAvg26, oiTreas, openGross, RECUR, netTreasInc, YRS, ttmOi, gross26, addBase, TR } = X;
const MG = C.management, OWN = D.ownership, PRM = C.promoters, GD = C.guidance;
const q = k => SQ.find(z => z.q === k);

const quarter = {
  id: 'quarter', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: double-digit growth and a 15% profit rise; but growth is turning price-led and the Middle East is the swing factor',
  blocks: [
    { p: `Q1FY27 (reported 29-Jul-2026): revenue ₹${n0(Q1.revenue)} cr (+${Q1.growthPct}%), India FMCG +${Q1.indiaFmcgGrowthPct}% on ${Q1.indiaVolumePct}% volume, international +${Q1.intlGrowthPct}% in rupees (+${Q1.intlCcPct}% constant currency). Gross margin rose 30bp to ${Q1.grossMarginPct}% despite ~8% input inflation, helped by price, premium mix and Samriddhi savings; advertising rose 13.6%, so the EBITDA margin gained only 10bp (${Q1.opmPct}%). Owners' profit was ₹${n1(Q1.pat)} cr (+${Q1.patGrowthPct}%), helped by higher other income and a lower tax rate; it beat Emkay's and consensus estimates by 5-6% and PL's by ~4%. The commentary was less comfortable: the CEO said FY27 revenue growth will be double digit at the group level "more driven by revenue and price" and that "volumes will be under pressure as the inflation is too much"; profit growth ahead of revenue depends on the war ending.` },
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 and Q4FY26 (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Revenue from operations', n0(q('Q1FY26').revenue), n0(q('Q4FY26').revenue), n0(q('Q1FY27').revenue), '+10.6%'],
      ['Gross margin (company)', '47.0%', '48.3%', '47.3%', '+30bp'],
      ['Advertising, % of revenue', '5.9%', '7.1%', '6.1%', '+20bp'],
      ['EBITDA (Screener)', n0(q('Q1FY26').ebitda), n0(q('Q4FY26').ebitda), n0(q('Q1FY27').ebitda), '+11.0%'],
      ['EBITDA margin', `${q('Q1FY26').ebitdaMarginPct}%`, `${q('Q4FY26').ebitdaMarginPct}%`, `${q('Q1FY27').ebitdaMarginPct}%`, '+10bp'],
      ['Other income', n0(q('Q1FY26').otherIncome), n0(q('Q4FY26').otherIncome), n0(q('Q1FY27').otherIncome), '+20%'],
      { hl: true, cells: ['**Net profit (owners)**', `**${q('Q1FY26').pat}**`, `**${q('Q4FY26').pat}**`, `**${q('Q1FY27').pat}**`, '**+15.0%**'] },
      ['India volume growth', '~−1%', '6%', '5%', ''],
      ['HPC / Healthcare / F&B growth', '+5% / n.d. / n.d.', '+16.8% / +3.2% / +3.6%', '+12.3% / +5.5% / +7.2%', ''],
    ], source: 'Q1FY27 deck and call (29-Jul-2026); Screener.in; Emkay (30-Jul-2026); PL (29-Jul-2026). Q4FY26 profit includes a ~₹16 cr property gain' } },
    { bullets: [
      `**Guidance (29-Jul-2026):** ${rup(GD.fy27)}`,
      `**Capital:** ${rup(GD.capital)}`,
      '**Rural vs urban:** rural ahead for the eighth quarter; Nielsen gap ~170bp, Dabur general-trade gap ~550bp; the monsoon deficit had narrowed to 14-15% by late July.',
      '**Badshah:** +13.3% on ~11% volume; run-rate ~₹400 cr; margins improving. **Siens** (D2C nutraceuticals): exit ARR ~₹50 cr targeted for FY27.',
      '**New team:** Herjit Bhalla (CEO-India from 23-Apr-2026, ex-Unilever and Hershey) is three months in; Mohit Malhotra is now Global CEO.',
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean cash conversion and few one-offs; the soft spots are a 4-5% goodwill discount rate and unprovided US suits',
  blocks: [
    { p: 'Cash conversion is good: operating cash flow was 92-122% of EBITDA (before tax) in FY21-26 on Screener\'s measure, and working capital fell to 2.3 days in FY26 after the FY25 trade-inventory correction. The auditor (G Basu & Co) gave a clean opinion. Items that move single years: (1) the FY22 ₹85 cr goodwill impairment in Hobi (Turkey); (2) the FY26 ₹15.05 cr labour-code charge (booked as exceptional), roughly offset by a ₹16.38 cr gain on selling property inside other income; (3) ~₹87.5 cr a year of amortisation of the Badshah brand, a non-cash charge that some brokers add back (Emkay\'s "adjusted EPS" FY26 ₹11.0 vs reported ₹10.7); (4) minority losses at Badshah that add ₹26-31 cr a year to owners\' profit; (5) mark-to-market gains on mutual funds (₹128.7 cr in FY26 vs ₹28.2 cr in FY25) that make other income swing with bond yields. Two judgements stand out: the Namaste goodwill (₹173 cr) is tested at a 4-5% discount rate, and the hair-relaxer suits carry no provision or quantified contingent liability.' },
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'FY24', 'FY25', 'FY26', 'How we treat it'], wide: [4], rows: [
      ['Exceptional items (pre-tax)', '–', '–', '(15)', 'Not material in the valuation window; none forecast'],
      ['Amortisation of acquired brands (Badshah)', '87.5', '87.5', '87.5', 'Kept in depreciation (reported EPS); ~₹88 cr a year until ~FY33'],
      ['Minority share (adds to owners\' profit)', '31', '27', '26', 'In the tax line: ₹20 / 15 / 10 cr add-back'],
      ['Fair-value gains on mutual funds', 'n.a.', '28', '129', 'Inside our 6.4-6.5% treasury yield'],
      ['Gain on sale of property (other income)', 'n.a.', '9', '16', 'Excluded from recurring other income'],
      ['Tax rate (before minorities)', '~23%', '22.9%', '22.7%', '22.8% in forecasts'],
    ], source: 'AR FY25-26 notes 35, 51, 54, 70; Screener.in (₹ crore)' } },
    { h: 'Other income: how we build it' },
    { p: `Other income was ₹${n1(oi26.total)} cr in FY26: treasury income ₹${n1(treas26)} cr (interest ₹${n1(oi26.interestFvoci + oi26.interestAmortised)} cr, gains on sale ₹${n1(oi26.gainFvtplSale + oi26.gainAmortisedSale + oi26.gainFvociSale)} cr, fair-value gains on funds ₹${n1(oi26.fvtplNet)} cr) = ${n1(yieldOpen26)}% of opening earning treasury (₹${n0(TR.mar25.earningTotal)} cr) or ${n1(yieldAvg26)}% of the average, plus rent, FX and miscellaneous items (₹${n1(oi26.fx + oi26.rent + oi26.misc)} cr) and the one-off property gain. We apply ${AS.treasuryYield.join('% / ')}% to opening gross earning treasury (₹${n0(gross26)} cr at Mar-26) and add ~₹25 cr of recurring items. Because the engine applies the yield to net treasury, the otherIncome input adds back the yield on ₹${n0(addBase)} cr of borrowings and leases; interest on that debt (₹${AS.interest.join(' / ')} cr) sits in finance cost, so treasury adds ₹${netTreasInc.map(n0).join(' / ')} cr net of borrowing costs.` },
    { exhibit: { type: 'table', title: 'Other-income build (₹ crore)', head: ['', 'FY26 (actual)', ...YRS], rows: [
      ['Opening gross earning treasury', n0(TR.mar25.earningTotal), ...openGross.map(n0)],
      ['Treasury yield', `${n1(yieldOpen26)}%`, ...AS.treasuryYield.map(y => `${y}%`)],
      ['Treasury income', n1(treas26), ...oiTreas.map(n1)],
      ['Recurring non-treasury income (rent, FX, misc.)', n1(oi26.fx + oi26.rent + oi26.misc), ...RECUR.map(n1)],
      ['One-offs (property gain)', n1(oi26.ppeGain), ...YRS.map(() => '–')],
      { hl: true, cells: ['**Other income**', `**${n1(oi26.total)}**`, ...F.otherIncome.map(v => `**${n0(v)}**`)] },
      ['Less: finance cost', '145.4', ...F.interest.map(n0)],
      ['Net treasury contribution', n1(oi26.total - 145.4), ...netTreasInc.map(n0)],
    ], source: `AR FY26 consolidated notes 8B-16, 35, 39; GAM (DABUR.ctx.js checks the build against the engine). Twelve months to Jun-26 (Screener, before the exceptional item): ₹${ttmOi} cr; Q1FY27 ₹${Q1.ebitdaInclOi && n0(Q1.ebitdaInclOi - Q1.opProfit)} cr` } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group held ${OWN.promoters}% with no pledge, through ${PRM.entities.length - 1} family investment companies (Vic Enterprises ${PRM.entities[0][1]}%, Chowdry Associates ${PRM.entities[1][1]}%, Gyan Enterprises ${PRM.entities[2][1]}%, Puran Associates ${PRM.entities[3][1]}%, Ratna Commercial ${PRM.entities[4][1]}%, Milky Investment ${PRM.entities[5][1]}% and smaller holdings) and family members directly. Foreign investors held ${OWN.fiis}% (down from 16.5% at Dec-2023), Indian institutions ${OWN.diis}% (mutual funds ${OWN.mutualFunds}%), and the public ${OWN.public}% across ${n0(OWN.shareholders)} holders. The free float is ~34%. Named non-promoter holders above 1% are not in our sources.` },
  ...base.blocks,
] });

const SCORE = [
  ['Board independence', 'Six independents of 12 directors; chairman and vice-chairman are promoters (non-executive)', 'AMBER'],
  ['Management', 'Professional CEO (Malhotra, since 2019) and a new India CEO from Unilever; the family stays non-executive and takes no pay from Dabur', 'GREEN'],
  ['Pay', 'CEO ₹15.35 cr (237x the median employee) plus 7.76 lakh options; WTD P.D. Narang ₹17.09 cr', 'AMBER'],
  ['Related parties', 'Small: KMP pay, ₹3.43 cr with Forum I Aviation (a 20% JV that flies for its joint venturers), ₹0.60 cr with a director-related food company', 'GREEN'],
  ['Capital allocation', 'Payout raised to ~80%; but ₹9,400 cr of treasury, debt alongside, and acquisitions with impairments and litigation', 'AMBER'],
  ['Disclosure', 'Quarterly decks with vertical and regional growth; no vertical margins, no litigation numbers since 2023', 'AMBER'],
  ['Audit and accounting', 'G Basu & Co, clean opinion; CRISIL AAA; 4-5% discount rate in the Namaste goodwill test', 'AMBER'],
];
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a professionally run family company; clean on related parties, weaker on disclosure and capital use',
  blocks: [
    { p: `${rup(MG.ceo)} ${rup(MG.team)}` },
    { p: `${rup(MG.board)} ${rup(MG.relatedParty)} ${rup(MG.auditor)}` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: SCORE, source: rup(MG.src) } },
    { callout: '**Our read:** governance is better than at many promoter-controlled FMCG companies: the family does not draw salaries, related-party flows are tiny and the accounts are clean. The issues are capital efficiency (a cash pile that grows faster than it is used), acquisition discipline, and how little investors are told about the US suits. Leadership changed in 2026 (a Global CEO plus a new India CEO); in our experience such reorganisations take a year or more to show up in growth.' },
  ],
};

module.exports = { quarter, quality, ownership, governance, _a: A };
