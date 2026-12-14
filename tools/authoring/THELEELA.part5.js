// Leela Palaces report, part 5: street view and valuation (EV/EBITDA on Sep-28E, derivation of the multiple, sensitivities; cross-checks in part5b).
const X = require('./THELEELA.ctx');
const { D, F, V, n0, n1, pc, pc1, ASOF_TXT, WIN, LISTED, price, sh, mcap, mv, P, VP, part, hm, HEV, HEVlist, HEVy, evNow, PR, MED, drEv, CORE, sectorDrEv, sens, evAfter, evBull, evBear,
  peerNow, peerMed, shortName, rating, ST, STALL, impliedMult, ebitdaCagrFwd, shortDate, perTurn, VAR, VAR2, VAR3, multForBuy, multForSell, ebitdaSep28, netLineSep28, jvSep28, ndSep28, medAll, medPost } = X;
const SN = D.street;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: SN.title,
  blocks: [
    { p: `${SN.text} The median of the ${ST.length} targets we could date is ₹${n1(medAll)}, and ₹${n0(medPost)} for those set after the June quarter. **We are the only SELL in our list.**` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r]), source: 'Broker notes, company filings and calls, CRISIL to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = STALL.map(s => [s.broker + (s.low ? ' *' : '') + (s.stale ? ' (old)' : ''), s.rating, s.tp ? n0(s.tp) : 'n.d.', shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]);
