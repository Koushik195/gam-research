// Ratnamani report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own one-year-
// forward P/E since Apr-2021 and the five-year move of the steel-pipes peer set). Cross-checks, scenarios, DCF and peers are in
// RATNAMANI.part5b.js.
const X = require('./RATNAMANI.ctx');
const { D, n0, n1, n2, pc, pc1, price, OWN, OWNW, OWNB, OWNPRE, FM, byFY, sector, k, dr5, med5, P, USED, EXCL, shortName, qmed,
  MULT, ALT, epsSep, tpAt, rating, ST, medTp, streetPe, ASOF_TXT, trailEps, subsets, sepNow, fwdNow } = X;
const B5 = require('./RATNAMANI.part5b');
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const peerPe = qmed(USED.map(s => P[s].pe));
const fyRow = [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two dated targets (₹2,550 and ₹3,250); median ₹${n0(medTp)}`,
  blocks: [
    { p: `Coverage is thin. The latest note we could read is MNCL's Q1FY27 update (10-Aug-2026): it cut FY27-28E EPS by 13%/12% after a weak quarter but upgraded the stock to Buy with a ₹2,550 target (average of 30x P/E and 17x EV/EBITDA on Jun-28E) because the price had fallen to ₹2,203. Mirae Asset Sharekhan's last view we found is Buy, ₹3,250 (23-Feb-2026), built on FY28E EPS of ₹119.9, before two disappointing quarters. Trendlyne lists no other broker report after Nov-2024, and aggregator consensus figures could not be dated to the as-of date. The median of the two targets is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). The stock rose ~24% after MNCL's note, most of it after the ₹2,700 cr spool order of 24-Aug, so on 30-Sep it was above MNCL's target. On our Sep-28E EPS of ₹${n2(epsSep.base)} the street median implies ${n1(streetPe)}x.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Company filings and broker notes as cited; GAM Research' } },
  ],
};

const derivation = [
  ['1. Window', 'Apr-2021 to 30-Sep-2026 (house window; no listing, merger or demerger since; the FY23 bonus is adjusted in Screener\'s EPS)', 'Five and a half years'],
  ['2. Own forward P/E', `Price ÷ next full-year EPS to owners, house sampling (forwardMedian, ${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; every weekly close ${n1(OWNW.med)}x`, `**Starting point: ${n1(OWN.med)}x**`],
  ['3. Trough years', `None: EPS ₹46.0 (FY22), ₹72.8, ₹88.9, ₹77.6, ₹68.9 (FY26) and our FY27E ₹{{F.eps.0|n2}} are all above half the prior three-year peak`, 'No dates excluded'],
  ['4. One-offs (§4)', 'Immaterial: exceptional items ₹10.4 cr pre-tax in FY26 (labour codes), ~₹2 cr in FY24-25. Reported EPS used', 'Reported EPS'],
  ['5. Regime break? (1-Dec rule)', `Yes. By fiscal year of the date: ${fyRow}. The price held at ₹2,000-3,500 from 2023 while forward EPS fell, so the multiple rose from ~20x to 30-55x. Not a turnaround (EPS never near zero). Publish on the rule; the post-break window (since 1-Apr-2023, ${n1(OWNB.med)}x) and the pre-break window (${n1(OWNPRE.med)}x) are shown as sensitivities and flagged`, 'Flag; see sensitivities'],
  ['6. Sector move (five-year)', `Steel-pipe peers' trailing P/E at the 30-Sep close vs five-year medians: ${USED.map(drTxt).join('; ')}. ${EXCL.map(s => `${shortName(s)} excluded: trough-distorted (${pc1(dr5[s])})`).join('; ')}. Median of six ${pc1(sector)}. Ratnamani's own move ${pc1(dr5.RATNAMANI)} is not blended in (§7c)`, `× ${k.toFixed(3)}`],
  ['7. Growth vs the street', `Street median ₹${n0(medTp)} = ${n1(streetPe)}x our Sep-28E EPS; MNCL uses 30x Jun-28E P/E (with 17x EV/EBITDA)`, 'No adjustment (§7c); see sensitivities'],
  ['8. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; Ratnamani ${n1(price / trailEps)}x on trailing EPS (₹${n2(trailEps)})`, 'Ratnamani above the pipe peers'],
  ['9. Returns', 'ROE 12.5% in FY26 (profit to owners ÷ average net worth); {{F.roe.1|pct}} forecast for FY28E vs a 12.5% cost of equity', 'No premium added (§7c)'],
  ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
  ['11. Bull / bear', `Bull: the higher of the base and the own median (${MULT.bull}x) on bull EPS. Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x`,
  blocks: [
    { h: 'How the street values Ratnamani' },
    { p: 'We use P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Both dated notes are P/E-based: Sharekhan works off a one-year-forward P/E band, and MNCL averages 30x P/E with 17x EV/EBITDA on Jun-28E. We run EV/EBITDA and a DCF as cross-checks. P/E has an advantage here: it is struck on profit to owners, after the 49% of the spool JV that belongs to the partner, which EV/EBITDA on consolidated EBITDA does not see.' },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest target per broker, standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.stale ? ', stale' : ''}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', 'Earnings trough in FY27, spool-led recovery; the house rule carries a +16% pipe-sector re-rating'] },
    ], source: 'MNCL Q1FY27 company update (10-Aug-2026); Mirae Asset Sharekhan Q3FY26 capital goods review (23-Feb-2026; implied multiple = target ÷ FY28E EPS)' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Two flags on the base multiple.** (1) **Regime break:** Ratnamani's forward P/E was ~19-22x in FY22-23 (median ${n1(OWNPRE.med)}x) and ${n1(OWNB.min)}-${n1(OWNB.max)}x since April-2023 (median ${n1(OWNB.med)}x), because the market kept paying ₹2,000-3,500 while earnings fell. The five-year median (${n1(OWN.med)}x) sits between the two. On the post-break window with the peers' same-window move (${pc1(subsets.usedBreak)}) the method gives ${ALT.postBreak}x and ~₹${n0(tpAt(ALT.postBreak))}; on the pre-break window ${ALT.preBreak}x and ~₹${n0(tpAt(ALT.preBreak))}. (2) **The sector move is a line-pipe story:** the ${pc1(sector)} median is pulled up by Man Industries (${pc1(dr5.MANINDS)}) and Welspun Corp (${pc1(dr5.WELCORP)}), whose US and Gulf line-pipe orders re-rated them; the steel-tube peers trade below their medians (${pc1(subsets.tubes)}). Without the two line-pipe names the move is ${pc1(subsets.exLine)} (${ALT.exLine}x, ~₹${n0(tpAt(ALT.exLine))}); with no move ${ALT.noMove}x (~₹${n0(tpAt(ALT.noMove))}). Both of those are HOLD. We publish the rule's ${MULT.base}x ({{dcf.tp|inr}}, ${rating}) and say plainly that the BUY rests on the pipe set's re-rating rather than on Ratnamani's own earnings, which are still falling.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
