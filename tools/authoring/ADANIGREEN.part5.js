// Adani Green report, part 5: the street and the valuation (EV/EBITDA on Sep-28E as a one-part SOTP less net debt,
// minorities and perpetual securities; P/E (peers) and DCF cross-checks; sensitivities incl. the post-break windows the
// 1-Dec-2026 decision asks for; scenarios; peers). Own forward EV/EBITDA since Apr-2021 × the ten Power peers' five-year
// move (PLAYBOOK §4, §7c).
const X = require('./ADANIGREEN.ctx');
const { F, V, n0, n1, n2, pc, pc1, pc2, price, mv, OWN, OWNW, W, evByFy, sectorMv, k, EVMV, EVMVW, PEMV, PEERS, SET, SENSMV, shortName, MULT, PEMULT, PEOWN, PEOWNMULT,
  SP, ebSep, ndSep, tpAt, SENS, STREETX, nciAlt, TJV, rating, buyBelow, sellAbove, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, fwdEvSep, NCI, PERP26, shares, evRows, sep, P, epsAdj } = X;
const { ruleText } = require('../../src/ratings');
const { peersAsOf } = require('./asof-peers');
const dt = s => s.split('-').reverse().join('-');
const SELF = peersAsOf(['ADANIGREEN'], '2026-09-30')[0];
const r0 = v => n0(Math.round(v));
const g9 = V.sens.grid[0][2], g86 = V.sens.waccs[0];
const hb = SENS[1], ltm = SENS[3], a24 = SENS[2], ren = SENS[4];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: four positive, one negative; targets ₹980-1,800, median ₹${n0(medTp)}; most use 18-20x Sep-28E EV/EBITDA`,
  blocks: [
    { p: `Five targets stood on ${ASOF_TXT} (latest note per broker): ${ST.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)}`).join(', ')}. Three of the four brokers that disclose a method use EV/EBITDA (Jefferies 20x and JM 18x on Sep-28E EBITDA, Emkay EV/EBITDA); Bernstein uses a DCF at an 8.6% WACC. So EV/EBITDA is our primary method. The positive case: 30% EBITDA growth a year to FY30 as AGEL adds ~5 GW of renewables and ~10 GWh of storage a year, with net debt/EBITDA falling slowly. The negative case (Bernstein): AGEL is the best executor, but value is moving to the group company AESL through the new contracts. After Q1 the brokers split: JM cut (₹1,622 → ₹1,549) and Bernstein stayed at Underperform while Macquarie raised (₹1,700 → ₹1,800); ICICI Direct also raised its target (figure not found). The stock fell 18% from its Jul-2026 high to ₹${n0(price)} by 30-Sep.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: X.D.critiques.map(c => [c]), source: 'Broker notes and company filings as cited; GAM Research' } },
    { callout: `**Where we part company:** we agree on the method and roughly on Sep-28E EBITDA (₹${n0(ebSep)} cr). We differ on the multiple because the house rule starts from AGEL's own five-year history, and that history includes 2021-2022, when the stock traded at 40-60x forward EBITDA before the short-seller report. That puts our base multiple (${MULT.base}x) well above the street's 18-20x, which matches what AGEL has traded at since 2023. We flag this below and show the post-break windows.` },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA on the house rule gives {{dcf.tp|inr}}; the post-2023 windows give ₹${r0(ltm.tp)}-${r0(hb.tp)}`,
  blocks: [
    { callout: `**Read this first: a regime break the rule does not handle.** AGEL's forward EV/EBITDA was ${n1(evByFy.FY23.med)}x and ${n1(evByFy.FY24.med)}x (medians on FY23 and FY24 EBITDA) in 2021-2022, before the Jan-2023 short-seller report, and ${n1(OWNW.a24.med)}x since Apr-2024. The house rule (own five-year median × the sector move; PLAYBOOK §4, §7c) takes the whole window: ${n1(OWN.med)}x → **${MULT.base}x → {{dcf.tp|inr}} ({{dcf.upside|chg}}, ${rating})**. Under our house practice for regime breaks we publish on the rule as written and show the alternatives: since Feb-2023 ${hb.mult}x → ₹${r0(hb.tp)}; since Apr-2024 ${a24.mult}x → ₹${r0(a24.tp)}; last 12 months ${ltm.mult}x → ₹${r0(ltm.tp)}; street 18-20x → ₹${r0(STREETX[0].tp)}-${r0(STREETX[1].tp)}. **The rating depends on the window.** Our target is above every broker (highest: Macquarie ₹1,800; Jefferies' bull case ₹2,140).` },
    { h: 'How the street values Adani Green' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt**', `**${MULT.base}x**`, '**Sep-28E**', 'Same method; our multiple comes from the stock\'s own history since 2021, which includes the pre-2023 years'] },
    ], source: 'Business Today and Goodreturns coverage of the broker notes as cited in deep.json. n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `**Window.** The house window starts on 1-Apr-2021. Neither exception applies: the **trough rule** (forward EBITDA below half the best of the prior three years) never triggers because EBITDA grew every year (₹2,241 cr FY21 → ₹10,785 cr FY26), and the **turnaround rule** (near-zero earnings breaking to a much higher level) does not fit steady growth. **Measure:** EV = market value + borrowings + perpetual securities + minorities (book) + the promoter warrants (Jan-2024 to Mar-2025 at option value, 6.31 cr × the price above the ₹1,110.56 still payable; once exercised in FY26, the new shares less the ₹7,012 cr received, until the Mar-26 balance sheet includes them) − cash − investments, at the latest published balance sheet, over next year's Screener operating EBITDA (our FY27E/FY28E for recent dates). **Exceptional items** (FX on foreign-currency debt, derivatives, one-offs) all sit below EBITDA, so the reported-EBITDA median equals the base.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since 1-Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). By forward year: ${Object.entries(evByFy).map(([f, o]) => `${f} ${n1(o.med)}x`).join(', ')}`, `${n1(OWN.med)}x`],
      ['2. Sector move (five years)', `Ten Power peers, EV/EBITDA at the ${ASOF_TXT} close vs their five-year medians (Screener; = sector-factor.js): ${SET.map(s => `${shortName(s)} ${pc1(EVMV[s].mv)}`).join(', ')}`, `Median ${pc2(sectorMv)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `75th percentile ${n1(OWN.p75)}x and 25th percentile ${n1(OWN.p25)}x, each × ${k.toFixed(4)}`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Regime break (sensitivity)', `Since 1-Feb-2023 median ${n1(OWNW.hb.med)}x × same-window peer move ${pc2(SENSMV.hb)}; since 1-Apr-2024 ${n1(OWNW.a24.med)}x × ${pc2(SENSMV.a24)}`, `${hb.mult}x / ${a24.mult}x`],
      ['6. Where the stock trades', `${n1(fwdEv27)}x FY27E, ${n1(fwdEvNow)}x FY28E and ${n1(fwdEvSep)}x Sep-28E EBITDA (Mar-26 net debt, minorities, perpetuals)`, 'Near its post-2024 range'],
      ['7. Street multiples', 'Jefferies 20x and JM 18x Sep-28E; Emkay 12x Dec-26E (Jan-2026)', 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; Screener operating EBITDA; GAM FY27-28E; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'Peer moves (EV/EBITDA, x)', head: ['Peer', 'Now', 'Five-year median', 'Five-year move', 'Move since Feb-2023', 'Move since Apr-2024', 'P/E five-year move'], rows: [
      ...SET.map(s => [shortName(s), n1(EVMV[s].cur), n1(EVMV[s].md), pc1(EVMV[s].mv), pc1(EVMVW.hb[s].mv), pc1(EVMVW.a24[s].mv), PEMV[s] ? pc1(PEMV[s].mv) : '–']),
      { hl: true, cells: ['**Median of ten**', '', '', `**${pc2(sectorMv)}**`, `**${pc2(SENSMV.hb)}**`, `**${pc2(SENSMV.a24)}**`, `**${pc2(SENSMV.pe5)}**`] },
      ...X.REN.map(s => [`${shortName(s)} (renewables, sensitivity)`, n1(EVMVW.ren[s].cur), `${n1(EVMVW.ren[s].md)} (since Jan-2025)`, pc1(EVMVW.ren[s].mv), '–', '–', '–']),
    ], source: 'Screener.in EV/EBITDA and P/E charts (positive values), NSE close 30-Sep-2026; moves rounded as tools/authoring/sector-factor.js. NTPC Green and ACME Solar listed in Nov-2024 (no five-year history).' } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : (/net debt/i.test(p.name) ? `₹${n0(-p.metric)} cr (Screener basis)` : 'Mar-26 book'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. ${n1(shares)} cr shares. Net debt from our model at Sep-27E (½ Mar-27E + ½ Mar-28E).` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA (SOTP)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(ndSep)} cr − minorities − perpetuals`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E at the power peers\' median', 'Cross-check', `Sep-28E EPS ₹${n2(sep(F.eps))}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: ${n1(OWN.med)}x median; ${n1(OWNW.hb.med)}x since Feb-2023`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since 2021 ${n1(OWN.med)}x` }, { v: OWNW.hb.med, text: `Since Feb-2023 ${n1(OWNW.hb.med)}x`, color: '#6b7280' }], source: 'Screener.in prices and balance sheets; GAM FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and alternatives vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'Post-break window (Feb-2023)', 'Street median target', 'Last 12 months window', 'P/E (peers)', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(hb.tp), medTp, Math.round(ltm.tp), Math.round(mv('pe').value), price], fmt: 'inr' }], labels: 'all', source: 'GAM Research; street as cited. DCF (negative at a 10% WACC) not shown.' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: AGEL's own forward P/E (${n1(PEOWN.min)}-${n1(PEOWN.max)}x since 2021, median ${n1(PEOWN.med)}x on EPS before one-offs) is not meaningful, so we test the equity earnings at the ten power peers' median P/E (${PEMULT.base}x): ₹${n0(mv('pe').value)} a share. DCF: at a 10% WACC the cash flows we model, including future plants at ~13-14% pre-tax returns on capital, do not cover ₹${n0(-F.treasury[0])} cr of net debt at Mar-27E: ₹${n0(mv('dcf').value)} a share; ₹${n0(g9)} at a ${n1(g86)}% WACC (Bernstein's DCF at 8.6% gives ₹980). Both say the price is paying for growth beyond FY29 and for a low cost of capital, not for today's earnings. ${ruleText} The target gives {{dcf.upside|chg}}: **${rating}** (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}).` },
  ],
};

module.exports = { street, valuation };
