// JSW Energy report, part 5: the street and the valuation (EV/EBITDA by segment on Sep-28E less net debt, minorities
// and warrants, plus the May-2026 QIP cash; P/E (own history) and DCF cross-checks). Own forward EV/EBITDA since
// Apr-2021 × the Power peers' five-year move (PLAYBOOK §4, §7c); structural break flagged per the 1-Dec-2026 decision.
const X = require('./JSWENERGY.ctx');
const { F, n0, n1, n2, pc, pc1, pc2, price, mv, OWN, OWNW, evByFy, sectorMv, k, EVMV, EVMVW, PEMV, SET, PSET, SENSMV, shortName, MULT, PEMULT, PEOWN,
  SP, ebSep, ndSep, SENS, rating, buyBelow, sellAbove, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, fwdEvSep, NCI, QIP, shares, sep, evRows } = X;
const { ruleText } = require('../../src/ratings');
const dt = s => s.split('-').reverse().join('-');
const r0 = v => n0(Math.round(v));
const post = SENS[1], a23 = SENS[2], ltm = SENS[3];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: five Buys and one Neutral; targets ₹550-745, median ₹${n0(medTp)}; all value EBITDA by segment on FY28E`,
  blocks: [
    { p: `Six targets stood on ${ASOF_TXT} (latest note per broker): ${ST.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)}`).join(', ')}. Every broker that discloses a method uses EV/EBITDA on FY28E, most by segment: thermal at 9.5-12x, hydro at 11-12.5x (MOFSL on 2x book), renewables at 12-15x; Jefferies applies 15x to the whole company; ICICI Securities uses a sum of the parts without disclosing multiples. So EV/EBITDA by segment is our primary method. The positive case: capacity doubles to ~30 GW by 2030 with nearly all of it contracted, EBITDA grows ~20% a year, and the 2026 equity raises cap leverage. The negative case (MOFSL, which cut to Neutral on 22-Jul): slower renewable commissioning cut its FY28E EBITDA by 9%, and at ~12x FY28E the stock already prices the growth.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: X.D.critiques.map(c => [c]), source: 'Broker notes and company filings as cited; GAM Research' } },
    { callout: `**Where we part company:** we use the same method and our Sep-28E EBITDA (₹${n0(ebSep)} cr) is close to the street's FY28E. We differ on the multiple: the street pays 12-15x for renewables because it values the 30 GW plan, while the house rule starts from what JSW Energy itself has traded at (${n1(OWN.med)}x forward EBITDA since 2021). We do not add a growth premium; the street-multiple rows below show what one would be worth.` },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}`,
  blocks: [
    { callout: `**A structural break, flagged.** Since 2021 JSW Energy has changed shape: Mytrah (Mar-2023), KSK Mahanadi (Mar-2025) and O2 Power (Apr-2025) took EBITDA from ₹2,913 cr to ₹10,068 cr and made it ~45% renewables. Under our house practice for structural breaks we publish on the rule as written (the whole window since Apr-2021: ${n1(OWN.med)}x × ${pc2(sectorMv)} → **${MULT.base}x → {{dcf.tp|inr}}**) and show the post-break window as a sensitivity: since Apr-2025 the median is ${n1(OWNW.post.med)}x; with the same-window peer move (${pc2(SENSMV.post)}) it gives ${post.mult}x → ₹${r0(post.tp)}. Unlike some peers, the break barely moves the stock's own multiple (${n1(OWN.med)}x vs ${n1(OWNW.post.med)}x); the difference comes from the peers, which de-rated since 2025.` },
    { h: 'How the street values JSW Energy' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [5, 7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA by segment**', `**${MULT.base}x**`, '**Sep-28E**', 'Same method; one multiple from the stock\'s own history since 2021 × the peers\' move'] },
    ], source: 'Broker notes (HDFC Securities, Motilal Oswal, PL Capital) and press coverage of the others as cited in deep.json. n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `**Window.** The house window starts on 1-Apr-2021. Neither exception applies: the **trough rule** (forward EBITDA below half the best of the prior three years) never triggers (the lowest, FY23's ₹3,282 cr, was 92% of FY22's ₹3,572 cr), and the **turnaround rule** does not fit a company that earned through the whole period. **Measure:** EV = market value + borrowings + minorities (book) + the promoter warrants from Jan-2026 (4.76 cr × the price above the ₹393.75 still payable) − cash − investments (incl. the JSW Steel shares), at the latest published balance sheet; the QIPs of Apr-2024 and May-2026 and the Jan-2026 preferential shares add their shares and their cash until the next balance sheet includes them. EBITDA is next year's (actual, then our FY27E/FY28E), Screener basis (before other income). One multiple for all segments: the history is for the whole company, so splitting it by segment would need assumptions we cannot test.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since 1-Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). By forward year: ${Object.entries(evByFy).map(([f, o]) => `${f} ${n1(o.med)}x`).join(', ')}`, `${n1(OWN.med)}x`],
      ['2. Sector move (five years)', `Nine other Power peers, EV/EBITDA at the ${ASOF_TXT} close vs their five-year medians (Screener; = sector-factor.js): ${PSET.map(s => `${shortName(s)} ${pc1(EVMV[s].mv)}`).join(', ')}`, `Median ${pc2(sectorMv)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `75th percentile ${n1(OWN.p75)}x and 25th percentile ${n1(OWN.p25)}x, each × ${k.toFixed(4)}`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Structural break (sensitivity)', `Since 1-Apr-2025 median ${n1(OWNW.post.med)}x × same-window peer move ${pc2(SENSMV.post)}; since 1-Apr-2023 ${n1(OWNW.a23.med)}x × ${pc2(SENSMV.a23)}`, `${post.mult}x / ${a23.mult}x`],
      ['6. Where the stock trades', `${n1(fwdEv27)}x FY27E, ${n1(fwdEvNow)}x FY28E and ${n1(fwdEvSep)}x Sep-28E EBITDA (Mar-26 net debt less the QIP cash, minorities, warrants)`, 'Close to our multiple'],
      ['7. Street multiples', 'Jefferies 15x; PL 12-15x; HDFC Securities 11-12x; MOFSL 9.5-12.5x (all FY28E)', 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; Screener operating EBITDA; GAM FY27-28E; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'Peer moves (EV/EBITDA, x)', head: ['Peer', 'Now', 'Five-year median', 'Five-year move', 'Since Apr-2025', 'Since Apr-2023', 'Last 12 months', 'P/E five-year move'], rows: [
      ...PSET.map(s => [shortName(s), n1(EVMV[s].cur), n1(EVMV[s].md), pc1(EVMV[s].mv), pc1(EVMVW.post[s].mv), pc1(EVMVW.a23[s].mv), pc1(EVMVW.ltm[s].mv), PEMV[s] ? pc1(PEMV[s].mv) : '–']),
      { hl: true, cells: ['**Median of nine**', '', '', `**${pc2(sectorMv)}**`, `**${pc2(SENSMV.post)}**`, `**${pc2(SENSMV.a23)}**`, `**${pc2(SENSMV.ltm)}**`, `**${pc2(SENSMV.pe5)}**`] },
      ['JSW Energy (excluded)', n1(EVMV.JSWENERGY.cur), n1(EVMV.JSWENERGY.md), pc1(EVMV.JSWENERGY.mv), '', '', '', PEMV.JSWENERGY ? pc1(PEMV.JSWENERGY.mv) : '–'],
    ], source: 'Screener.in EV/EBITDA and P/E charts (positive values), NSE close 30-Sep-2026; moves rounded as tools/authoring/sector-factor.js. JSW Energy itself excluded. The three shorter-window medians are all −7.20% because Torrent Power is the middle peer in each.' } },
  ],
};

module.exports = { street, valuation, post, a23, ltm, r0, dt, ruleText };
