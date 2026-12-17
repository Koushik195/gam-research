// JSW Dulux report, part 4: street view, valuation, risks & honest summary, glossary, statement notes.
const X = require('./JSWDULUX.ctx');
const { streetBlocks } = require('./valuation-blend');
const { ruleText, ratingFor } = require('../../src/ratings');
const { D, F, V, A, n0, n1, pc, rup, ASOF_TXT, price, mcap, mv, epsSep28, peMult, evMult, FM, H, fwd5, evMed, ttmEbitda, ebitdaSep28, evDr, P, derate, PEER_SYMS, PEERS, sectorDr, sectorDr4, breakDr, controlDr, worstDr, afterSector, SENS, shortName, rating, buyBelow, sellAbove, ST, UE, netCashMar26, peFY27, peFY28, shortDate, b } = X;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no standing target after the deal; paint stocks are valued on P/E',
  blocks: [
    { p: `We found no broker target, rating or EPS estimate for JSW Dulux published after the JSW deal and standing on ${ASOF_TXT}. The last dated notes are Asit C. Mehta (Sell, ₹3,440, Jan-2025) and ICICI Securities (Sell, ₹2,290 on a DCF, Nov-2023), both from the AkzoNobel era and before the carve-out, the brand purchase and the change of control; we show them for context only. ICICI Securities still hosts the company's results calls. Aggregator pages showing an "average target" are undated and we do not use them. The street median is therefore not available. For the method we follow how brokers value the listed paint companies: P/E on FY28E or Jun-28E EPS (Berger 46-50x; Kansai Nerolac 23-25x).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Company filings and calls, SEBI open-offer documents, Trendlyne research-report list, to 30-Sep-2026' } },
  ],
};

const drTxt = s => `${shortName(s)} ${pc(derate[s])}`;
const sensRow = (name, med, move, k, flag) => { const s = SENS[k], up = (s.tp / price - 1) * 100; return [flag ? `**${name}**` : name, `${n1(med)}x`, move == null ? '–' : pc(move), `${s.m}x`, n0(s.tp), pc(up), ratingFor(up)]; };
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('JSWDULUX', {
      rating, noOurEps: true,
      streetIntro: 'No broker values JSW Dulux today, so we use the method brokers use for the other listed paint companies, **P/E**, applied to the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The two notes below are pre-deal and stale.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)}, stale)`, s.rating, s.tp, s.method || 'n.d.', '–', '–', rup(s.thesis)]),
      ourThesis: 'Good brand, hungry owner, margin reinvested; the price already assumes success',
      streetSource: 'Trendlyne research-report list (dated notes); none standing after the June-2025 deal. n.d. = method not disclosed',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since April 2021, on EPS before one-offs, adjust for how far comparable paint and adhesive stocks had de-rated by 30-Sep-2026, and then check the change of control, growth, peers and returns.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E on EPS before one-offs (FY26: ₹${n1(UE.FY26)}): median ${n1(FM.median)}x since Apr-2021 (no trough years: forward EPS never fell below half its prior three-year peak); 25th-75th percentile ${n1(FM.p25)}-${n1(FM.p75)}x; ${n1(H.y16)}x since 2016; ${n1(fwd5[fwd5.length - 1][1])}x on 30-Sep-2026 on our FY28E`, `Starting point: ${n1(FM.median)}x`],
        ['2. Sector de-rating', `On ${ASOF_TXT} all five paint and adhesive peers traded below their five-year median trailing P/E: ${PEER_SYMS.map(drTxt).join(', ')} (median ${pc(sectorDr)})`, `${n1(FM.median)}x × ${(1 + sectorDr / 100).toFixed(2)} ≈ ${n1(afterSector)}x → **${peMult}x**`],
        ['3. Change of control (regime break)', `Since the deal was announced (Jul-2025) the forward P/E median is ${n1(H.break)}x (${n1(H.control)}x since JSW took control on 10-Dec-2025), as the market priced the open offer and JSW's plans; peers moved ${pc(breakDr)} over the same window`, `Shown as a sensitivity (${SENS.brk.m}x, ₹${n0(SENS.brk.tp)}), not used: 15 months dominated by the offer, AkzoNobel's sale and a reset earnings base`],
        ['4. Growth', `EPS ~${Math.round(X.epsCagrFwd)}% a year FY26-29E from a depressed base; FY29E (₹${n1(F.eps[2])}) is only back to FY25 (₹94.3)`, 'No premium'],
        ['5. Peers', `Trailing P/E: Asian Paints ${n1(P.ASIANPAINT.pe)}x, Berger ${n1(P.BERGEPAINT.pe)}x, Indigo ${n1(P.INDIGOPNTS.pe)}x, Kansai Nerolac ${n1(P.KANSAINER.pe)}x, Pidilite ${n1(P.PIDILITIND.pe)}x`, `${peMult}x Sep-28E = ${n1(peMult * epsSep28 / F.eps[1])}x our FY28E: between Kansai (similar margin) and Indigo`],
        ['6. Returns', `ROE {{F.roe.0|pct}}-{{F.roe.2|pct}} in FY27-29E (the ₹1,152 cr brand is in equity) against a ${n1(V.ke)}% cost of equity`, 'No premium'],
        ['7. What the price implies', `${n1(price / epsSep28)}x Sep-28E EPS. A DCF reaches only ~₹${n0(V.sens.grid[0][4])} even at ${n1(V.sens.waccs[0])}% and ${n1(V.sens.gs[4])}% terminal growth`, 'The price assumes the turnaround succeeds'],
      ],
      derivationSource: `Screener.in (prices and P/E history to ${ASOF_TXT}, prices restated to pre-split shares), company filings, GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA of ₹${n0(ebitdaSep28)} cr plus net cash) gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% below the P/E target: ${evMult}x is the ${n1(evMed)}x median trailing EV/EBITDA since 2021, cut by the peers' ${pc(evDr)} EV/EBITDA de-rating and restated for Sep-28E EBITDA being ${Math.round((ebitdaSep28 / ttmEbitda - 1) * 100)}% above the twelve months to Jun-26 (₹${n0(ttmEbitda)} cr). The DCF (₹${n0(mv('dcf').value)}) is lower still: at a ${n1(V.ke)}% cost of equity and ${n1(V.terminalGrowth)}% terminal growth, growth fading from ~9.5% to 7.5% over 15 years at a 14% margin supports about half of today's price. All three methods put fair value well below ₹${n0(price)}.`,
    }),
    { pair: [
      { type: 'line', title: `One-year-forward P/E: our ${peMult}x vs history`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: fwd5.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd5.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: peMult, text: `Target: ${peMult}x` }], source: 'Screener.in weekly prices (pre-split), every fifth week; GAM EPS before one-offs' },
      { type: 'hbar', title: 'What different windows imply (₹ per share)', unit: `₹ per share on Sep-28E EPS of ₹${n1(epsSep28)}; CMP ₹${n0(price)}`, x: ['Base (since 2021, sector move)', 'Paint-only peers', 'Since change of control (flagged)', 'Before the deal', 'No sector move'], series: [{ name: 'Value', values: [SENS.base.tp, SENS.paint4.tp, SENS.brk.tp, SENS.pre.tp, SENS.noMove.tp], fmt: 'inr' }], labels: 'all', highlight: 'Base (since 2021, sector move)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target-multiple sensitivity: windows and earnings bases', head: ['Basis', 'Median fwd P/E', 'Peer move', 'Multiple', 'Value (₹)', 'vs CMP', 'Rating'], wide: [0], rows: [
      sensRow('Base: since Apr-2021, EPS before one-offs, five peers', FM.median, sectorDr, 'base', true),
      sensRow('Paint-only peers (without Pidilite)', FM.median, sectorDr4, 'paint4'),
      sensRow('Since the deal was announced (Jul-2025) — regime-break window, flagged', H.break, breakDr, 'brk', true),
      sensRow('Since JSW took control (10-Dec-2025)', H.control, controlDr, 'ctl'),
      sensRow('AkzoNobel era only (Apr-2021 to Jun-2025)', H.pre, sectorDr, 'pre'),
      sensRow('FY26 EPS excluding only exceptional items (company basis)', H.co, sectorDr, 'co'),
      sensRow('Reported EPS (FY26 incl. one-offs)', H.rep, sectorDr, 'rep'),
      sensRow('No sector adjustment', FM.median, null, 'noMove'),
    ], source: 'GAM Research. The regime-break window is the bull-case multiple; we do not base the target on it' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +3pp a year and margin +1pp vs base; ${V.blend.methods[0].multiple.bull}x (the post-deal forward median after the peers' move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}} (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −4pp a year and margin −1.5pp vs base; ${V.blend.methods[0].multiple.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27 (model)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed peers: paints and adhesives', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median P/E', 'EV/EBITDA (x)', 'ROE'], rows: [
      ...PEERS.map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc(derate[p.symbol]), n1(p.evEbitda), p.roe + '%']),
      { hl: true, cells: ['**JSW Dulux**', n0(X.M.meta.marketCap), n0(A.sales[b]), `${n1(A.ebitdaMargin[b])}%`, `${n1(price / UE.FY26)}*`, '–', `${n1((X.M.meta.marketCap - netCashMar26) / ttmEbitda)}**`, 'n.m.***'] },
    ], source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. * On FY26 EPS before one-offs (₹${n1(UE.FY26)}); 7.1x on reported EPS. ** Market value less Mar-26 net cash (₹${n0(netCashMar26)} cr) ÷ EBITDA for the twelve months to Jun-26. *** FY26 reported ROE (~104%) is inflated by the slump-sale gain` } },
  ],
};

