// Embassy REIT part 4: street view and valuation (P/DPU primary; DCF, EV/EBITDA, NAV, DDM cross-checks).
const X = require('./EMBASSY.ctx');
const { C, D, V, SC, n0, n1, n2, pc1, price, DPU, dpuSep, R, OWN, MV, rawMult, MULT, primary, rating, SENS, NAV, DDM, KE, dcfM, evM, ST, medTp, tpMin, tpMax, yieldFY28, shortDate, buyBelow, sellAbove, ruleText, AS } = X;
const idx = k => V.blend.methods.findIndex(m => m.key === k);
const nm = s => (s === 'BIRET' ? 'Brookfield India REIT' : 'Mindspace REIT');

const street = {
  id: 'street', nav: 'Street view', kicker: 'What the street thinks', title: `Every broker we found standing on 30-Sep-2026 is positive or neutral: median target ₹${n0(medTp)} (₹${n0(tpMin)}-${n0(tpMax)}), on three different methods`,
  blocks: [
    { p: 'Brokers do not agree on how to value a REIT. BoB Capital uses a multiple of forward DPU (16.4x Q2FY28E-Q1FY29E), as we do; Axis uses 28x FY28E EPS, which we think is unreliable for a REIT whose profit swings with deferred tax; ICICI Securities and Nuvama use DCF-based NAV. ICICI Securities\' only note we found is dated after our as-of date, so it is left out.' },
    { exhibit: { type: 'table', title: 'How the street values Embassy REIT (notes standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, shortDate(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-Sep-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**Price/DPU**', `**${n1(MULT.base)}x**`, '**Sep-28E DPU**', 'Own forward P/DPU median × office-REIT move'] },
    ], source: 'Broker notes (BoB Capital, Axis Securities, 31-Jul-2026); Trendlyne (Geojit, Dec-2025); Business Standard headline (Nuvama, Dec-2025, note not read)' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Critique', 'Our answer'], wide: [1], rows: [
      ['DPU growth lags NOI because of interest', 'Agreed; built into our FY28E (about 1% below consensus).'],
      ['Bengaluru concentration (75% of GAV)', 'A real risk, but Bengaluru is also where GCC demand is strongest; it is why occupancy is rising.'],
      ['NAV depends on the valuer\'s cap rates', 'Agreed; we use NAV only as a cross-check.'],
      ['Sponsor acquisitions could be overpriced', 'Not in our numbers; we would judge each deal on its yield against Embassy\'s cost of capital.'],
    ], source: 'GAM Research' } },
  ],
};

