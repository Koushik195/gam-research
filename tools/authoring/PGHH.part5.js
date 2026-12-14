// P&G Hygiene and Health Care report, part 5: street view and valuation (P/E primary, the street's method; multiple = own
// forward median since Apr-2021 on the 12-month reporting year in force on each date x the FMCG sector factor; EV/EBITDA and
// DCF cross-checks). STOCK-SPECIFIC DE-RATING: the rule is applied as written and the report says which lower values are more
// believable. The forward-P/E chart, year mapping, sensitivities, DCF detail and risks are in part5b.
const X = require('./PGHH.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, n0, n1, n2, pc, pc1, pc2, ASOF_TXT, price, mv, HB, HW, HAM, HV, HBRK, H12, FWDFY, troughRows, P, MED5, MED5EV, derate, derateEv, USED, EXTRA, sectorCalc, sectorEv, SET_FACTOR, SET_FACTOR_EV, FBRK, F12, FACTOR_DIFF, k, ownDr, shortName,
  MULT, derived, epsSep, epsCagrHist, epsCagrFwd, keV, HEV, EVM, evTtmNow, rating, ST, shortDate, SENS, JUN, peFY28, peSep28, val } = X;
const vsCmp = v => pc((v / price - 1) * 100), rup = s => String(s ?? '').replace(/Rs ?(?=[0-9])/g, '₹'), MO = ST[0];
const ST4 = [...ST].reverse();

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one broker with dated notes, Neutral at ₹${n0(MO.tp)}, and cutting`,
  blocks: [
    { p: `Coverage is thin for a company of this size. **Motilal Oswal** is the only broker whose dated notes we could read. Its latest (29-Jul-2026, Neutral) values the stock at 35x March-2028 EPS, or ₹${n0(MO.tp)}, when the price was ₹8,599. The price has since fallen to ₹${n0(price)} without new results. Its dated targets step down from ₹17,000 in August 2024. We found no other dated note. Websites show targets from other brokers, but without dates or sources, so we leave them out. One analyst is not a consensus.` },
    { exhibit: { type: 'column', title: 'Motilal Oswal’s target has come down with the share price', unit: '₹ per share, by date of note', x: ST4.map(s => shortDate(s.date)), series: [{ name: 'Target', values: ST4.map(s => s.tp), fmt: 'num' }], labels: 'all', source: 'Motilal Oswal notes of 28-May, 16-Jun and 29-Jul-2026 (read); earlier dates and targets from Trendlyne’s report list (notes not read)' } },
    { exhibit: { type: 'table', title: 'Views we tested', head: ['View', 'Our response'], wide: [1], rows: D.critiques.map(([a, w]) => [rup(a), rup(w)]), source: 'Broker notes, company statements and filings to 30-Sep-2026' } },
  ],
};

const drRow = s => [shortName(s) + (EXTRA.includes(s) ? ' (not in the set)' : s === 'PGHH' ? ' (the company itself)' : ''), n1(P[s]?.pe), MED5[s] == null ? '–' : n1(MED5[s]), derate[s] == null ? '–' : pc1(derate[s]), n1(P[s]?.evEbitda), MED5EV[s] == null ? '–' : n1(MED5EV[s]), derateEv[s] == null ? '–' : pc1(derateEv[s]), EXTRA.includes(s) ? rup(D.peers.excluded[s]).replace(/ \(PLAYBOOK §7c\)/, '') : s === 'PGHH' ? 'Not used (own de-rating: sensitivity only)' : 'Used'];
const minTrough = Math.round(Math.min(...troughRows.map(t => t.ratio)) * 100);
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the house rule gives {{dcf.tp|inr}}, but it leans on multiples the market has stopped paying; ₹${n0(val(SENS.w12))}-${n0(val(SENS.brk))} is more believable`,
  blocks: [
    { callout: `**Read this first.** Our rule is the same for every company: the stock's own median forward P/E since April 2021, adjusted for how far its sector has de-rated. For PGHH that gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}). We publish it because we do not change the rule when we dislike the answer. But PGHH's own multiple has fallen ${n0(Math.abs(ownDr))}%, against ${n0(Math.abs(SET_FACTOR))}% for the sector, and the fall has reasons: flat sales, lost share and a weak first quarter. On the multiples investors have paid in the last 12 to 18 months, with the same kind of sector adjustment, the value is **₹${n0(val(SENS.w12))} to ₹${n0(val(SENS.brk))}**. We find that range more believable. It still supports ${rating}. At today's multiple, or if the stock's own de-rating is permanent, it would be a HOLD.` },
    ...streetBlocks('PGHH', {
      rating, noOurEps: false,
      streetIntro: `The one broker we can read uses **P/E**, which is also our default for a debt-free consumer company. We use the EPS a buyer will look at in September 2027 (**Sep-28E: half FY28E, half FY29E**, ₹${n1(epsSep.base)}). "At our EPS" shows what the broker's multiple would give on our lower forecasts.`,
      street: ST.slice(0, 3).map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, rup(s.thesis)]),
      ourThesis: 'House rule applied as written; recent multiples give less',
      streetSource: 'Motilal Oswal notes (PDFs read). Its ₹9,500 is described as 35x March-2028E EPS, but 35x its published ₹290.6 is ₹10,171; ₹9,500 is 32.7x',
      derivationIntro: `We start from PGHH's own one-year-forward P/E since April 2021, apply the FMCG sector factor (${SET_FACTOR}%, from ten other companies) and round to the nearest half-turn. **The change of financial year needs care.** A forward P/E divides the price by the EPS of the next full year. Before 23-Jan-2025 that was the next July-June year; after it, the next April-March year. Two of those years, to June 2025 and June 2026, were never reported as years, so we add up the four reported quarters (₹${n2(JUN[2025])} and ₹${n2(JUN[2026])}). The nine-month EPS of ₹196.11 is never used.`,
      derivation: [
        ['1. Its own history', `Forward P/E every fifth week since Apr-2021 (${HB.n} points): **${n1(HB.med)}x** median, ${n1(HB.p25)}-${n1(HB.p75)}x middle half, ${n1(HB.min)}-${n1(HB.max)}x range. By forward year: ${FWDFY.map(f => `${f.name} ${n1(f.med)}x`).join(', ')}. No year is left out: forward EPS never fell below ${minTrough}% of its three-year peak`, `Starting point: ${n1(HB.med)}x`],
        ['2. Does the financial-year change matter?', `Using April-March years throughout gives ${n1(HAM.med)}x; every weekly close instead of every fifth gives ${n1(HW.med)}x`, `Little: ${SENS.aprMar}x and ${SENS.allWeeks}x after the factor`],
        ['3. One-off items', `Adding back the 2010-19 tax settlement, the asset write-down and voluntary-retirement costs gives a median of ${n1(HV.med)}x`, `Small: ${SENS.vrs}x. Reported EPS is the base`],
        ['4. Sector factor', `Ten FMCG companies' trailing P/E at the ${ASOF_TXT} close against their five-year medians (table below): median **${SET_FACTOR}%**. PGHH itself: ${pc1(ownDr)}`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(derived)}x → **${MULT.base}x**`],
        ['5. The stock-specific de-rating', `Since April 2025: median ${n1(HBRK.med)}x, peers ${FBRK}% over the same window. Last 12 months: median ${n1(H12.med)}x, peers ${F12}%`, `${SENS.brk}x (₹${n0(val(SENS.brk))}) and ${SENS.w12}x (₹${n0(val(SENS.w12))}). Not in the base by rule, but more believable`],
        ['6. Growth', `EPS grew ${n1(epsCagrHist)}% a year over FY21-26 and we forecast ${n1(epsCagrFwd)}% a year over FY26-29E. Cost of equity ${n1(keV)}%`, 'Growth this slow does not normally earn a multiple in the 40s. No adjustment in the base'],
        ['7. Peers', `Trailing P/E on ${ASOF_TXT}: HUL ${n1(P.HINDUNILVR.pe)}x, Colgate ${n1(P.COLPAL.pe)}x, Gillette India ${n1(P.GILLETTE.pe)}x, Dabur ${n1(P.DABUR.pe)}x, Marico ${n1(P.MARICO.pe)}x; PGHH ${n1(P.PGHH.pe)}x`, `At our target PGHH would trade at ${n1(V.tp / F.eps[1])}x FY28E, against ${n1(peFY28)}x today`],
      ],
      derivationSource: `Screener.in prices and P/E history to ${ASOF_TXT}; company quarterly and annual results; GAM Research`,
      crossNote: `**What the cross-checks tell us.** They disagree, which is itself a warning. **EV/EBITDA** gives ₹${n0(mv('ev').value)}, but it uses the same years of high multiples (median ${n1(HEV.med)}x, cut by ${Math.abs(SET_FACTOR_EV)}% to ${EVM.base}x; the stock is at ${n1(evTtmNow)}x today), so it is not independent support. The **DCF** gives ₹${n0(mv('dcf').value)}, ${n0(Math.abs((mv('dcf').value / price - 1) * 100))}% below the price, at an ${n1(keV)}% cost of equity and 6% long-run growth. The DCF takes no view on what multiple others will pay. It says that today's price already needs either faster growth than we forecast or a lower required return.`,
    }),
    { exhibit: { type: 'table', title: `The FMCG sector factor, company by company (trailing multiples at the ${ASOF_TXT} close against five-year medians)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median', 'Status'], wide: [7], rows: [
      ...[...USED].sort((a, c) => derate[c] - derate[a]).map(drRow), drRow('PGHH'), ...EXTRA.map(drRow),
      { hl: true, cells: ['**Median of the ten used**', '', '', `**${pc2(sectorCalc)}**`, '', '', `**${pc2(sectorEv)}**`, `House factors ${SET_FACTOR}% (P/E) and ${SET_FACTOR_EV}% (EV/EBITDA)${FACTOR_DIFF ? '; reproduction differs' : '; reproduction matches'}`] },
    ], source: `Screener.in P/E and EV/EBITDA charts, scaled to the NSE close on ${ASOF_TXT}; five-year window Sep-2021 to Sep-2026. PGHH's ${pc1(ownDr)} is real, not a data error: our own forward series shows the same fall. Its 19.2x EV/EBITDA is Screener's figure, which matches EBITDA including other income; the 20.0x below is ours, without other income` } },
  ],
  _u: { peSep28, vsCmp },
};

module.exports = { street, valuation };
