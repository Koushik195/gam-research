// Dalmia Bharat report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E and
// minorities, plus listed stakes at market less 20%; P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA
// median since Apr-2021 × the cement move vs five-year medians (§4, §7c; set fixed in ULTRACEMCO.ctx.js).
const X = require('./DALBHARAT.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, OWN_POST, OWN_12M, evByFy, evTroughFy, sectorMv, k, evMove, peMove, PEERS, USED, USED_PE, SENSMV, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, half, nd27, NCI, BIG, atMult, EXCL, STAKES, JAL_ND } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (EXCL.includes(s) ? ' (excluded)' : USED.includes(s) ? (USED_PE.includes(s) ? '' : ' (not in P/E move)') : '');
const withMv = m => `${pc1(m)} → ${half(OWN.med * (1 + m / 100))}x`;
const ebA = f => X.A.ebitda[X.A.labels.indexOf(f)];
const TR = ['FY23', 'FY24', 'FY25', 'FY26'].map(f => { const y = +f.slice(2); const pk = Math.max(...[1, 2, 3].map(d => ebA('FY' + String(y - d).padStart(2, '0')))); return { f, eb: ebA(f), pk, r: ebA(f) / pk }; }).sort((a, b) => a.r - b.r)[0];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; seven of eight say Buy, on 11-12x FY28E EBITDA`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). The targets were set with the stock at ~₹1,800 (24-27 Jul-2026); it fell to ₹${n0(price)} by 30-Sep as Q2 cost worries grew and ICRA cut its demand forecast. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Dalmia Bharat' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt and minorities, plus listed stakes**', `**${MULT.base}x**`, '**Sep-28E**', 'Low-cost producer buying growth; returns low; the sector has de-rated and we apply that'] },
    ], source: D.street.src } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values cement on EV/EBITDA, so we measure that: EV (market value of 18.76 cr shares + Screener borrowings incl. leases − cash − investments incl. the listed stakes at fair value, at the latest published balance sheet, + minorities; from 29-May-2026 plus the ₹${n0(JAL_ND)} cr rise in net debt that paid for the central plants) divided by the next full year's consolidated EBITDA (realised for past years, our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close. ${evTroughFy.length ? `Trough years left out: ${evTroughFy.join(', ')}.` : `No year is a trough under the rule: Dalmia's weakest year against its own recent peak was ${TR.f} (EBITDA ₹${n0(TR.eb)} cr, ${Math.round(TR.r * 100)}% of the best of the previous three years, ₹${n0(TR.pk)} cr), far above the half-of-peak line.`} **Regime-break check (1-Dec decision):** the own median since Apr-2024 is ${n1(OWN_POST)}x and over the last 12 months ${n1(OWN_12M)}x, against ${n1(OWN.med)}x for the full window. The lower recent level reflects the stock's own de-rating (it is a symptom of the sector's move, not a structural break in Dalmia's earnings), so the full window stands; the shorter windows are shown below as sensitivity rows.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Cement peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. UltraTech and JK Cement are included. Excluded: Ambuja (${pc1(evMove.AMBUJACEM)}) and ACC (${pc1(evMove.ACC)}) for the Adani group restructuring, Orient (being merged into Ambuja), India Cements (UltraTech's subsidiary). Dalmia itself (${pc1(evMove.DALBHARAT)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', D.street.multiplesText, 'Higher than ours; shown, not applied'],
      ['6. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~12.5% cost of equity; ROCE 6-10% in FY21-26 (Screener)`, 'Below the cost of capital: shown, not applied'],
    ], source: 'Screener.in prices and balance sheets; Q1FY27 earnings release (Jun-26 net debt); GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close' } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt` : 'see note', p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E (Screener basis: borrowings incl. leases less cash and investments at book, incl. the listed stakes at Mar-26 fair value and the acquisition in FY27E capex). Stakes: ${STAKES.map(s => `${s.label} ${n1(s.shares)} cr shares × ₹${n1(s.px)} = ₹${n0(s.mv)} cr, less 20%, minus ₹${n0(s.book)} cr book`).join('; ')}. Minorities ₹${n0(NCI)} cr at Mar-26 book. Shares ${n1(X.shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr − minorities + stakes`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n0(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g ' + X.AS.dcf.terminalGrowth + '%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; Q1FY27 earnings release; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** Both sit above the target, and we say why rather than blend them. P/E: own forward P/E since Apr-2021 on EPS to owners (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as troughs' : 'no trough year'}) has a median of ${n1(PEOWN.med)}x (the house function gives ${n1(FM.median)}x), high because ~₹5,700 cr of restructuring intangibles and big treasury holdings depress EPS relative to EBITDA; × the cement P/E move (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. The DCF (₹${n0(mv('dcf').value)}) at an ${X.AS.dcf.fadeMarginTo}% long-run margin and a {{dcf.ke|n1}}% discount rate assumes the build-out ends and capex falls to 7% of revenue; on Dalmia's record (capex at or above operating cash flow for four years and a 110-130 MTPA ambition) that is generous. The EV/EBITDA method is the one the street uses and the cleanest for a company with large non-cash charges and treasury.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, n0(atMult(half(OWN.med)))],
      ['Dalmia\'s own move instead of the sector\'s (not house practice)', withMv(evMove.DALBHARAT), n0(atMult(half(OWN.med * (1 + evMove.DALBHARAT / 100))))],
      ['Set without UltraTech', withMv(SENSMV.exUltra), n0(atMult(half(OWN.med * (1 + SENSMV.exUltra / 100))))],
      ['Set incl. Ambuja and ACC', withMv(SENSMV.withAdani), n0(atMult(half(OWN.med * (1 + SENSMV.withAdani / 100))))],
      [`Large names only (${BIG.map(shortName).join(', ')})`, withMv(SENSMV.big), n0(atMult(half(OWN.med * (1 + SENSMV.big / 100))))],
      ['East and South competitors (UltraTech, Shree, Ramco, Nuvoco, Star)', withMv(SENSMV.eastSouth), n0(atMult(half(OWN.med * (1 + SENSMV.eastSouth / 100))))],
      ['P/E-based sector move applied to EV/EBITDA', withMv(SENSMV.pe), n0(atMult(half(OWN.med * (1 + SENSMV.pe / 100))))],
      ['Own window since Apr-2024 (regime-break check)', `${n1(OWN_POST)}x × ${k.toFixed(3)} → ${half(OWN_POST * k)}x`, n0(atMult(half(OWN_POST * k)))],
      ['Own window, last 12 months', `${n1(OWN_12M)}x × ${k.toFixed(3)} → ${half(OWN_12M * k)}x`, n0(atMult(half(OWN_12M * k)))],
      [`Street-like multiple: ${D.street.streetLike}x`, `${D.street.streetLike}x`, n0(atMult(D.street.streetLike))],
      ['Street-like EBITDA (FY28E ~₹4,200 cr, Emkay; FY29E +12%), our multiple', 'EBITDA ~₹4,450 cr Sep-28E', n0(atMult(MULT.base, (4197 + 4197 * 1.12) / 2))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per tonne ₹${X.bld.map(r => n0(r.ept)).join(' / ')} on ${X.bld.map(r => n1(r.vol)).join(' / ')} MT; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research. Listed stakes: bull at market, bear at market less 30%.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC (beta set so the engine\'s rate equals our WACC; see the Assumptions sheet).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Cement peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'DALBHARAT' ? '**Dalmia Bharat**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. JSW Cement (listed Aug-2025) has no five-year history. Dalmia at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers (EV incl. the Jun-26 net debt).` } },
  ],
};

module.exports = { street, valuation };
