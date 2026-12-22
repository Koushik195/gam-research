// Castrol India report, part 5: forecasts vs the street, the street's view and valuation (P/E primary, the street's method; multiple
// = own forward median since Apr-2021 x the sector factor; EV/EBITDA and DCF cross-checks). Sensitivities, scenarios, DCF detail
// and risks: part5b.
const X = require('./CASTROLIND.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, AS, n0, n1, pc, pc1, pc2, ASOF_TXT, price, mv, FM, HR, FWDYR, P, MED5, MED5EV, derate, derateEv, USED, EXTRA, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FACTOR_DIFF, k, kev, ownDr, ownDrEv, ALT, shortName,
  MULT, derived, epsSep, epsCagrHist, epsCagrFwd, HEV, EVM, evTtmNow, rating, ST, medTp, shortDate, YRS, VB, peCY27, H1 } = X;
const SS = D.streetSuperseded.map(s => `${s.broker} ${s.rating} ₹${s.tp} (${shortDate(s.date)})`).join('; ');
const mo = ST.find(s => /Motilal/.test(s.broker)), id = ST.find(s => /IDBI/.test(s.broker));
const vsS = (g, s) => `${g / s >= 1 ? '+' : '−'}${n1(Math.abs((g / s - 1) * 100))}%`;

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts vs the street: CY26E EPS ₹${n1(F.eps[0])} sits between Motilal (₹9.9) and IDBI (₹11.0); CY27E ₹${n1(F.eps[1])} is in line with consensus`,
  blocks: [
    { p: `We forecast revenue of ₹${F.sales.map(n0).join(' / ')} cr (+${F.salesGrowth.map(n1).join('% / +')}%), EBITDA margin of ${F.ebitdaMargin.map(n1).join('% / ')}% and EPS of ₹${F.eps.map(n1).join(' / ')} for CY26-28E (${n1(epsCagrFwd)}% a year from CY25's ₹9.60, vs ${n1(epsCagrHist)}% a year in CY21-25). CY26E starts from H1 actuals (revenue ₹${n0(H1.h1.revenue)} cr, EBITDA ₹${n0(H1.h1.ebitda)} cr, net profit ₹${n0(H1.h1.pat)} cr) and assumes a weaker second half. CY27-28E assume ~5% volume growth, little further price and a margin of 22.5-23%.` },
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'CY25', ...YRS], rows: [
      ['Volume (mn L) / growth', '252 / +8%', ...YRS.map((_, i) => `${n0(X.volF[i])} / +${VB.volume[i]}%`)],
      ['Revenue per litre (₹) / growth', '227 / −1%', ...YRS.map((_, i) => `${n0(X.rplF[i])} / +${VB.realisation[i]}%`)],
      { hl: true, cells: ['**Revenue**', '**5,722**', ...F.sales.map(v => `**${n0(v)}**`)] },
      ['EBITDA / margin', '1,348 / 23.6%', ...YRS.map((_, i) => `${n0(F.ebitda[i])} / ${n1(F.ebitdaMargin[i])}%`)],
      ['Depreciation', '101', ...F.dep.map(n0)], ['Other income', '45 (67 before the one-off)', ...F.otherIncome.map(n0)],
      ['Net profit / EPS (₹)', '950 / 9.60', ...YRS.map((_, i) => `${n0(F.pat[i])} / ${n1(F.eps[i])}`)],
      ['DPS (₹) / payout', '8.75 / 91%', ...YRS.map((_, i) => `${n1(F.dps[i])} / ${AS.payout[i]}%`)],
      ['ROE', '45%', ...F.roe.map(v => `${n0(v)}%`)],
    ], source: 'AR CY25; GAM (CASTROLIND.ctx.js checks the volume x realisation build against the engine)' } },
    { exhibit: { type: 'table', title: 'GAM vs street (estimates standing on 30-Sep-2026)', head: ['', 'GAM CY26E', 'GAM CY27E', `MOSL CY26E / CY27E (${shortDate(mo.date)})`, `IDBI CY26E / CY27E (${shortDate(id.date)})`, 'Consensus (IDBI)'], wide: [5], rows: [
      ['Revenue (₹ cr)', n0(F.sales[0]), n0(F.sales[1]), '6,250 / 6,490', '6,445 / 6,900', '–'],
      ['EBITDA margin', `${n1(F.ebitdaMargin[0])}%`, `${n1(F.ebitdaMargin[1])}%`, '21.9% / 23.3%', '23.8% / 24.3%', '–'],
      ['EPS (₹)', n1(F.eps[0]), n1(F.eps[1]), `${mo.epsCY26} / ${mo.epsCY27}`, `${id.epsCY26} / ${id.epsCY27}`, '9.9 / 11.2'],
      { hl: true, cells: ['**GAM vs broker average EPS**', `**${vsS(F.eps[0], (mo.epsCY26 + id.epsCY26) / 2)}**`, `**${vsS(F.eps[1], (mo.epsCY27 + id.epsCY27) / 2)}**`, '', '', ''] },
    ], source: 'Motilal Oswal and IDBI Capital Q2CY26 notes (5-Aug-2026); MOSL revenue and EBITDA as printed (₹ bn converted)' } },
    { callout: `**Where we could be wrong:** CY26E rests on H2. If Q3 margin falls below the band (~17%: replacement-cost base oil with no inventory cushion) and Q4 recovers only to ~20%, CY26E EPS would be ~₹10.2, close to Motilal's ₹9.9. If prices stick and costs ease, CY27E margin could be ~24% (IDBI) and EPS ~₹12. Each 1pp of CY28E margin is ~₹0.56 of EPS and ~₹${n0(0.56 * MULT.base * 0.75)} on our target.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two notes we could read, Motilal Buy ₹230 (21x) and IDBI Hold ₹209 (17x), both P/E on CY27 EPS`,
  blocks: [
    { p: `Two notes with targets were standing on ${ASOF_TXT}, both after the Q2CY26 results on 5-Aug-2026: **Motilal Oswal** Buy ₹230 (21x Dec-27 EPS; cut from ₹250 in February and ₹220 in April) and **IDBI Capital** Hold ₹209 (17x CY27E). Superseded: ${SS}. ${D.streetMethod} Motilal's case is volume growth at ~1.5-2x the market (6% CAGR CY25-27E), premiumisation and a ~91% payout; it flags the Q3 gross-margin hit, data-centre cooling and the timing of the open offer as things to watch. IDBI likes the cash generation and payout but sees the valuation as full after a quarter flattered by price rises and inventory. We found no broker note discussing the open offer's floor in its target. ${D.streetConsensus}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, annual report and filings to 30-Sep-2026' } },
  ],
};

const drRow = s => [shortName(s) + (EXTRA.includes(s) ? ' (excluded: loss-distorted)' : s === 'CASTROLIND' ? ' (the company itself)' : ''), n1(P[s]?.pe), MED5[s] == null ? '–' : n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s]?.evEbitda), MED5EV[s] == null ? '–' : n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s])];
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the stock trades at the open-offer value, not on fundamentals`,
  blocks: [
    ...streetBlocks('CASTROLIND', {
      rating,
      streetIntro: `Both brokers value Castrol on **P/E** on CY27 EPS (Motilal 21x, IDBI 17x). We use the same method on the EPS a buyer will look at in September 2027: Sep-28E (¼ CY27E + ¾ CY28E, ₹${n1(epsSep.base)}).`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'A fine franchise at a full price: the multiple rule gives less than today\'s offer-supported price',
      streetSource: `MOSL and IDBI Capital Q2CY26 notes (5-Aug-2026, PDFs read). Superseded: ${SS}. The S&P consensus (5 analysts, average ₹218.80) is undated and not used.`,
      derivationIntro: `We start from Castrol's own one-year-forward P/E since Apr-2021 (house forwardMedian: every 5th weekly close, price over the next full calendar year's EPS, our estimates for CY26-28E), apply the sector factor and round to the nearest half-turn (PLAYBOOK §7c). No growth uplift and no blend with Castrol's own move (sensitivities only).`,
      derivation: [
        ['1. Its own history', `Forward P/E since Apr-2021 (${HR.n} points): **${n1(HR.med)}x** (25th-75th percentile ${n1(HR.p25)}-${n1(HR.p75)}x; range ${n1(HR.min)}-${n1(HR.max)}x). By year: ${FWDYR.map(y => `${y.y} ${n1(y.med)}x`).join(', ')}. No trough years (EPS never fell below half its prior three-year peak)`, `Start at ${n1(HR.med)}x`],
        ['2. Sector factor', `Only two listed lubricant peers (Gulf Oil ${pc1(derate.GULFOILLUB)}, Veedol ${pc1(derate.VEEDOL)}), so we widen to GAM's oil & gas set (IOC report) without the four loss-distorted refiners: median of eight **${SET_FACTOR}%** (our reproduction ${pc2(sectorCalc)}). Castrol itself is ${pc1(ownDr)}`, `${n1(HR.med)}x × ${k.toFixed(4)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['3. Is it FMCG?', `The FMCG set has de-rated ${pc1(ALT.fmcg)}; Castrol traded at 15-26x through it, never at FMCG's 45-60x, and did not de-rate with it`, 'Not used in the base; ~12x as a sensitivity'],
        ['4. Growth', `EPS grew ${n1(epsCagrHist)}% a year CY21-25; we forecast ${n1(epsCagrFwd)}% a year CY25-28E, lifted by 2026 pricing`, 'No adjustment in the base (§7c)'],
        ['5. Street', `Motilal 21x and IDBI 17x CY27E. Our target is ${n1(V.tp / F.eps[1])}x our CY27E EPS (₹${n1(F.eps[1])}); today's price is ${n1(peCY27)}x`, 'Same method; a lower multiple'],
        ['6. Open offer', `₹194.04 + 10% a year from 23-Dec-2025 (~₹${n0(X.offerAt('2026-12-30'))} at end-2026 after dividends) for 26% of the shares`, 'A partial, temporary floor; not a valuation method (part 3)'],
      ],
      derivationSource: `Screener.in prices, EPS and P/E history to ${ASOF_TXT}; peersAsOf at the NSE close; sector-factor.js; broker notes; GAM Research (computed in CASTROLIND.ctx.js)`,
      history: { field: 'eps', from: '2016-01-01', median: FM.median, label: `Median since Apr-2021: ${n1(FM.median)}x`, title: 'Forward P/E since 2016 (house series)', yearStep: 2 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA: Castrol's own trailing EV/EBITDA since Apr-2021 has a median of ${n1(HEV.med)}x (${n1(evTtmNow)}x now); times the EV/EBITDA analogue of the factor (${SET_FACTOR_EV}%) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)} (${pc(mv('ev').vsTarget)} vs the P/E value). The DCF (Ke 11.6%, terminal growth 5%) gives ₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)}: it credits the cash generation and the ~90% payout more than the market's multiple history does. Neither changes the target; both sit within ±20% of it.`,
    }),
    { exhibit: { type: 'table', title: `The sector factor, peer by peer (trailing multiples at the ${ASOF_TXT} close vs five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median'], rows: [
      ...[...USED].sort((a, c) => derate[c] - derate[a]).map(drRow), ...EXTRA.map(drRow), drRow('CASTROLIND'),
      { hl: true, cells: ['**Median of the eight used**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`] },
    ], source: `Screener.in P/E and EV/EBITDA charts scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); five-year window Sep-2021 to Sep-2026; reproduced with sector-factor.js --set ${USED.join(',')}${FACTOR_DIFF ? '; reproduction differs' : '; reproduction matches'}. Gulf Oil's consolidated history starts May-2022.` } },
  ],
  _u: { kev, ownDrEv, medTp },
};

module.exports = { forecasts, street, valuation };
