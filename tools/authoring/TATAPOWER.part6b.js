// Tata Power report, part 6b: the rest of the valuation chapter (sensitivity rows, scenarios, DCF detail). Returns an
// array of blocks appended to the valuation section in part6.
const X = require('./TATAPOWER.ctx');
const { n0, n1, MULT, SENS, EXTRA, shares, segE, OWN, PEOWN, PEREP, kPe, half, ratingFor, price, mundraSep, reSep } = X;
const r0 = v => n0(Math.round(v));
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const perK = 1000 * MULT.base / shares;
const peRep = half(PEREP.med * kPe);

module.exports = [
  { exhibit: { type: 'table', title: 'Sensitivities (₹ per share; not the target)', head: ['View', 'Multiple', 'Value', 'vs CMP', 'Rating'], wide: [0], rows: [
    ...SENS.map((s, i) => [i === 0 ? `**${s.label}**` : s.label, `${n1(s.med)}x × ${(1 + s.mvp / 100).toFixed(3)} → ${s.mult}x`, `₹${r0(s.tp)}`, sg(s.up), ratingFor(s.up)]),
    ...EXTRA.map(s => [s.label, `${MULT.base}x`, `₹${r0(s.tp)}`, sg(s.up), ratingFor(s.up)]),
    ['P/E cross-check on reported EPS instead of EPS before one-offs', `${n1(PEREP.med)}x × ${kPe.toFixed(3)} → ${peRep}x (base ${n1(PEOWN.med)}x → ${X.PEMULT.base}x)`, peRep === X.PEMULT.base ? 'Unchanged' : '–', '–', '–'],
    ['Growth uplift: none applied', 'PLAYBOOK §7c: no growth premium in the base', '–', '–', '–'],
  ], source: 'GAM Research. Alternative windows pair the own median with the peers\' move over the same window. Every row uses base forecasts.' } },
  { callout: `**The views split both ways around HOLD.** Four reach BUY, each by paying for something we do not forecast or a window the rule does not use: the street's multiple for renewables (12.5x, ₹${r0(EXTRA[2].tp)}), MOSL's FY28E EBITDA (₹${r0(EXTRA[3].tp)}), PL's project value for pumped storage (₹${r0(EXTRA[5].tp)}) and the peers' move since Apr-2021 (₹${r0(SENS[3].tp)}, just over the line). Three reach SELL: the last 12 months (₹${r0(SENS[2].tp)}), PL's EBITDA (₹${r0(EXTRA[4].tp)}) and minorities at value. The two judgments that move the target most are on the downside: minorities at what they are worth rather than at book (₹${r0(EXTRA[0].tp)}: outside shareholders own ~26% of profit, and book understates their claim), and Mundra on its remaining contract life (₹${r0(EXTRA[1].tp)}: ₹${n0(mundraSep)} cr of EBITDA a year to 2038, worth less than ${MULT.base}x). We keep book for minorities because the historical EV, and so the multiple, counts them at book; a reviewer may prefer the stricter view.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', '{{as.scenarios.bull.narrative}}'],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr (renewables ${segE('re').map(r0).join(' / ')} cr, company basis); ${MULT.base}x Sep-28E.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Each ₹1,000 cr of Sep-28E EBITDA is ~₹${n1(perK)} a share; each 1x on the multiple ~₹${r0((X.ebSep) / shares)}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of explicit free cash flow (FY28-37E)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt (Mar-27E)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. WACC 10% (beta set to 0.583 so the engine\'s rate equals our WACC: cost of equity 12.5% (beta 1.0), post-tax debt ~5.6%, ~35% debt at market value). Ten years: capex fades from ~₹24,000 cr (30% of revenue) to 12% of revenue; revenue growth fades to 6%; margin to 25%. The engine does not deduct minorities (~₹25 a share at book) or add PSP at book, so the DCF if anything flatters.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { callout: `**Why the DCF is so low, and why we do not use it:** the engine spends ₹24,000 cr a year but lets revenue grow only ~6% a year, so a decade of capex is paid for in full while only part of its earnings is counted, and ~130% of the value is in the terminal year. Allowing revenue to grow ~10% a year (closer to the 12% EBITDA growth of FY20-26) lifts the value only to ~₹100 a share. Either way the message is the same: at a 10% cost of capital, Tata Power's growth needs returns above what a 10-12% EBITDA yield on solar and regulated assets provides. The market pays ${n1(X.fwdEvNow)}x forward EBITDA for it; so do we, on the stock's own history, but not more.` },
];
