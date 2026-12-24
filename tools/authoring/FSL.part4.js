// FSL report, part 4: street view and valuation (street table, derivation with the five-year factor table, the
// healthcare/BPM set and the regime-break check, forward P/E since Apr-2021, cross-checks, sensitivities). Scenarios, DCF and
// peers in part4a; risks in part4b.
const X = require('./FSL.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, F, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, HB, HR, HBRK, HY12, HEV, HEVB, PRE, byFy, F5, FBRK, FHC, FMID, OWN, MULT, SENSV, TROUGH_ROWS, shortName, rating, ST, tps, medTp, avgTp, nBuy, nHold, nSell, shortDate, epsCagrFwd, EPS26ADJ, EPS26, chart, chartRep, streetMult, streetAtOurs, ratingFor, EMK, ICI, buyBelow, sellAbove } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const k = 1 + F5.pe / 100, kev = 1 + F5.ev / 100, kb = 1 + FBRK.pe / 100;
const roeFwd = F.roe[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const solveG = target => { let lo = 0, hi = V.ke - 0.5; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (justified(mid) < target) lo = mid; else hi = mid; } return (lo + hi) / 2; };
const gNeed = solveG(peMult), impliedG = solveG(price / epsSep28);
const fy = byFy.filter(r => r[0] >= 'FY22'), same = SENSV.slice(1).filter(s => ratingFor(s.up) === rating).length;
const vt = key => mv(key).value, upOf = v => (v / price - 1) * 100;
const SB = SENSV.find(s => /FLAG/.test(s.k)), SHC = SENSV.find(s => /Healthcare/.test(s.k));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy, ${nHold} Hold, ${nSell} Reduce; targets ₹${n0(tps[0])}-${n0(tps.at(-1))}, median ₹${n0(medTp)}; the method is forward P/E (16-21x)`,
  blocks: [
    { p: `We found ${ST.length} broker views standing on ${ASOF_TXT}: ${nBuy} Buy (Arihant, ICICI Direct, Nomura, Nuvama, Anand Rathi), ${nHold} Hold (BOB Capital Markets) and ${nSell} Reduce (Emkay Global). Targets run from ₹${n0(tps[0])} to ₹${n0(tps.at(-1))}, with a median of ₹${n0(medTp)} and an average of ₹${n0(avgTp)}. Three of the seven (Nomura, Nuvama, Anand Rathi) date from May-2026 with no later note found; Kotak's Reduce at ₹375 (Aug-2025) is left out as stale. We read three notes in full (Emkay, ICICI Direct, Arihant); the rest are from press reports or summaries. **Method:** every broker that discloses one uses a **forward P/E**: 16x (Emkay, Jun-28E), 18x (Arihant, FY29E), 20x (Nomura, Nuvama, FY28E), 21x (ICICI Direct, FY28E); BOB Capital applies a 25% premium to its benchmark multiple. Emkay is the only negative view: it cut to Reduce on 7-Aug-2026 after an 18-21% rally, and kept ₹270 on 30-Sep-2026.` },
    { exhibit: { type: 'table', title: 'Target history we could trace', head: ['Broker', 'Date', 'Rating', 'Target (₹)'], rows: [...ST.map(s => [s.broker, shortDate(s.date), s.rating, n0(s.tp)]), ...D.street.history.map(h => [h.broker, shortDate(h.date), h.rating, n0(h.tp)])].sort((a, b2) => a[0].localeCompare(b2[0])), source: 'Broker notes, press reports and Trendlyne listings (Nov-2025 to Sep-2026). Earlier targets are from listings, not verified against the notes.' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(c => [rup(c)]), source: 'Emkay Global and ICICI Direct notes (Aug-Sep 2026); annual report FY26; earnings calls; GAM Research' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median since 30-Sep-2021)', head: ['Peer', 'P/E now', 'Five-year median', 'Move', 'EV/EBITDA now', 'Five-year median', 'Move'], rows: [
  ...F5.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  { hl: true, cells: ['**Factor: median of the nine IT peers (base)**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
  ...FHC.rows.map(r => [`${shortName(r.s)} (healthcare/BPM set; from ${shortDate(r.from)})`, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  ['Healthcare/BPM set median (sensitivity)', '', '', pc1(FHC.pe), '', '', pc1(FHC.ev)],
  ['Mid-cap IT set median (sensitivity)', '', '', pc1(FMID.pe), '', '', pc1(FMID.ev)],
  ['Firstsource itself (not used)', n1(OWN.cur), n1(OWN.med), pc1(OWN.move), n1(OWN.curEv), n1(OWN.medEv), pc1(OWN.moveEv)],
], source: `Screener.in P/E and EV/EBITDA history (weekly, from 30-Sep-2021 or listing); current multiples at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Tech Mahindra is excluded from the IT set as in our other IT reports; our recomputation matches the sector-factor.js figures (${pc1(F5.pe)} P/E, ${pc1(F5.ev)} EV/EBITDA). IKS Health, Sagility and Indegene listed in 2024-25, so their "five-year" medians cover one to two years: that set cannot be the base. Trailing P/E is Screener's own series for every company (Firstsource 22.7x); on FY26 reported EPS (₹${n1(EPS26)}) Firstsource's trailing P/E is ${n1(price / EPS26)}x, the figure in the cover table.` } };
const breakTable = { exhibit: { type: 'table', title: 'Window from 1-Apr-2024 (the re-rating and the fall): the nine peers against their own median over the same window (flagged sensitivity)', head: ['Peer', 'P/E now', 'Median since 1-Apr-24', 'Move'], rows: [
  ...FBRK.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move)]),
  { hl: true, cells: ['**Same-window factor (median)**', '', '', `**${pc1(FBRK.pe)}**`] },
  [`Firstsource forward P/E since 1-Apr-2024 (${HBRK.n} points)`, '', `${n1(HBRK.med)}x`, `→ ${n1(HBRK.med)}x × ${kb.toFixed(3)} = ${SB.m}x`],
], source: 'Screener.in; GAM Research (FSL.mult.js). EV/EBITDA same-window factor ' + pc1(FBRK.ev) + '.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}, close to the ₹${price} price; the house rule's IT-sector discount is what separates us from a street at ₹${n0(medTp)}`,
  blocks: [
    ...streetBlocks('FSL', {
      rating,
      streetIntro: 'Every broker that discloses a method values Firstsource on a **forward P/E** of consolidated EPS. We use the same method on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies a broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.multiple ? 'P/E' : 'n.d.', s.multiple || '–', s.on || '–', rup(s.note || '')]),
      ourThesis: 'Same method as the street; a lower multiple (13.5x against 16-21x) because the house rule cuts the stock\'s own median by the IT sector\'s five-year de-rating; our EPS is above the street\'s on a weaker rupee',
      streetSource: 'Emkay Global (7-Aug and 30-Sep-2026), ICICI Direct (7-Aug-2026) and Arihant Capital (13-Aug-2026) read in full or from the dated summary; BOB Capital Markets from a search summary (the PDF failed to download twice); Nomura, Nuvama, Anand Rathi from press reports (May-2026). * = not verified against the note; n.d. = not disclosed in what we could read.',
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward P/E over five years (from Apr-2021), adjusted only by how far the IT sector has moved against its own five-year median. Firstsource is outside the nine-name IT set, so the factor is the full set\'s median, as in our Indegene report. No growth premium and no blend with the stock\'s own move. FY26 EPS carried material exceptional items, so the own median is measured on EPS before them; the reported-EPS median is a sensitivity row.',
      derivation: [
        ['1. Trough check', `${TROUGH_ROWS.filter(t => !/E$/.test(t.y)).map(t => `${t.y} ₹${n1(t.eps)} = ${Math.round(t.ratio * 100)}% of the prior three-year peak`).join('; ')}. The rule needs a loss or below 50%: none (FY23-24, the mortgage downturn, were 95%)`, 'No trough years; full window used'],
        ['2. Its own history (base)', `Every fifth weekly close from 1-Apr-2021 ÷ next full year's EPS (FY26 before exceptional items: ₹${n1(EPS26ADJ)} not ₹${n1(EPS26)}; FY27E-28E ours): median **${n1(HB.med)}x** (${HB.n} points; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By the year the point is dated: ${fy.map(([y, m, n]) => `${y} ${n1(m)}x (${n})`).join(', ')}. On reported EPS: ${n1(HR.med)}x`, `${n1(HB.med)}x`],
        ['3. Regime break? Partly (FLAG)', `The stock re-rated from 13-19x in FY23-24 to about 30x in FY25 as growth returned, then fell back to ~15x by Sep-2026 with the sector. Before Apr-2021 it traded at a ${n1(PRE.med)}x median. Per the 1-Dec decision we publish on the rule as written and show the window from 1-Apr-2024 with its own factor`, `${n1(HBRK.med)}x × ${kb.toFixed(3)} (peers ${pc1(FBRK.pe)} over the same window) = ${SB.m}x → ₹${n0(SB.v)} (${ratingFor(SB.up)})`],
        ['4. Sector factor, five years', `The nine IT peers' trailing P/E on ${ASOF_TXT} vs their own five-year median: ${F5.rows.map(fr).join(', ')}: median ${pc1(F5.pe)}. Firstsource's own move was ${pc1(OWN.move)}: it de-rated ${n1(OWN.move - F5.pe)} points less than the IT sector. The healthcare/BPM set (IKS, Sagility, eClerx, Indegene) moved ${pc1(FHC.pe)}, but three of the four have under two years of history`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${peMult}x** (nearest half-turn)`],
        ['5. Sensitivities (not the base)', SENSV.slice(1).map(s => `${s.k}: ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)}, ${ratingFor(s.up)})`).join('; '), `${same} of ${SENSV.length - 1} rows give the same ${rating}; every row with a smaller discount than the IT sector's gives a BUY`],
        ['6. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E from ₹${n1(EPS26ADJ)} (before exceptional items; helped by the rupee). A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(roeFwd)}% ROE: ${n1(justified(4))}x for 4%, ${n1(justified(6))}x for 6%, ${n1(justified(8))}x for 8% long-run growth`, `${peMult}x needs ~${n1(gNeed)}% long-run rupee earnings growth on this formula; our three-year forecast is ~${n1(epsCagrFwd)}%`],
        ['7. The street and the price', `The street's ${streetMult}x (median of the disclosed multiples) on our FY28E EPS gives ₹${n0(streetAtOurs)}. At ₹${price} the stock trades at ${n1(price / epsSep28)}x our Sep-28E and ${n1(price / eps[1])}x FY28E, consistent with ~${n1(impliedG)}% a year rupee earnings growth forever`, `Our ${peMult}x is about the market's multiple; the street pays ${n1(streetMult / peMult)}x ours`],
      ],
      derivationSource: `Screener.in (weekly prices, P/E and EV/EBITDA history, peers at the ${ASOF_TXT} close); company EPS; broker notes; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr), less net debt including leases, gives ₹${n0(vt('ev'))}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is the ${n1(HEV.med)}x median forward EV/EBITDA since Apr-2021 × ${kev.toFixed(3)} (the peers' five-year EV/EBITDA move, ${pc1(F5.ev)}); EBITDA here is after rent moved to depreciation and interest, so lease liabilities count as debt. The DCF (₹${n0(vt('dcf'))}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% ${mv('dcf').vsTarget < 0 ? 'below' : 'above'} the target at a ${n1(V.ke)}% cost of equity, growth fading to 7% and 5% in perpetuity and a ${X.ASJ.dcf.fadeMarginTo}% EBITDA margin: it values the business on steady compounding that the sector multiple does not grant today. The spread (₹${n0(vt('ev'))} to ₹${n0(vt('dcf'))}) is wide; the rule-based P/E sits near its middle-low end.`,
    }),
    factorTable,
    breakTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since Apr-2021: ${n1(HB.med)}x median; ${n1(chart.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x)', x: chart.map(x => x[0]), series: [{ name: 'Forward P/E (FY26 EPS before exceptional items)', values: chart.map(x => x[1]), fmt: 'x', thin: true }, { name: 'On reported EPS', values: chartRep.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth week, house points); actual EPS, GAM estimates FY27-28E. The two lines differ only on the points that use FY26 EPS.' } },
    { exhibit: { type: 'table', title: `Multiple sensitivities on our Sep-28E EPS (₹${n1(epsSep28)})`, head: ['Case', 'Own median', 'Factor', 'Multiple', 'Value (₹)', 'vs CMP', 'Rating'], wide: [0], rows: SENSV.map((s, i) => { const c = [s.k, `${n1(s.med)}x`, s.f ? pc1(s.f) : '–', `${s.m}x`, n0(s.v), pc1(s.up), ratingFor(s.up)]; return i === 0 ? { hl: true, cells: c.map(x => `**${x}**`) } : c; }).concat([
      ['EV/EBITDA, five years (cross-check)', `${n1(HEV.med)}x`, pc1(F5.ev), `${MULT.ev.base}x`, n0(vt('ev')), pc1(upOf(vt('ev'))), ratingFor(upOf(vt('ev')))],
      ['DCF (cross-check)', '–', '–', '–', n0(vt('dcf')), pc1(upOf(vt('dcf'))), ratingFor(upOf(vt('dcf')))],
      [`Street median multiple (${streetMult}x) on our FY28E EPS`, '–', '–', `${streetMult}x`, n0(streetAtOurs), pc1(upOf(streetAtOurs)), ratingFor(upOf(streetAtOurs))],
    ]), source: `GAM Research (FSL.mult.js); ratings from src/ratings.js. At our target the rating is a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}.` } },
    ...require('./FSL.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./FSL.part4b') };
