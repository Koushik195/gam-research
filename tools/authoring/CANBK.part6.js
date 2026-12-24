// Canara Bank report, part 6: valuation (street table, multiple derivation with the PSU-bank set,
// sensitivities, forward P/B chart, scenarios, peers) and the subsidiaries SOTP cross-check. Risks, glossary, notes in part6b.
const X = require('./CANBK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, shares, mv, pbMult, bvSep28, peMult, epsSep28, PB21, PB5, PBpost, PB12, PBpre, fmPb, byFy, PE21,
  setMove, setMove5, movePost, move12, largeMove, SET, selfMove, peerRows, nameOf, PS, sens, rating, ST, shortDate, tpMed, streetMult, streetOnOurs, abvRatio,
  fwdPbChart, fwdPbNow, trailPbNow, STAKES, stakeMv, stakeCost, sotpAdd, tpAt } = X;

const underwrite = sens[2].tp;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const methods = AS.valuation.blend.methods;
const setTxt = SET.rows.map(r => `${nameOf(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`).join(', ');
const exTxt = Object.entries(PS.EXCLUDED).map(([s, w]) => `${nameOf(s)} (${w})`).join('; ');

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the house rule gives ${pbMult}x Sep-28E book ({{dcf.tp|inr}}); we flag it, because the post-2024 multiple and the street say ₹${n0(underwrite)}-${n0(tpMed)}`,
  blocks: [
    ...streetBlocks('CANBK', {
      rating, noOurEps: true,
      streetIntro: `Brokers that disclose a method value Canara on **price to adjusted book (P/ABV: book less net NPAs)**: Motilal Oswal 1.1x Mar-28E ABV plus ₹13 a share for listed subsidiaries, PL Capital 1.0x Mar-28E ABV. We use P/B on the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), as the PSU-bank set note (SBIN.ctx.js) sets. Our book is Screener's net worth, which includes revaluation and other reserves the bank leaves out of its own ₹${n1(X.coBv)} book per share; the bank's ABV is ~${Math.round(abvRatio * 100)}% of our book at Jun-2026, so the street's 1.0x ABV is ~${n2(abvRatio)}x on our basis. Targets are as they stood on ${ASOF_TXT}.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'House rule ' + rating + '; we would underwrite ~₹' + n0(underwrite) + ' (see below)',
      streetSource: 'PL Capital note (28-Jul-2026), Investment Guru India (Motilal Oswal summary, 28-Jul-2026), Trendlyne (BOBCAPS), multibagg.ai (Elara, Morgan Stanley; 12-May-2026). n.d. = method not disclosed in the sources we saw',
      derivationIntro: `House rule (PLAYBOOK §4/§7b, PSU-bank set note): the stock's own one-year-forward P/B median since April 2021 (all dates: P/B has no trough years, LENDER-NOTES) × how far the PSU-bank set has moved against its own P/B medians by ${ASOF_TXT}. Canara is in the set, so it is excluded as self.`,
      derivation: [
        ['1. Own history', `Forward P/B: median ${n2(PB21.med)}x since Apr-2021 (house series ${fmPb.median}x); 25th-75th percentile ${n2(PB21.p25)}-${n2(PB21.p75)}x. By forward year: ${byFy.map(([y, v]) => `${y} ${n2(v)}x`).join(', ')}. Now ${n2(fwdPbNow)}x our FY28E book`, `Starting point: ${n2(PB21.med)}x`],
        ['2. Trough years', 'Not applied to P/B (LENDER-NOTES). Per-share history is split-adjusted (1:5, May-2024) on both price and book, so the ratio is unaffected', 'None removed'],
        ['3. PSU-set move', `Trailing P/B vs own median since Apr-2021 at the ${ASOF_TXT} close: ${setTxt}; median ${pc1(setMove)} (five-year window ${pc1(setMove5)}). Excluded as distorted: ${exTxt}`, `${n2(PB21.med)}x × ${(1 + setMove / 100).toFixed(3)} = ${n2(PB21.med * (1 + setMove / 100))}x → **${pbMult}x Sep-28E book**`],
        ['4. Canara\'s own move', `Canara trades at ${n2(X.self.pbNow)}x trailing book vs its own ${n2(X.self.medTrail)}x median (${pc1(selfMove)})`, 'Not used in the base (§7c); a sensitivity row'],
        ['5. Returns', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} (FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B at a 14% long-run ROE: ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, `Returns support ~1x book, above ${pbMult}x`],
        ['6. Street', `Median target ₹${n0(tpMed)} = ${n2(streetMult)}x our Sep-28E book; PL's 1.0x ABV on our book = ₹${n0(streetOnOurs)}`, 'The street prices Canara at its post-2024 multiple or above'],
      ],
      derivationSource: `Screener.in (prices and book to ${ASOF_TXT}; Canara standalone), SBIN.psuset.js (PSU-bank set), broker notes, GAM Research`,
      crossNote: `**What the cross-checks tell us.** Justified P/B (₹${n0(jpbV)}) and residual income (₹${n0(riV)}) use a ${n1(V.ke)}% cost of equity and a 14% long-run ROE; both sit above the price. P/E at ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} (own forward P/E median since 2021, ${n1(PE21.med)}x) gives ₹${n0(peV)}. At ₹${n0(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income). The listed subsidiaries are worth ~₹${n0(sotpAdd)} a share net (next chapter); we do not add them, because Canara's own P/B history already carries them.`,
    }),
    { h: 'Why we flag the house target, and the value we would underwrite' },
    { p: `The rule reads Canara's re-rating as downside. Its forward P/B rose from ~0.4-0.5x in 2021-23 (forward-year median ${n2(PBpre.med)}x to Mar-2023) to ${n2(PBpost.med)}x since April 2024, because ROE rose from 13% (FY22) to 20%+ (FY23-FY26) as bad loans were cleaned up. A since-2021 median that is over a third pre-clean-up gives ${pbMult}x Sep-28E book, a multiple Canara last traded at briefly in April-May 2025. Against that, our own forecasts have ROE falling to ~13% by FY29E (ECL, lower treasury and recovery income), which argues for some de-rating from today's ${n2(fwdPbNow)}x. This is the regime-break pattern GAM Research has flagged before (HAVELLS, BANDHANBNK): we publish on the rule as written and show the alternatives.` },
    { exhibit: { type: 'table', title: 'Sensitivity: the multiple under other windows and sets (on Sep-28E book)', head: ['Case', 'Own median (x)', 'Set move', 'Multiple (x)', 'Target (₹)', 'vs CMP'], rows: [
      { hl: true, cells: ['**Base: house rule (exact series since Apr-2021), PSU set**', `**${n2(PB21.med)}**`, `**${pc1(setMove)}**`, `**${pbMult}**`, '**{{dcf.tp|inr}}**', '**{{dcf.upside|chg}}**'] },
      ...sens.map(s => [s.k, n2(s.base), pc1(s.move), n2(s.mult), `₹${n0(s.tp)}`, pc(s.up)]),
      ['Street median target', '–', '–', n2(streetMult), `₹${n0(tpMed)}`, pc((tpMed / price - 1) * 100)],
    ], source: `GAM Research; SBIN.psuset.js. Post-2024 and 12-month windows pair Canara's own median (${n2(PBpost.med)}x, ${n2(PB12.med)}x) with the set's move over the same window (${pc1(movePost)}, ${pc1(move12)}). Five-year median ${n2(PB5.med)}x. Large four private banks: ${pc1(largeMove)}.` } },
    { callout: `**The value we would underwrite: ~₹${n0(underwrite)} (${pc((underwrite / price - 1) * 100)}; HOLD-type).** That is Canara's post-April-2024 forward multiple (${n2(PBpost.med)}x) with the PSU set's same-window move (${pc1(movePost)}), i.e. ${n2(sens[2].mult)}x Sep-28E book. It sits between the house target and the street median (₹${n0(tpMed)}), and allows for ROE drifting down to ~13%. The published rating follows the rule (${rating}, {{dcf.tp|inr}}).` },
    { pair: [
      { type: 'line', title: `One-year-forward P/B: ${n2(fwdPbNow)}x now; ${pbMult}x was last seen in May 2025`, unit: `Price ÷ next full-year book (x); orange line = our ${pbMult}x`, x: fwdPbChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPbChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PBpost.med * 100) / 100, text: `Since Apr-2024: ${n2(PBpost.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share (standalone); GAM estimates FY27-28E' },
      { type: 'hbar', title: 'PSU and large banks: P/B vs own median (30-Sep-2026)', unit: 'Trailing P/B ÷ own median since Apr-2021 − 1 (%)', x: peerRows.map(r => nameOf(r.sym)), series: [{ name: 'Move', values: peerRows.map(r => Math.round(r.moveTrail * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Canara Bank', source: 'SBIN.psuset.js (Screener.in book values, NSE close)' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${methods[0].multiple.bull}x (own 75th percentile × set move).`],
      { hl: true, cells: ['**Base (house rule)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +14/13/13%; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}} (ECL from FY28E); ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${methods[0].multiple.bear}x (own 25th percentile × set move).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', head: ['P/B \\ book', ...['Bear', 'Base', 'Bull'].map((c, i) => `${c} ₹${n1(V.sensPrimary.metrics[i])}`)], rows: [0.5, 0.6, 0.7, 0.8, 0.9, 1.0].map(x => {
        const cells = [`${x.toFixed(2)}x`, ...V.sensPrimary.metrics.map(b => `₹${n0(Math.round(x * b / 5) * 5)}`)];
        return x === pbMult ? { hl: true, cells } : cells; }), source: 'GAM Research. 0.1x steps (the engine\'s default ±0.5x grid runs below zero for a sub-1x bank)' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 8%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: 'Banks at the 30-Sep-2026 close (P/B on last published book)', head: ['Bank', 'Basis', 'P/B (x)', 'Own median since Apr-2021 (x)', 'Move', 'In the set?'], rows: peerRows.map(r => [r.sym === 'CANBK' ? '**Canara Bank**' : nameOf(r.sym), r.basis, n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), r.sym === 'CANBK' ? 'Self' : PS.EXCLUDED[r.sym] ? 'No (distorted)' : PS.LARGE.includes(r.sym) ? 'Sensitivity' : 'Yes']), source: 'SBIN.psuset.js; Screener.in; NSE close. Trailing P/B = price ÷ last book published on or before the date' } },
  ],
};

