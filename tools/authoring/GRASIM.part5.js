// Grasim report, part 5: the street and the valuation (SOTP on Sep-28E; DCF-based SOTP and consolidated look-through P/E
// as cross-checks; holding-company discount sensitivity; scenarios; peers).
const X = require('./GRASIM.ctx');
const { D, F, V, VAL, n0, n1, pc, pc1, price, SP, MULT, rating, ST, medTp, ASOF_TXT, shares, LISTED, listedMv, ebSep, opsEv, nbVal, ndSep27, dcfSotp, PEOWN, PEX, peVal, peNowLT, LT, impliedDisc, RH, RNOW, ratioMed, atDisc, atMult, sep } = X;
const dt = s => s.split('-').reverse().join('-');
const r10 = v => Math.round(v / 10) * 10;
const tgt = V.tp, HD = X.HD, DH = VAL.DH, DNOW = VAL.DNOW, dB = X.dB;
const vs = v => pc((v / tgt - 1) * 100);
const histDiscVal = r10(price * ratioMed / RNOW.ratio); // Grasim at its median market-value-to-stakes ratio

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: all positive, median target ₹${n0(medTp)}; everyone uses SOTP with a 25-40% discount`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); consensus mean ~₹${n0(D.street.consensus.mean)} (${dt(D.street.consensus.date)}). ${D.street.holdcoHistory} ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: sum of the parts gives {{dcf.tp|inr}}; the answer turns on the holding-company discount`,
  blocks: [
    { h: 'How the street values Grasim' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiples', 'On', 'Thesis'], wide: [5, 7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP**', `**${HD.base}% holdco discount on look-through value; fibre/chem ${MULT.base}x; paints ${VAL.OPUS_X.base}x sales; B2B ${VAL.PIVOT_X.base}x sales**`, '**Sep-28E**', 'Stakes at market, Grasim\'s own holdco discount on the total; fibre cycle at a de-rated multiple; paints on the street\'s revenue multiple'] },
    ], source: D.street.src } },
    { h: 'Our sum of the parts' },
    { p: `Each part follows a house rule. (1) **Listed stakes** at the ${ASOF_TXT} NSE close, net of their book value, which our model already counts in net cash (investments at book); for ABCL the book includes the ₹2,880 cr paid in Jun-2026. (2) **Fibre, chemicals, textiles and insulators** on EV/EBITDA: Grasim's own price cannot isolate them (its listed stakes alone are worth ~${n0(listedMv / X.mcap * 100)}% of its market value), so the multiple comes from the listed chlor-alkali and fibre set, as RELIANCE's segments do: the median of the peers' one-year-forward EV/EBITDA medians (Apr-2021 to Mar-2025, trough years left out) × the set's move against its five-year medians at ${ASOF_TXT}. (3) **Birla Opus and Birla Pivot** have no earnings: we use the street's revenue multiples (SWIGGY/ETERNAL precedent) and deduct the present value of losses until break-even (§7c). (4) **Net debt** at Sep-27E (half Mar-27E, half Mar-28E), less half of the FY28E dividends from UltraTech and Hindalco, which their prices already carry. (5) **One holding-company discount** on the whole look-through value, derived from Grasim's own history (PLAYBOOK §4, as GODREJIND): Grasim is a holding company, not an operating company with a few stakes, so the §7c per-stake 20% does not apply, and every broker uses more.` },
    { h: `The holding-company discount: ${HD.base}%, from Grasim's own history` },
    { p: `At each quarter-end since Jun-2021 we compare Grasim's market value with its look-through value on the conventions of our SOTP: listed stakes at that day's close (UltraTech, ABCL with its share count at the time, Hindalco, Vodafone Idea, ABFRL and, from Jun-2025, ABLBL); fibre and chemicals (plus textiles and insulators from FY26) at ${MULT.base}x the last reported year's segment EBITDA; Birla Opus at invested cost before its revenue was reported (straight line to the ~₹10,000 cr plan by Mar-2025; Pivot nil), then at our revenue multiples (FY25 combined revenue at the FY26 blended 1.75x from Jun-2025; FY26 split at ${VAL.OPUS_X.base}x / ${VAL.PIVOT_X.base}x from Jun-2026); less standalone net debt (company year-end figures, straight line between). On ${ASOF_TXT} the same calculation (net debt after the Aug-2026 UltraTech dividend) gives ${n1(DNOW.disc)}%.` },
    { exhibit: { type: 'table', title: 'Grasim\'s discount to look-through value (₹ crore)', head: ['Quarter-end', 'Price (₹)', 'Market value', 'Listed stakes', 'Fibre + chem at ' + MULT.base + 'x', 'Paints + B2B', 'Net debt', 'Look-through', 'Discount'], rows: [
      ...DH.map(r => [dt(r.d), n0(r.gp), n0(r.mc), n0(r.listed), n0(r.ops), n0(r.nb), n0(r.nd), n0(r.ltv), n1(r.disc) + '%']),
      { hl: true, cells: [`**${dt(X.ASOF)}**`, n0(DNOW.gp), n0(DNOW.mc), n0(DNOW.listed), n0(DNOW.ops), n0(DNOW.nb), n0(DNOW.nd), n0(DNOW.ltv), `**${n1(DNOW.disc)}%**`] },
      { hl: true, cells: [`**Median, ${DH.length} quarter-ends**`, '', '', '', '', '', '', '', `**${n1(VAL.DMED)}%**`] },
      { hl: true, cells: [`**Median since Mar-2024 (${VAL.DRECENT.length} quarter-ends)**`, '', '', '', '', '', '', '', `**${n1(VAL.DMED_R)}%**`] },
    ], source: 'Screener.in prices; AR FY22, FY24, FY26 (share counts, segment EBITDA, net debt / EBITDA); Q1FY27 deck; GAM. Opus cost path is our approximation (cumulative spend not disclosed).' } },
    { p: `**Judging the median against today.** The discount ranged from ${n1(Math.min(...DH.map(r => r.disc)))}% to ${n1(Math.max(...DH.map(r => r.disc)))}% (median ${n1(VAL.DMED)}%). Until Dec-2023 it swung widely (27.6-41.9%) with UltraTech's and ABCL's prices and the paints capex; since Mar-2024 (rights issue completed, Birla Opus launched, UltraTech's dividend rising) it has held between ${n1(Math.min(...VAL.DRECENT.map(r => r.disc)))}% and ${n1(Math.max(...VAL.DRECENT.map(r => r.disc)))}% (median ${n1(VAL.DMED_R)}%), and it was ${n1(DNOW.disc)}% on ${ASOF_TXT}. As GODREJIND does, our **base uses the recent regime's median, ${HD.base}%**; the **bull keeps the ${ASOF_TXT} level, ${HD.bull}%** (the market is right that paints and the dividend have narrowed it); the **bear returns to the five-year median, ${HD.bear}%**. We do not go lower: nothing has changed how cash reaches Grasim's shareholders (₹10 a share), and Grasim keeps funding the group (ABCL, renewables). The three are close because the discount has been stable; the larger swing is in what one counts as look-through value (brokers apply 35-41% to the stakes alone).` },
    { exhibit: { type: 'table', title: 'Consistency check: derived vs assumed discount', head: ['Case', 'Derived from history', 'In assumptions.json', 'Match'], rows: X.consistency.map(r => [r.k, r.derived + '%', r.assumed + '%', r.ok ? 'Yes' : '**No**']).concat([[ 'Base equity', `Look-through ₹${n0(X.LTV)} cr × (1 − ${HD.base}%)`, `₹${n0(X.SOTP.equity)} cr`, Math.abs(X.LTV * (1 - dB) - X.SOTP.equity) < 0.002 * X.SOTP.equity ? 'Yes' : '**No**' ]]), source: 'GRASIM.val.js derives and writes the discount; GRASIM.ctx.js checks it on every build.' } },
    { exhibit: { type: 'table', title: 'Deriving the fibre and chemicals multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Company', 'Forward EV/EBITDA median', '25th pct', 'Trough years left out', 'EV/EBITDA 30-Sep', 'Five-year median', 'Move'], rows: [
      ...VAL.rows.map(r => [r.name + (r.excluded ? ' (excluded)' : ''), r.med ? n1(r.med) + 'x' : '–', r.p25 ? n1(r.p25) + 'x' : '–', r.troughs.join(', ') || 'none', n1(r.ev) + 'x', n1(r.ev5) + 'x', pc1(r.evMove)]),
      { hl: true, cells: ['**Set (excl. Chemplast)**', `**${n1(VAL.LEVEL)}x**`, `**${n1(VAL.P25)}x**`, '', '', '', `**${pc1(VAL.MOVE)}**`] },
      { hl: true, cells: ['**Multiple (nearest half-turn)**', `**${n1(VAL.LEVEL)}x × ${(1 + VAL.MOVE / 100).toFixed(3)} = ${MULT.base}x**`, '', '', '', `Bull ${MULT.bull}x (no move); bear ${MULT.bear}x (25th pct, moved)`, ''] },
    ], source: `Screener.in prices and accounts; GAM. ${VAL.EXCL.CHEMPLASTS} Street: MOSL and Choice 7x FY28E; ICICI Sec 8x.` } },
    { exhibit: { type: 'table', title: 'From the parts to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map((p, i) => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /^Net cash/.test(p.name) ? `₹${n0(p.metric)} cr (incl. stakes at book)` : (VAL.LISTED.find(s => p.name.startsWith(s.name))?.name ? `₹${n0(VAL.LISTED.find(s => p.name.startsWith(s.name)).mv)} cr × 0.8 − book` : X.AS.valuation.parts[i].metricLabel.replace(/Rs/g, '₹')), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Shares ${n1(shares)} cr (68.06 cr issued; 0.1% difference from the engine's profit ÷ EPS count). Standalone net debt at Sep-27E excluding the stakes: ~₹${n0(ndSep27)} cr. Aditya Birla Renewables (₹1,253 cr), JVs and liquid funds stay at book inside net cash.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Value / share (₹)', 'vs target'], wide: [2], rows: [
      ['**Sum of the parts**', '**Target**', 'As above', '**{{dcf.tp|num}}**', '–'],
      ['DCF-based SOTP', 'Cross-check', `Engine DCF of the standalone businesses (FCFF FY28-37E, {{dcf.ke|n1}}%, g ${X.AS.dcf.terminalGrowth}%) + net cash + listed stakes at market, less the same ${HD.base}% discount`, n0(r10(dcfSotp)), vs(dcfSotp)],
      ['Look-through P/E', 'Cross-check', `Own forward P/E on consolidated EPS, median ${n1(PEOWN.med)}x (Apr-2021 to Mar-2025; ${PEOWN.troughs.join(', ')} left out as trough) → ${PEX}x × Sep-28E look-through EPS ₹${n0(LT.eps)} (the market's own discount is inside the P/E)`, n0(r10(peVal)), vs(peVal)],
      ['Engine DCF alone', 'Not used', 'Standalone businesses + stakes at book value (UltraTech at its ₹2,636 cr cost)', '{{dcf.intrinsicTp|num}}', 'Shows why a holding company needs a SOTP'],
      ['Street median target', 'Reference', `${ST.length} brokers`, n0(medTp), vs(medTp)],
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** Valuing the standalone businesses by DCF instead of multiples changes little (₹${n0(r10(dcfSotp))}): the stakes dominate. The look-through P/E (Grasim's share of UltraTech and ABCL profit on our published models plus standalone profit before the UltraTech dividend) gives ₹${n0(r10(peVal))}; the stock trades at ${n1(peNowLT)}x that Sep-28E EPS. The DCF route sits below the target because the engine's DCF credits paints with far less than 3x sales; the P/E route lands close. The real swing is the definition of the discount: ours (${HD.base}% of everything) is lower than the street's 25-40%, but the street applies its discount to the stakes only and values paints and the rest in full.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No holding-company discount', 'Look-through value in full', n0(X.atHold(0))],
      ['House per-stake rule for operating companies (§7c): stakes less 20%, no holdco discount', 'Stakes × 0.8; rest in full', n0(atDisc(0.2))],
      ['Choice: 25% on the stakes', 'Stakes × 0.75; rest in full', n0(atDisc(0.25))],
      ['MOSL: 35% on the stakes', 'Stakes × 0.65; rest in full', n0(atDisc(0.35))],
      ['ICICI Sec: 40% on the stakes', 'Stakes × 0.60; rest in full', n0(atDisc(0.4))],
      [`Discount at the ${ASOF_TXT} level (${n1(DNOW.disc)}%)`, 'Our bull discount', n0(X.atHold(DNOW.disc / 100))],
      [`Five-year median (${n1(VAL.DMED)}%)`, 'Our bear discount', n0(X.atHold(VAL.DMED / 100))],
      [`Own history: market value at its median ${n1(ratioMed)}% of the UltraTech + ABCL stakes (now ${n1(RNOW.ratio)}%)`, 'Quarter-ends Jun-2021 to Jun-2026', n0(histDiscVal)],
      [`Paints at 1x sales (~the capital put in) instead of ${VAL.OPUS_X.base}x`, `−₹${n0((VAL.OPUS_X.base - 1) * VAL.sepPaints)} cr before the discount`, n0(X.atDelta(-(VAL.OPUS_X.base - 1) * VAL.sepPaints))],
      [`Fibre/chemicals at ${MULT.bull}x (no sector move)`, `${MULT.base}x → ${MULT.bull}x`, n0(atMult(MULT.bull))],
      [`Chlor-alkali names only (${VAL.CHLOR.map(s => VAL.NAMES[s]).join(', ')}): move ${pc1(VAL.MOVE_CHLOR)}`, `→ ${X.half(VAL.LEVEL * (1 + VAL.MOVE_CHLOR / 100))}x`, n0(atMult(X.half(VAL.LEVEL * (1 + VAL.MOVE_CHLOR / 100))))],
      [`P/E-based sector move (${pc1(VAL.MOVE_PE)}) applied to EV/EBITDA`, `→ ${X.half(VAL.LEVEL * (1 + VAL.MOVE_PE / 100))}x`, n0(atMult(X.half(VAL.LEVEL * (1 + VAL.MOVE_PE / 100))))],
      ['UltraTech at GAM\'s own target (₹11,140) instead of its price', `+₹${n0((11140 - LISTED[0].px) * LISTED[0].shares)} cr before the discount`, n0(X.atDelta((11140 - LISTED[0].px) * LISTED[0].shares))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative discounts and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x; discount ${HD.bull}%.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Fibre ${X.AS.segments[0].marginPct.join(' / ')}% and chemicals ${X.AS.segments[1].marginPct.join(' / ')}% margins; new businesses break even in FY29E; ${MULT.base}x; stakes at market; ${HD.base}% holding-company discount.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x; discount ${HD.bear}%.`],
    ], source: `GAM Research. Stakes are at the 30-Sep-2026 price in every scenario: a 10% move in UltraTech moves our value by ~₹${n0(LISTED[0].mv * 0.1 * (1 - dB) / shares)} a share.` } },
    { h: 'The DCF behind the cross-check' },
    { exhibit: { type: 'table', title: 'DCF of the standalone businesses', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value (standalone businesses)', '{{dcf.ev|num}}'],
      ['Add: net cash incl. investments at book (Mar-27E)', '{{dcf.netCash|num}}'], ['Equity value (stakes at book)', '{{dcf.equity|num}}'], ['Value per share (stakes at book)', '{{dcf.perShare|num}}'],
      ['Add: listed stakes at market, net of book (₹ cr)', n0(X.listedNet)], [`Less: holding-company discount (${HD.base}%) on the total`, '×' + (1 - dB).toFixed(2)], { hl: true, cells: ['**DCF-based SOTP per share (12-month)**', `**${n0(r10(dcfSotp))}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate 12.5% (beta 1.0).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity, stakes at book (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research. Add ~₹' + n0(X.listedNet / shares) + ' a share for the stakes at market, then apply the ' + HD.base + '% discount.' } },
    { exhibit: { type: 'table', title: 'Chlor-alkali, fibre and paint peers (context)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: VAL.PEERS.concat(X.PAINT).map(p => [p.symbol === 'GRASIM' ? '**Grasim (standalone)**' : (VAL.NAMES[p.symbol] || { ASIANPAINT: 'Asian Paints', BERGEPAINT: 'Berger Paints', KANSAINER: 'Kansai Nerolac', INDIGOPNTS: 'Indigo Paints' }[p.symbol] || p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Grasim's standalone multiples are not meaningful (its value is in the stakes). Paint makers trade at ~${X.PAINTEVS} EV/sales on trailing numbers.` } },
  ],
};

module.exports = { street, valuation };
