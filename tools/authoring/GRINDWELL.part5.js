// Grindwell Norton report, part 5: street view and valuation (derivation, peer and window flags, sensitivities, DCF, peers).
const X = require('./GRINDWELL.ctx');
const { streetBlocks } = require('./valuation-blend');
const { ruleText } = require('../../src/ratings');
const { ME, C, D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, shares, OWN, OWNP, OWN5, byFY, fwd27, fwdNow, sepNow, P, PEERS, dr5, med5, SIX, CUMI, NEAR, MMM, MNC, EXPO, sector5, sectorP, sectorP5, sectorEv, alt5, k, shortName, MULT, ALT, altTp, epsSep, sgi, sgiTp, EVS, evMULT, mv, rating, ratingFor, ST, medTp, epsCagr, trailPe } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100).replace('−0%', '0%'), dcfR = Math.round(mv('dcf').value / 10) * 10, [MN, PL] = ST;
const rt = t => ratingFor((t / price - 1) * 100), names = s => s.map(shortName).join(', ');
const buyMult = price * 1.15 / epsSep.base;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two dated targets, ₹${n0(PL.tp)} and ₹${n0(MN.tp)}, both positive`,
  blocks: [
    { p: `${D.street.summary} Prabhudas Lilladher (PL) moved from Hold to Accumulate in May 2026 and has raised its multiple twice since, from 38x to 41x. Monarch Networth (MNCL) started coverage on 30 September 2026 with a Buy. The middle of the two targets is ₹${n0(medTp)}. ${D.street.consensus}` },
    { exhibit: { type: 'table', title: 'How Prabhudas Lilladher\'s view has moved', head: ['Date', 'Rating', 'Target (₹)', 'Multiple'], rows: [['25-Jul-2026', 'Accumulate', n0(PL.tp), '41x Mar-28E EPS'], ...D.street.history.map(([, d, r, tp, m]) => [X.dTxt(d), r, n0(tp), m + (/EPS/.test(m) ? '' : ' EPS')])], source: 'Prabhudas Lilladher notes on the dates shown' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'As cited; GAM Research' } },
  ],
};

const sRow = (name, calc, key) => [name, calc, `${ALT[key]}x`, n0(altTp[key]), up(altTp[key]), rt(altTp[key])];
const mult = m => `${n1(OWN.med)}x × ${(1 + m / 100).toFixed(3)}`;
const sensRows = [
  { hl: true, cells: ['**Base: own median × capital-goods six**', mult(sector5), `**${peMult}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', `**${rating}**`] },
  ['**Other peer groups**', '', '', '', '', ''],
  sRow(`Add Carborundum Universal (median ${pc1(alt5.cumi)})`, mult(alt5.cumi), 'cumi'),
  sRow(`Add Schaeffler India (${pc1(alt5.timken)})`, mult(alt5.timken), 'timken'),
  sRow(`Foreign-owned manufacturers: ${names(MNC)} (${pc1(alt5.mnc)})`, mult(alt5.mnc), 'mnc'),
  sRow(`Industrial exporters: ${names(EXPO)} (${pc1(alt5.expo)})`, mult(alt5.expo), 'expo'),
  sRow(`3M India's peers: ${names([...NEAR, MMM])} (${pc1(alt5.nearMmm)})`, mult(alt5.nearMmm), 'nearMmm'),
  sRow(`The same without 3M India (${pc1(alt5.near)})`, mult(alt5.near), 'near'),
  sRow(`Ten-stock mix: the six plus 3M India's peers (${pc1(alt5.wide)})`, mult(alt5.wide), 'wide'),
  sRow('No peer adjustment', `${n1(OWN.med)}x`, 'noMove'),
  ['**Shorter history (own median and peers\' move)**', '', '', '', '', ''],
  sRow(`Since April 2024 (${pc1(sectorP)})`, `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, 'post24'),
  sRow(`Since April 2025 (${pc1(sectorP5)})`, `${n1(OWN5.med)}x × ${(1 + sectorP5 / 100).toFixed(3)}`, 'post25'),
  ['**Other views**', '', '', '', '', ''],
  sRow('PL\'s 41x on our Sep-28E EPS', '', 'pl'), sRow('MNCL\'s 45x on our Sep-28E EPS', '', 'mncl'),
  ['Saint-Gobain India stake valued separately', `${peMult}x on EPS without its dividend, plus ₹${n0(sgi)}`, `${peMult}x`, n0(sgiTp), up(sgiTp), rt(sgiTp)],
];
const YRS = [2022, 2023, 2024, 2025, 2026, 2027];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}, but only if the old multiple comes back`,
  blocks: [
    ...streetBlocks(ME, {
      rating,
      streetIntro: 'Both brokers start from **P/E**. PL uses nothing else. MNCL averages a P/E with an EV/EBITDA multiple and adds the small stake in Saint-Gobain India. We therefore use P/E on Sep-28E earnings (half FY28E, half FY29E), and keep EV/EBITDA and a DCF as cross-checks. The stake\'s dividend is in EPS already, so we do not add the stake to the target.',
      street: [[`${PL.broker} (25-Jul-26)`, PL.rating, PL.tp, 'P/E', PL.multiple, PL.on, PL.thesis], [`${MN.broker} (30-Sep-26)`, MN.rating, MN.tp, MN.method, MN.multiple, MN.on, MN.thesis]],
      ourThesis: 'Earnings are growing again; the stock trades well below its usual multiple',
      streetSource: 'Prabhudas Lilladher (25-Jul-2026); Monarch Networth Capital (30-Sep-2026). "At our EPS" applies the broker\'s multiple to our EPS for the same period',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since April 2021 and adjust it by how far similar companies\' P/Es now stand from their own five-year medians. Nothing else goes into the multiple.',
      derivation: [
        ['1. Its own history', `Median ${n1(OWN.med)}x since 1-Apr-2021; middle half of the range ${n1(OWN.p25)}-${n1(OWN.p75)}x. By year: ${YRS.map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}. Now ${n1(fwdNow)}x FY28E (${n1(fwd27)}x FY27E). No trough years and no one-offs to remove`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Stable history?', `**No.** The stock traded at 44-65x in FY22-25 and has mostly sat at 36-40x since April 2025`, 'We follow our standard window and flag the shift (see below)'],
        ['3. Which peers?', `The listed abrasives makers give no usable peer: ${shortName(CUMI)}'s profit has collapsed (P/E ${n0(P[CUMI].pe)}x), Wendt India and Orient Abrasives are small. So we widen to the capital-goods group used in our ${shortName(CUMI)} report`, 'Set chosen before any multiple was worked out'],
        ['4. Peers\' move', `Trailing P/E on ${ASOF_TXT} against own five-year median: ${SIX.map(s => `${shortName(s)} ${pc1(dr5[s])}`).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['5. Growth (check)', `~${Math.round(epsCagr)}% a year EPS growth FY26-29E`, `${peMult}x is ${n1(peMult / epsCagr)} times growth: a full price`],
        ['6. Returns (check)', `ROE {{F.roe.1|pct}} in FY28E against an ${n1(V.ke)}% cost of equity; core business ROCE above 40%`, 'Supports a premium to the market'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); GAM Research`,
      crossNote: `**What the cross-checks say.** EV/EBITDA (${evMult}x Sep-28E) gives ₹${n0(mv('ev').value)}, almost the same as the P/E, but it rests on the same history (own median ${n1(EVS.med)}x) and the same peers (${pc1(sectorEv)}), so it is no independent proof. The DCF gives only ₹${n0(dcfR)}, ${Math.round((1 - dcfR / price) * 100)}% below the share price. Like most high-quality Indian industrials, this stock has for years been priced well above what a ${n1(V.ke)}% cost of equity can justify.`,
    }),
    { exhibit: { type: 'table', title: 'The same method with other choices', head: ['Choice', 'Calculation', 'Multiple', 'Target (₹)', 'vs price', 'Rating it would give'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series. Each row uses our Sep-28E EPS of ₹' + n1(epsSep.base) } },
    { callout: `**Flag 1: the peer group decides the rating.** Capital-goods companies, foreign-owned manufacturers and industrial exporters all point to ₹${n0(Math.min(altTp.timken, altTp.expo))} or more: BUY. The consumer-and-industrial mix we used for 3M India, where Pidilite and Honeywell Automation have lost a third of their usual multiple, gives ₹${n0(altTp.nearMmm)} (${rt(altTp.nearMmm)}), or ₹${n0(altTp.near)} (${rt(altTp.near)}) without 3M India itself.` },
    { callout: `**Flag 2: so does the choice of history.** Investors paid about 60 times next year's earnings in 2022-24, when profit grew 22-24% a year. Since growth slowed they have mostly paid 36-40 times. If that is the new normal, the same method gives ₹${n0(altTp.post25)}-${n0(altTp.post24)}: ${rt(altTp.post25)}, close to today's price. Our BUY needs a multiple of at least ${n1(buyMult)}x on Sep-28E earnings; the stock trades at ${n1(sepNow)}x. It is a call that faster growth brings the multiple part of the way back.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (75th percentile × the peers' move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile × the peers' move, about what the market has paid since April 2025) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { p: ruleText },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash and investments at Mar-27 (including the Saint-Gobain India stake at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === ME ? '**Grindwell Norton**' : shortName(p.symbol) + (p.symbol === CUMI ? ' (not used)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), n1(med5[p.symbol]), pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples (four quarters to Jun-2026) at the NSE close on ${ASOF_TXT}; five-year medians since Sep-2021` } },
  ],
};
module.exports = { street, valuation };
