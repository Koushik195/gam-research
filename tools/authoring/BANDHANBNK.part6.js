// Bandhan Bank report, part 6: valuation (street table, multiple derivation with the bank set,
// sensitivities, forward P/B chart, scenarios, peers). Risks, glossary and statement notes are in part6b.
const X = require('./BANDHANBNK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, pbAll, pbExTrough, pbPre, pbPost, pbLast12, exactAll, exactEx, byFy, fmPe,
  setMove, setMove5, movePost, moveLast12, SET, selfMove, peerRows, nameOf, sens, rating, ST, shortDate, tpMed, streetMult, streetOnOurs, underwrite, fwdPb, fwdPbNow, trailPbNow, BS } = X;

const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const methods = AS.valuation.blend.methods;
const setTxt = SET.rows.map(r => `${nameOf(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`).join(', ');
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the house rule gives ${pbMult}x Sep-28E book ({{dcf.tp|inr}}); we flag it, because the cross-checks and the street say ₹155-260`,
  blocks: [
    ...streetBlocks('BANDHANBNK', {
      rating, noOurEps: true,
      streetIntro: `Brokers that disclose a method value Bandhan on **price to book value (P/B)**, the usual yardstick for banks: JM Financial 1.2x FY28E book, Jefferies ~1.2x adjusted book. Most others do not disclose a method in the sources we saw. We use P/B on the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), as the bank-set note (FEDERALBNK.ctx.js) sets for all five private banks. P/ABV (book less net NPAs) would barely differ for Bandhan today: net NPA is ₹${n0(X.Q1.nnpaCr)} cr, ~5% of book. Targets are as they stood on ${ASOF_TXT}.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'House rule BUY; we would underwrite ~₹' + n0(underwrite) + ' (see below)',
      streetSource: 'Business Today (22/23-Jul-2026), Outlook Business (22-Jul-2026), Trendlyne (ICICI Securities summary), JM Financial note (22-Jul-2026). n.d. = method not disclosed in the sources we saw',
      derivationIntro: `House rule (PLAYBOOK §4/§7b, bank-set note): the stock's own one-year-forward P/B median since April 2021 (all dates: book does not collapse, so LENDER-NOTES removes no trough years for P/B) × how far the mid-size bank set has moved against its own P/B medians by ${ASOF_TXT}. Bandhan is outside the set (excluded as distorted: FY22 EPS ₹0.78, FY26 EPS halved), so it takes the move of all four usable banks.`,
      derivation: [
        ['1. Own history', `Forward P/B (house series): median ${pbAll}x since Apr-2021 (all dates); ${pbExTrough}x if the FY26 trough year were removed. By forward year: ${byFy.map(([y, v]) => `${y} ${n2(v)}x`).join(', ')}. Exact weekly series ${n2(exactAll)}x / ${n2(exactEx)}x. Now ${n1(fwdPbNow)}x our FY28E book`, `Starting point: ${pbAll}x`],
        ['2. Trough years', `Not applied to P/B (LENDER-NOTES). For reference, the EPS trough test flags ${fmPe.troughYears.join(', ')} (₹7.60 vs FY25 ₹17.04); removing dates with FY26 as their forward year (Apr-2024 to Mar-2025) would raise the median, because those were low-multiple dates. FY22 (₹0.78) is also a trough but is never a forward year inside the window; FY23-FY25, the stress years named by GAM Research, pass the test (EPS ₹13.6-17.0)`, `Kept: ${pbAll}x (trimmed ${pbExTrough}x is a sensitivity row)`],
        ['3. Bank-set move', `Trailing P/B vs own median since Apr-2021 at the ${ASOF_TXT} close: ${setTxt}; median ${pc1(setMove)} (five-year window ${pc1(setMove5)}). Excluded as distorted: IDFC First, RBL, IndusInd, Yes and Bandhan itself`, `${pbAll}x × ${(1 + setMove / 100).toFixed(3)} = ${n2(pbAll * (1 + setMove / 100))}x → **${pbMult}x Sep-28E book**`],
        ['4. Bandhan\'s own move', `Bandhan trades at ${n2(X.self.pbNow)}x trailing book vs its own ${n2(X.self.medTrail)}x median (${pc1(selfMove)}): the opposite of the set`, 'Not used in the base (§7c: no blending of the stock\'s own move); flagged'],
        ['5. Returns', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} (FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B at 13% long-run ROE: ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, `Returns support ~0.9-1.0x book, not ${pbMult}x`],
        ['6. Street', `Median target ₹${n0(tpMed)} = ${n2(streetMult)}x our Sep-28E book; JM's 1.2x on our book = ₹${n0(streetOnOurs)}`, 'The street prices Bandhan at its post-2024 multiple'],
      ],
      derivationSource: `Screener.in (prices and book to ${ASOF_TXT}), FEDERALBNK.bankset.js (bank set), broker notes, GAM Research`,
      crossNote: `**What the cross-checks tell us.** Justified P/B (₹${n0(jpbV)}) and residual income (₹${n0(riV)}) use a ${n1(V.ke)}% cost of equity and a 13% long-run ROE; both sit below the price. P/E at ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} (the street's implied multiple) gives ₹${n0(peV)}; the own forward P/E median since 2021 is ${fmPe.median}x without the trough year (${fmPe.medianAll}x with it). At ₹${n0(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income) — about what we forecast for FY29E.`,
    }),
    { h: 'Why we flag the house target, and the value we would underwrite' },
    { p: `The rule reads Bandhan's de-rating as upside. Its forward P/B fell from ~2.5x in 2021-22 to ~1x since 2025 because its returns fell (ROE 23% FY20, 11-12% FY23-FY25, 4.9% FY26) and because it is shrinking its highest-return business, while the mid-size banks it is measured against (Federal, AU, City Union, Karur Vysya) re-rated on better returns. Multiplying a since-2021 median that is two-thirds pre-stress by a set move of ${pc(setMove)} gives ${pbMult}x Sep-28E book, a multiple Bandhan last traded at in mid-2022, before the second micro-loan stress round. This is the stock-specific de-rating pattern GAM Research has flagged before (HAVELLS, BATAINDIA, CLEAN): we publish on the rule as written and show the alternatives.` },
    { exhibit: { type: 'table', title: 'Sensitivity: the multiple under other windows and sets (on Sep-28E book)', head: ['Case', 'Own median (x)', 'Set move', 'Multiple (x)', 'Target (₹)', 'vs CMP'], rows: [
      { hl: true, cells: ['**Base: house rule (all dates), four-bank set**', `**${pbAll}**`, `**${pc1(setMove)}**`, `**${pbMult}**`, '**{{dcf.tp|inr}}**', '**{{dcf.upside|chg}}**'] },
      ...sens.map(s => [s.k, n2(s.base), pc1(s.move), n1(s.mult), `₹${n0(s.tp)}`, pc(s.up)]),
      ['Street median target', '–', '–', n2(streetMult), `₹${n0(tpMed)}`, pc((tpMed / price - 1) * 100)],
    ], source: `GAM Research; FEDERALBNK.bankset.js. Post-break and 12-month windows pair Bandhan's own median with the set's move over the same window (${pc1(movePost)} since Apr-2024, ${pc1(moveLast12)} over 12 months). Pre-break window (Apr-2021 to Mar-2024) median ${pbPre}x.` } },
    { callout: `**The value we would underwrite: ~₹${n0(underwrite)} (HOLD-type, ${pc((underwrite / price - 1) * 100)}).** That is the last 12 months' forward multiple (${pbLast12}x) with the set's same-window move (${pc1(moveLast12)}), close to the street median (₹${n0(tpMed)}) and between residual income (₹${n0(riV)}) and P/E (₹${n0(peV)}). The published rating follows the rule (${rating}, {{dcf.tp|inr}}); a reader should know that it rests on Bandhan returning to a multiple it has not traded at since mid-2022, which needs ROE back toward the mid-teens.` },
    { pair: [
      { type: 'line', title: `One-year-forward P/B: ${n1(fwdPbNow)}x now; ${pbMult}x was last seen in mid-2022`, unit: `Price ÷ next full-year book (x); orange line = our ${pbMult}x`, x: fwdPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: pbPost, text: `Since Apr-2024: ${pbPost}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Mid-size and large banks: P/B vs own median (30-Sep-2026)', unit: 'Trailing P/B ÷ own median since Apr-2021 − 1 (%)', x: peerRows.map(r => nameOf(r.sym)), series: [{ name: 'Move', values: peerRows.map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Bandhan Bank', source: 'FEDERALBNK.bankset.js (Screener.in book values, NSE close)' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${methods[0].multiple.bull}x (pre-break median × set move).`],
      { hl: true, cells: ['**Base (house rule)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +14/15/15%; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${methods[0].multiple.bear}x (post-break median × same-window set move).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 8%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: 'Banks at the 30-Sep-2026 close (P/B on last published book)', head: ['Bank', 'Basis', 'P/B (x)', 'Own median since Apr-2021 (x)', 'Move', 'In the set?'], rows: peerRows.map(r => [r.sym === 'BANDHANBNK' ? '**Bandhan Bank**' : nameOf(r.sym), r.basis, n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), BS.EXCLUDED[r.sym] ? 'No (distorted)' : BS.LARGE.includes(r.sym) ? 'Sensitivity' : 'Yes']), source: 'FEDERALBNK.bankset.js; Screener.in; NSE close. Trailing P/B = price ÷ last book published on or before the date' } },
  ],
};

module.exports = { valuation, ...require('./BANDHANBNK.part6b') };
