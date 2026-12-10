// TATATECH report, part 4: street view and valuation (street table, derivation with the same-window factor table, forward P/E
// since listing, cross-checks, sensitivities). Scenarios, DCF and peers in part4a; risks in part4b.
const X = require('./TATATECH.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, F, n0, n1, pc1, rup, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, HB, HR, HEV, HLIST, byFy, FW, F5, FERD, OWN, MULT, SENSV, TROUGH_ROWS, shortName, rating, ST, tps, medTp, avgTp, vtps, medTpV, nBuy, nHold, nSell, shortDate, epsCagrFwd, EPS26ADJ, EPS26, chartList, PL, IPO } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const k = 1 + FW.pe / 100, kev = 1 + FW.ev / 100;
const roeFwd = F.roe[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const solveG = target => { let lo = 0, hi = V.ke - 0.5; for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (justified(mid) < target) lo = mid; else hi = mid; } return (lo + hi) / 2; };
const gNeed = solveG(peMult), impliedG = solveG(price / epsSep28);
const plAtOurs = Math.round(26 * eps[1] / 10) * 10, cl = chartList.filter(x => x[0] >= '2024-01-01');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nSell} Sell, ${nBuy} Buy; targets ₹${n0(tps[0])}-${n0(tps.at(-1))}; the one disclosed method is P/E on FY28E`,
  blocks: [
    { p: `After the Q1FY27 results (17-Jul-2026) we count ${ST.length} broker views standing on ${ASOF_TXT}: ${nSell} Sell or Underweight and ${nBuy} Buy${nHold ? `, ${nHold} Hold` : ''}. The ${tps.length} targets have a median of ₹${n0(medTp)} and an average of ₹${n0(avgTp)}; the ${vtps.length} we could verify against a note or a named press report (all Sell/Underweight) have a median of ₹${n0(medTpV)}. Two Buy views (ICICI Securities and Axis Capital, ₹890 each) come only from an aggregator table and are marked unverified. The stock was ~₹758-765 when the post-results notes came out and ₹${n0(price)} on ${ASOF_TXT}; it touched ~₹870 in August. **Method:** Prabhudas Lilladher discloses **P/E, 26x FY28E** (raised from 23x); Motilal Oswal and JPMorgan describe the stock at ~33x FY28E and argue the recovery is priced in; Kotak cites 32x FY28E; Goldman Sachs (Sell ₹550, 4-Sep-2026) argues against the stock's premium to peers on one-year-forward P/E. Before the results, Informist's poll of seven brokers had 1 Buy, 3 Hold and 3 Sell.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(c => [c.what, c.who]).map(r => r.map(rup)), source: 'Broker notes and press to 30-Sep-2026; GAM Research' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median since 1-Jun-2024)', head: ['Peer', 'P/E now', 'Median since 1-Jun-24', 'Move', 'EV/EBITDA now', 'Median since 1-Jun-24', 'Move'], rows: [
  ...FW.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  { hl: true, cells: ['**Factor: median of the nine IT peers (base)**', '', '', `**${pc1(FW.pe)}**`, '', '', `**${pc1(FW.ev)}**`] },
  ...FERD.rows.filter(r => r.s !== 'LTTS').map(r => [`${shortName(r.s)} (ER&D, sensitivity)`, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  ['ER&D factor: Tata Elxsi, KPIT, Cyient, LTTS (sensitivity)', '', '', pc1(FERD.pe), '', '', pc1(FERD.ev)],
  [`Tata Technologies itself (not used)`, n1(OWN.cur), n1(OWN.med), pc1(OWN.move), n1(OWN.curEv), n1(OWN.medEv), pc1(OWN.moveEv)],
], source: 'Screener.in P/E and EV/EBITDA history; current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Our recomputation matches sector-factor.js exactly: -30.50% P/E and -32.30% EV/EBITDA from 2024-06-01; five-year -31.30%; ER&D set -37.10% / -39.50%.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('TATATECH', {
      rating,
      streetIntro: 'The broker that discloses a method values Tata Technologies on **P/E on FY28E**, and the others frame the stock the same way. We use the same method on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies a broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.multiple ? 'P/E' : s.method.startsWith('P/E') ? 'P/E (n.d.)' : 'n.d.', s.multiple || '–', s.on || '–', rup(s.note || '')]),
      ourThesis: 'Growth is back but concentrated and partly bought; the stock kept a premium the IT sector lost, and the rule removes it',
      streetSource: D.street.sources + ' * = aggregator row, not verified against the note; n.d. = not disclosed in what we could read.',
      derivationIntro: 'Tata Technologies listed in Nov-2023, so it has no five-year history. On the house rule for recent listings (PLAYBOOK 7c) we start from its own one-year-forward P/E after the post-listing months and adjust it only for how far the IT sector has de-rated over the same window. It is outside the nine-name IT set, so the factor is the full set\'s median. No growth premium and no blend with the stock\'s own move; growth, returns and the street are tests.',
      derivation: [
        ['1. Which history (window and trough)', `Listed 30-Nov-2023 at ₹${n0(IPO.listingOpen)} (+${IPO.listingPremiumPct}% on a ₹${IPO.price} issue; ~${IPO.subscriptionX}x subscribed). The first six months traded at 60-75x forward earnings on listing flows (median ${n1(X.stat(chartList.filter(x => x[0] < X.FROM)).med)}x); anchor (30/90-day) and six-month pre-IPO lock-ins ended by late May 2024. **Window: from 1-Jun-2024** (first weekly close 7-Jun-2024), the usual six-month skip. **Trough check** on EPS before one-offs: ${TROUGH_ROWS.map(t => `${t.y} ₹${n1(t.eps)} = ${Math.round(t.ratio * 100)}% of the prior peak`).join('; ')}; the rule needs below 50%: none`, 'Window 7-Jun-2024 to 30-Sep-2026; no trough years'],
        ['2. Its own history', `Every weekly close ÷ next full year's EPS before the FY26 one-offs (FY26 ₹${n1(EPS26ADJ)} vs ₹${n1(EPS26)} reported; FY27E-28E ours): median **${n1(HB.med)}x** (${HB.n} points; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By the year being priced: ${byFy.map(([y, m, n]) => `${y}-dated ${n1(m)}x (${n})`).join(', ')}. Reported EPS: ${n1(HR.med)}x (the one-offs only touch the 2024 points, all above the median)`, `${n1(HB.med)}x`],
        ['3. Sector factor, same window', `The nine IT peers' trailing P/E on ${ASOF_TXT} vs their own median since 1-Jun-2024: ${FW.rows.map(fr).join(', ')}: median ${pc1(FW.pe)}. Tata Technologies' own move was ${pc1(OWN.move)}: it kept the premium the sector lost`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${peMult}x** (nearest half-turn)`],
        ['4. Sensitivities (not the base)', SENSV.slice(1).map(s => `${s.k}: ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)}, ${X.ratingFor(s.up)})`).join('; '), `${SENSV.slice(1).filter(s => X.ratingFor(s.up) === rating).length} of ${SENSV.length - 1} rows give the same ${rating}; the exceptions: ${SENSV.slice(1).filter(s => X.ratingFor(s.up) !== rating).map(s => `${s.k.split(' (')[0].split(',')[0]} (${X.ratingFor(s.up)})`).join('; ') || 'none'}`],
        ['5. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E from ₹${n1(EPS26ADJ)} (front-loaded: +${n1((eps[0] / EPS26ADJ - 1) * 100)}% in FY27E, then ~14%). A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(roeFwd)}% ROE: ${n1(justified(7))}x for 7%, ${n1(justified(9))}x for 9%, ${n1(justified(10))}x for 10% long-run growth`, `${peMult}x needs ~${n1(gNeed)}% long-run rupee earnings growth: generous for this client mix`],
        ['6. The street and the price', `PL's 26x FY28E on our EPS gives ₹${n0(plAtOurs)}. At ₹${n0(price)} the stock trades at ${n1(price / epsSep28)}x our Sep-28E and ${n1(price / eps[1])}x FY28E, consistent with ~${n1(impliedG)}% a year rupee earnings growth forever`, `Our ${peMult}x on Sep-28E is ~${n1(peMult * epsSep28 / eps[1])}x FY28E, close to PL's 26x`],
      ],
      derivationSource: `Screener.in (weekly prices, P/E and EV/EBITDA history, peers at the ${ASOF_TXT} close); company EPS before the FY26 exceptional items; broker notes; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) plus net cash gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is its ${n1(HEV.med)}x median forward EV/EBITDA since 1-Jun-2024 × ${kev.toFixed(3)} (the peers' EV/EBITDA move over the same window, ${pc1(FW.ev)}). The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% below: at a 12.5% cost of equity, ~11% revenue growth fading to 6% and working capital at ~20% of revenue, the cash flows support much less than the price. All three methods put fair value below ₹${n0(price)}.`,
    }),
    factorTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since Jan-2024: ${n1(HB.med)}x median since 1-Jun-2024, ${n1(cl.at(-1)[1])}x on ${ASOF_TXT}`, unit: 'Price ÷ next full-year EPS before the FY26 one-offs (x)', x: cl.map(x => x[0]), series: [{ name: 'Forward P/E (weekly)', values: cl.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since 1-Jun-2024: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices from Jan-2024 (Dec-2023 listing weeks at 70-74x not shown); FY25-26 actual EPS (FY26 before one-offs), FY27E-28E GAM. The first six months (to May-2024) are outside the base window.' } },
    { exhibit: { type: 'table', title: `Multiple sensitivities on our Sep-28E EPS (₹${n1(epsSep28)})`, head: ['Case', 'Own median', 'Factor', 'Multiple', 'Value (₹)', 'vs CMP'], wide: [0], rows: SENSV.map((s, i) => { const c = [s.k, `${n1(s.med)}x`, pc1(s.f), `${s.m}x`, n0(s.v), pc1(s.up)]; return i === 0 ? { hl: true, cells: c.map(x => `**${x}**`) } : c; }).concat([['EV/EBITDA, same window (cross-check)', `${n1(HEV.med)}x`, pc1(FW.ev), `${MULT.ev.base}x`, n0(mv('ev').value), pc1((mv('ev').value / price - 1) * 100)], [`PL's 26x on our FY28E EPS (not the rule)`, '–', '–', '26x FY28E', n0(plAtOurs), pc1((plAtOurs / price - 1) * 100)]]), source: 'GAM Research (TATATECH.mult.js); values rounded to Rs10' } },
    ...require('./TATATECH.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./TATATECH.part4b') };
