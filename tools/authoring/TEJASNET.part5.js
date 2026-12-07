// Tejas report, part 5: the street and the valuation (EV/Sales on Sep-28E revenue; multiple derived from the stock's own
// one-year-forward EV/Sales since Apr-2021 and the five-year move of the telecom-equipment/cables peer set). Cross-checks,
// scenarios, DCF and peers are in TEJASNET.part5b.js.
const X = require('./TEJASNET.ctx');
const { D, F, n0, n1, n2, pc, pc1, price, EVS, EVB, EV12, EVLIT, EVADJ, byFY, troughLit, troughAdj, sector, subsets, k, dr5, med5, P, USED, EXCL, shortName,
  MULT, ALT, tpAt, salesSep, tSep, rating, ST, ASOF_TXT, evSep, evFy28, salesOf, TATA_SH } = X;
const B5 = require('./TEJASNET.part5b');
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const fyRow = Object.entries(byFY).map(([f, s]) => `FY${f - 2000} ${n2(s.med)}x`).join(', ');
const fyTxt = a => a.map(y => `FY${y - 2000}`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker target standing on 30-Sep-2026',
  blocks: [
    { p: `Coverage has lapsed. We found no dated broker note with a rating and target standing on ${ASOF_TXT}. The last dated views: Geojit BNP Paribas initiated at Hold with ₹780 (20-Mar-2025, before the FY26 collapse; listed as target met) and published an unrated result update on 3-Dec-2025 at ~₹510; Emkay's Buy with ₹1,100 (23-Apr-2024, P/E on BSNL-peak earnings) is long stale. Aggregator pages print undated "broker targets" without sources; we do not use them. So there is no street median, and the stock is priced by a shareholder base that is now ~37% retail.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Company filings and calls as cited; GAM Research' } },
  ],
};

const derivation = [
  ['1. Method', 'Loss-making in FY26, Q1FY27 and (our numbers) every year to FY29E: P/E and EV/EBITDA have no meaningful denominator. EV/Sales on Sep-28E revenue (house precedent: OLAELEC). Emkay used P/E in 2024, on BSNL-peak earnings', '**EV/Sales, Sep-28E**'],
  ['2. Window', `Apr-2021 to ${ASOF_TXT}, every weekly close (${EVS.n} points); EV = price × shares + borrowings − cash − investments at the latest 31-March balance sheet, with the Tata deal counted from 29-Jul-2021 (+${n2(TATA_SH)} cr shares, +₹1,850 cr)`, 'Five and a half years'],
  ['3. Own forward EV/Sales', `EV ÷ next full year's revenue: median ${n2(EVS.med)}x; 25th-75th percentile ${n2(EVS.p25)}-${n2(EVS.p75)}x; range ${n2(EVS.min)}-${n2(EVS.max)}x. By window: ${fyRow} (FY27-28 on our revenue)`, `**Starting point: ${n2(EVS.med)}x**`],
  ['4. Trough rule?', `A revenue analogue of the §4 test (forward revenue below half the best of the previous three years) would drop ${fyTxt(troughLit)}: every window after Mar-2024, because the reference year FY25 (₹8,923 cr, 82% one customer) was a one-off contract year, not a normal level. The rule is meant to remove depressed denominators, not to anchor on a one-off peak; it does not fit. Shown as sensitivities: literal (${n2(EVLIT.med)}x) and with FY25 treated as one-off (drops ${fyTxt(troughAdj)}: ${n2(EVADJ.med)}x)`, 'Not applied; see sensitivities'],
  ['5. Turnaround or regime break?', `Not a turnaround under the 24-Nov rule (no upward break: revenue fell 88% in FY26). It is a regime break: the boom-and-bust windows (FY25 forward revenue ₹8,923 cr at 1.4x, FY26 ₹1,103 cr at ~20x) sit inside the median. 1-Dec decision: publish on the rule; show the post-break window (since 1-Apr-2025, forward revenue FY27-28E: ${n2(EVB.med)}x) with the peers' same-window move`, 'Flag; see sensitivities'],
  ['6. Sector move (five-year)', `Peer set from HFCL.ctx.js. Telecom-equipment names lack usable histories, so it is widened to cable makers: ${USED.map(drTxt).join('; ')}; median ${pc1(sector)}. HFCL tested and excluded (${rup(D.peers.excluded.HFCL.split(':')[0])}); Tejas is itself`, `× ${k.toFixed(3)}`],
  ['7. Growth vs the street', 'No broker estimates standing on 30-Sep-2026; management gives no revenue guidance', 'No adjustment (§7c)'],
  ['8. Peers', `Used peers' median trailing EV/Sales ${n1(X.peerEvs)}x (profitable cable makers); the market pays Tejas ~${n1(evSep)}x Sep-28E revenue (with our Sep-28E net debt) and ${n1(evFy28)}x FY28E (with Jun-26 net debt)`, 'Tejas already priced well above cable makers'],
  ['9. Returns', 'ROE −27% in FY26 (Screener); negative in every forecast year vs a 14.3% cost of equity', 'No premium (§7c)'],
  ['10. Result (nearest half-turn)', `${n2(EVS.med)}x × ${k.toFixed(3)} = ${n2(EVS.med * k)}x`, `**${MULT.base}x Sep-28E revenue of ₹${n0(salesSep.base)} cr**`],
  ['11. Equity bridge', `EV ₹${n0(MULT.base * salesSep.base)} cr less Sep-28E net debt ₹${n0(-tSep)} cr (½ FY28E + ½ FY29E), ÷ ${n2(X.shares)} cr shares`, '**{{dcf.tp|inr}}**'],
  ['12. Bull / bear', `Bull: the higher of the base and the own median (${MULT.bull}x) on bull revenue. Bear: 25th percentile with the move (${n2(EVS.p25)}x × ${k.toFixed(3)} → ${MULT.bear}x) on bear revenue`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E revenue less net debt gives {{dcf.tp|inr}}; the market pays ~${n1(evSep)}x`,
  blocks: [
    { h: 'How we value a loss-making equipment maker' },
    { p: `There is no live street method to follow. P/E is unusable (losses), EV/EBITDA too (EBITDA ~0-4% of revenue to FY29E). We use EV/Sales on the revenue the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), and subtract net debt at the same date. Net debt matters a lot here: on our numbers it is ₹${n0(-tSep)} cr at Sep-28E, ${n0(-tSep / (X.price * X.shares) * 100)}% of today's market value, so each 0.5x of multiple is worth ~₹${n0(0.5 * salesSep.base / X.shares)} a share.` },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Status'], wide: [4], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp ? n0(s.tp) : '–', s.method || 'n.d.', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/Sales, Sep-28E**', `${MULT.base}x; net debt deducted; DCF and peer cross-checks far lower`] },
    ], source: 'Trendlyne research listings (Geojit, Emkay); no broker target standing on 30-Sep-2026 found. n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices, balance sheets and revenue to ${ASOF_TXT}; Tata deal terms (29-Jul-2021); peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-28E revenue` } },
    { callout: `**Regime-break flag (house rule: publish on the rule as written, show the post-break window).** Tejas's revenue went from ₹920 cr to ₹8,923 cr and back to ₹1,103 cr in three years, so its own multiple history mixes three regimes: ~5x in FY22 (pre-BSNL, forward revenue ₹920 cr), 1.4-3x while the market priced the BSNL boom, ~20x in FY25 (the forward year was the bust), and ${n2(byFY[2027].med)}x / ${n2(byFY[2028].med)}x since April 2025 on our FY27-28E revenue. The median (${n2(EVS.med)}x) happens to sit near the post-break level (${n2(EVB.med)}x). With the peers' move over the same window (${pc1(subsets.usedBreak)}) the post-break window gives ${ALT.postBreak}x and ~₹${n0(tpAt(ALT.postBreak))}. If instead the bust year is treated as a trough (FY25 as one-off), ${ALT.troughAdj}x and ~₹${n0(tpAt(ALT.troughAdj))}; the literal revenue trough test gives ${ALT.troughLit}x and ~₹${n0(tpAt(ALT.troughLit))}. We publish the rule's ${MULT.base}x and flag how wide the range is.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
