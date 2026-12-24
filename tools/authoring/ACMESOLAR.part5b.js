// ACME Solar report, part 5b: the rest of the valuation chapter: sensitivity rows (PLAYBOOK §7c: shown, never used for
// the target), scenarios, the DCF in detail and the peer table. Appended to part 5's valuation blocks.
const X = require('./ACMESOLAR.ctx');
const { F, V, n0, n1, n2, MULT, PEREP, PEOWN, peMv, SENSMV, SENS, STREETX, half, ebSep, ndSep, shares, sep, bld, PEERS, REN, shortName, price, QIPNET, ASOF } = X;
const { peersAsOf } = require('./asof-peers');
const SELF = peersAsOf(['ACMESOLAR'], ASOF)[0];
const r0 = v => n0(Math.round(v));
const g = V.sens.grid, w = V.sens.waccs, gs = V.sens.gs;
const peRepMult = half(PEREP.med * (1 + peMv / 100)), pe5Mult = half(PEOWN.med * (1 + SENSMV.pe5 / 100));
const EQ = 3000, eqSh = EQ / price, tpEq = (MULT.base * ebSep - (ndSep - EQ) + QIPNET) / (shares + eqSh);
const bessSep = (bld[1].bEb + bld[2].bEb) / 2, tpSplit = (MULT.base * (ebSep - bessSep) + 6 * bessSep - ndSep + QIPNET) / shares;
const STX = { 9: 'HDFC Securities FY28E; ICICI Securities locked-in', 10.5: 'Antique FY28E', 11: 'Motilal Oswal core FY28E', 11.7: 'HSBC core FY28E' };
const dcfQip = QIPNET / shares;

const blocks = [
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'Multiple / change', 'Value / share (₹)'], wide: [0, 1], rows: [
    ...SENS.slice(1).map(s => [s.label, `${n2(s.med)}x × ${(1 + s.mvp / 100).toFixed(4)} → ${s.mult}x`, r0(s.tp)]),
    ...STREETX.map(s => [`Street multiple ${s.x}x on our Sep-28E EBITDA (${STX[s.x]})`, `${s.x}x`, r0(s.tp)]),
    ['Battery EBITDA at 6x (Motilal Oswal\'s merchant multiple), contracted EBITDA at our multiple', `₹${n0(bessSep)} cr of Sep-28E BESS EBITDA at 6x, the rest at ${MULT.base}x`, r0(tpSplit)],
    [`Another ₹${n0(EQ)} cr of equity at the 30-Sep price`, `${n1(eqSh)} cr new shares; net debt ₹${n0(EQ)} cr lower; ${MULT.base}x`, r0(tpEq)],
    ['Own forward P/E since Jan-2025 × five-year outside-the-set P/E factor', `${n1(PEOWN.med)}x × ${(1 + SENSMV.pe5 / 100).toFixed(4)} → ${pe5Mult}x Sep-28E EPS ₹${n2(sep(F.eps))}`, r0(pe5Mult * sep(F.eps))],
    ['Own forward P/E on reported EPS (house forwardMedian; one-offs left in) × same-window P/E move', `${n1(PEREP.med)}x × ${(1 + peMv / 100).toFixed(4)} → ${peRepMult}x Sep-28E EPS ₹${n2(sep(F.eps))}`, r0(peRepMult * sep(F.eps))],
    ['Growth uplift or own de-rating blend: none applied', 'PLAYBOOK §7c: shown as sensitivities only, never in the base', '–'],
  ], source: 'GAM Research. Per PLAYBOOK §7c, alternative windows, datings, factors, reported-earnings medians and street views are shown, not used for the target. Each own window is paired with the ten Power names\' EV/EBITDA move over the same window.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +8 points a year, margin +0.5 point; ${MULT.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `${bld.map(b => n0(b.addMw)).join(' / ')} MW added; BESS ${bld.map(b => n0(b.mwh)).join(' / ')} MWh earning ₹${bld.map(b => n0(b.bRev)).join(' / ')} cr; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −10 points a year, margin −1.5 points, capex unchanged (money stuck in CWIP); ${MULT.bear}x. Each ₹1,000 cr of Sep-28E EBITDA is ~₹${n0(1000 * MULT.base / shares)} a share at ${MULT.base}x; each turn of multiple ~₹${n0(ebSep / shares)}.`],
  ], source: 'GAM Research. The bull case needs both more EBITDA and the 75th-percentile multiple to reach the price.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of explicit free cash flow (FY28-39E)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt (Mar-27E, incl. capital creditors; before the QIP cash)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] },
  ], source: `GAM Research. Discount rate 9.5% (risk-free 6.5% + beta 0.5 × 6% premium, set so the engine's rate equals our WACC for a 70% debt-funded developer); tax 26%. The engine starts from the Mar-26 balance sheet, so the ₹${n0(QIPNET)} cr of QIP cash (₹${n0(dcfQip)} a share) is left out of the DCF; we do not add it by hand.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { callout: `**Why we do not lean on the DCF:** the explicit years are negative (capex of ₹13,000-17,000 cr a year runs ahead of cash flow), so ${Math.round(V.tvShare)}% of the enterprise value is the terminal value, and the answer swings from ₹${n0(g[g.length - 1][0])} (${n1(w[w.length - 1])}% WACC, ${n1(gs[0])}% growth) to ₹${n0(g[0][gs.length - 1])} (${n1(w[0])}%, ${n1(gs[gs.length - 1])}%). It says ACME is worth more than our target only if it can keep growing at 5% a year for ever while earning ~12-14% EBITDA on new capex; that is a view on the next 20 years of auctions, not on the assets it owns.` },
  { exhibit: { type: 'table', title: 'Power and renewable peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...(SELF ? [['**ACME Solar**', n0(SELF.mcapCr), n0(SELF.revenue), n1(SELF.ebitdaMargin) + '%', n1(SELF.pe), n1(SELF.evEbitda), n1(SELF.roe) + '%']] : []),
    ...[...PEERS, ...peersAsOf(REN, ASOF)].map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), n1(p.evEbitda), n1(p.roe) + '%']),
  ], source: 'Screener.in (trailing, as reported), NSE close 30-Sep-2026. NTPC Green and Adani Green are the listed renewable pure-plays (sensitivity only).' } },
];

module.exports = { blocks };
