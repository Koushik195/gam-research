// Adani Green report, part 5b: the rest of the valuation chapter: sensitivity rows (PLAYBOOK §7c: shown, never
// used for the target), scenarios, the DCF in detail and the peer table. Appended to part 5's valuation blocks.
const X = require('./ADANIGREEN.ctx');
const { F, V, n0, n1, n2, MULT, PEOWN, PEOWNMULT, SENSMV, SENS, STREETX, nciAlt, TJV, tpAt, ebSep, ndSep, NCI, PERP26, shares, sep, bld, PEERS, shortName, mv } = X;
const { peersAsOf } = require('./asof-peers');
const SELF = peersAsOf(['ADANIGREEN'], '2026-09-30')[0];
const r0 = v => n0(Math.round(v));
const na = nciAlt(MULT.base), peOwnV = PEOWNMULT * sep(F.eps), g = V.sens.grid, w = V.sens.waccs;
const ebAt = (eb, x = MULT.base) => (x * eb - ndSep - NCI - PERP26) / shares;

const blocks = [
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'Multiple / change', 'Value / share (₹)'], wide: [0, 1], rows: [
    ...SENS.slice(1).map(s => [s.label, `${n1(s.med)}x × ${(1 + s.mvp / 100).toFixed(4)} → ${s.mult}x`, r0(s.tp)]),
    ...STREETX.map(s => [`Street multiple ${s.x}x Sep-28E (${s.x === 20 ? 'Jefferies' : 'JM Financial'})`, `${s.x}x`, r0(s.tp)]),
    ['Minorities at TotalEnergies\' share of capacity, not book', `${n1(TJV.share * 100)}% of equity value (₹${n0(na.claim)} cr vs ₹${n0(NCI)} cr book)`, r0(na.tp)],
    ['Reported EBITDA instead of EBITDA before one-offs', 'Same: exceptional, FX and derivative items sit below EBITDA', r0(tpAt(MULT.base))],
    ['Own forward P/E since Apr-2021 (EPS before one-offs) × five-year P/E move', `${n1(PEOWN.med)}x × ${(1 + SENSMV.pe5 / 100).toFixed(3)} → ${PEOWNMULT}x Sep-28E EPS ₹${n2(sep(F.eps))} (not meaningful: 43-263x)`, r0(peOwnV)],
    ['Management\'s path: ₹21,000 cr run-rate EBITDA in FY28E, ~₹26,000 cr in FY29E', `Sep-28E EBITDA ₹23,500 cr vs our ₹${n0(ebSep)} cr`, r0(ebAt(23500))],
    ['Growth uplift: none applied', 'PLAYBOOK §7c: no growth premium in the base; the street-multiple rows show what one would be worth', '–'],
  ], source: 'GAM Research. Per PLAYBOOK §7c, alternative windows, reported-earnings medians and street views are shown, not used for the target. Each window is paired with the ten peers\' EV/EBITDA move over the same window.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `${bld.map(b => n1(b.add / 1000)).join(' / ')} GW added; ${bld.map(b => n0(b.mu)).join(' / ')} MU at ₹${bld.map(b => n2(b.rpk)).join(' / ')} per kWh; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. Each ₹1,000 cr of Sep-28E EBITDA is ~₹${n0(1000 * MULT.base / shares)} a share at ${MULT.base}x; each turn of multiple ~₹${n0(ebSep / shares)}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt (Mar-27E)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Discount rate = WACC 10.0% (beta set to 0.583 so the engine's rate equals our WACC). Minorities (₹${n0(NCI)} cr) and perpetual securities (₹${PERP26} cr) are not deducted by the engine (≈₹${n0((NCI + PERP26) / shares)} a share). Tax in the DCF is the 30% tax-plus-minorities rate, above AGEL's cash tax: a conservative choice. At ${n1(w[0])}% the value is ₹${n0(g[0][2])}.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { callout: `**Why the DCF is so low, and why we still show it:** a plant bought at ~6.5 years of its revenue and earning ~90% EBITDA margins for 25-30 years returns ~13-14% before tax on its capital; after tax that is close to a 10% WACC, so growth adds little value at that cost of capital, and the fleet already built must carry ₹${n0(-F.treasury[0])} cr of net debt. The engine also fades capex in a straight line. The point is not the exact figure but the direction: at today's price the market is using a cost of capital nearer 8% or expects returns well above those of past auctions.` },
  { exhibit: { type: 'table', title: 'Power peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: [
    ...(SELF ? [['**Adani Green**', n0(SELF.mcapCr), n0(SELF.revenue), n1(SELF.ebitdaMargin) + '%', n1(SELF.pe), n1(SELF.evEbitda), n1(SELF.roe) + '%']] : []),
    ...[...PEERS, ...peersAsOf(X.REN, '2026-09-30')].map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', n1(p.pe), n1(p.evEbitda), n1(p.roe) + '%']),
  ], source: 'Screener.in (trailing, as reported), NSE close 30-Sep-2026. NTPC Green and ACME Solar are the listed renewable pure-plays (sensitivity only).' } },
];

module.exports = { blocks };
