// DCM Shriram report, part 5: our forecasts vs the street, valuation (street, derivation, trough test, sensitivities,
// peer-multiple sum of the parts, scenarios, DCF).
const X = require('./DCMSHRIRAM.ctx2');
const { streetBlocks } = require('./valuation-blend');
const { n0, n1, pc1, pc2, F, V, SC, AS, D, C, HB, HP, HPR, FMH, MULT, PEM, SENS, FAC, MOVES, SETS, SET_EV, SET_PE, wFactor, troughRows, FWDFY, sEv, ebSep, epsSep, ndSep27, MAT, NCI, val, perTurn, SOTPP, sotpVal, sotpVal20, sotpBlend, exFy24, capexWin, capexMove, rating, ruleText, buyBelow, sellAbove, price, shortName, ASOF_TXT, evFY27, evFY28, peFY27, peFY28, mv, incentiveUplift, shortDate } = X;
const R = v => ({ BUY: 'BUY', HOLD: 'HOLD', SELL: 'SELL' }[X.ratingFor((v / price - 1) * 100)]);
const sensRow = (label, m, note) => [label, `${m}x`, `₹${n0(val(m))}`, R(val(m)), note];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EBITDA +9% / +12% / +9% to ~₹2,000 cr by FY29E; there is no current street estimate to compare with',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', '{{A.sales.11|num}}', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'], ['EBITDA', '{{A.ebitda.11|num}}', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', '{{A.ebitdaMargin.11|pct}}', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'], ['Net profit', '{{A.pat.11|num}}', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      ['EPS (₹; FY26 before one-offs ₹40.55)', '{{A.eps.11|n1}}', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}'], ['ROE', '{{A.roe.11|pct}}', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}'],
      ['Free cash flow', '{{A.fcf.11|num}}', '{{F.fcf.0|num}}', '{{F.fcf.1|num}}', '{{F.fcf.2|num}}'], ['Net cash (+) / debt (−), year-end', '−1,933', '{{F.treasury.0|num}}', '{{F.treasury.1|num}}', '{{F.treasury.2|num}}'],
    ], source: 'GAM Research; FY26 Screener (net debt incl. leases)' } },
    { p: `We could not find a sell-side estimate for DCM Shriram published in the 18 months to ${ASOF_TXT}; aggregators show the stock as not covered by enough analysts. Our FY27E reported EPS will differ from the ₹${n1(F.eps[0])} above by the Q1FY27 one-offs (~₹35 a share of tax credits and gains): we forecast without them. The biggest swing factor is the ECU (₹1,000/t ≈ ₹80 cr of EBITDA); the second is the sugar margin.` },
  ],
};

