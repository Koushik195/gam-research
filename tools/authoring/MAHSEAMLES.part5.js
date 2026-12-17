// Maharashtra Seamless report, part 5: the street and the valuation (operations on EV/EBITDA on Sep-28E EBITDA plus net
// treasury at book; multiple derived from the stock's own one-year-forward EV/EBITDA since Apr-2021 and the five-year move of
// the steel-pipe peer set). Cross-checks, sensitivities, scenarios, DCF and peers are in MAHSEAMLES.part5b.js.
const X = require('./MAHSEAMLES.ctx');
const { D, n0, n1, n2, pc, pc1, price, EVS, EVW, EVB, EVPRE, FM, byFYev, evSector, kEv, ev5, evMed5, P, USED, shortName, evMULT, ebSep, trSep, rating, ASOF_TXT, evAtPrice, trailEps, qmed, shares, trPs, exCashPe, peAtPrice, mcap, ebBy } = X;
const B5 = require('./MAHSEAMLES.part5b');
const rup = s => String(s).replace(/Rs ?/g, '₹');
const drTxt = s => `${shortName(s)} ${pc1(ev5[s])} (${n1(P[s].evEbitda)}x vs ${n1(evMed5[s])}x)`;
const peerEv = qmed(USED.map(s => P[s].evEbitda));
const fyRow = [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFYev(y).med)}x`).join(', ');
const OLD = D.street.older;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker target we could verify on 30-Sep-2026',
  blocks: [
    { p: `Coverage has lapsed. The latest broker report listed on Trendlyne is Ventura's of 10-Feb-2025 (Buy, ₹${OLD[0].tp}; the note sits behind a login and the public listing gives no method). It is 19 months old and pre-dates the FY25 and FY26 results, so we do not treat it as a standing target. Before that the listing shows ICICI Securities, last on 27-Aug-2020 (Hold, ₹${OLD[1].tp} on the pre-bonus share count); its 2016 note said "We value the company on an SOTP basis". We also searched for notes from ICICI Securities (which hosts the calls), B&K, Monarch and JM Financial and found none dated on or before ${ASOF_TXT}. Aggregator pages that quote targets are undated or dated after 30-Sep-2026 and are not used. There is therefore no street median target and no consensus estimate in this report.` },
    { exhibit: { type: 'table', title: 'Arguments we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Company presentations and calls as cited; Annual Report FY26; GAM Research' } },
  ],
};

