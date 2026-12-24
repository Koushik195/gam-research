// IndusInd Bank report, part 6: valuation (street table, multiple derivation with the bank set, sensitivities, forward
// P/B chart, scenarios, peers). Risks, glossary and statement notes are in part6b.
const X = require('./INDUSINDBK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, pbAll, pbPre, pbPost, pbCeo, pbP75, exactAll, byFy,
  setMove, setMove5, movePost, SET, selfMove, peerRows, nameOf, sens, rating, ST, tpMed, streetMult, underwrite, underwriteMult, fwdPb, fwdPbNow, abv26, eclHit, BS, BREAK } = X;

const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const methods = AS.valuation.blend.methods;
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const setTxt = SET.rows.map(r => `${nameOf(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`).join(', ');
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the house rule gives ${pbMult}x Sep-28E book ({{dcf.tp|inr}}); we flag it, because the post-scandal multiple, the street and the cross-checks say ₹600-1,250`,
  blocks: [
    ...streetBlocks('INDUSINDBK', {
      rating, noOurEps: true,
      streetIntro: `Brokers that disclose a method value IndusInd on **price to book value (P/B)** or adjusted book (P/ABV, book less net NPAs): JM Financial 1.2x FY28E book, ICICI Securities ~1.1x, Equirus 1.1x FY28E ABV, Nuvama 1.5x Jun-28E ABV, Jefferies 1.3x Sep-28E book. We use P/B on Sep-28E book (half FY28E, half FY29E), as the bank-set note (FEDERALBNK.ctx.js) sets for the private banks. P/ABV would differ little: net NPA is ₹3,169 cr at Mar-26 (₹${n0(bookLessAbv())} a share; ABV ~₹${n0(abv26)}). Targets as they stood on ${ASOF_TXT}.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating || '–', s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'House rule BUY; we would underwrite ~₹' + n0(underwrite) + ' (see below)',
      streetSource: 'Business Today (23-Jul-2026, 29-Sep-2026), Republic (23-Jul-2026), Trade Brains (23-Jul-2026), JM Financial note (22-Jul-2026), ICICI Securities note (3-Aug-2026). n.d. = method not disclosed in the sources we saw',
      derivationIntro: `House rule (PLAYBOOK §4/§7b, bank-set note): the stock's own one-year-forward P/B median since April 2021 (all dates: book does not collapse, so LENDER-NOTES removes no trough years for P/B) × how far the mid-size bank set has moved against its own P/B medians by ${ASOF_TXT}. IndusInd is outside the set (excluded as distorted: loss quarters Q4FY25 and Q2FY26, FY26 EPS 90% below FY24), so it takes the move of all four usable banks.`,
      derivation: [
        ['1. Own history', `Forward P/B (house series): median ${pbAll}x since Apr-2021 (all dates). By forward year: ${byFy.map(([y, v]) => `${y} ${n2(v)}x`).join(', ')}. Exact weekly series ${n2(exactAll)}x. Before the 10-Mar-2025 disclosure ${pbPre}x; since then ${pbPost}x; since the new CEO ${pbCeo}x. Now ${n1(fwdPbNow)}x our FY28E book`, `Starting point: ${pbAll}x`],
        ['2. Turnaround / trough', 'Turnaround rule not applied: FY25 (EPS ₹33.06) and FY26 (₹11.41) were profit years with loss quarters, the break was downward, and no full recovery year has been completed, so there is no "1 April after the first full recovery year" inside the window (RBLBANK applied it after an FY22 loss year). No trough years for P/B (LENDER-NOTES)', `Kept: ${pbAll}x since Apr-2021`],
        ['3. Bank-set move', `Trailing P/B vs own median since Apr-2021 at the ${ASOF_TXT} close: ${setTxt}; median ${pc1(setMove)} (five-year window ${pc1(setMove5)}). Excluded as distorted: IDFC First, RBL, Bandhan, Yes and IndusInd itself`, `${pbAll}x × ${(1 + setMove / 100).toFixed(3)} = ${n2(pbAll * (1 + setMove / 100))}x → **${pbMult}x Sep-28E book**`],
        ['4. IndusInd\'s own move', `IndusInd trades at ${n2(X.self.pbNow)}x trailing book vs its own ${n2(X.self.medTrail)}x median (${pc1(selfMove)}): the opposite of the set`, 'Not used in the base (§7c: no blending of the stock\'s own move); flagged'],
        ['5. Returns', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} (FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B at a 12% long-run ROE: ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, `Returns support ~0.7-1.1x book, not ${pbMult}x`],
        ['6. Street', `Median target ₹${n0(tpMed)} = ${n2(streetMult)}x our Sep-28E book`, 'The street prices IndusInd near its post-scandal multiple'],
      ],
      derivationSource: `Screener.in (prices and book to ${ASOF_TXT}), FEDERALBNK.bankset.js (bank set), broker notes, GAM Research`,
      crossNote: `**What the cross-checks tell us.** Justified P/B (₹${n0(jpbV)}) and residual income (₹${n0(riV)}) use a ${n1(V.ke)}% cost of equity and a 12% long-run ROE; both sit below the price, because our ROE stays under the cost of equity to FY29E. P/E at ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} (the street's implied multiple: JM's and ICICI Securities' targets ÷ their FY28E EPS) gives ₹${n0(peV)}. The own forward P/E history is unusable (FY25-FY26 EPS collapsed). At ₹${n0(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income).`,
    }),
    { h: 'Why we flag the house target, and the value we would underwrite' },
    { p: `The rule reads IndusInd's de-rating as upside. Its forward P/B was 1.4-1.7x in 2021-2024, when it reported a 10-15% ROE, part of which turned out to be booked income that did not exist. Since the 10-Mar-2025 disclosure it has traded at ${pbPost}x, while the mid-size banks it is measured against re-rated. Multiplying a since-2021 median that is mostly pre-scandal by a set move of ${pc(setMove)} gives ${pbMult}x Sep-28E book, a level it touched only at its Jan-2024 peak (2.0x) since 2021, for a bank we expect to earn a single-digit ROE. This is the stock-specific de-rating pattern GAM Research has flagged before (HAVELLS, BATAINDIA, BANDHANBNK): we publish on the rule as written and show the alternatives.` },
    { exhibit: { type: 'table', title: 'Sensitivity: the multiple under other windows and sets (on Sep-28E book)', head: ['Case', 'Own median (x)', 'Set move', 'Multiple (x)', 'Target (₹)', 'vs CMP'], rows: [
      { hl: true, cells: ['**Base: house rule (all dates), four-bank set**', `**${pbAll}**`, `**${pc1(setMove)}**`, `**${pbMult}**`, '**{{dcf.tp|inr}}**', '**{{dcf.upside|chg}}**'] },
      ...sens.map(s => [s.k, n2(s.base), pc1(s.move), n2(s.mult), `₹${n0(s.tp)}`, pc(s.up)]),
      ['ECL transition hit (1-1.5% of loans) taken off book, base multiple', '–', '–', n2(pbMult), `₹${n0(V.tp - eclHit[1] * pbMult)}-${n0(V.tp - eclHit[0] * pbMult)}`, '–'],
      ['Street median target', '–', '–', n2(streetMult), `₹${n0(tpMed)}`, pc((tpMed / price - 1) * 100)],
    ], source: `GAM Research; FEDERALBNK.bankset.js. Post-break windows pair IndusInd's own median with the set's move over the same window (${pc1(movePost)} since 10-Mar-2025). Own 75th percentile since Apr-2021 ${pbP75}x (bull).` } },
    { callout: `**The value we would underwrite: ~₹${n0(underwrite)} (${pc((underwrite / price - 1) * 100)}).** That is the post-disclosure forward multiple (${pbPost}x since ${shortDate(BREAK)}) with the set's same-window move (${pc1(movePost)}) = ${underwriteMult}x Sep-28E book, the same as the window since the new CEO and the large-four set, and close to the street median (₹${n0(tpMed)}). On that value the stock would still be a BUY on our rule, but only just and only if the 1% ROA arrives. The published rating follows the rule (${rating}, {{dcf.tp|inr}}); a reader should know it assumes the market will pay pre-scandal multiples again.` },
    { pair: [
      { type: 'line', title: `One-year-forward P/B: ${n1(fwdPbNow)}x now; ${pbMult}x only at the Jan-2024 peak since 2021`, unit: `Price ÷ next full-year book (x); orange line = our ${pbMult}x`, x: fwdPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: pbPost, text: `Since Mar-2025: ${pbPost}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Mid-size and large banks: P/B vs own median (30-Sep-2026)', unit: 'Trailing P/B ÷ own median since Apr-2021 − 1 (%)', x: peerRows.map(r => nameOf(r.sym)), series: [{ name: 'Move', values: peerRows.map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'IndusInd Bank', source: 'FEDERALBNK.bankset.js (Screener.in book values, NSE close)' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${methods[0].multiple.bull}x (own 75th percentile × set move).`],
      { hl: true, cells: ['**Base (house rule)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +12/14/14%; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${methods[0].multiple.bear}x (post-break median × same-window set move).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 8%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: 'Banks at the 30-Sep-2026 close (P/B on last published book)', head: ['Bank', 'Basis', 'P/B (x)', 'Own median since Apr-2021 (x)', 'Move', 'In the set?'], rows: peerRows.map(r => [r.sym === 'INDUSINDBK' ? '**IndusInd Bank**' : nameOf(r.sym), r.basis, n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), BS.EXCLUDED[r.sym] ? 'No (distorted)' : BS.LARGE.includes(r.sym) ? 'Sensitivity' : 'Yes']), source: 'FEDERALBNK.bankset.js; Screener.in; NSE close. Trailing P/B = price ÷ last book published on or before the date' } },
  ],
};
function bookLessAbv() { return X.bvps26 - abv26; }

module.exports = { valuation, ...require('./INDUSINDBK.part6b') };