const swing = F.sales[1] / 100, swingEps = swing * 0.745 / F.shares;
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a credible challenger, priced as if it has already won',
  blocks: [
    { callout: `**What you are buying:** the Dulux brand, now owned outright, ~5% of decorative and ~7% of industrial paints, AkzoNobel technology in industrial coatings, no debt, and an owner with the money and the will to grow it: volume +25% in Q1FY27.` },
    { callout: `**What you are paying:** ${n1(peFY27)}x our FY27E and ${n1(peFY28)}x FY28E EPS, for earnings that are below FY25 and a margin JSW is choosing to spend. On the house method the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. Even on the post-deal multiples (sensitivity) the stock would only be a HOLD.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low', 'Share price; the 52-week low (weekly closes) was ~₹2,725'],
      ['Volume growth stays above 15% while EBITDA margin returns to 14%+', 'Low-medium', 'Quarterly volume and like-for-like margin'],
      ['A merger with JSW Paints on fair terms that adds scale', 'Unknown', 'Board announcements; independent valuation'],
      ['Visible synergies (procurement, plants, SAP) well above the ₹2.4 cr a quarter of Q1FY27', 'Medium', 'Project Akshaya disclosures'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Growth fades once the weak FY26 base is lapped while spending stays high', 'Medium', 'Margin stuck near 12%; our bear case'],
      ['Price war intensifies after Diwali (Birla Opus, incumbents)', 'Medium', 'Revenue growth in single digits; margin 11-12%'],
      ['Value moves between JSW Dulux and JSW Paints on unclear terms', 'Low-medium', 'Governance flag to RED'],
      ['AkzoNobel licence or royalty terms for industrial change', 'Low', 'Industrial margin and technology access'],
      ['Impairment of the ₹1,152 cr brand', 'Low', 'Non-cash charge; signals the brand under-performing'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and stop being sellers below ~₹${n0(sellAbove)} on today's numbers, or sooner if the margin returns to 14%+ with volume growth above 15%.`,
      `**Biggest swing factor:** the EBITDA margin. Each 1pp is ~₹${n0(swing)} cr of EBITDA in FY28E, ~₹${n1(swingEps)} of EPS (${Math.round(swingEps / F.eps[1] * 100)}% of our FY28E) and ~₹${n0(swingEps * peMult)} a share at ${peMult}x.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Volume growth, Q1FY27', v: '25%', d: 'like-for-like value +18.8%' },
      { k: 'EBITDA margin, Q1FY27', v: '11.9%', d: '15.1% in FY25 (like-for-like)' },
      { k: 'Price paid for the brand', v: '₹1,152 cr', d: 'saves ₹60-65 cr a year of royalty' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(peFY28)}x`, d: `forward median since 2021: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Decorative paints', 'Paints for homes and buildings (emulsions, enamels, putty, wood finishes, waterproofing), sold through retailers and painters.'],
      ['Industrial coatings', 'Coatings sold to companies: vehicle refinish, marine & protective, coil and other industrial finishes.'],
      ['Like-for-like (L2L)', 'Figures that exclude the powder-coatings business and research centre sold to AkzoNobel in Jul-2025 (management estimates, unaudited).'],
      ['Slump sale', 'Sale of a business as a going concern for a lump sum; here powder coatings and the International Research Centre, to AkzoNobel.'],
      ['IPR / trademarks; royalty', 'The Dulux and other decorative brand rights bought for ₹1,152 cr; before that the company paid AkzoNobel a fee (royalty) to use them. The industrial royalty continues.'],
      ['SPA; open offer', 'The share purchase agreement with AkzoNobel (Jun-2025); the offer to buy shares from public holders that Indian takeover rules required after it.'],
      ['JSW Paints; Birla Opus', 'JSW Group\'s own paint company (unlisted), now the 61.2% owner; Grasim Industries\' paint business, launched in 2024.'],
      ['Project Akshaya', 'The programme to find savings and synergies between JSW Dulux and JSW Paints.'],
      ['EPS before one-offs', 'Earnings per share excluding exceptional items and the FY26 property gain (GAM).'],
      ['EBITDA', 'Operating profit before depreciation, interest and tax (excludes other income).'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the required annual return used to discount future cash (here the cost of equity, as the company has no debt).'],
      ['Share split', 'One ₹10 share becomes ten ₹1 shares; approved by the board on 11-Aug-2026. Figures in this report are before the split.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−9%: Covid lockdowns.', 'sales@FY22': '+30%: demand rebound plus price rises on input inflation.', 'sales@FY23': '+21%: price and volume.',
  'pat@FY18': 'Other income of ₹240 cr (Screener) lifted profit; detail not collected.',
  'ebitdaMargin@FY24': '+210bp: raw materials eased.',
  'sales@FY26': '−11.6%: powder coatings sold on 2-Jul-2025; like-for-like −5.5% (₹3,418 cr vs ₹3,618 cr).',
  'otherIncome@FY26': 'Includes the ₹1,846 cr of net exceptional items (₹1,892.5 cr slump-sale gain) and an ₹80.8 cr property gain.',
  'pat@FY26': 'Includes the slump-sale gain; before one-offs ~₹314 cr (GAM).', 'eps@FY26': 'Before one-offs ₹68.9 (GAM).',
  'capex@FY26': 'Includes ₹1,152 cr for the Dulux trademarks; plant capex ₹47 cr.', 'cfo@FY26': 'Trade payables fell ₹182 cr; other assets rose ₹106 cr.',
  'sales@Q2FY26': 'First quarter without powder coatings; like-for-like −1.5%, volume +3%.', 'otherIncome@Q2FY26': 'Includes the ₹1,892.5 cr slump-sale gain.', 'pat@Q2FY26': 'Includes the slump-sale gain.',
  'otherIncome@Q4FY26': 'Includes ₹64.8 cr gain on property sold by the ICI India R&T subsidiary.',
  'sales@Q4FY26': 'Like-for-like +6.2%, volume +23%.', 'sales@Q1FY27': 'Reported about −3% (Q1FY26 included the business sold); like-for-like +18.8%, volume +25%.', 'opm@Q1FY27': 'Gross margin 37.4%: high-cost stock and promotions moved into revenue deductions.',
  'pat@Q1FY27': 'Includes ₹21.5 cr interest on an income-tax refund.',
  'sales@FY27E': 'GAM: +13.6% like-for-like (decorative +12.5%, industrial +15.2%).', 'ebitdaMargin@FY27E': 'GAM: bottom of the 13-15% guidance.',
  'eps@FY27E': 'GAM: +2% on FY26 EPS before one-offs (₹68.9).', 'capex@FY28E': 'GAM: capacity and localisation; amount not guided.',
};

module.exports = { street, valuation, risks, glossary, statementNotes };
