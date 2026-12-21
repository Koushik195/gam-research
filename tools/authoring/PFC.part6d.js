// Power Finance Corporation report, part 6d: the sector factor (ten-lender set, per-peer), the government-financier
// set as a sensitivity, the sensitivity table and the multiple × holding-discount grid.
const X = require('./PFC.ctx');
const { S, SB, SENS, GRID, DISC_ROWS, factor, peerTable, n0, n1, n2, pc, pc1, x2, price } = X;
const PT = peerTable;
const { ratingFor } = require('../../src/ratings');
const row = p => [p.name, n2(p.pb), p.pbMed5 != null ? n2(p.pbMed5) : 'n.a.', pc1(p.pbVs5), n2(p.pbExact), pc1(p.pbExactVs5), p.pe != null ? n1(p.pe) : 'n.a.', pc1(p.peVs5)];
const needCore = f => (price * f * X.SH - SB.parts[1].value - SB.parts[2].value) / SB.core;
const head = ['Company', 'P/B 30-Sep', '5-yr median', 'vs median', 'P/B exact book', 'vs median (exact)', 'P/E', 'P/E vs median'];

const factorBlocks = [
  { h: 'The sector factor' },
  { exhibit: { type: 'table', title: 'Ten listed lenders: P/B and P/E against their own five-year medians (30-Sep-2026)', head, rows: [
    ...PT.TEN.map(s => row(PT.P[s])),
    { hl: true, cells: ['**Median move (the factor)**', '', '', `**${pc1(factor.ten.pb)}**`, '', pc1(factor.tenExact.pb), '', `**${pc1(factor.ten.pe)}**`] },
  ], source: 'Screener.in (P/B rounded to 0.1x; exact book = price ÷ Screener book value per share), scaled to NSE closes on 30-Sep-2026; medians since 30-Sep-2021; same set and logic as our HDB Financial report' } },
  { p: `PFC is outside the ten-lender set (none of them is a government financier), so the factor is the set's median P/B move: ${pc1(factor.ten.pb)} (${pc1(factor.tenExact.pb)} on exact book; both give ${n2(S.core.multiple.base)}x after rounding).` },
  { exhibit: { type: 'table', title: 'Sensitivity: the government financiers (not the base)', head, rows: [
    ...PT.GOV.map(s => row(PT.P[s])),
    { hl: true, cells: ['**Median, REC / IRFC / HUDCO**', '', '', `**${pc1(factor.gov.pb)}**`, '', pc1(factor.govExact.pb), '', `**${pc1(factor.gov.pe)}**`] },
    row(PT.P.PFC),
  ], source: 'Screener.in (consolidated), NSE closes 30-Sep-2026. PFC itself excluded from the median' } },
  { p: `The three other government financiers trade ${n1(Math.abs(factor.gov.pb))}% below their five-year median P/B (${n1(Math.abs(factor.govPost.pb))}% below their since-Apr-2023 medians), four times the ten-lender move: the 2023-24 PSU rally is unwinding. Applied to PFC's own median this gives ${n2(SENS[2].mult)}x and ₹${n0(SENS[2].v)} a share (${pc1((SENS[2].v / price - 1) * 100)} vs the 30-Sep price, a ${ratingFor((SENS[2].v / price - 1) * 100)} on our rule). We keep the ten-lender set as the base because the house rule uses it for any lender outside a set, and because the government set is not independent of PFC: REC is PFC's own subsidiary (a third of PFC's value), and all four rose and fell together with PSU stocks.` },
  { exhibit: { type: 'table', title: 'Sensitivity of the target to the core multiple (₹ per share)', head: ['Case', 'Core multiple', '₹ / share', 'vs CMP'], wide: [0], rows: SENS.map(r => ({ hl: !!r.base, cells: [r.flag ? `${r.name} ⚑` : r.name, x2(r.mult), n0(r.v), pc1((r.v / price - 1) * 100)] })), source: 'GAM Research. ⚑ = regime-break window, flagged per our 1-Dec rule; REC at market less 20% and other subsidiaries at book in every row' } },
  { exhibit: { type: 'table', title: 'Value per share (₹): core multiple × holding discount on REC', head: ['Core P/B \\ REC discount', ...GRID.discs.map(d => `${d}%`)], rows: GRID.mults.map((m, i) => [`${n2(m)}x`, ...GRID.rows[i].map(n0)]), source: 'GAM Research; Sep-28E core book, REC at the 30-Sep close' } },
  { p: `**How sensitive the rating is.** Each 0.05x on the core multiple moves value by ~₹${n0(SB.core * 0.05 / X.SH)} a share; each 10 points of holding discount on REC by ~₹${n0(DISC_ROWS[0].v - DISC_ROWS[1].v)}. A BUY needs a target of ~₹${n0(price * 1.15)}: a core multiple of ~${n2(needCore(1.15))}x at a 20% discount (the post-break window gives ${n2(SENS[1].mult)}x), or no holding discount on REC at our ${n2(S.core.multiple.base)}x (₹${n0(DISC_ROWS[0].v)}). A SELL needs a target below ~₹${n0(price * 0.95)}: a core multiple near ${n2(needCore(0.95))}x, i.e. a little more than the government-financier de-rating.` },
];

module.exports = { factorBlocks };
