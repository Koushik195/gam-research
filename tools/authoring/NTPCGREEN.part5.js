// NTPC Green report, part 5: the street and the valuation (EV/EBITDA on Sep-28E as a one-part SOTP less net debt and
// minorities; own-P/E and DCF cross-checks). Recent-listing rule: own forward EV/EBITDA since 1-Jan-2025 × the ten Power
// names' move over the same window (PLAYBOOK §4, §7c). Sensitivities, scenarios, DCF detail and peers in part 5b.
const X = require('./NTPCGREEN.ctx');
const { F, V, n0, n1, n2, pc, pc1, pc2, price, mv, OWN, OWNW, evByFy, sectorMv, peMv, k, EVMV, PEMV, EV5, RENMV, SET, REN, SENSMV, shortName, MULT, PEMULT, PEOWN,
  SP, ebSep, ndSep, SENS, STREETX, rating, buyBelow, sellAbove, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, fwdEvSep, NCI, CC, shares, evRows, sep, EVALT, EPSADJ } = X;
const { ruleText } = require('../../src/ratings');
const dt = s => s.split('-').reverse().join('-');
const r0 = v => n0(Math.round(v));
const ltm = SENS[4], f28 = SENS[5], a25 = SENS[3];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four positive (two of them stale), one Sell; targets ₹85-127, median ₹${n0(medTp)}; the two that disclose a method use EV/EBITDA`,
  blocks: [
    { p: `Five broker targets stood on ${ASOF_TXT} (latest public note per broker): ${ST.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)} (${dt(s.date)})`).join(', ')}. Both brokers that disclose a method use EV/EBITDA: HDFC Securities 14.5x FY29E EBITDA discounted at 12% to Mar-28, ICICI Securities 16x on the asset base. So EV/EBITDA is our primary method, as for Adani Green. S&P's consensus (Jun-2026) was Hold with a mean target of ₹104 from seven analysts. The positive case (HDFC, Centrum): ~8 GW a year from FY27 on cheap NTPC-backed capital, EBITDA up ~6x by FY29E. The negative case (Ambit; ICICI's caution): new capacity earns at or below the cost of equity, so growth adds little value, and execution lags the plan.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: X.D.critiques.map(c => [c]), source: 'Broker coverage, NTPC calls and company filings as cited; GAM Research' } },
    { callout: `**Where we part company:** on EBITDA, sharply: our FY29E ₹${n0(F.ebitda[2])} cr is ~40% below HDFC's ₹14,735 cr because we model ~4-5.5 GW of consolidated additions a year, not ~8 GW. On value, much less: the house rule takes NGEL's own multiple history, measured on our (lower) forecasts, so our multiple (${MULT.base}x) is higher than the street's 14.5-16x and the target lands near the street. The two views cannot both hold: if the street's EBITDA is right, the stock is cheap; if ours is right, it is worth our target only if the market keeps paying its own first-year multiple.` },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA on the house rule gives {{dcf.tp|inr}}; the more recent windows give ₹${r0(f28.tp)}-${r0(ltm.tp)}`,
  blocks: [
    { callout: `**Read this first: a de-rating the rule averages over.** NGEL has traded for 22 months. Its forward EV/EBITDA was ${n1(evByFy.FY26.med)}x in the IPO glow of early 2025 (on FY26 EBITDA), ${n1(evByFy.FY27.med)}x from Apr-2025 to Mar-2026 (on FY27E) and ${n1(evByFy.FY28.med)}x since Apr-2026 (on FY28E). The recent-listing rule (own median since 1-Jan-2025 × the ten Power names' same-window move; PLAYBOOK §7c) takes the whole window: ${n1(OWN.med)}x → **${MULT.base}x → {{dcf.tp|inr}} ({{dcf.upside|chg}}, ${rating})**. As for Adani Green's regime break, we publish on the rule as written and show the alternatives: skipping the IPO-premium quarter ${a25.mult}x → ₹${r0(a25.tp)}; last 12 months ${ltm.mult}x → ₹${r0(ltm.tp)} (${X.ratingFor((ltm.tp / price - 1) * 100)}); FY28-forward months only ${f28.mult}x → ₹${r0(f28.tp)} (${X.ratingFor((f28.tp / price - 1) * 100)}); the street's 14.5-16x on our EBITDA → ₹${r0(STREETX[0].tp)}-${r0(STREETX[1].tp)}. **The rating depends on the window.**` },
    { h: 'How the street values NTPC Green' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt**', `**${MULT.base}x**`, '**Sep-28E**', 'Same method; multiple from the stock\'s own history since Jan-2025 on our lower EBITDA'] },
    ], source: 'Business Today (17-Mar-2026), HDFC Sky, MarketScreener and other press coverage of the broker notes as cited in deep.json. n.d. = not disclosed. Earnings basis: HDFC FY29E EBITDA; ICICI Securities run-rate/locked-in EBITDA.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `**Window.** NGEL listed on 27-Nov-2024, so it has no five-year history. Under the recent-listing rule the own window starts on 1-Jan-2025 (the IPO weeks skipped) and is paired with the ten Power names' move over the same window (not their five-year move). The **trough rule** (forward EBITDA below half the best of the prior three years) never triggers, and the **turnaround rule** does not apply inside the window (EBITDA ₹1,920 cr FY25 → ₹2,461 cr FY26 → our FY27E/FY28E). **Measure:** EV = market value (842.63 cr shares) + borrowings incl. leases + minorities + capital creditors − cash − equity in JVs, at the latest published balance sheet (switching on 30-May), over next year's Screener operating EBITDA. The Jan-May 2025 points use the Mar-25 balance sheet, the first after the IPO (on the Mar-24 one plus the FY25 equity raised the median is ${n1(EVALT.m24.med)}x; without capital creditors ${n1(EVALT.noCc.med)}x). **One-offs:** the base uses FY26 EBITDA before the ₹29.7 cr tariff cut for earlier years (₹${n0(EPSADJ.eb26)} cr); on reported EBITDA the median is ${n1(EVALT.rep.med)}x.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (recent-listing rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since 1-Jan-2025', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). By forward year: ${Object.entries(evByFy).map(([f, o]) => `${f} ${n1(o.med)}x (${o.n} weeks)`).join(', ')}. Trough and turnaround rules: not triggered`, `${n1(OWN.med)}x`],
      ['2. Sector move (same window)', `Ten Power names, EV/EBITDA at the ${ASOF_TXT} close vs their medians since 1-Jan-2025 (Screener; = sector-factor.js --from 2025-01-01): ${SET.map(s => `${shortName(s)} ${pc1(EVMV[s].mv)}`).join(', ')}`, `Median ${pc2(sectorMv)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `75th percentile ${n1(OWN.p75)}x and 25th percentile ${n1(OWN.p25)}x, each × ${k.toFixed(4)}`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Later windows (sensitivity)', `Since Apr-2025 ${n1(OWNW.a25.med)}x; since Oct-2025 ${n1(OWNW.ltm.med)}x; since Jun-2026 ${n1(OWNW.f28.med)}x (each × the same-window peer move)`, `${a25.mult}x / ${ltm.mult}x / ${f28.mult}x`],
      ['6. Five-year factor and renewables pair (sensitivity)', `Outside-the-set five-year factors ${pc2(SENSMV.ev5)} (EV/EBITDA) and ${pc2(SENSMV.pe5)} (P/E, applied to the own P/E in the sensitivity table); Adani Green / ACME Solar move since Jan-2025 ${pc2(SENSMV.ren)}`, `${SENS[1].mult}x / ${SENS[2].mult}x`],
      ['7. Where the stock trades', `${n1(fwdEv27)}x FY27E, ${n1(fwdEvNow)}x FY28E and ${n1(fwdEvSep)}x Sep-28E EBITDA (Mar-26 net debt incl. capital creditors)`, 'At the bottom of its range'],
      ['8. Street multiples', 'HDFC 14.5x FY29E (discounted); ICICI Securities 16x', 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; AR FY26 (capital creditors); GAM FY27-28E; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'Peer moves', head: ['Peer', 'EV/EBITDA now', 'Median since Jan-2025', 'Move', 'P/E move (same window)', 'EV/EBITDA five-year move'], rows: [
      ...SET.map(s => [shortName(s), n1(EVMV[s].cur), n1(EVMV[s].md), pc1(EVMV[s].mv), PEMV[s] ? pc1(PEMV[s].mv) : '–', pc1(EV5[s].mv)]),
      { hl: true, cells: ['**Median of ten**', '', '', `**${pc2(sectorMv)}**`, `**${pc2(peMv)}**`, `**${pc2(SENSMV.ev5)}**`] },
      ...REN.map(s => [`${shortName(s)} (renewables, sensitivity)`, n1(RENMV.ev[s].cur), n1(RENMV.ev[s].md), pc1(RENMV.ev[s].mv), pc1(RENMV.pe[s].mv), '–']),
      { hl: true, cells: ['**Renewables pair median**', '', '', `**${pc2(SENSMV.ren)}**`, `**${pc2(SENSMV.renPe)}**`, '–'] },
      ['NTPC Green itself (trailing, for reference)', n1(RENMV.self.cur), n1(RENMV.self.md), pc1(RENMV.self.mv), pc1(RENMV.selfPe.mv), '–'],
    ], source: 'Screener.in EV/EBITDA and P/E charts (trailing, positive values), NSE close 30-Sep-2026; moves rounded as tools/authoring/sector-factor.js. Same as Adani Green\'s initiation for the renewables pair.' } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : (/net debt/i.test(p.name) ? `₹${n0(-p.metric)} cr (½ Mar-27E + ½ Mar-28E)` : 'Mar-26 book'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. ${n1(shares)} cr shares. Net debt from our model incl. ₹${n0(CC[2026])} cr of capital creditors (Mar-26) and JV equity at book; no new equity assumed.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA (SOTP)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(ndSep)} cr − minorities`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['Own forward P/E', 'Cross-check', `Sep-28E EPS ₹${n2(sep(F.eps))}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', 'negative', '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Jan-2025: ${n1(OWN.med)}x median, falling every quarter`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: OWNW.f28.med, text: `Since Jun-2026 ${n1(OWNW.f28.med)}x`, color: '#6b7280' }], source: 'Screener.in prices and balance sheets; GAM FY27-28E. Steps in April are the forward year rolling on.' },
      { type: 'hbar', title: 'Target, cross-check and alternatives vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'Own P/E (cross-check)', 'Street median target', 'Last 12 months window', 'FY28-forward window', 'Street 16x on our EBITDA', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), medTp, Math.round(ltm.tp), Math.round(f28.tp), Math.round(STREETX[1].tp), price], fmt: 'inr' }], labels: 'all', source: 'GAM Research; street as cited. DCF (negative at an 8.5% WACC) not shown.' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: NGEL's own forward P/E since Jan-2025 (median ${n1(PEOWN.med)}x on EPS before one-offs) × the power set's same-window P/E move (${pc2(peMv)}) gives ${PEMULT.base}x Sep-28E EPS: ₹${n0(mv('pe').value)}, close to the target because both rest on the same rich history. DCF: at an 8.5% WACC the cash flows we model, including new plants at ~8-9% project returns, do not cover ₹${n0(-F.treasury[0])} cr of net debt at Mar-27E: ${mv('dcf').value < 0 ? '−₹' + n0(-mv('dcf').value) : '₹' + n0(mv('dcf').value)} a share. Both cross-checks say the price pays for NTPC's backing and for growth beyond FY29, not for today's earnings. ${ruleText} The target gives {{dcf.upside|chg}}: **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}).` },
  ],
};

module.exports = { street, valuation };
