// OFSS report, part 4: street view and valuation (street table, derivation with the per-peer factor table, cash and
// dividend checks, forward P/E history, cross-checks, sensitivities). Scenarios, DCF and peers in part4a; risks,
// glossary and notes in part4b.
const X = require('./OFSS.ctx2');
const { streetBlocks } = require('./valuation-blend');
const { V, F, n0, n1, pc1, ASOF_TXT, price, mv, eps, epsSep28, peMult, evMult, ebitdaSep28, F5A, F5R, FEV5, byFy, fwdAdj, fwdNow, F5, K5, K5EV, MULT, SENS, POSTB, PREB, shortName, justified, solveG, impliedG, rating, ST, CH, D, epsCagrFwd, epsCagr5, EPS26ADJ, netCash0, divYield, OI_BUILD } = X;
const fr = r => `${shortName(r.s)} ${pc1(r.move)}`, used = F5.rows.filter(r => X.SET.includes(r.s));
const gNeed = solveG(peMult), cashPs = netCash0 / F.shares, treSep = (OI_BUILD[1].tre + OI_BUILD[2].tre) / 2 * (1 - X.AS.taxRate[1] / 100) / F.shares;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: thin coverage, one readable note (Choice, Add, ₹11,750 at 28x FY28E)',
  blocks: [
    { p: `OFSS holds no earnings calls and few brokers cover it. The only note dated on or before ${ASOF_TXT} that we could read is Choice Institutional Equities' Q1FY27 update (24-Jul-2026): **Add, target ₹${n0(CH.tp)}, 28x FY28E EPS** of ₹${n1(CH.eps.FY28E)}, cut from Buy after the stock's run (CMP then ₹${n0(CH.cmp)}). Choice treats the US-bank licence as a one-off and expects growth and margins to normalise; it forecasts revenue of ₹${n0(CH.revenue.FY27E)} / ${n0(CH.revenue.FY28E)} / ${n0(CH.revenue.FY29E)} cr and EPS of ₹${n1(CH.eps.FY27E)} / ₹${n1(CH.eps.FY28E)} / ₹${n1(CH.eps.FY29E)}. ${D.street.consensusNote} The stock was ₹${n0(price)} on ${ASOF_TXT}, close to both targets: the street sees little upside, but values OFSS like a growth stock.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and GAM Research, to 30-Sep-2026' } },
  ],
};

const factorTable = { exhibit: { type: 'table', title: 'The IT sector factor, peer by peer (trailing multiples at the 30-Sep-2026 close vs each name\'s own five-year median)', head: ['Company', 'P/E now', 'Median since 30-Sep-21', 'Move', 'EV/EBITDA now', 'Median since 30-Sep-21', 'Move'], rows: [
  ...F5.rows.map(r => { const ex = r.s === 'OFSS' ? ' (subject; outside the set)' : r.s === 'TECHM' ? ' (excluded: trough-distorted)' : X.PROD.includes(r.s) ? ' (product peer; sensitivity only)' : '';
    return [shortName(r.s) + ex, n1(r.cur), n1(r.med), pc1(r.move), n1(r.curEv), n1(r.medEv), pc1(r.moveEv)]; }),
  { hl: true, cells: ['**Factor: median of the nine IT-services names**', '', '', `**${pc1(F5.pe)}**`, '', '', `**${pc1(F5.ev)}**`] },
  ['Indian product peers (Intellect, Newgen): median', '', '', pc1(F5.prodPe), '', '', pc1(F5.prodEv)],
], source: 'Screener.in P/E and EV/EBITDA history; current multiples from asof-peers at the NSE close on 30-Sep-2026; same method as tools/authoring/sector-factor.js (PLAYBOOK 7c). OFSS is outside the set, so all nine names count (outside-the-set rule).' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('OFSS', {
      rating,
      streetIntro: 'The only broker that discloses a method, Choice, values OFSS on **headline P/E** on FY28E EPS, with cash earning interest inside EPS and no separate cash add-on. That is also our default for thin coverage, so we use P/E on headline EPS, applied to the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E).',
      street: [
        [`Choice Institutional Equities (24-Jul-26)`, CH.rating, CH.tp, 'P/E', '28x', 'FY28E', 'Deal is one-off; growth and margins normalise; valuation leaves limited upside'],
        ...D.street.history.map(h => [`${h.broker} (${X.shortDate(h.date)})`, h.rating, h.tp, 'n.d.', '–', '–', 'Earlier call (superseded)']),
        ['S&P Global consensus (2 analysts, mid-2026)', '–', 10695, 'n.d.', '–', '–', 'Average target; second broker not identified'],
      ],
      ourThesis: 'A fine business at a growth-stock multiple; the sector de-rating applies, and FY27 is flattered by a one-off',
      streetSource: 'Choice Institutional Equities notes (Jan, Apr and Jul 2026); S&P Global consensus via stockanalysis.com. n.d. = not disclosed in what we could read.',
      derivationIntro: 'We start from OFSS\'s own one-year-forward P/E and adjust it only for how far the IT sector has de-rated (PLAYBOOK 7c): own median since Apr-2021 × (1 + the peers\' median move over the same window). OFSS\'s own move is a sensitivity, not blended in; no growth premium is added; growth, returns and the street are tests of the result.',
      derivation: [
        ['1. Which history (the regime check)', `OFSS's forward P/E (EPS before one-offs) had a median of ${n1(PREB.med)}x from Apr-2021 to Jan-2024, then re-rated within weeks in February 2024 and has a median of ${n1(POSTB.med)}x since (${POSTB.n} points; 25th-75th ${n1(POSTB.p25)}-${n1(POSTB.p75)}x). Under the 1-Dec decision a regime break is published on the rule (the full window from Apr-2021) and the post-break window is shown as a sensitivity: ${n1(POSTB.med)}x × ${K5.toFixed(3)} = ${SENS[2].m}x (₹${n0(SENS[2].v)}). EPS rose in every year of the window: no trough years`, 'Rule window from Apr-2021; post-break window as a sensitivity'],
        ['2. Its own history', `House forwardMedian since Apr-2021: ${n1(F5R.med)}x on reported EPS. The base strips interest on income-tax refunds (FY24-26), the FY26 Labour Codes charge and the FY27 deal net of severance: ${n1(F5A.med)}x (25th-75th percentile ${n1(F5A.p25)}-${n1(F5A.p75)}x; range ${n1(F5A.min)}-${n1(F5A.max)}x; ${F5A.n} points). By year: ${byFy.map(([k, m]) => `${k} ${n1(m)}x`).join(', ')}. ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${n1(F5A.med)}x`],
        ['3. Sector factor, same window', `There is no listed Indian banking-software peer set, so the outside-the-set rule applies the full IT-services median: ${used.map(fr).join(', ')}: median ${pc1(F5.pe)} (Tech Mahindra excluded as trough-distorted). For reference, the two Indian product names moved ${pc1(F5.prodPe)} (median), almost the same`, `${n1(F5A.med)}x × ${K5.toFixed(4)} = ${n1(F5A.med * K5)}x → **${peMult}x** (nearest half-turn)`],
        ['4. Cash', `Choice values headline EPS (interest on cash included) with no separate cash. Net cash is ₹${n0(netCash0)} cr (₹${n0(cashPs)} a share, ${n1(cashPs / price * 100)}% of the price) and earns ~₹${n1(treSep)} of Sep-28E EPS after tax`, 'Headline P/E, as the street; no separate cash add-on'],
        ['5. Dividends', `Record dates: ₹265 on 8-May-2025, ₹130 on 3-Nov-2025, ₹270 on 7-May-2026. The ${ASOF_TXT} price is ex all FY26 dividends and ~5 months into the payout cycle, about the average position of the weekly points in the window (prices are not dividend-adjusted); the target date (Sep-2027) sits at the same point`, `No adjustment; the ${n1(divYield)}% yield is outside the price-only rating rule`],
        ['6. Sensitivities (not the base)', SENS.slice(1).map(s => `${s.k}: ${s.how} = ${s.m}x (₹${n0(s.v)}, ${pc1(s.up)})`).join('; '), 'Every rule-based variant gives SELL; only the street multiple reaches the price'],
        ['7. Growth and returns (test)', `We forecast ~${n1(epsCagrFwd)}% a year EPS growth in FY26-29E from ₹${n1(EPS26ADJ)} before one-offs (FY21-26: ${n1(epsCagr5)}%). A Gordon-growth P/E at a ${n1(V.ke)}% cost of equity and ~${n1(X.roeFwd)}% ROE: ${n1(justified(5))}x for 5%, ${n1(justified(7))}x for 7%, ${n1(justified(9))}x for 9% long-run growth`, `${peMult}x needs ~${n1(gNeed)}% long-run rupee earnings growth; today's price needs ~${n1(impliedG)}%`],
      ],
      derivationSource: `Screener.in (P/E history, peers at the ${ASOF_TXT} close), OFSS EPS before one-offs (company.json), Choice (24-Jul-2026), GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: Math.round(F5R.med), label: `Median since Apr-2021 (reported EPS): ${n1(F5R.med)}x`, title: `One-year-forward P/E since Apr-2021 (reported EPS): our ${peMult}x vs history`, yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA at ${evMult}x Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr) plus net cash gives ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the P/E target: ${evMult}x is OFSS's ${n1(FEV5.med)}x median forward EV/EBITDA since Apr-2021 (EBITDA before one-offs) × (1 ${pc1(F5.ev)}). The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% ${mv('dcf').vsTarget < 0 ? 'below' : 'above'}, at an ${n1(V.ke)}% cost of equity with growth fading from ~7.6% to 6% over 15 years and a 5% terminal rate. Three methods, ₹${n0(Math.min(...X.BMV))}-${n0(Math.max(...X.BMV))}: none supports today's price. They are cross-checks, not blended into the target.`,
    }),
    factorTable,
    { exhibit: { type: 'line', title: `One-year-forward P/E since 2016 (EPS before one-offs): 11-17x in 2020-23, ~${Math.round(POSTB.med)}x since Feb-2024`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E (GAM, EPS before one-offs)', values: fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: F5A.med, text: `Median since Apr-2021: ${n1(F5A.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM EPS before tax-refund interest, the Labour Codes charge and the Q1FY27 deal; GAM estimates FY27-29E' } },
    { exhibit: { type: 'table', title: 'Multiple sensitivities on our Sep-28E EPS (₹' + n1(epsSep28) + ')', head: ['Case', 'Arithmetic', 'Multiple', 'Value (₹)', 'vs CMP'], wide: [0], rows: SENS.map((s, i) => (i === 0 ? { hl: true, cells: [`**${s.k}**`, s.how, `**${s.m}x**`, `**${n0(s.v)}**`, `**${pc1(s.up)}**`] } : [s.k, s.how, `${s.m}x`, n0(s.v), pc1(s.up)])).concat([['EV/EBITDA, five-year window (cross-check)', `${n1(FEV5.med)}x × ${K5EV.toFixed(3)}`, `${MULT.ev.base}x`, n0(mv('ev').value), pc1((mv('ev').value / price - 1) * 100)]]), source: 'GAM Research (OFSS.ctx2.js). The street row applies 28x to our FY28E EPS.' } },
    ...require('./OFSS.part4a').blocks,
  ],
};

module.exports = { street, valuation, ...require('./OFSS.part4b') };