const derivation = [
  ['1. Method', 'No broker note up to 30-Sep-2026 discloses a method, so the choice is ours. The last disclosed street method was a sum of the parts (ICICI Securities, 2016); brokers value Jindal Saw, the closest covered peer, on EV/EBITDA; and net treasury is ~39% of market value with income that swings with markets, which a P/E would capitalise', '**EV/EBITDA on Sep-28E operations + net treasury at book**'],
  ['2. Window', 'Apr-2021 to 30-Sep-2026 (house window; no listing or demerger in it; the FY23 1:1 bonus does not change EV)', 'Five and a half years'],
  ['3. Own forward EV/EBITDA', `EV (price × ${n2(shares)} cr shares less Screener cash and investments net of borrowings at the last year-end) ÷ next full-year operating EBITDA, house sampling (${EVS.n} points): median ${n1(EVS.med)}x; 25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; range ${n1(EVS.min)}-${n1(EVS.max)}x; every weekly close ${n1(EVW.med)}x`, `**Starting point: ${n1(EVS.med)}x**`],
  ['4. Trough years', `None under the rule: the lowest forward EBITDA in the window is FY26's ₹${n0(ebBy[2026])} cr, 56% of the FY24 peak of ₹${n0(ebBy[2024])} cr. FY20-21 EPS was low on write-offs but positive and falls outside the forward window`, 'All dates kept'],
  ['5. One-offs', 'The FY22 tax credit and FY26\'s ₹57 cr preference-share gain sit below EBITDA and do not touch this multiple (they do affect the P/E cross-check)', 'No adjustment'],
  ['6. Regime break? (1-Dec rule)', `By fiscal year of the date: ${fyRow}. Until March 2023 the market paid ${n1(EVPRE.min)}-${n1(EVPRE.max)}x (median ${n1(EVPRE.med)}x); since April 2023, after the debt was repaid and the oil-capex boom, ${n1(EVB.min)}-${n1(EVB.max)}x (median ${n1(EVB.med)}x). A re-rating, not a turnaround. Publish on the rule; the since-Apr-2023 window is a sensitivity and is flagged`, 'Flag; see sensitivities'],
  ['7. Sector move (five-year)', `Steel-pipe peers' EV/EBITDA at the 30-Sep close vs five-year medians: ${USED.map(drTxt).join('; ')}. Median of six ${pc1(evSector)}. Excluded: Maharashtra Seamless itself (${pc1(ev5.MAHSEAMLES)}) and Jindal Saw (${pc1(ev5.JINDALSAW)}; its earnings are at a trough, so its multiple is inflated)`, `× ${kEv.toFixed(3)}`],
  ['8. Growth vs the street', 'No verifiable street estimates to compare with', 'No adjustment (§7c)'],
  ['9. Peers', `Six peers' median trailing EV/EBITDA ${n1(peerEv)}x; Maharashtra Seamless ${n1(P.MAHSEAMLES ? P.MAHSEAMLES.evEbitda : NaN)}x trailing and ${n1(evAtPrice)}x our Sep-28E EBITDA after treasury`, 'A discount to tube and line-pipe makers, as throughout its history'],
  ['10. Returns', 'ROE 10.6% in FY26 (Screener) and {{F.roe.1|pct}} forecast for FY28E against a 12.5% cost of equity: the treasury dilutes it', 'No premium added (§7c)'],
  ['11. Result (nearest half-turn)', `${n1(EVS.med)}x × ${kEv.toFixed(3)} = ${n1(EVS.med * kEv)}x`, `**${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr, plus net treasury ₹${n0(trSep)} cr**`],
  ['12. Bull / bear', `Bull: the higher of the base and the own median (${evMULT.bull}x) on bull EBITDA. Bear: 25th-percentile forward EV/EBITDA with the move (${n1(EVS.p25)}x × ${kEv.toFixed(3)}) on bear EBITDA`, `${evMULT.bull}x / ${evMULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EBITDA plus the treasury gives {{dcf.tp|inr}}; the market pays ${n1(evAtPrice)}x`,
  blocks: [
    { h: 'Method: value the mills and the money separately' },
    { p: `Maharashtra Seamless is two things: a pipe business earning ₹670-1,200 cr of operating EBITDA a year, and ₹${n0(-X.ndMar26)} cr of net cash and investments (₹${n0(X.trPsNow)} a share at Mar-2026, ${n0(-X.ndMar26 / mcap * 100)}% of the market value). We value the operations on EV/EBITDA on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E) and add net treasury at Sep-27E at book value (₹${n0(trSep)} cr, ₹${n0(trPs)} a share). P/E and a DCF are cross-checks. A P/E on reported EPS mixes pipe profit with fund gains and reads low for a company holding this much cash; at ₹${n0(price)} the stock is on ${n1(peAtPrice)}x Sep-28E EPS, but only ${n1(exCashPe)}x the operations' earnings once the treasury and its income are taken out.` },
    { exhibit: { type: 'table', title: 'How the street has valued the stock (no target stands on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Status'], wide: [4], rows: [
      ['Ventura (10-Feb-2025)', OLD[0].rating, n0(OLD[0].tp), 'Not disclosed in the public listing', 'Stale: 19 months old, before FY25 and FY26 results. Context only'],
      ['ICICI Securities (27-Aug-2020)', OLD[1].rating, n0(OLD[1].tp), 'Not shown; SOTP in its 2016 note', 'History only; pre-bonus share basis'],
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', `**EV/EBITDA ${evMULT.base}x Sep-28E + net treasury**`, 'Fairly priced pipe business; the cash is real but is not coming back'] },
    ], source: 'Trendlyne research-report listing for Maharashtra Seamless (notes dated up to 30-Sep-2026); GAM Research' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices, cash, investments, borrowings and EBITDA to ${ASOF_TXT}; peers' weekly EV/EBITDA from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EBITDA` } },
    { callout: `**Regime-break flag (house rule: publish on the rule, show the post-break window).** The multiple stepped up in 2023: ${n1(EVPRE.med)}x before April 2023, ${n1(EVB.med)}x since. Debt was repaid, EBITDA doubled and the treasury began to build. On the post-break window alone, with the peers' move over the same period (${pc1(X.subsets.evBreak)}), the method gives ${X.ALT.postBreak}x and ~₹${n0(X.ALTTP.postBreak)}, which would be a ${X.ALTTP.postBreak / price - 1 >= 0.15 ? 'BUY' : 'HOLD'}. We do not use it as the base: FY24-25 dates in that window priced EBITDA of ₹900-1,200 cr that has since fallen to ₹669 cr, and at ₹${n0(price)} the market itself now pays ${n1(evAtPrice)}x, close to our ${evMULT.base}x.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