const subsidiaries = {
  id: 'subsidiaries', nav: 'Subsidiaries (SOTP check)', kicker: 'Valuation', title: `Listed stakes: worth ~₹${n0(sotpAdd)} a share net of a 20% holding discount; a cross-check, not an add-on`,
  blocks: [
    { p: `Canara Robeco AMC and Canara HSBC Life listed in October 2025; the bank sold down from 51% to 38% and 36.5% in the offers for sale and booked a ₹1,930 cr net gain in Q3FY26. With its 29.99% of Can Fin Homes, the three listed stakes were worth ₹${n0(stakeMv)} cr at the 30-Sep-2026 close, ₹${n1(stakeMv / shares)} a share. Less a 20% holding discount (§7c) and their ₹${n0(stakeCost)} cr carrying cost in the bank's book, they add ~₹${n0(sotpAdd)} a share, ~${Math.round(sotpAdd / price * 100)}% of the price. Motilal Oswal adds ₹13. We do not add them to the target: Canara's own P/B history, the base of the rule, already contains the market's value of these stakes, so adding them would count it twice.` },
    { exhibit: { type: 'table', title: 'Listed stakes at the 30-Sep-2026 close', head: ['Company', 'Stake (%)', 'Shares (cr)', 'Close (₹)', 'Value of stake (₹ cr)', '₹ per Canara share', 'Share count source'], rows: [
      ...STAKES.map(s => [s.name, n2(s.pct), n2(s.sharesCr), n1(s.close), n0(s.mv), n1(s.mv / shares), s.src]),
      { hl: true, cells: ['**Total**', '', '', '', `**${n0(stakeMv)}**`, `**${n1(stakeMv / shares)}**`, ''] },
      ['Less 20% holding discount', '', '', '', `−${n0(stakeMv * 0.2)}`, `−${n1(stakeMv * 0.2 / shares)}`, ''],
      ['Less carrying cost of subsidiaries and JVs', '', '', '', `−${n0(stakeCost)}`, `−${n1(stakeCost / shares)}`, 'Q4FY26 presentation'],
      { hl: true, cells: ['**Net value above book**', '', '', '', `**${n0(stakeMv * 0.8 - stakeCost)}**`, `**${n1(sotpAdd)}**`, ''] },
    ], source: 'Screener.in, NSE close 30-Sep-2026; Q1FY27 presentation (stakes); GAM Research. Unlisted subsidiaries and the regional rural banks are left at book' } },
    { callout: `**If you prefer a sum of parts:** the core bank at the rule's ${pbMult}x plus the stakes gives ~₹${n0(tpAt(pbMult) + sotpAdd)}; at the post-2024 ${n2(sens[2].mult)}x, ~₹${n0(underwrite + sotpAdd)}. Neither changes the rating band by much.` },
  ],
};

module.exports = { valuation, subsidiaries, ...require('./CANBK.part6b') };
