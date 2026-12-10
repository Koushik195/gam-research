// HBL Engineering report, part 5: street view (none standing) and valuation (derivation, turnaround vs regime-break test,
// sensitivities, DCF, peers).
const X = require('./HBLENGINE.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNB, OWN23, OWNPRE, byFY, fwdNow, P, dr5, med5, SET, RAIL, BATT, sector, subsets, k, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, epsCagr, epsCagrHist, PEERS, DEF_EXCLUDED, turn, impliedPe, epsNeeded } = X;
const peMult = MULT.base, evMult = evMULT.base, dcfV = Math.round(mv('dcf').value / 10) * 10;
const up = t => pc((t / price - 1) * 100);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no institutional broker covered HBL on 30-Sep-2026',
  blocks: [
    { p: rup(D.street.summary) },
    { p: rup(D.street.method) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'GAM Research, from company filings and disclosures to 30-Sep-2026' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${dr5[s] == null ? 'n.a.' : pc1(dr5[s])}`;
const row = (name, der, m, t) => [name, der, `${m}x`, n0(t), up(t)];
const sensRows = [
  row('**Base: own median since Apr-2021 × five-year defence move (the rule)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, peMult, V.tp),
  row('Post-break window: own median since 1-Apr-2024 × same-window defence move (1-Dec rule: sensitivity, flagged)', `${n1(OWNB.med)}x × ${(1 + subsets.breakWin / 100).toFixed(3)}`, ALT.postBreak, altTp.postBreak),
  row('Own median since 1-Apr-2023 × same-window defence move', `${n1(OWN23.med)}x × ${(1 + subsets.win23 / 100).toFixed(3)}`, ALT.since23, altTp.since23),
  row('Pre-break only (Apr-2021 to Mar-2023) × five-year move', `${n1(OWNPRE.med)}x × ${k.toFixed(3)}`, ALT.preBreak, altTp.preBreak),
  row(`Railway set instead (${RAIL.join(', ')}): five-year move`, `${n1(OWN.med)}x × ${(1 + subsets.rail / 100).toFixed(3)}`, ALT.rail, altTp.rail),
  row(`Battery pair instead (${BATT.map(shortName).join(', ')}): five-year move`, `${n1(OWN.med)}x × ${(1 + subsets.batt / 100).toFixed(3)}`, ALT.batt, altTp.batt),
  row('Defence, railway and battery names combined (14)', `${n1(OWN.med)}x × ${(1 + subsets.combined / 100).toFixed(3)}`, ALT.combined, altTp.combined),
  row('Defence set incl. the excluded COCHINSHIP, BEML, DATAPATTNS', `${n1(OWN.med)}x × ${(1 + subsets.withExcluded / 100).toFixed(3)}`, ALT.withExcluded, altTp.withExcluded),
  row('No sector move (own median only)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  ['What the 30-Sep price implies on our Sep-28E EPS', `₹${n0(price)} ÷ ₹${n1(epsSep.base)}`, `${n1(impliedPe)}x`, n0(price), '0%'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; every window we test is below the price`,
  blocks: [
    ...streetBlocks('HBLENGINE', {
      rating, noOurEps: true,
      streetIntro: 'No broker standing on 30-Sep-2026 published a target, so there is no street method to copy. We value HBL on **P/E** on Sep-28E earnings (half FY28E, half FY29E), the method brokers use for every listed group HBL could belong to (defence, railway, batteries).',
      street: [
        ['No institutional coverage on 30-Sep-2026', '–', null, '–', '–', '–', 'Trendlyne lists no note since May-2025'],
        ['Ventura Securities (20-May-25, stale)', 'Buy', 668, 'n.d.', '–', '–', 'Target met in 2025; no later note found'],
      ],
      ourThesis: 'Good niche franchise, but FY26 was a Kavach peak; the price assumes it lasts',
      streetSource: 'Trendlyne research-report list and other public sources, checked for notes dated on or before 30-Sep-2026',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since April 2021 (the house window, trough years excluded), adjust it by how far the defence peer set traded above its five-year medians on 30-Sep-2026, and nothing else (house rule §7c). The turnaround rule (24-Nov) and the regime-break rule (1-Dec) are tested in rows 2 and 7.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E: median ${n1(OWN.med)}x since Apr-2021 (trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}); 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by fiscal year ${[2022, 2023, 2024, 2025, 2026].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Trough and turnaround tests', `Trough rule: forward EPS never fell below half the prior three-year high (FY25 ₹9.99 vs FY24 ₹10.13; FY27-29E ₹${n1(F.eps[0])}-${n1(F.eps[2])} vs FY26 ₹${n1(turn.fy26)}). Turnaround rule (loss or near-zero EPS to a much higher level): pre-break EPS in the window was ₹${n2s(turn.fy22)}-${n2s(turn.fy23)} (FY22-23) on 7% net margins and a ~10% ROE, a normal battery business, not near zero (FY21's ₹${n2s(turn.fy21)} is before the window)`, 'No trough years; turnaround rule does not apply'],
        ['3. Sector move (base set)', `HBL is in the BSE India Defence index; defence set fixed by HAL (all seven count; HBL not in it) vs five-year median trailing P/E on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector)}. HBL itself ${pc1(dr5.HBLENGINE)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Other groupings (sensitivity)', `Railway set (RAILTEL.ctx.js plus RailTel): ${RAIL.map(rrTxt).join(', ')}; median ${pc1(subsets.rail)}. Batteries: ${BATT.map(rrTxt).join(', ')}; median ${pc1(subsets.batt)}. KERNEX (the other listed Kavach maker) has no five-year median (losses FY22-24)`, `${ALT.rail}x and ${ALT.batt}x: lower, not higher`],
        ['5. Growth (check)', `EPS grew ${Math.round(epsCagrHist)}% a year in FY21-26 from a ₹0.5 base; we forecast ${Math.round(epsCagr)}% a year for FY26-29E as Kavach peaks`, 'Falling EPS: no case for a premium'],
        ['6. Peers and returns (check)', `Trailing P/E: BEL ${n1(P.BEL.pe)}x, HAL ${n1(P.HAL.pe)}x, Exide ${n1(P.EXIDEIND.pe)}x, Amara Raja ${n1(P['ARE&M'].pe)}x, RITES ${n1(P.RITES.pe)}x; HBL ${n1(P.HBLENGINE.pe)}x. ROE ${Math.round(A.roe[b])}% in FY26, ~{{F.roe.2|pct}} in FY29E vs a ${n1(V.ke)}% cost of equity`, 'Returns support a premium to batteries, not to defence leaders'],
        ['7. Regime break (flag)', `Forward P/E was 9-15x in FY22-23 and ~19-31x since Apr-2024 as Kavach arrived. Since 1-Apr-2024 the median is ${n1(OWNB.med)}x; defence peers moved ${pc1(subsets.breakWin)} against their same-window medians → ${ALT.postBreak}x, ₹${n0(altTp.postBreak)}`, 'Not used for the target (1-Dec decision); also a SELL'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); HAL.ctx.js and RAILTEL.ctx.js peer sets; GAM Research`,
      history: { field: 'eps', from: '2016-04-01', median: OWN.med, label: `Median since 2021: ${n1(OWN.med)}x`, title: `One-year-forward P/E: our ${peMult}x vs history`, yearStep: 2 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is HBL's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since 2021 times the same sector move. The DCF (₹${n0(dcfV)}) is lower: at a ${n1(V.ke)}% discount rate, 5.5% terminal growth and margins fading to 20% (the pre-Kavach level), the cash flows support about ${Math.round(mv('dcf').value / price * 100)}% of today's price. To justify ₹${n0(price)} on our ${peMult}x, Sep-28E EPS would need to be ~₹${n0(epsNeeded)}, ${Math.round((epsNeeded / epsSep.base - 1) * 100)}% above ours and ~${Math.round((epsNeeded / A.eps[b] - 1) * 100)}% above the FY26 peak.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peer sets per HAL.ctx.js and RAILTEL.ctx.js' } },
    { callout: `**Regime-break flag (1-Dec decision), and why the turnaround rule does not apply.** HBL's EPS rose from ₹3.6 (FY23) to ₹10.1 (FY24) and ₹29.4 (FY26) with Kavach, and the stock re-rated from a ~9-15x forward P/E to ~19-31x. The 24-Nov turnaround rule is for earnings that break up from a loss or near-zero; HBL's pre-break earnings were low but normal (₹95-98 cr of profit a year), so we keep the house window and publish on the rule (${peMult}x). On the post-2024 window the method gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}), and since Apr-2023 ₹${n0(altTp.since23)} (${up(altTp.since23)}): the rating is SELL whichever window is used. GAM Research has an open question on how far the turnaround rule reaches (POWERINDIA); the answer would not change this rating.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th-percentile forward P/E since 2021 × the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th-percentile forward P/E since 2021 × the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Group', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'HBLENGINE' ? '**HBL Engineering**' : `${shortName(p.symbol)}${DEF_EXCLUDED[p.symbol] || p.symbol === 'KERNEX' ? ' (excl.)' : ''}`, p.symbol === 'HBLENGINE' ? '–' : SET.includes(p.symbol) ? 'Defence (base)' : RAIL.includes(p.symbol) ? 'Railway' : BATT.includes(p.symbol) ? 'Batteries' : p.symbol === 'KERNEX' ? 'Kavach' : 'Defence', n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] && p.symbol !== 'KERNEX' ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Excluded from the defence move: ${Object.entries(DEF_EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}; Kernex (losses FY22-24, no five-year median).` } },
  ],
};
function n2s(v) { return (Math.round(v * 100) / 100).toFixed(2); }
module.exports = { street, valuation };
