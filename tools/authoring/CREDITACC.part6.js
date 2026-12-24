// CreditAccess Grameen report, part 6: valuation (street table, multiple derivation with the widened peer set, the
// stock-specific de-rating flag and the value we would underwrite, forward P/B chart, scenarios, sensitivities, peers).
// Risks, glossary and statement notes are in part6b.
const X = require('./CREDITACC.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, pbAll, pbPre, pbPost, pbLast12, pbPostMin, exactAll, fmPe,
  setMove, setPeMove, movePost, moveLast12, SET, selfMove, P, PEERS, nameOf, sens, underwrite, rating, ST, shortDate, tpMed, onSep28, streetOnOurs, fwdPbChart, fwdPbNow, trailPbNow } = X;

const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const methods = AS.valuation.blend.methods;
const setTxt = SET.map(s => `${nameOf(s)} ${n2(P[s].pb)}x vs ${n2(P[s].pbMed)}x (${pc1(P[s].pbVs)})`).join(', ');
const streetMult = tpMed / bvSep28;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the house rule gives ${pbMult}x Sep-28E book ({{dcf.tp|inr}}); we would underwrite ~₹${n0(underwrite.tp)}`,
  blocks: [
    ...streetBlocks('CREDITACC', {
      rating, noOurEps: true,
      streetIntro: `The two brokers that disclose a method value CreditAccess on **price to book value (P/B)**: Motilal Oswal 2.5x Mar-28E book and ICICI Direct 2.5x FY28E book. P/B is the standard yardstick for lenders and the right one here: earnings swing with the credit cycle (EPS ₹90.7 in FY24, ₹33.3 in FY25), book does not. We use P/B on the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Net NPAs are ₹${n0(X.Q1.nnpa / 100 * X.Q1.aum)} cr or so (~${n0(X.Q1.nnpa / 100 * X.Q1.aum / X.Q1.equity * 100)}% of book), so adjusted book would barely differ. Targets are as they stood on ${ASOF_TXT}.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: `House rule HOLD; we would underwrite ~₹${n0(underwrite.tp)} (see below)`,
      streetSource: 'Motilal Oswal via InvestmentGuru India; ICICI Direct (note PDF); Axis Direct, ICICI Securities, Emkay, Deven Choksey and Geojit via Trendlyne. n.d. = method not disclosed in the sources we saw',
      derivationIntro: `House rule (PLAYBOOK §4/§7b, LENDER-NOTES): the stock's own one-year-forward P/B median since April 2021 (all dates; book does not collapse in a bad year, so no trough years are removed for P/B) × how far its peer set has moved against its own P/B medians by ${ASOF_TXT}. Listed microfinance peers are too few: Bandhan Bank (still about half micro-loans) is usable; Five-Star listed in Nov-2022 and has no five-year median; Fusion and Spandana are not in our data. Under the thin-peer rule we widen the set to the retail NBFCs brokers compare CreditAccess with: Cholamandalam, Poonawalla and Bajaj Finance.`,
      derivation: [
        ['1. Own history', `Forward P/B (house series): median ${pbAll}x since Apr-2021 (exact weekly series ${n2(exactAll)}x); ${pbPre}x before the stress (Apr-2021 to Sep-2024), ${pbPost}x since Oct-2024 (low ${pbPostMin}x), ${pbLast12}x over the last 12 months. Now ${n1(fwdPbNow)}x our FY28E book, ${n1(trailPbNow)}x Mar-26 book`, `Starting point: ${pbAll}x`],
        ['2. Set move', `Trailing P/B (exact book) at the ${ASOF_TXT} close vs own median since Sep-2021: ${setTxt}; median ${pc1(setMove)}`, `${pbAll}x × ${(1 + setMove / 100).toFixed(3)} = ${n2(pbAll * (1 + setMove / 100))}x → **${pbMult}x Sep-28E book**`],
        ['3. CreditAccess\'s own move', `${n2(P.CREDITACC.pb)}x vs its ${n2(P.CREDITACC.pbMed)}x median (${pc1(selfMove)}): about the same as the set over five years`, 'Not used (§7c); shown as a sensitivity row'],
        ['4. Returns', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} (FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B at an 18% through-cycle ROE: (18 − 10) ÷ (${n1(V.ke)} − 10) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, `Returns support ~2.2x Sep-27E book, ~1.8x Sep-28E: in line`],
        ['5. Street', `Median target ₹${n0(tpMed)} = ${n2(streetMult)}x our Sep-28E book; the brokers' 2.5x FY28E book is ≈${n1(onSep28(2.5))}x on our Sep-28E book (₹${n0(streetOnOurs)})`, 'Every broker is above the rule; all notes predate the August-September fall'],
      ],
      derivationSource: `Screener.in (prices and book value per share to ${ASOF_TXT}), NSE close, broker notes, GAM Research`,
      crossNote: `**What the cross-checks tell us.** P/E at ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} (own forward P/E median ${fmPe.median}x since 2021 × the set's P/E move ${pc1(setPeMove)}) gives ₹${n0(peV)}; justified P/B ₹${n0(jpbV)} and residual income ₹${n0(riV)}, both at a ${n1(V.ke)}% cost of equity and an 18% long-run ROE. All four methods land within ₹1,370-1,470. At ₹${n0(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income), a little below our 18%.`,
    }),
    { h: 'A stock-specific de-rating: why we flag the rule, and the value we would underwrite' },
    { p: `The rule takes CreditAccess's five-year median (${pbAll}x) and cuts it by the set's ${pc(setMove)} move. Over five years that is fair: CreditAccess itself is ${pc(selfMove)} against its own median, about the same as the set. But the shape is different. Its forward P/B broke in Oct-2024 when the microfinance stress began, from a ${pbPre}x median before to ${pbPost}x after, while most of the set's move predates it (since Oct-2024 the set moved only ${pc1(movePost)}). Applying a five-year set move to a median that is two-thirds pre-stress mixes the two. This is the stock-specific de-rating pattern GAM Research has flagged before (HAVELLS, BANDHANBNK): we publish on the rule as written and show the alternatives.` },
    { exhibit: { type: 'table', title: 'Sensitivity: the multiple under other windows and sets (on Sep-28E book)', head: ['Case', 'Own median (x)', 'Set move', 'Multiple (x)', 'Target (₹)', 'vs CMP'], rows: [
      { hl: true, cells: ['**Base: house rule (all dates), four-lender set**', `**${pbAll}**`, `**${pc1(setMove)}**`, `**${pbMult}**`, '**{{dcf.tp|inr}}**', '**{{dcf.upside|chg}}**'] },
      ...sens.map(s => (s === underwrite ? { hl: true, cells: [`**${s.k} (the value we would underwrite)**`, `**${n2(s.base)}**`, `**${pc1(s.move)}**`, `**${n1(s.mult)}**`, `**₹${n0(s.tp)}**`, `**${pc(s.up)}**`] } : [s.k, n2(s.base), pc1(s.move), n1(s.mult), `₹${n0(s.tp)}`, pc(s.up)])),
      ['Street median target', '–', '–', n2(streetMult), `₹${n0(tpMed)}`, pc((tpMed / price - 1) * 100)],
    ], source: `GAM Research; Screener.in. Window rows pair CreditAccess's own median with the set's move over the same window (${pc1(movePost)} since Oct-2024, ${pc1(moveLast12)} over 12 months). Ten-lender set: Bajaj Finance, Cholamandalam, Shriram, Muthoot, SBI Cards, Manappuram, L&T Finance, M&M Financial, Aditya Birla Capital, Poonawalla.` } },
    { callout: `**The value we would underwrite: ~₹${n0(underwrite.tp)} (${pc(underwrite.up)}, also a HOLD).** That is the post-stress forward multiple (${pbPost}x since Oct-2024) with the set's same-window move (${pc1(movePost)}): ${underwrite.mult}x Sep-28E book. It sits within the cross-checks (₹${n0(mv('pb').value)}-${n0(riV)}) and well below the street (₹${n0(tpMed)}). The rating is the same either way. The result is sensitive to the peer set: with the ten-lender set used in our Poonawalla report the rule gives ₹1,590 (BUY); with Bandhan alone ₹1,220 (HOLD).` },
    { pair: [
      { type: 'line', title: `One-year-forward P/B: ${pbPre}x before the stress, ${pbPost}x since`, unit: `Price ÷ next full-year book (x); orange line = our ${pbMult}x`, x: fwdPbChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPbChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: pbAll, text: `Median since 2021: ${pbAll}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share; GAM estimates FY27-28E; last point = 30-Sep-2026 close' },
      { type: 'hbar', title: 'Lenders: P/B vs own five-year median (30-Sep-2026)', unit: 'Trailing P/B ÷ own median since Sep-2021 − 1 (%)', x: PEERS.filter(p => p.symbol !== 'FIVESTAR').map(p => nameOf(p.symbol)), series: [{ name: 'Move', values: PEERS.filter(p => p.symbol !== 'FIVESTAR').map(p => Math.round(p.pbVs * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'CreditAccess Grameen', source: 'Screener.in book values, NSE close; GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${methods[0].multiple.bull}x (pre-stress median, no factor).`],
      { hl: true, cells: ['**Base (house rule)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `AUM +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}; NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${methods[0].multiple.bear}x (the low since Oct-2024).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 10%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: 'Listed lenders at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'P/B (x)', 'vs 5-yr median P/B', 'P/E (x)', 'vs 5-yr median P/E', 'ROE FY26', 'ROA FY26', 'In the set?'], rows: PEERS.map(p => [p.symbol === 'CREDITACC' ? '**CreditAccess Grameen**' : nameOf(p.symbol), n0(p.mcapCr), n2(p.pb), p.symbol === 'FIVESTAR' ? 'n.m.' : pc(p.pbVs), p.pe != null ? n1(p.pe) : 'n.a.', p.symbol === 'FIVESTAR' || p.peVs == null ? 'n.m.' : pc(p.peVs), `${n1(p.roe)}%`, `${n2(p.roa)}%`, p.symbol === 'CREDITACC' ? '–' : SET.includes(p.symbol) ? 'Yes' : p.symbol === 'FIVESTAR' ? 'Sensitivity' : 'Ten-lender row']), source: `Screener.in (consolidated where available; Bandhan, Five-Star, SBI Cards, Aditya Birla Capital standalone); P/B on exact book, P/E scaled to the NSE close on ${ASOF_TXT}; ROA on total assets. Five-Star listed Nov-2022: its median covers under four years (n.m.). Bandhan's and Manappuram's P/E are inflated by depressed FY26 earnings.` } },
  ],
};

module.exports = { valuation, ...require('./CREDITACC.part6b') };
