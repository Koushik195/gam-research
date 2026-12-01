// Britannia report, part 4: Q1FY27 and the outlook known by 30-Sep-2026, earnings quality, ownership, management and
// governance scorecard, and our forecasts vs the street.
const X = require('./BRITANNIA.ctx');
const { C, D, F, A, AS, n0, n1, rup, Q1, SQ, ST, streetEps, CONS, epsCagrFwd, OIN, oiTreas, openGross, netTreasInc, YRS, ttmOi, gross26, addBase, RECUR, T26, nonEarning } = X;
const MG = C.management, RP = C.relatedParty, OWN = D.ownership;
const q = k => SQ.find(z => z.q === k);

const quarter = {
  id: 'quarter', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: the strongest volume growth in recent quarters, a slight profit miss, and a warning on costs',
  blocks: [
    { p: `Q1FY27 (reported 6-Aug-2026): net sales ₹${n0(Q1.netSales)} cr (+${Q1.netSalesGrowthPct}%; standalone +${Q1.standaloneGrowthPct}%), on volume growth of ~${Q1.volumeGrowthPct}% and price of ~${Q1.priceGrowthPct}%. Gross margin rose 120bp to ${Q1.grossMarginPct}% thanks to cheap palm-oil and wheat covers; higher advertising held the EBITDA margin gain to ~40bp (${Q1.ebitdaMarginPct}%). Owners' profit was ₹${Q1.patOwners} cr (+${Q1.patGrowthPct}%), 2-4% below estimates (Emkay vs consensus; PL vs its own). June exited at mid-teens growth as dual pricing ended. The warning: LPG/PNG prices rose ~2.5x in April-May and were still ~1.5x February levels; palm oil was ~₹140/kg (+20%), sugar rose ₹7/kg in weeks, milk was high, and only half the inflation was recovered. Management would not guide margins but aims to keep "volume, value and profitability" in balance; CRISIL expects operating margins of 17-19%.` },
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 and Q4FY26 (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Net sales (company)', n0(q('Q1FY26').netSales), n0(q('Q4FY26').netSales), n0(q('Q1FY27').netSales), '+9.5%'],
      ['Revenue from operations (Screener)', n0(q('Q1FY26').revenue), n0(q('Q4FY26').revenue), n0(q('Q1FY27').revenue), '+8.2%'],
      ['Gross margin', '40.3%', '42.1%', '41.5%', '+120bp'],
      ['EBITDA (Screener)', n0(q('Q1FY26').ebitda), n0(q('Q4FY26').ebitda), n0(q('Q1FY27').ebitda), `${n1((q('Q1FY27').ebitda / q('Q1FY26').ebitda - 1) * 100)}%`],
      ['EBITDA margin', `${q('Q1FY26').ebitdaMarginPct}%`, `${q('Q4FY26').ebitdaMarginPct}%`, `${q('Q1FY27').ebitdaMarginPct}%`, '+50bp'],
      ['Other income', n0(q('Q1FY26').otherIncome), n0(q('Q4FY26').otherIncome), n0(q('Q1FY27').otherIncome), ''],
      { hl: true, cells: ['**Net profit (owners)**', `**${q('Q1FY26').pat}**`, `**${q('Q4FY26').pat}**`, `**${q('Q1FY27').pat}**`, '**+13.4%**'] },
      ['Volume growth', '~2%', '~5.5%', '~9%', ''],
    ], source: 'Company presentation and call (7-Aug-2026); Screener.in; Emkay and PL result updates (7/10-Aug-2026). Q4FY26 profit includes a tax write-back' } },
    { bullets: [
      '**Pricing:** another 1.5-2% from Q2FY27, mostly grammage cuts in ₹5/₹10 packs and price rises on bigger packs.',
      '**Advertising:** "spends on brand building are ahead of sales growth"; brand-health metrics improving.',
      '**Adjacencies:** croissant ARR ~₹200 cr, +30%; cake, rusk, wafers and dairy double digits.',
      '**International:** four months of West Asia turbulence; expected back to growth from Q2FY27.',
      '**New platforms:** health and wellness (protein) and quick-commerce-only products "in the near future"; inorganic options "on the table" but selective.',
      '**PLI:** nothing booked in FY26 or Q1FY27 (growth thresholds missed); the scheme ends after FY27.',
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts and strong cash conversion, with a few items that flatter or depress single years',
  blocks: [
    { p: 'Cash conversion is strong: operating cash flow was 98-115% of EBITDA (before tax) in FY23-26 on Screener\'s measure, and working capital is negative. The auditor (Walker Chandiok) gave clean opinions. Five items move single years and we adjust for them where they matter: (1) the FY23 exceptional gain of ₹376 cr pre-tax (₹287 cr after tax) when Bel bought 49% of the dairy business, which inflates FY23 EPS by ~₹12; (2) a ₹24.8 cr VRS charge in FY25; (3) cash-settled phantom options, which follow the share price (₹55.5 cr cost in FY24, ₹15.0 cr in FY25, ₹31.4 cr in FY26 with write-backs in Q2-Q3FY26, ~₹1 cr in Q1FY27); (4) a Q4FY26 tax write-back that took the FY26 tax rate to 22.9% (25.6% in FY25), worth ~₹90 cr or ~₹3.7 of EPS; (5) other operating revenue, mostly state incentives, which fell from ₹408 cr (FY25) to ₹293 cr (FY26) and ~₹36 cr in Q1FY27. On FY26 EPS of ₹105.2, the tax write-back alone means "underlying" EPS growth into FY27E is ~7%, not the ~3.5% headline.' },
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'FY24', 'FY25', 'FY26', 'How we treat it'], wide: [4], rows: [
      ['Exceptional items (pre-tax)', '−2', '−25', '+1', 'Valuation median uses EPS before exceptionals (FY23 +₹376 cr gain)'],
      ['Phantom-option cost (employee cost)', '55.5', '15.0', '31.4', 'Inside EBITDA; small in our forecasts'],
      ['Other operating revenue (incentives etc.)', '223', '408', '293', 'Revenue growth assumes it keeps falling'],
      ['Share of Bel JV loss (in Screener EBITDA)', '–', '−10.7', '−30.1', 'Kept inside EBITDA; ~₹30 cr assumed'],
      ['Tax rate', '24%', '27%', '23%', '25.5% in forecasts (no write-back)'],
    ], source: 'AR FY25-26 notes; Screener.in (₹ crore)' } },
    { h: 'Other income: how we build it' },
    { p: `Other income is ~95% treasury income. FY26: interest ₹${OIN.fy26.treasuryInterest} cr plus mutual-fund gains ₹${OIN.fy26.fvtplGain} cr on average earning treasury of ₹3,143 cr = 6.77%, plus other receipts ₹${OIN.fy26.otherReceipts} cr. We apply ${AS.treasuryYield.join('% / ')}% (repo rate 5.25% since the RBI's cuts) to opening earning treasury (₹${n0(gross26)} cr at Mar-26) and add ~₹${RECUR} cr of recurring receipts. Because the engine applies the yield to net treasury (after debt), we add back the yield on ₹${n0(addBase)} cr (debt ₹1,380 cr less ₹${n0(nonEarning)} cr of non-earning items: the Bel JV at book, equity stakes and earmarked bank balances). Interest on the debt (₹${AS.interest[0]} cr a year) sits in finance cost, so treasury adds ₹${netTreasInc.map(n0).join(' / ')} cr net of borrowing costs.` },
    { exhibit: { type: 'table', title: 'Other-income build (₹ crore)', head: ['', 'FY26 (actual)', ...YRS], rows: [
      ['Opening earning treasury', '2,726', ...openGross.map(n0)],
      ['Treasury yield', '6.77%', ...AS.treasuryYield.map(y => `${y}%`)],
      ['Treasury income', '212.8', ...oiTreas.map(n1)],
      ['Recurring other receipts', '10.2', ...YRS.map(() => String(RECUR))],
      ['One-offs (asset sales, FX)', '1.0', ...YRS.map(() => '–')],
      { hl: true, cells: ['**Other income**', '**224.0**', ...F.otherIncome.map(v => `**${n0(v)}**`)] },
      ['Less: finance cost', '112.8', ...F.interest.map(n0)],
      ['Net treasury contribution', '111.2', ...netTreasInc.map(n0)],
    ], source: `AR FY26 consolidated notes 7-17, 22, 30, 34; GAM (BRITANNIA.ctx.js checks the build against the engine). Twelve months to Jun-26: ₹${ttmOi} cr; Q1FY27 ₹${Q1.otherIncome} cr` } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group held ${OWN.jun26.promoters}% (unchanged since 2021, no pledge): ${rup(RP.promoter)} Foreign investors held ${OWN.jun26.fii}% (down from ~19% at Dec-2023), Indian institutions ${OWN.jun26.dii}% (mutual funds ${OWN.jun26.mutualFunds}%), and the public ${OWN.jun26.public}% across ${n0(OWN.jun26.shareholders)} holders. The shift from foreign to domestic funds is the main ownership trend; named non-promoter holders above 1% are not in our sources.` },
  ...base.blocks,
] });

const SCORE = [
  ['Board independence', 'Six independents of 11 directors at Mar-26 after Urjit Patel resigned (Oct-2025); Sonny Iqbal added from 8-Aug-2026; the chairman is the promoter', 'AMBER'],
  ['CEO succession', 'Three CEOs in four years: Kohli (2022-25), Berry again, Hargave from 15-Dec-2025; interim CEO for five weeks', 'AMBER'],
  ['Pay', `Hargave ₹8.5 cr (part-year); Berry ₹87.8 cr from phantom options on exit; Nusli Wadia ₹5.25 cr commission (₹6.9 cr to the Wadias)`, 'AMBER'],
  ['Related parties', `${rup(RP.royalty)} ${rup(RP.icds)}`, 'AMBER'],
  ['Capital allocation', 'High payout; FY20-22 payouts ran ahead of profits and were partly debt-funded; ~₹1,380 cr bank debt alongside ~₹3,560 cr of treasury', 'AMBER'],
  ['Disclosure', 'Quarterly calls and decks; but no category, rural/urban or market-share numbers', 'AMBER'],
  ['Audit and accounting', 'Walker Chandiok (statutory), BDO (internal); clean opinions; CRISIL AAA', 'GREEN'],
];
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a new CEO and team, a promoter that takes a royalty and the dividends',
  blocks: [
    { p: `${rup(MG.ceo)} ${rup(MG.team)}` },
    { p: `${rup(MG.board)} ${rup(MG.pay)}` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: SCORE, source: rup(MG.src) } },
    { callout: '**Our read:** nothing in the accounts suggests aggressive accounting, and the FY26 related-party flows are small relative to profit (royalty ~2.5% of PAT). The issues are control and churn: the promoter sets the payout, has borrowed from the company in the past (₹260 cr ICD repaid in FY25), and has changed the CEO three times in four years. Hargave, an outsider from paints and personal care, has rebuilt the team within eight months; the payoff (volumes, platforms) is still to be proven.' },
  ],
};

const fRow = (lbl, ours, y, fmt = n1) => [lbl, ...ours.map(fmt), ...['PL', 'Emkay', 'BOBCAPS'].map(b => { const s = ST.find(z => z.broker.startsWith(b === 'PL' ? 'Prabhudas' : b === 'Emkay' ? 'Emkay' : 'BOB')); const v = s?.[y.k]?.[y.y]; return v == null ? '–' : fmt(v); })];
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts vs the street: EPS ~${n0(epsCagrFwd)}% a year, a few per cent below the brokers on margin and growth`,
  blocks: [
    { p: `We forecast revenue of ₹${F.sales.map(n0).join(' / ')} cr and EPS of ₹${F.eps.map(n1).join(' / ')} for FY27-29E. Against the brokers whose estimates we could read (dated 8-May to 10-Aug-2026), our FY28E EPS is ₹${n1(F.eps[1])} vs a median of ₹${n1(streetEps('FY28E'))} (Bloomberg consensus in May-2026: ₹${CONS.epsFY27E} / ${CONS.epsFY28E} for FY27-28E, before Q1 trimmed estimates). The gap comes from a slightly lower revenue path (we assume other operating revenue keeps falling and international recovers slowly) and a lower margin (we expect more of the commodity and advertising pressure to stick in FY27).` },
    { exhibit: { type: 'table', title: 'GAM vs street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E', 'PL FY28E', 'Emkay FY28E', 'BOBCAPS FY28E'], rows: [
      ['Revenue (₹ cr)', ...F.sales.map(n0), '23,630', '23,402', '23,187'],
      ['EBITDA margin', ...F.ebitdaMargin.map(v => `${n1(v)}%`), '18.6%*', '19.0%*', '18.7%*'],
      ['EPS (₹)', ...F.eps.map(n1), '131.6', '129.0', '127.6'],
      ['EPS growth', ...F.epsGrowth.map(v => `${n1(v)}%`), '17.3%', '10.8%', '14.9%'],
    ], source: 'PL (7-Aug-2026), Emkay (10-Aug-2026), BOBCAPS (8-May-2026); * company EBITDA basis, ~0.15pp above Screener\'s (JV loss). Motilal Oswal: revenue/PAT CAGR 11%/14% FY26-28E, margin 19-19.5%; Nomura: 13% EPS CAGR FY26-29E' } },
    { exhibit: { type: 'table', title: 'EPS by year: GAM vs street (₹)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'Date'], rows: [
      { hl: true, cells: ['**GAM**', ...F.eps.map(v => `**${n1(v)}**`), '30-Sep-2026'] },
      ['Prabhudas Lilladher', '112.2', '131.6', '–', '7-Aug-2026'],
      ['Emkay Global', '116.5', '129.0', '143.3', '10-Aug-2026'],
      ['BOB Capital Markets', '111.0', '127.6', '–', '8-May-2026'],
      ['Bloomberg consensus (via BOBCAPS)', String(CONS.epsFY27E), String(CONS.epsFY28E), '–', '8-May-2026'],
      ['GAM vs broker median', ...['FY27E', 'FY28E', 'FY29E'].map((y, i) => { const m = streetEps(y); return m ? `${n1((F.eps[i] / m - 1) * 100)}%` : '–'; }), ''],
    ], source: 'Broker notes cited in deep.json; GAM. Motilal Oswal and Nomura EPS figures not available in the sources read' } },
    { pair: [
      { type: 'column', title: 'EPS: GAM vs brokers, FY28E', unit: 'EPS (₹)', x: ['GAM', 'BOBCAPS (May)', 'Emkay', 'PL'], series: [{ name: 'FY28E EPS', values: [F.eps[1], 127.6, 129.0, 131.6], fmt: 'n1' }], labels: 'all', highlight: 'GAM', source: 'Broker notes; GAM' },
      { type: 'column', title: 'Revenue growth: GAM vs brokers, FY27E', unit: 'Revenue growth (%)', x: ['GAM', 'BOBCAPS (May)', 'PL', 'Emkay'], series: [{ name: 'FY27E growth', values: [F.salesGrowth[0], 9.7, 10.7, 10.8], fmt: 'pct' }], labels: 'all', highlight: 'GAM', source: 'Broker notes; GAM' },
    ] },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts, _a: A, _f: fRow };
