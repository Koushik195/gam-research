// NTPC Green report, part 5b: the rest of the valuation chapter: sensitivity rows (PLAYBOOK §7c: shown, never
// used for the target), scenarios, the DCF in detail and the peer table. Appended to part 5's valuation blocks.
const X = require('./NTPCGREEN.ctx');
const { F, V, n0, n1, n2, MULT, PEREP, peMv, SENS, STREETX, EVALT, k, half, ebSep, ndSep, NCI, CC, shares, sep, bld, PEERS, REN, shortName, price } = X;
const { peersAsOf } = require('./asof-peers');
const SELF = peersAsOf(['NTPCGREEN'], '2026-09-30')[0];
const r0 = v => n0(Math.round(v));
const g = V.sens.grid, w = V.sens.waccs;
const peRepMult = half(PEREP.med * (1 + peMv / 100)), pe5Mult = half(X.PEOWN.med * (1 + X.SENSMV.pe5 / 100)), noCcMult = half(EVALT.noCc.med * k);
const INF = 20000, infSh = INF / price, tpInf = (MULT.base * ebSep - (ndSep - INF) - NCI) / (shares + infSh);

const blocks = [
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'Multiple / change', 'Value / share (₹)'], wide: [0, 1], rows: [
    ...SENS.slice(1).map(s => [s.label, `${n1(s.med)}x × ${(1 + s.mvp / 100).toFixed(4)} → ${s.mult}x`, r0(s.tp)]),
    ...STREETX.map(s => [`Street multiple ${s.x}x on our Sep-28E EBITDA (${s.x === 14.5 ? 'HDFC Securities, FY29E' : 'ICICI Securities'})`, `${s.x}x`, r0(s.tp)]),
    ['EV and net debt without capital creditors', `${n1(EVALT.noCc.med)}x × ${k.toFixed(4)} → ${noCcMult}x; net debt ₹${n0(CC[2026])} cr lower`, r0((noCcMult * ebSep - (ndSep - CC[2026]) - NCI) / shares)],
    ['NTPC puts in ₹20,000 cr of equity at the 30-Sep price (the limit the government allowed)', `${n1(infSh)} cr new shares; net debt ₹20,000 cr lower; ${MULT.base}x`, r0(tpInf)],
    ['Own forward P/E since Jan-2025 × five-year outside-the-set P/E factor', `${n1(X.PEOWN.med)}x × ${(1 + X.SENSMV.pe5 / 100).toFixed(4)} → ${pe5Mult}x Sep-28E EPS ₹${n2(sep(F.eps))}`, r0(pe5Mult * sep(F.eps))],
    ['Own forward P/E on reported EPS (house forwardMedian) × same-window P/E move', `${n1(PEREP.med)}x × ${(1 + peMv / 100).toFixed(4)} → ${peRepMult}x Sep-28E EPS ₹${n2(sep(F.eps))}`, r0(peRepMult * sep(F.eps))],
    ['Growth uplift: none applied', 'PLAYBOOK §7c: no growth premium and no blend with the de-rating in the base', '–'],
  ], source: 'GAM Research. Per PLAYBOOK §7c, alternative windows, factors, reported-earnings medians and street views are shown, not used for the target. Each own window is paired with the ten Power names\' EV/EBITDA move over the same window.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +8 points a year, margin +0.5 point; ${MULT.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `${bld.map(b => n1(b.add / 1000)).join(' / ')} GW added (consolidated); ${bld.map(b => n0(b.mu)).join(' / ')} MU at ₹${bld.map(b => n2(b.rpk)).join(' / ')} per kWh; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −10 points a year, margin −1.5 points, capex unchanged (money stuck in CWIP); ${MULT.bear}x. Each ₹1,000 cr of Sep-28E EBITDA is ~₹${n0(1000 * MULT.base / shares)} a share at ${MULT.base}x; each turn of multiple ~₹${n1(ebSep / shares)}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt (Mar-27E, incl. capital creditors)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] },
  ], source: `GAM Research. Discount rate = WACC 8.5% (beta set to 0.333 so the engine's rate equals our WACC). Minorities (₹${n0(NCI)} cr) are not deducted by the engine. Tax in the DCF is the 22% book rate, though NGEL pays no current tax yet: a conservative choice. At ${n1(w[0])}% and 6% terminal growth the value is ₹${n0(g[0][4])}.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { callout: `**Why the DCF is negative, and why we still show it:** a solar plant bought at ~9 years of its revenue and earning ~88% EBITDA margins for 25 years returns ~8-9% before tax on its capital at today's auction tariffs (₹2.5-2.7/kWh) and NGEL's 22-23% CUF; that is about the cost of capital, so growth adds little or no value, and the fleet already built must carry ₹${n0(-F.treasury[0])} cr of net debt by Mar-27E. The engine also fades capex in a straight line while growth slows, which is harsh on a developer. The point is the direction, not the figure: the market price assumes NGEL earns well above past auction returns on its next 50 GW, or a cost of capital nearer NTPC's own (~7.5-8%), or that NTPC's backing is worth paying for in itself.` },
  { exhibit: { type: 'table', title: 'Power and renewable peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...(SELF ? [['**NTPC Green**', n0(SELF.mcapCr), n0(SELF.revenue), n1(SELF.ebitdaMargin) + '%', n1(SELF.pe), n1(SELF.evEbitda), n1(SELF.roe) + '%']] : []),
    ...[...PEERS, ...peersAsOf(REN, '2026-09-30')].map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), n1(p.evEbitda), n1(p.roe) + '%']),
  ], source: 'Screener.in (trailing, as reported), NSE close 30-Sep-2026. Adani Green and ACME Solar are the listed renewable pure-plays (sensitivity only).' } },
];

module.exports = { blocks };
