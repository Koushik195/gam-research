// Jindal Saw report, part 5: the street and the valuation (EV/EBITDA on Sep-28E EBITDA; multiple derived from the stock's own
// one-year-forward EV/EBITDA since Apr-2021 and the five-year move of the steel-pipe peer set). Cross-checks, sensitivities,
// scenarios, DCF and peers are in JINDALSAW.part5b.js.
const X = require('./JINDALSAW.ctx');
const { D, n0, n1, n2, pc, pc1, price, EVS, EVW, EVB, FM, byFYev, evSector, kEv, ev5, evMed5, P, USED, shortName, evMULT, ebSep, ndSep, rating, ST, medTp, ASOF_TXT, evTrough, ebBy, evAtPrice, trailEps, ari, elaraOnOurs, qmed } = X;
const B5 = require('./JINDALSAW.part5b');
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(ev5[s])} (${n1(P[s].evEbitda)}x vs ${n1(evMed5[s])}x)`;
const peerEv = qmed(USED.map(s => P[s].evEbitda));
const fyRow = [2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFYev(y).med)}x`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three targets standing on 30-Sep, ₹198-347; median ₹${n0(medTp)}`,
  blocks: [
    { p: `Coverage is thin and dated. Elara Capital initiated at Buy (~₹280) in mid-April 2026 and cut to Accumulate on 28-Apr after a 17% rise, keeping ₹280 on 6.5x FY28E EV/EBITDA. Arihant Capital kept Buy with ₹347 (DCF) on 28-Apr, modelling FY28E EBITDA of ₹3,664 cr (16.9% margin). Sushil Finance initiated at Buy, ₹198 (8x P/E and 3.5x EV/EBITDA; 24-30 month view), in December 2025, before the conflict. We found no broker note dated after Q1FY27 results (14-Jul-2026). The median of the three is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); the stock passed Elara's target in August. Every broker expects a recovery to FY24-25 margins; nobody has published a view on the H1FY27 run-rate.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const derivation = [
  ['1. Method', 'Street: Elara 6.5x FY28E EV/EBITDA; Sushil 3.5x EV/EBITDA with 8x P/E; Arihant DCF. EV/EBITDA is the common yardstick and suits a leveraged cyclical with negative minorities', '**EV/EBITDA on Sep-28E**'],
  ['2. Window', 'Apr-2021 to 30-Sep-2026 (house window; no listing or demerger; the Oct-2024 split does not change EV)', 'Five and a half years'],
  ['3. Own forward EV/EBITDA', `EV (price × 63.95 cr shares + Screener borrowings less cash and investments at the last year-end) ÷ next full-year operating EBITDA, house sampling (${EVS.n} points): median ${n1(EVS.med)}x; 25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; range ${n1(EVS.min)}-${n1(EVS.max)}x; every weekly close ${n1(EVW.med)}x`, `**Starting point: ${n1(EVS.med)}x**`],
  ['4. Trough years', `None under the rule on EBITDA (${evTrough.length ? evTrough.join(', ') : 'FY27E ₹' + n0(ebBy[2027]) + ' cr is ' + Math.round(ebBy[2027] / ebBy[2025] * 100) + '% of FY25\'s ₹' + n0(ebBy[2025]) + ' cr, just above half'}). On EPS the house forwardMedian leaves out ${FM.troughYears.join(', ')} (FY27E EPS below half FY25's ₹27.18)`, 'All dates kept'],
  ['5. One-offs', 'The ₹156 cr Jindal ITF write-off depresses FY26 EBITDA (the forward year for FY25 dates) by ~7%; the deferred-tax reversal and tax refund are below EBITDA. Not material to the median', 'No adjustment'],
  ['6. Regime break? (1-Dec rule)', `By fiscal year of the date: ${fyRow}. The multiple rose when forward EBITDA fell (FY26-27), the usual cyclical pattern, and the price rose ~66% from March to September 2026 on recovery hopes. Not a turnaround (EBITDA never turned negative). Publish on the rule; the since-Apr-2025 window (${n1(EVB.med)}x) is a sensitivity and is flagged`, 'Flag; see sensitivities'],
  ['7. Sector move (five-year)', `Steel-pipe peers' EV/EBITDA at the 30-Sep close vs five-year medians: ${USED.map(drTxt).join('; ')}. Jindal Saw itself excluded (${pc1(ev5.JINDALSAW)}). Median of seven ${pc1(evSector)}`, `× ${kEv.toFixed(3)}`],
  ['8. Growth vs the street', `Elara's 6.5x on our Sep-28E EBITDA gives ~₹${n0(elaraOnOurs)}; Arihant's EBITDA (₹${n0(ari.ebitda.FY28E)} cr FY28E) is ${pc((ari.ebitda.FY28E / X.F.ebitda[1] - 1) * 100)} above ours`, 'No adjustment (§7c); see sensitivities'],
  ['9. Peers', `Seven peers' median EV/EBITDA ${n1(peerEv)}x (trailing); Jindal Saw ${n1(P.JINDALSAW.evEbitda)}x trailing and ${n1(evAtPrice)}x our Sep-28E EBITDA; trailing EPS ₹${n2(trailEps)}`, 'Jindal Saw at a premium to its own history'],
  ['10. Returns', 'ROE 8.2% in FY26 (Screener) and {{F.roe.1|pct}} forecast for FY28E vs a ~13% cost of equity', 'No premium added (§7c)'],
  ['11. Result (nearest half-turn)', `${n1(EVS.med)}x × ${kEv.toFixed(3)} = ${n1(EVS.med * kEv)}x`, `**${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr, less net debt ₹${n0(-ndSep)} cr**`],
  ['12. Bull / bear', `Bull: the higher of the base and the own median (${evMULT.bull}x) on bull EBITDA. Bear: 25th-percentile forward EV/EBITDA with the move (${n1(EVS.p25)}x × ${kEv.toFixed(3)})`, `${evMULT.bull}x / ${evMULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the market pays ${n1(evAtPrice)}x`,
  blocks: [
    { h: 'How the street values Jindal Saw' },
    { p: 'We value the stock on EV/EBITDA on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), as Elara and Sushil do; P/E and a DCF are cross-checks. EV/EBITDA fits a company with ₹4,000+ cr of net debt, a capex phase ahead and negative minorities that distort EPS. Equity value = Sep-28E operating EBITDA × the multiple, less net debt at Sep-27E on Screener\'s basis (all borrowings including leases and Jindal ITF\'s loans, less cash and investments; the company\'s "institutional" figure is lower) and ₹80 cr of positive minorities at book.' },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest target per broker, standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${evMULT.base}x**`, '**Sep-28E**', 'A cyclical at a cyclical low, priced as if the recovery were certain'] },
    ], source: 'Elara (via InvestmentGuruIndia, 1-May-2026), Arihant Capital Q4FY26 update (28-Apr-2026), Sushil Finance (via InvestmentGuruIndia, 24-Dec-2025). Older: Arihant sales note ₹353 (19-Jan-2026); Signalz ₹387 on 12x FY27E EPS (10-Aug-2025), pre-conflict.' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices, borrowings, cash and EBITDA to ${ASOF_TXT}; peers' weekly EV/EBITDA from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EBITDA` } },
    { callout: `**Regime-break flag (house rule: publish on the rule, show the post-break window).** For FY23-24 dates the market paid 2-5x the next year's EBITDA: it doubted the boom would last, and EBITDA did fall back by a third in FY26. Since April 2025, as EBITDA fell, it has paid ${n1(EVB.min)}-${n1(EVB.max)}x (median ${n1(EVB.med)}x), and ${n1(evAtPrice)}x our Sep-28E EBITDA at the 30-Sep close. On that window alone, with the peers' move over the same period (${pc1(X.subsets.evBreak)}), the method gives ${X.ALT.postBreak}x and ~₹${n0(X.tpAt(X.ALT.postBreak))}: the market is capitalising a recovery to FY24-25 earnings now. If FY28E EBITDA reached the street's ~₹3,660 cr, our ${evMULT.base}x would give ~₹${n0(X.streetEbView)}.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
