// Azad Engineering report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own
// one-year-forward P/E since 1-Apr-2024 and the capital-goods set's move over the same window). Cross-checks, sensitivities,
// scenarios, DCF and peers are in AZAD.part5b.js.
const X = require('./AZAD.ctx');
const { D, F, n0, n1, n2, pc, pc1, price, OWN, OWNL, OWNIPO, FM, byFY, sector, k, drW, medW, P, SET, shortName, MULT, epsSep, rating, ST, latest, medTp, tpMin, tpMax, nBuy, ASOF_TXT, trailPe, medOf, epsRep, rup, sd, isec, idirect, choice, fwdNow, sepNow, troughYears } = X;
const B5 = require('./AZAD.part5b');
const drTxt = s => `${shortName(s)} ${pc1(drW[s])} (${n1(P[s].pe)}x vs ${n1(medW[s])}x)`;
const peerPe = medOf(SET.map(s => P[s].pe));
const fyRow = [2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buys and a Sell, targets ₹${n0(tpMin)}-${n0(tpMax)} (median ₹${n0(medTp)}); every disclosed method is P/E`,
  blocks: [
    { p: `We found four notes standing on ${ASOF_TXT}. **Goldman Sachs** (Buy, ₹3,315, 29-Sep-2026) reiterated after the GE Vernova Gas Power plants opened; its method is not public. **ICICI Securities** (institutional desk; Buy from Add, ₹3,200, 29-Sep-2026) values Azad at **55x FY29E EPS of ₹${n1(isec.eps.FY29E)}** on revenue of ₹${n0(isec.revenue.FY29E)} cr. **ICICI Direct** (the same firm's retail desk; Buy, ₹2,960, 10-Aug-2026) uses **85x FY28E EPS of ₹${n1(idirect.eps.FY28E)}**. **Choice** (Sell from Reduce, ₹2,150, 9-Aug-2026) uses **50x FY28E EPS of ₹${n1(choice.eps.FY28E)}** and says the risk-reward is unfavourable after the rally. Median target ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); the highest implies ${pc((tpMax / price - 1) * 100)}. The S&P Global consensus (₹2,071, seven analysts) was last updated in Feb-2026 and is stale.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'GAM Research, from company filings and broker notes to 30-Sep-2026' } },
  ],
};

const derivation = [
  ['1. Window', `Listed 28-Dec-2023. Recently-listed rule (PLAYBOOK §7c): skip the IPO months; the window starts 1-Apr-2024, the first full fiscal year after listing (Data Patterns precedent). In the first quarter after listing the stock nearly doubled (forward P/E median ${n1(OWNIPO.med)}x)`, '1-Apr-2024 to 30-Sep-2026'],
  ['2. Own forward P/E', `Price ÷ next full-year EPS on every weekly close plus the ${ASOF_TXT} close (${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x. House forwardMedian since listing (every 5th point): ${n1(FM.median)}x`, `**Starting point: ${n1(OWN.med)}x**`],
  ['3. Trough years', `None: forward EPS in the window is FY25 ₹${n2(epsRep[2025])}, FY26 ₹${n2(epsRep[2026])}, FY27E ₹${n1(epsRep[2027])}, FY28E ₹${n1(epsRep[2028])}, rising every year${troughYears.length ? ` (flagged: ${troughYears.join(', ')})` : ''}`, 'No exclusions'],
  ['4. Turnaround / regime break', `Neither. FY23 EPS (₹1.55, one-off debenture costs) is before the listing and never a forward year in the window. The multiple has been steady: median by fiscal year of the price ${fyRow}; the FY27 figure rests on our FY28E EPS`, 'Window kept'],
  ['5. One-offs (§4)', 'No exceptional items in FY25-26 (₹3 cr gain in FY24, before the window). FY26 other income (₹46 cr, mostly forex and deposit interest) is not excluded: the house median uses reported EPS', 'Reported EPS used'],
  ['6. Sector move (same window)', `Capital-goods set (BHEL.ctx.js; Azad is not in it, so all six count), trailing P/E at the 30-Sep close vs each name's median since 1-Apr-2024: ${SET.map(drTxt).join('; ')}; median ${pc1(sector)}. Chosen by business: 81% of revenue is energy-turbine parts`, `× ${k.toFixed(4)}`],
  ['7. Growth vs the street', `I-Sec 55x FY29E, ICICI Direct 85x FY28E, Choice 50x FY28E; on our EPS those give ₹${n0(X.altTp.isec)}, ₹${n0(X.altTp.idirect)}, ₹${n0(X.altTp.choice)}. Our EPS is 22-37% below theirs (other income, depreciation, finance cost)`, 'No adjustment (§7c); see sensitivities'],
  ['8. Peers', `Capital-goods set median trailing P/E ${n1(peerPe)}x; Azad ${n1(trailPe)}x trailing, ${n1(fwdNow)}x our FY28E, ${n1(sepNow)}x our Sep-28E`, 'Azad above every peer'],
  ['9. Returns', `ROE {{A.roe.6|pct}} in FY26 and {{F.roe.1|pct}} forecast for FY28E vs a ${n1(X.V.ke)}% cost of equity`, 'No premium or discount added (§7c)'],
  ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n2(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
  ['11. Bull / bear', `Bull: own 75th-percentile forward P/E with the move (${n1(OWN.p75)}x × ${k.toFixed(3)}), on bull EPS. Bear: 25th percentile with the move (${n1(OWN.p25)}x × ${k.toFixed(3)}), on bear EPS`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x`,
  blocks: [
    { h: 'How the street values Azad' },
    { p: `We use P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), because every broker that discloses a method uses P/E (on FY28E or FY29E). Azad has traded at a remarkably steady ~70-85x one-year-forward earnings since its first full year as a listed company, so the house rule has a clean history to work with. We cross-check with EV/EBITDA (which charges the debt) and a DCF.` },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...latest.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ...ST.filter(s => !s.current).map(s => [`${s.broker} (${sd(s.date)}, stale)`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', 'The franchise is real; at ~94x our Sep-28E EPS the price already pays for the plants filling and for options (turbojet, hot section) that are not yet orders'] },
    ], source: 'Goldman Sachs via Business Today (29-Sep-2026); ICICI Securities via DSIJ (29-Sep-2026); ICICI Direct PDF (10-Aug-2026); Choice PDF (9-Aug-2026); Investec via Business Standard (Sep-2024). n.d. = not disclosed in the sources we saw.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close (sector-factor.js method); GAM estimates for FY27-29E EPS` } },
    { callout: `**Why the result is below the price.** The multiple is not the problem: ${MULT.base}x is close to where Azad has always traded (${n1(OWN.med)}x median), and capital-goods stocks were only a little below their own post-2024 medians at 30-Sep. The problem is that the share price had run ahead of earnings: at ₹${n0(price)} the stock was on ${n1(fwdNow)}x our FY28E EPS against a ${n1(OWN.med)}x history, after doubling in six months on the turbojet delivery and the new plants. On our EPS the price needs Sep-28E earnings of ~₹${n0(price / MULT.base)}, about ${pc((price / MULT.base / epsSep.base - 1) * 100)} above ours and close to Choice's FY28E (₹${n1(choice.eps.FY28E)}). The since-listing median (${n1(OWNL.med)}x) gives the same answer.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