const partRows = P.map((p, i) => [`**${p.name}**`, VP[i].seg || VP[i].netCash ? `{{dcf.sotp.parts.${i}.metric|num}}` : '–', VP[i].multiple ? `${n1(p.mult)}x` : '–', `{{dcf.sotp.parts.${i}.value|num}}`, `{{dcf.sotp.parts.${i}.perShare|num}}`, VP[i].metricLabel || '']);
const WF = [part(/^Hotels/).perShare, (P[1].value + P[2].value) / sh, part(/^Net debt/).perShare].map(Math.round); WF.push(WF.reduce((t, v) => t + v, 0));
const vr = v => [v.name, v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${v.mult}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = CORE.map(s => `${shortName(s)} ${pc1(drEv[s])}`).join(', ');
const flips = [...VAR, ...VAR2, ...VAR3].filter(v => v.rating !== rating);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${hm.base}x Sep-28E EBITDA, less debt, plus the ventures at cost, gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'How the street values Leela' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values Leela (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [4, 7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**EV/EBITDA, ventures at cost**', `**${hm.base}x**`, '**Sep-28E**', 'Great hotels; the share price has outrun its own history while peers de-rated'] },
    ], source: 'Broker notes; Reuters items via Zerodha; Business Standard; InvestmentGuru. * = from a search snippet only, low confidence. (old) = over eight months old, not in our medians. n.d. = not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method. Sep-28E EBITDA (half of FY28E, half of FY29E) is ₹${n0(ebitdaSep28)} cr: the forward year the market will look at in September 2027. We multiply by ${hm.base}x, take off partners' shares in three unfinished hotels (₹49 cr at book) and the net debt. Our Sep-28E net debt is ₹${n0(ndSep28)} cr including leases; the ventures, ₹${n0(jvSep28)} cr at cost by then, are counted against it, so the net deduction is ₹${n0(-netLineSep28)} cr. That gives ₹{{dcf.sotp.equity|num}} cr of equity on 33.40 crore shares.` },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Metric (₹ cr)', 'Multiple', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [5], rows: [
      ...partRows,
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', '**{{dcf.sotp.equity|num}}**', '**{{dcf.tp|num}}**', 'vs price ₹{{P.last|num}}: {{dcf.upside|chg}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'waterfall', title: 'From the hotels to the value per share', unit: '₹ per share (base case)', x: ['Hotels and fees', 'Partners\' shares', 'Net debt less ventures', 'Value'], series: [{ name: '₹/share', values: WF }], fmt: 'num', totalFmt: 'num', source: 'GAM Research' },
      { type: 'hbar', title: 'All three methods land below the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E cross-check', 'DCF cross-check', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { h: 'How we derive the multiple' },
    { p: `House rule: start from the stock's own forward EV/EBITDA, adjust for how far the sector has moved from its own history, then test the answer. **The history is short and we want to be plain about that.** Leela listed on ${shortDate(LISTED)}. We skip the first three months, until the last anchor-investor lock-in ended (90 days; RHP p.128), and use ${shortDate(WIN)} to ${ASOF_TXT}: ${HEV.n} weekly closes, 13 months, one hotel season. The other hotel reports use five years. EV is market value plus the last published net debt and leases, less the ventures at cost; EBITDA is the next full year (FY27E until March 2026, FY28E after). The peers are the hotel set of our other reports, measured over the same 13 months; ITC Hotels is in because it traded for the whole window, Chalet is out because flat sales sat in its EBITDA.` },
    { exhibit: { type: 'table', title: 'Deriving the EV/EBITDA multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median ${n1(HEV.med)}x; middle half ${n1(HEV.p25)}-${n1(HEV.p75)}x; range ${n1(HEV.min)}-${n1(HEV.max)}x. Sep-Dec 2025: ${n1(HEVy('2025-09-01', '2025-12-31').med)}x; 2026: ${n1(HEVy('2026-01-01', '2026-09-30').med)}x; on ${ASOF_TXT}: ${n1(evNow.ev)}x, the top of the range`, `Starting point: ${n1(HEV.med)}x`],
      ['2. Sector move', `Trailing EV/EBITDA on ${ASOF_TXT} vs each median of the same window: ${moveTxt}; median ${pc1(sectorDrEv)}. Leela itself ${pc1(drEv.THELEELA)} (not used)`, `${n1(HEV.med)}x × ${(1 + sectorDrEv / 100).toFixed(3)} = ${n1(evAfter)}x → **${hm.base}x**`],
      ['3. Growth', `EBITDA +${Math.round(ebitdaCagrFwd)}% a year (FY26-29E) is fast for a hotel company, but the stock's own history already priced fast growth`, 'No premium'],
      ['4. Peers', `Trailing EV/EBITDA on ${ASOF_TXT}: ${CORE.map(s => `${shortName(s)} ${n1(PR[s].evEbitda)}x`).join(', ')}; median ${n1(peerNow)}x`, `Our target equals ~${n1((V.sotp.equity - netLineSep28 + 49) / X.FY26.ebitda)}x FY26 EBITDA, still above the peers' median`],
      ['5. Returns', `ROCE ~9%, ROE ~8% (FY26) against a ${n1(V.ke)}% discount rate`, 'Argues against a premium'],
      ['6. Street and market', `Street ${SN.streetMultTxt}. The price pays ${n1(impliedMult)}x Sep-28E`, `We are 2.5 turns below the lowest street multiple; the next table shows what that is worth`],
      ['Bull and bear', `Bull: own median with no sector cut (${n1(evBull)}x). Bear: own 25th percentile after the sector move (${n1(evBear)}x). We do not use the 75th percentile for the bull case because a 13-month middle half is too narrow (it would give 16.0x)`, `Bull ${hm.bull}x, bear ${hm.bear}x`],
    ], source: `Screener.in prices, balance sheets and multiples to ${ASOF_TXT}; RHP; broker notes; GAM Research` } },
    { exhibit: { type: 'table', title: 'Does the rating survive other choices of history and peers?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      [`**Base: since ${shortDate(WIN)}, four peers, same window**`, `${n1(HEV.med)}x`, pc(sectorDrEv), `${hm.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices the hotels, all else equal; multiples to the nearest half-turn, targets to the nearest ₹5' } },
    { exhibit: { type: 'table', title: 'What other multiples and inputs would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [...VAR2, ...VAR3].map(vr), source: 'GAM Research; street multiples as in the broker table, put on our Sep-28E EBITDA' } },
    { callout: `**What changes the rating: the multiple, almost nothing else.** None of the choices of window or peer set moves it off ${rating}. ${flips.length} of the ${VAR.length + VAR2.length + VAR3.length} cases do: today's multiple and JM Financial's 20x give HOLD; the peers' long-run medians, the street's 22x, and Jefferies-type growth together with 20x give BUY. Choice's 18x is right on the SELL/HOLD line. The SELL therefore says: Leela should trade at its own average, less what hotel stocks have lost, and not at ${n1(evNow.ev)}x. At ${n1(multForSell)}x Sep-28E or more it would be a HOLD, at ${n1(multForBuy)}x a BUY.` },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since listing: median ${n1(HEV.med)}x, ${n1(evNow.ev)}x now`, unit: 'EV ÷ next full-year EBITDA (x)', x: X.fwdEvChart.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEvChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median: ${n1(HEV.med)}x` }, { v: hm.base, text: `Target: ${hm.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; company net debt as published; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Hotel stocks: trailing EV/EBITDA now and over the window', unit: `EV/EBITDA (x), ${ASOF_TXT} and median since Sep-2025`, x: ['THELEELA', ...X.PEER_SYMS].map(shortName), series: [{ name: ASOF_TXT, values: ['THELEELA', ...X.PEER_SYMS].map(s => Math.round(PR[s].evEbitda * 10) / 10), fmt: 'x' }, { name: 'Median since Sep-2025', values: ['THELEELA', ...X.PEER_SYMS].map(s => Math.round(MED[s].ev * 10) / 10), fmt: 'x' }], labels: 'all', source: 'Screener.in' },
    ] },
    ...require('./THELEELA.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./THELEELA.part5b').risks };