const DERIV = [
  ['1. Street method', 'No current broker note found (see gaps); the last dated note (Ventura, Aug-2023) used EV/EBITDA on the group. A sum of the parts is plausible for a conglomerate under a restructuring review, but there is no segment trading history', 'EV/EBITDA on the group, applied segment by segment; peer-multiple SOTP as a sensitivity'],
  ['2. Own forward EV/EBITDA since 1-Apr-2021', `${HB.n} weekly closes plus the 30-Sep close; by forward year ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}`, `Median ${n1(HB.med)}x (25th ${n1(HB.p25)}x, 75th ${n1(HB.p75)}x)`],
  ['3. Trough years (house rule)', `On EBITDA none: FY24 ₹991 cr = ${Math.round(troughRows.find(t => t.fy === 'FY24').ebRatio * 100)}% of FY22 (line at 50%). On EPS, FY24 ₹28.67 = ${Math.round(troughRows.find(t => t.fy === 'FY24').epsRatio * 100)}% of FY22's ₹68.45: out of the P/E median`, 'FY24 stays in the EV/EBITDA median (raises it: FY24-forward points median ' + n1(FWDFY.find(f => f.fy === 'FY24').med) + 'x)'],
  ['4. Sector move (§7c)', `Chemicals set at the 30-Sep close vs five-year medians: ${SETS.base.map(s => `${shortName(s)} ${pc1(MOVES[s].ev)}`).join(', ')}`, `Median ${pc1(SET_EV)}`],
  ['5. Derived multiple', `${n1(HB.med)}x × (1 ${SET_EV < 0 ? '−' : '+'} ${Math.abs(SET_EV).toFixed(1)}%) = ${n1(X.derived)}x`, `**${MULT.base}x** (nearest half-turn); bull ${MULT.bull}x, bear ${MULT.bear}x`],
  ['6. Where the stock trades', `${n1(sEv.at(-1)[1])}x forward EBITDA at the 30-Sep close; ${n1(evFY27)}x FY27E, ${n1(evFY28)}x FY28E`, `Own move ${pc1(X.fwdNowVsMed)} vs its median (not blended, §7c)`],
  ['7. Returns vs cost of capital', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs ~12.5% cost of equity`, 'No premium justified; no discount added either (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating} by a small margin; the result leans on FY24 staying in the median, and the DCF says the stock is fairly priced`,
  blocks: [
    ...streetBlocks('DCMSHRIRAM', {
      rating, noOurEps: true,
      streetIntro: `There is no current street to follow. The latest sell-side note we could date is Ventura's Buy (₹1,247, 31-Aug-2023, EV/EBITDA on FY26E, read from a search summary); aggregators list no estimates after it, and nothing dated after 30-Sep-2026 is used. We therefore value the group the way its own history can be measured: **one EV/EBITDA multiple on Sep-28E EBITDA** (½ FY28E + ½ FY29E: ₹${n0(ebSep)} cr), applied segment by segment so the parts are visible, less net debt at Sep-27E (₹${n0(ndSep27)} cr), plus the MAT credit at present value (₹${MAT.pv} cr) and less the DNV minority (₹${NCI} cr).`,
      street: D.street.brokers.map(s => [`${s.broker} (${shortDate(s.date)})`, `${s.rating} (not standing)`, s.tp, s.method || 'n.d.', s.multiple ? s.multiple.replace(/ \(.*\)/, '') : '–', s.on || '–', s.thesis || '–']),
      ourThesis: 'Group EV/EBITDA: own forward median × the chemicals set\'s de-rating',
      streetSource: 'Trendlyne research-report list; Ventura PDF via search summary (not read in full). None standing on 30-Sep-2026',
      derivation: DERIV, derivationTitle: `Our target multiple: ${MULT.base}x, and how we got there`, derivationSource: 'Screener.in prices, balance sheets and EV/EBITDA series; asof-peers.js; GAM FY27-28E',
    }),
    { h: 'Sensitivities: what moves the answer' },
    { exhibit: { type: 'table', title: 'Alternative multiples and what they would mean (base-case EBITDA and net debt)', head: ['Alternative', 'Multiple', 'Value / share', 'Rating', 'Why not the base'], wide: [4], rows: [
      sensRow('**Base: own median × chemicals-set move**', MULT.base, 'House rule'),
      sensRow(`Leave out forward year FY24 (median ${n1(exFy24.med)}x)`, SENS.exFy24, 'FY24 is not a trough under the rule (55% of peak); but its points (Apr-22 to Mar-23) priced a collapsing year at ~15x. **Flag: the BUY depends on keeping them**'),
      sensRow(`Chlor-alkali only (Gujarat Alkalies, Epigral, DCW: ${pc1(FAC.chlorOnly.ev)})`, SENS.chlorOnly, 'Same answer'),
      sensRow(`Add GHCL (${pc1(FAC.withGhcl.ev)})`, SENS.withGhcl, 'GHCL is soda ash; not in the published chemicals set'),
      sensRow(`EBITDA-weighted factor across our five businesses (${pc1(wFactor)})`, SENS.weighted, 'Sugar\'s re-rating (+47%) is mostly the cycle; mixes five sector factors'),
      sensRow('Every fifth weekly point (forwardSeries sampling)', SENS.every5, 'Same answer'),
      sensRow(`Window since Apr-2024 (after the capex wave): ${n1(capexWin.med)}x × peers' same-window move (${pc1(capexMove)})`, SENS.capexWin, 'Possible regime change (heavier asset base, lower returns): flagged, not used'),
      sensRow(`Own move instead of the sector (${pc1(X.fwdNowVsMed)})`, SENS.own, 'Not allowed (§7c)'),
      sensRow('No sector factor', SENS.noFactor, 'House rule applies the factor'),
      [`Peer-multiple sum of the parts (${SOTPP.map(p => `${p.name} ${p.mult}x`).join(', ')}; unallocated at the blended ${n1(sotpBlend)}x)`, '–', `₹${n0(sotpVal)}`, R(sotpVal), 'Peers\' current trailing EV/EBITDA, not derived; no segment history; sugar and building materials are expensive at 30-Sep'],
      ['Same sum of the parts less a 20% conglomerate discount', '–', `₹${n0(sotpVal20)}`, R(sotpVal20), 'What a market that keeps the discount would pay'],
      ['Gujarat incentive (~₹80 cr a year) valued at the multiple', `${MULT.base}x`, `+₹${n0(incentiveUplift)}`, '–', 'Sits in other income, outside the EBITDA the history is built on'],
    ], source: 'GAM Research; Screener.in; asof-peers.js' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(sEv.at(-1)[1])}x at 30-Sep vs a ${n1(HB.med)}x median since Apr-2021`, unit: 'EV ÷ next full-year EBITDA (x), weekly', x: sEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: sEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; GAM FY27-28E' },
      { type: 'hbar', title: `Chemicals peers trade ${pc1(SET_EV)} below their five-year EV/EBITDA medians (median)`, unit: 'Trailing EV/EBITDA at the 30-Sep-2026 close vs five-year median (%)', x: SETS.base.map(shortName), series: [{ name: 'vs median', values: SETS.base.map(s => MOVES[s].ev), fmt: 'pct' }], labels: 'all', source: 'Screener.in EV/EBITDA series; asof-peers.js' },
    ] },
    { exhibit: { type: 'table', title: 'Trough test (house rule): forward year vs the best of the previous three', head: ['Year', 'EBITDA (₹ cr)', '% of prior peak', 'Out?', 'EPS reported (₹)', '% of prior peak', 'Out?'], rows: troughRows.map(t => [t.fy, n0(t.eb), `${Math.round(t.ebRatio * 100)}%`, t.ebRatio < 0.5 ? 'Out' : 'In', n1(t.epsRep), `${Math.round(t.epsRatio * 100)}%`, t.epsRatio < 0.5 ? '**Out**' : 'In']), source: 'Screener.in; GAM FY27-28E. Line at 50% of the best of the three prior years' } },
    { p: `**P/E cross-check.** Median one-year-forward P/E since Apr-2021 on EPS before one-offs ${n1(HP.med)}x (reported ${n1(HPR.med)}x; house forwardMedian ${n1(FMH.median)}x with FY24 out). Multiplied by the chemicals set's P/E move (${pc1(SET_PE)}) that gives ${PEM.base}x on Sep-28E EPS of ₹${n1(epsSep)}: ₹${n0(mv('pe').value)}. It reads high because the history was earned at a 34-36% tax rate and our forecasts use 25.17%. **DCF**: ₹${n0(mv('dcf').value)} at 11.6% and 5% terminal growth, close to the share price: at today's returns the market is paying roughly what the cash flows are worth.` },
  ],
};

module.exports = { forecasts, valuation, sensRow, R };