const own = R.own, peers = R.peers;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Target {{dcf.tp|inr}}: ${n1(MULT.base)}x Sep-28E DPU of ₹${n2(dpuSep)}, a ${n1(100 / MULT.base)}% distribution yield`,
  blocks: [
    { h: 'Method: what a REIT pays out, at a multiple derived the house way' },
    { p: `Our engine has no REIT layout, so we use it with a custom method and say so. The target is **Sep-28E distributions per unit (½ FY28E + ½ FY29E = ₹${n2(dpuSep)}) times a price-to-DPU multiple** (the inverse of the distribution yield), entered in the model as a one-line sum of the parts on a memo "distributions" line so the Excel model links it to the forecast. The multiple follows the house P/E rule translated to distributions: (1) the median of Embassy's own **one-year-forward P/DPU** (price ÷ next full fiscal year's DPU) from 1-Apr-2021 to 30-Sep-2026, on every weekly close, actual DPU to FY26 and our estimates for FY27-28E; (2) times the move of the other listed office REITs (Mindspace and Brookfield India) against their own five-year trailing P/DPU medians; (3) rounded to the nearest half-turn. No DPU year was below half the previous three years' peak, so no trough year is left out.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple', head: ['Step', 'Evidence', 'Result'], wide: [1], rows: [
      ['Own forward P/DPU, Apr-2021 to Sep-2026', `${own.points} weekly points; range ${n1(own.min)}x-${n1(own.max)}x; no trough years`, `Median **${n2(own.median)}x** (yield ${n2(100 / own.median)}%)`],
      ...peers.map(p => [`${nm(p.peer)}: trailing P/DPU at 30-Sep-2026 vs five-year median`, `${n2(p.current)}x vs ${n2(p.median)}x (yield ${n2(p.currentYield)}% vs ${n2(p.medianYield)}%)`, pc1(p.move)]),
      ['Office-REIT move (median of the two)', 'Knowledge Realty (Aug-2025), Bagmane (May-2026) and Nexus Select (malls, May-2023) lack a five-year history', `**${pc1(MV)}**`],
      ['Own median × move', `${n2(own.median)} × ${n2(1 + MV / 100)}`, `${n2(rawMult)}x → **${n1(MULT.base)}x** (nearest half-turn)`],
      ['Memo: Embassy\'s own trailing P/DPU now vs five-year median', `${n2(R.self.current)}x vs ${n2(R.self.median)}x`, `${pc1(R.self.move)}: Embassy has not re-rated; its peers have`],
      ['Memo: today\'s forward P/DPU (FY28E)', `₹${n2(price)} ÷ ₹${n2(DPU[1])}`, `${n2(own.current)}x (yield ${n2(yieldFY28)}%)`],
    ], source: 'Screener.in weekly prices (to 30-Sep-2026); distribution histories in data/raw/EMBASSY/research/reit-dpu.json; GAM Research (EMBASSY.mult.js)' } },
    { callout: `**Thin set, flagged.** The REIT move rests on two names. The thin-peer rule asks for three; there is no other office REIT with five years of trading, and non-REIT property stocks do not trade on yield. We keep the move in the base (the rule never drops it) and show each name alone below. With Brookfield alone the multiple would be ${n1(SENS[2].m)}x and the target ₹${n0(SENS[2].tp)} (HOLD).` },
    { h: 'Target and cross-checks' },
    { exhibit: { type: 'table', title: 'Target price and cross-checks (₹ per unit)', head: ['Method', 'Role', 'Basis', 'Multiple / rate', 'Value', 'vs target', 'Bull', 'Bear'], rows: [
      ['**Price / DPU**', '**Target**', `Sep-28E DPU ₹${n2(dpuSep)}`, `${n1(MULT.base)}x (bull ${n1(MULT.bull)}x, bear ${n1(MULT.bear)}x)`, `**{{dcf.blend.methods.${idx('dpu')}.value|num}}**`, '–', `{{scen.bull.blend.methods.${idx('dpu')}.value|num}}`, `{{scen.bear.blend.methods.${idx('dpu')}.value|num}}`],
      ['DCF, free cash flow to the firm', 'Cross-check', 'FY27E-FY36E, terminal growth 4.5%', `WACC {{dcf.wacc|n1}}%`, `{{dcf.blend.methods.${idx('dcf')}.value|num}}`, `${dcfM.vsTarget >= 0 ? '+' : ''}${dcfM.vsTarget.toFixed(0)}%`, `{{scen.bull.blend.methods.${idx('dcf')}.value|num}}`, `{{scen.bear.blend.methods.${idx('dcf')}.value|num}}`],
      ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA', `${AS.valuation.blend.methods[2].multiple.base}x (own five-year trailing median 17.3x)`, `{{dcf.blend.methods.${idx('ev')}.value|num}}`, `${evM.vsTarget >= 0 ? '+' : ''}${evM.vsTarget.toFixed(0)}%`, `{{scen.bull.blend.methods.${idx('ev')}.value|num}}`, `{{scen.bear.blend.methods.${idx('ev')}.value|num}}`],
      ['Dividend discount (DPU)', 'Cross-check', 'FY28E-FY37E DPU, then 4.5% growth', `Cost of equity ${n1(KE)}%`, n0(DDM.value), `${DDM.value / primary.value >= 1 ? '+' : '−'}${Math.abs(Math.round((DDM.value / primary.value - 1) * 100))}%`, '–', '–'],
      ['NAV (valuer, Mar-2026)', 'Cross-check', 'GAV ₹70,540 cr less debt and net liabilities', '1.0x', n2(NAV.mar26), `${NAV.mar26 / primary.value >= 1 ? '+' : '−'}${Math.abs(Math.round((NAV.mar26 / primary.value - 1) * 100))}%`, '–', '–'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research; Q4FY26 presentation p35 (NAV). EV/EBITDA counts the 50% GolfLinks stake at book inside investments' } },
    { p: `The cross-checks bracket the target. NAV (₹${n2(NAV.mar26)}, +${n0(NAV.growth)}% in FY26) says the units trade at ${n2(NAV.pNav)}x the valuer's NAV; the valuer discounts completed assets at 11.5% with exit cap rates of 7.50-8.25%. Our dividend-discount value at an ${n1(KE)}% cost of equity is ₹${n0(DDM.value)}. The DCF and EV/EBITDA give higher values (₹${n0(dcfM.value)}, ₹${n0(evM.value)}): the DCF discounts at a {{dcf.wacc|n1}}% WACC, which assumes Embassy keeps 35% debt forever, and the EV/EBITDA median is a trailing figure applied to forward EBITDA, so both lean high. We put no weight on them.` },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple derivation', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'Upside', 'Rating'], rows: SENS.map((r, i) => [i === 0 ? `**${r.name}**` : r.name, r.med ? `${n2(r.med)}x` : `${n2(R.self.median)}x (trailing)`, pc1(r.mv), `${n1(r.m)}x`, n0(r.tp), pc1(r.up), r.rating]), source: 'GAM Research. The trailing row applies the trailing multiple to ½ FY27E + ½ FY28E DPU (the trailing DPU at the target date)' } },
    { exhibit: { type: 'table', title: 'Target price for each multiple and Sep-28E DPU (₹ per unit)', head: ['Sep-28E DPU →', ...[-2, -1, 0, 1, 2].map(d => `₹${n1(dpuSep + d)}`)], rows: [14.5, 15, 15.5, 16, 16.5, 17].map(m => [`${n1(m)}x (yield ${n1(100 / m)}%)`, ...[-2, -1, 0, 1, 2].map(d => n0(Math.round((dpuSep + d) * m / 10) * 10))]), source: 'GAM Research' } },
    { bullets: [
      `${ruleText}`,
      `At our {{dcf.tp|inr}} target the units are a BUY below ₹${n0(buyBelow(V.tp))} and a SELL above ₹${n0(sellAbove(V.tp))}.`,
      `Bull {{scen.bull.tp|inr}}: ${SC.bull.narrative}`,
      `Bear {{scen.bear.tp|inr}}: ${SC.bear.narrative}`,
    ] },
    { callout: `**The honest summary of the valuation:** the units are not expensive. At a ${n1(yieldFY28)}% forward yield they are cheaper than their own history, while Mindspace and Brookfield have re-rated. But our ${rating} rests on a ${n0(X.up(V.tp))}% upside, only ${n0(X.up(V.tp) - 15)} points above the BUY threshold, and ${SENS.slice(1).filter(r => r.rating !== rating).length} of five sensitivity rows give a different rating. We would call it a low-conviction ${rating}: the return is mostly the ~7% yield plus DPU growth, not a re-rating.` },
  ],
};

module.exports = { street, valuation };
