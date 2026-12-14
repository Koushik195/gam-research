// INTELLECT report, part 4: street view and valuation (street table, derivation with the five-year factor table and the
// regime-break check, forward P/E since Apr-2021, cross-checks, sensitivities). Scenarios, DCF and peers in part4a; risks in
// part4b.
const X = require('./INTELLECT.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, D, F, n0, n1, pc1, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, HB, HR, HBRK, HEXP, HEV, HEVB, MID, byFy, F5, FBRK, FBS, OWN, MULT, SENSV, TROUGH_ROWS, shortName, rating, ALL, ST, tps, medTp, nBuy, nHold, nSell, shortDate, epsCagrFwd, EPS26ADJ, EPS26, chart, streetMult, streetAtOurs, ratingFor, A, b } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`;
const k = 1 + F5.pe / 100, kev = 1 + F5.ev / 100, kb = 1 + FBRK.pe / 100;
const roeFwd = F.roe[1], justified = g => (1 - g / roeFwd) * (1 + g / 100) / ((V.ke - g) / 100);
const fy = byFy.filter(r => r[0] >= 'FY22');
const agg = D.street.aggregators[0];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${ST.length} current notes say Buy, targets ₹${n0(tps[0])}-${n0(tps.at(-1))}; both value Intellect on P/E on FY28E (22-25x), on EPS well above ours`,
  blocks: [
    { p: `Intellect has thin broker coverage. We could read two notes written after the Q1FY27 results: **Choice Institutional Equities** (1-Aug-2026: Buy, ₹1,050, cut from ₹1,250; 22x FY28E EPS of ₹48.6, multiple cut from 24x for "the ongoing investment phase") and **Mirae Asset Sharekhan** (4-Aug-2026: Buy, ₹900, from ₹965 in Feb-2026; 25x FY28E EPS of ₹35.8). Median target ₹${n0(medTp)}. An S&P Global consensus quoted on 31-Jul-2026 had four analysts at an average ₹${agg.avgTp} (₹${agg.low}-${n0(agg.high)}), all Buy; we could not see the other two notes, and targets for JM Financial and ICICI Securities circulate only on a retail blog, so we do not count them. **Method:** both notes use **P/E on FY28E EPS before exceptional items**. **Capitalised development:** neither adjusts EPS for it; the last broker we found that did adjust (Anand Rathi, May-2022) adjusted only EBITDA and still valued on reported EPS. We follow the street and keep the base on reported EPS before the exceptional item; an expensed-R&D version is a sensitivity row below. The street's FY28E EPS (median ₹${n1(X.stEps('FY28E'))}) is ${n1((X.stEps('FY28E') / eps[1] - 1) * 100)}% above ours (₹${n1(eps[1])}): Choice assumes a 23.7% margin.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(c => [c.what, c.who]), source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each peer\'s own median since 30-Sep-2021)', head: ['Peer', 'P/E now', 'Five-year median', 'Move', 'EV/EBITDA now', 'Five-year median', 'Move'], rows: [
  ...F5.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  { hl: true, cells: ['**Factor: median of the nine IT peers (base)**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
  ...FBS.rows.map(r => [`${shortName(r.s)} (banking software, sensitivity only)`, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]),
  ['Banking-software pair, median (sensitivity only)', '', '', pc1(FBS.pe), '', '', pc1(FBS.ev)],
  ['Intellect itself (not used)', n1(OWN.cur), n1(OWN.med), pc1(OWN.move), n1(OWN.curEv), n1(OWN.medEv), pc1(OWN.moveEv)],
], source: 'Screener.in P/E and EV/EBITDA history (weekly, from 30-Sep-2021); current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). Our recomputation matches the sector-factor.js run: -31.30% P/E and -34.60% EV/EBITDA for the nine names. Oracle Financial Services and Newgen are the listed banking-software names with data in the house files.' } };
const breakTable = { exhibit: { type: 'table', title: 'Post-break window: the nine peers\' P/E move against their own median since 1-Feb-2026 (sensitivity)', head: ['Peer', 'P/E now', 'Median since 1-Feb-26', 'Move'], rows: [
  ...FBRK.rows.map(r => [shortName(r.s), n1(r.cur), n1(r.med), pc1(r.move)]),
  { hl: true, cells: ['**Same-window factor (median)**', '', '', `**${pc1(FBRK.pe)}**`] },
  [`Intellect forward P/E since 1-Feb-2026 (${HBRK.n} points)`, '', `${n1(HBRK.med)}x`, `→ ${n1(HBRK.med)}x × ${kb.toFixed(3)} = ${SENSV[3].m}x`],
], source: 'Screener.in; asof-peers; GAM Research (INTELLECT.mult.js). EV/EBITDA same-window factor ' + pc1(FBRK.ev) + '.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; every multiple row says ${rating}, but the cash-flow cross-check says the price is about fair`,
  blocks: [
    ...streetBlocks('INTELLECT', {
      rating,
      streetIntro: 'Both brokers we could read value Intellect on **P/E on FY28E**. We use the same method on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). The "At our EPS" column applies a broker\'s multiple to our EPS for its year.',
      street: ALL.map(s => [`${s.broker} (${shortDate(s.date)})${/PDF/.test(s.verified || '') ? '' : ' *'}`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on ? s.on.replace(' EPS', '') : '–', s.note || '']),
      ourThesis: 'Same method; lower earnings than the street and a slightly lower multiple. The rule takes Intellect\'s own forward P/E since Apr-2021 and applies the IT sector\'s five-year de-rating',
      streetSource: 'Choice and Sharekhan notes (PDF); earlier targets from the same brokers. * = summary or header only. S&P Global consensus (31-Jul-2026): 4 analysts, average Rs958.50, not counted.',
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward P/E over five years (from Apr-2021), adjusted only by how far the IT sector has moved against its own five-year median. Intellect is a banking-software product company outside the nine-name IT set, so the factor is the full set\'s median; banking-software peers are a sensitivity. No growth premium and no blend with the stock\'s own move.',
      derivation: [
        ['1. Window, trough and turnaround checks', `Profits were volatile around FY20-FY23: EPS ₹1.21 (FY20), ₹19.76 (FY21), ₹25.94 (FY22), ₹19.69 (FY23). Points from Apr-2021 use FY23 EPS onwards. ${TROUGH_ROWS.map(t => `${t.y} ₹${n1(t.eps)} = ${Math.round(t.ratio * 100)}% of the prior three-year peak`).join('; ')}. The trough rule needs a loss or below 50%: FY23 is the closest at ${Math.round(TROUGH_ROWS[0].ratio * 100)}%. The FY20-FY21 turnaround came before the window, so the turnaround rule does not apply either`, 'No trough years; full window from Apr-2021'],
        ['2. Its own history (base)', `Every fifth weekly close from 1-Apr-2021 ÷ next full year's EPS (FY26 ₹${n1(EPS26ADJ)} before the Labour Codes charge, ₹${n1(EPS26)} reported; FY27E-28E ours): median **${n1(HB.med)}x** (${HB.n} points; 25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By the year the point is dated: ${fy.map(([y, m, n]) => `${y} ${n1(m)}x (${n})`).join(', ')}. Reported EPS: ${n1(HR.med)}x`, `${n1(HB.med)}x`],
        ['3. Regime break? (FLAG)', `Forward P/E was ${n1(MID.med)}x (median) from Apr-2021 to Jan-2026 and ${n1(HBRK.med)}x since 1-Feb-2026 (Q3FY26 miss and the software sell-off). The drop is shared by the sector (peers' same-window move ${pc1(FBRK.pe)}), and nothing in Intellect's business broke, so we keep the five-year rule and show the post-break window with its own factor (1-Dec decision)`, `Post-break: ${n1(HBRK.med)}x × ${kb.toFixed(3)} = ${SENSV[3].m}x (₹${n0(SENSV[3].v)}, ${pc1(SENSV[3].up)}, ${ratingFor(SENSV[3].up)})`],
        ['4. Sector factor, five years', `The nine IT peers' trailing P/E on ${ASOF_TXT} vs their own five-year median: ${F5.rows.map(fr).join(', ')}: median ${pc1(F5.pe)}. Intellect's own move was ${pc1(OWN.move)}; Oracle Financial Services' ${pc1(X.OFSSR.move)}`, `${n1(HB.med)}x × ${k.toFixed(3)} = ${n1(HB.med * k)}x → **${peMult}x** (nearest half-turn)`],
        ['5. Sensitivities (not the base)', SENSV.slice(1).map(s => `${s.k}: ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)}, ${ratingFor(s.up)})`).join('; '), `All ${SENSV.length - 1} rows give the same ${rating}; expensing development raises the value (the capitalisation does not flatter the target)`],
        ['6. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% EPS growth a year in FY26-29E. But ROE is only ~${n1(roeFwd)}% (FY28E), close to our ${n1(V.ke)}% cost of equity, partly because ₹1,250 cr+ of cash earns 4.4%. A Gordon-growth P/E then barely moves with growth: ${n1(justified(5))}x at 5%, ${n1(justified(8))}x at 8%, ${n1(justified(10))}x at 10%`, `${peMult}x needs returns well above today's: the margin recovery we model, and more`],
        ['7. The street and the price', `The street's ${streetMult}x FY28E on our EPS gives ₹${n0(streetAtOurs)}. At ₹${n0(price)} the stock trades at ${n1(price / eps[0])}x our FY27E, ${n1(price / eps[1])}x FY28E and ${n1(price / epsSep28)}x Sep-28E`, `Our ${peMult}x is ${n1(peMult / (price / epsSep28))}x the market's multiple`],
      ],
      derivationSource: `Screener.in (weekly prices, P/E and EV/EBITDA history, peers at the ${ASOF_TXT} close); company EPS before the FY26 exceptional item; broker notes; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) plus net treasury gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is its ${n1(HEV.med)}x median forward EV/EBITDA since Apr-2021 × ${kev.toFixed(3)} (the peers' five-year move, ${pc1(F5.ev)}); EBITDA flatters Intellect because ₹160-200 cr a year of development is capitalised and never passes through it. **The DCF gives ₹${n0(mv('dcf').value)}, about today's price** (Ke ${n1(V.ke)}%, terminal growth ${V.terminalGrowth}%): working capital takes 27% of every rupee of extra revenue and development capex runs at ~6% of revenue, so free cash flow is thin. The multiple-based target assumes the market keeps paying for Intellect's growth the way it has since 2021; the cash flows say that is generous unless margins or collections improve. Neither cross-check is blended into the target.`,
    }),
    factorTable,
    breakTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since Apr-2021: ${n1(HB.med)}x median; ${n1(chart.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x; FY26 before the exceptional)', x: chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: HBRK.med, text: `Median since Feb-2026: ${n1(HBRK.med)}x`, color: '#7a7a7a' }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (house points: every fifth week); FY23-26 actual EPS (FY26 before the exceptional), FY27E-28E GAM.' } },
    { exhibit: { type: 'table', title: `Multiple sensitivities on our Sep-28E EPS (₹${n1(epsSep28)})`, head: ['Case', 'Own median', 'Factor', 'Multiple', 'Value (₹)', 'vs CMP', 'Rating'], wide: [0], rows: SENSV.map((s, i) => { const c = [s.k + (s.eps ? ` (Sep-28E EPS ₹${n1(s.eps)})` : ''), `${n1(s.med)}x`, pc1(s.f), `${s.m}x`, n0(s.v), pc1(s.up), ratingFor(s.up)]; return i === 0 ? { hl: true, cells: c.map(x => `**${x}**`) } : c; }).concat([['EV/EBITDA, five years (cross-check)', `${n1(HEV.med)}x`, pc1(F5.ev), `${MULT.ev.base}x`, n0(mv('ev').value), pc1((mv('ev').value / price - 1) * 100), ratingFor((mv('ev').value / price - 1) * 100)], ['DCF (cross-check)', '–', '–', '–', n0(mv('dcf').value), pc1((mv('dcf').value / price - 1) * 100), ratingFor((mv('dcf').value / price - 1) * 100)], [`The street's ${streetMult}x on our FY28E EPS (not the rule)`, '–', '–', `${streetMult}x FY28E`, n0(streetAtOurs), pc1((streetAtOurs / price - 1) * 100), ratingFor((streetAtOurs / price - 1) * 100)]]), source: 'GAM Research (INTELLECT.mult.js); values rounded to Rs10' } },
    ...require('./INTELLECT.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./INTELLECT.part4b') };
