// Power Finance Corporation report, part 6c: valuation (street table, sum of the parts, multiple derivation, sector
// factor, sensitivities incl. the government-financier set and the post-break window, cross-checks, scenarios).
const X = require('./PFC.ctx');
const { D, V, S, SB, SOTP, MULT, MERGER, SENS, GRID, CROSS, factor, peerTable, n0, n1, n2, pc, pc1, x2, price, rating, ST, shortDate, plainMult, recMktPs, ASOF_TXT } = X;
const cm = S.core.multiple, core = SB.parts[0], PT = peerTable;
const ps = (k, i) => n0(SOTP[k].parts[i].perShare);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: sum of the parts gives {{dcf.tp|inr}}, a ${rating}`,
  blocks: [
    { h: 'How the street values PFC' },
    { p: D.street.methodVerdict },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...D.street.brokers.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp != null ? n0(s.tp) : 'n.d.', s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP**', `Core PFC ${n2(cm.base)}x book ex-subsidiaries; REC at ₹${S.rec.price} less ${S.rec.discount}%; others at book`, 'Sep-28E', 'Good lender, cyclical peak, unfinished merger'] },
    ], source: 'Broker notes and press coverage as dated; n.d. = not disclosed in the sources we saw. JM Financial and Bernstein targets could not be dated and are left out.' } },
    { h: 'Our sum of the parts' },
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ crore; per share on 330.01 cr shares)', head: ['Part', 'Method', 'Metric', 'Multiple', 'Value', '₹ / share', 'Bull', 'Bear'], rows: [
      ...SB.parts.map((p, i) => [p.name, p.method, n0(p.metric), p.key === 'core' ? x2(p.mult) : p.key === 'rec' ? `${n0(p.mult * 100)}%` : '–', n0(p.value), n0(p.perShare), ps('bull', i), ps('bear', i)]),
      { hl: true, cells: ['**Value per share → 12-month target**', '', '', '', `**${n0(SB.equity)}**`, '**{{dcf.tp|inr}}**', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: `GAM Research. Core metric = Sep-28E standalone book (½ FY28E + ½ FY29E: ₹${n0(SB.book28)} cr) less ₹${n0(S.investCost)} cr cost of subsidiaries. Bull/bear use the scenario's book and the 75th/25th-percentile multiple; REC and others unchanged.` } },
    { h: 'Deriving the core multiple' },
    { exhibit: { type: 'table', title: 'Core PFC: one-year-forward P/B, Apr-2021 to 30-Sep-2026 (weekly)', head: ['Basis', 'Median', '25th pct', '75th pct', 'Range', 'Now'], rows: [
      ['**Ex-REC (used)**: (mcap − 80% of REC stake − subsidiaries) ÷ (book − subsidiaries\' cost)', x2(MULT.exRec.med), x2(MULT.exRec.p25), x2(MULT.exRec.p75), `${n2(MULT.exRec.min)}-${n2(MULT.exRec.max)}x`, x2(MULT.now.exRec)],
      ['Ex-REC with REC at full market value', x2(MULT.exRecNoDisc.med), x2(MULT.exRecNoDisc.p25), x2(MULT.exRecNoDisc.p75), `${n2(MULT.exRecNoDisc.min)}-${n2(MULT.exRecNoDisc.max)}x`, x2(MULT.now.exRecNoDisc)],
      ['Plain: price ÷ standalone book (REC at cost inside)', x2(MULT.plain.med), x2(MULT.plain.p25), x2(MULT.plain.p75), `${n2(MULT.plain.min)}-${n2(MULT.plain.max)}x`, x2(MULT.now.plain)],
      ['Ex-REC, post-break window (since Apr-2023)', x2(MULT.exRecPost.med), x2(MULT.exRecPost.p25), x2(MULT.exRecPost.p75), `${n2(MULT.exRecPost.min)}-${n2(MULT.exRecPost.max)}x`, ''],
    ], source: 'Screener.in weekly prices (PFC, REC; bonus-adjusted) and NSE closes on 30-Sep-2026; standalone book FY22-26 actual, FY27-28E our forecasts; PFC.mult.js' } },
    { p: `**How we get the standalone history.** Screener's P/B for PFC is consolidated. We rebuild it from the standalone book: each week, PFC's market value less 80% of the market value of its 138.60 cr REC shares and the book value of the other subsidiaries, divided by the next fiscal year's standalone book less the cost of the subsidiaries (₹${n0(S.investCost)} cr at Mar-26). This is the multiple the market paid for core PFC on the same footing as our SOTP, so REC is not counted twice. **Rule as written:** median since Apr-2021 ${x2(MULT.exRec.med)} × (1 ${pc1(factor.ten.pb)}) = ${n2(MULT.exRec.med * (1 + factor.ten.pb / 100))}x → **${n2(cm.base)}x**; bull ${x2(MULT.exRec.p75)} → ${n2(cm.bull)}x; bear ${x2(MULT.exRec.p25)} → ${n2(cm.bear)}x. **Regime break (flagged):** core PFC traded at 0.25-0.47x in FY22-FY23, when stressed loans were 4-6% of the book and PSU stocks were out of favour, and between ${n2(MULT.exRecPost.min)}x and ${n2(MULT.exRecPost.max)}x (median ${n2(MULT.exRecPost.med)}x) since Apr-2023, after the clean-up and the PSU rally. Per our 1-Dec rule we publish on the full window and show the post-break window (${x2(MULT.exRecPost.med)} × ten lenders' same-window move ${pc1(factor.tenPost.pb)} = ${n2(SENS[1].mult)}x, ₹${n0(SENS[1].v)}) as a sensitivity. No exceptional-item adjustment: write-backs and FX losses move book by under 2%, which does not move a P/B median.` },
    ...require('./PFC.part6d').factorBlocks,
    { h: 'Cross-checks' },
    { pair: [
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share', x: ['SOTP (target)', ...CROSS.map(c => c.name), 'Share price 30-Sep'], series: [{ name: 'Value', values: [Math.round(SB.perShare), ...CROSS.map(c => Math.round(c.value)), price], fmt: 'inr' }], labels: 'all', highlight: 'SOTP (target)', source: 'GAM Research' },
      { type: 'table', title: 'Cross-checks (not blended)', head: ['Method', 'Basis', 'Multiple', '₹ / share', 'vs target'], rows: CROSS.map(c => [c.name, c.basis, c.mult, n0(c.value), pc(c.vsTarget)]), source: `GAM Research; engine justified P/B and residual income at Ke ${n1(V.ke)}%, long-run ROE 15%, g 8%` },
    ] },
    { callout: `**What the cross-checks say.** On fundamentals PFC looks cheap: a 15% long-run ROE at a ${n1(V.ke)}% cost of equity justifies ${x2(X.mv('jpb').mult)} book (₹${n0(CROSS[0].value)}; ₹${n0(CROSS[1].value)} with REC at market), and residual income gives ₹${n0(CROSS[2].value)}. At ₹${n1(price)} the market prices a long-run ROE of only ~{{dcf.impliedRoe|pct0}}: it does not believe today's returns will last for a Government-directed lender to state utilities, and history agrees (core PFC traded at 0.25-0.47x forward book in FY22-FY23). The plain standalone P/B history gives ₹${n0(CROSS[3].value)} (${x2(plainMult)} on full book), close to our SOTP. We stay with the street's method and PFC's own history, and treat the intrinsic values as upside if the market's view of state-owned lenders keeps improving.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} REC at market less 20%.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Loans +{{F.aumGrowth.0|pct}} / +{{F.aumGrowth.1|pct}} / +{{F.aumGrowth.2|pct}}; spread ~2.65% (our basis); credit cost {{F.creditCost.0|n2}}-{{F.creditCost.2|n2}}%; core ${n2(cm.base)}x; REC ₹${n0(recMktPs)} a share.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} REC at market less 20%.`],
    ], source: 'GAM Research' } },
    { p: '**Engine note.** Our lender model covers standalone PFC only, and the lender engine values lenders on P/E, P/B, justified P/B or residual income, not on a sum of the parts. The SOTP value per share is therefore carried into the engine and the Excel model as an implied multiple of standalone Sep-28E book ({{dcf.blend.methods.0.mult|n2}}x base). In the Excel file the target moves with standalone book; the REC stake and the other subsidiaries are fixed inputs from this chapter.' },
  ],
};

module.exports = { valuation };
