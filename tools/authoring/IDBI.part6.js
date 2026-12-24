// IDBI Bank report, part 6: valuation (deal references as the street, multiple derivation with the PSU-set move,
// sensitivity rows incl. the deal price, forward P/B and P/E charts, cross-checks, scenarios, peers). Risks, glossary
// and statement notes are in part6b.
const X = require('./IDBI.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, x2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB21, PB5, PB23, PBpre, PE21, fwdPb, fwdPe,
  fwdPbNow, trailPbNow, PEERS, SET, SET5, SET23, LARGE, ALL, own, sens, rating, ST, tpAt, deal, SALE, bvps26, Q1, PS } = X;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const P = Object.fromEntries(PEERS.map(p => [p.sym, p]));
const short = s => s === 'State Bank of India' ? 'SBI' : s.replace(/ of India| Bank/g, '').replace('Punjab National', 'PNB').replace('Jammu and Kashmir', 'J&K').trim();
const mvTxt = SET.syms.map(s => `${short(P[s].name)} ${pc1(P[s].mv21)}`).join(', ');
const sensRow = (name, mult, note) => [name, `${x2(mult)}x`, `₹${n0(tpAt(mult))}`, pc((tpAt(mult) / price - 1) * 100), note];
const d = s => s.split('-').reverse().join('-');

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}, ${pc((V.tp / deal.bid - 1) * 100)} vs the reported bid; returns-based checks are far lower`,
  blocks: [
    ...streetBlocks('IDBI', {
      rating, noOurEps: true,
      streetIntro: `No broker published a dated rating or target on IDBI in the year to ${ASOF_TXT} that we could find (Trendlyne's list ends in 2020). The only valuation references were press reports of the Fairfax bid in the strategic sale; we show them in place of broker targets. They are bids for a 60.72% controlling stake, not forecasts, and none had been confirmed by the government, Fairfax or the bank by ${ASOF_TXT}.`,
      street: ST.map(s => [`${s.broker} (${d(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'A heavily capitalised bank whose FY26 profit included large one-offs; ROE ~9% on core earnings; sale outcome open',
      streetSource: 'Business Today (25-Jun-2026, citing Moneycontrol; 15-Jul-2026, citing The Economic Times); PTI (25-Sep-2026)',
      derivationIntro: `House rule (PLAYBOOK §4/§7b; PSU-bank set note at the top of SBIN.ctx.js): own one-year-forward P/B median × the PSU set's P/B move, on Sep-28E book (half FY28E, half FY29E). IDBI-specific points. (1) Turnaround rule: IDBI lost money in FY16-FY20; FY21 was the first full profit year, so the window starts 1-Apr-2021, the same as the default. (2) Deal price: the street has no other anchor, but the bid was neither confirmed nor approved, and a minority holder receives it only through an open offer if the sale completes; so it is a cross-check and a sensitivity row, not the primary method. (3) The stock re-rated from late 2023 as profits jumped and the sale advanced; that window is a flagged row.`,
      derivation: [
        ['1. Own history', `Forward P/B (all weekly closes, exact book): median ${x2(PB21.med)}x since Apr-2021 (25th-75th percentile ${x2(PB21.p25)}-${x2(PB21.p75)}x); ${x2(PB5.med)}x over five years; ${x2(PB23.med)}x since Oct-2023; ${x2(PBpre.med)}x in FY17-FY21 (loss years and recovery). ${x2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${x2(PB21.med)}x`],
        ['2. PSU-set move (same window)', `Trailing P/B on ${ASOF_TXT} vs own median since Apr-2021: ${mvTxt} (median ${pc1(SET.move)}). Excluded as distorted (set note): Central Bank (FY21 loss), UCO (trailing P/E up to 114x), and IDBI itself (own move ${pc1(own.moveTrail)})`, `${x2(PB21.med)}x × ${(1 + SET.move / 100).toFixed(3)} = ${x2(PB21.med * (1 + SET.move / 100))}x → **${pbMult}x** (nearest 0.05x)`],
        ['3. Growth and returns', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} FY27-29E vs a ${n1(V.ke)}% cost of equity; advances +15% / +14% / +13%`, 'Returns argue for a multiple below 1x; we do not adjust the base (§7c), see cross-checks'],
        ['4. Peers', `SBI ${x2(P.SBIN.pb)}x (FY26 ROE ${n1(P.SBIN.roe)}%), Bank of Baroda ${x2(P.BANKBARODA.pb)}x (${n1(P.BANKBARODA.roe)}%), Canara ${x2(P.CANBK.pb)}x (${n1(P.CANBK.roe)}%), Indian Bank ${x2(P.INDIANB.pb)}x (${n1(P.INDIANB.roe)}%); IDBI ${x2(trailPbNow)}x Mar-26 book (FY26 ROE ${n1(P.IDBI.roe)}%, much of it one-offs)`, 'IDBI trades above most state banks (all but SBI, Indian Bank, IOB and Maharashtra): the sale premium'],
        ['5. Street (deal)', `Reported Fairfax bid ₹${deal.bid} = ${x2(deal.pbScreener)}x Mar-26 book, ${x2(deal.pbBank)}x Jun-26 book (₹${n1(Q1.bvps)}), ${x2(deal.pbSep28)}x our Sep-28E book`, `Our ${pbMult}x is above the bid's multiple of Sep-28E book`],
      ],
      derivationSource: 'Screener.in weekly prices plus the 30-Sep-2026 close; book per share from the model; SBIN.psuset.js for the set; GAM Research',
      crossNote: `**What the cross-checks tell us.** Justified P/B ((ROE − g) ÷ (Ke − g) with an ${AS.valuation.sustainableRoe}% long-run ROE, 8% growth and a ${n1(V.ke)}% cost of equity) is ${x2(V.justifiedPb)}x Sep-27E book, ₹${n0(jpbV)}; residual income gives ₹${n0(riV)}. At ₹${n1(price)} the market is pricing a long-run ROE of ~{{dcf.impliedRoe|pct}}, close to management's 15% target and what Q1FY27 reported (${Q1.roe}%), but well above our ~9% once write-backs fade. P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}; own forward median since Apr-2021, no sector factor) gives ₹${n0(peV)}. The reported bid (₹${deal.bid}) sits between the returns-based values and our P/B target: a buyer paying ${x2(deal.pbBank)}x book for control is, like the market, paying for higher returns than the bank earns on core numbers today.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the rule\'s choices, and the deal price (flagged rows)', head: ['Variant', 'Multiple', 'Target', 'vs CMP', 'Why we show it'], wide: [4], rows: [
      { hl: true, cells: ['**Base: since Apr-2021 × PSU-set move**', `**${x2(pbMult)}x**`, '**{{dcf.tp|inr}}**', '**{{dcf.upside|chg}}**', 'House rule; turnaround rule gives the same window'] },
      sensRow('Since Oct-2023 (post re-rating) × same-window move', sens.post23, `Regime break (1-Dec practice); own median ${x2(PB23.med)}x, set move ${pc1(SET23.move)}`),
      sensRow('Five-year window', sens.five, `Own median ${x2(PB5.med)}x × five-year move ${pc1(SET5.move)}`),
      sensRow('No sector factor', sens.noFactor, 'Own median alone'),
      sensRow('Large four private banks\' move', sens.large, `HDFC, ICICI, Axis, Kotak: ${pc1(LARGE.move)}`),
      sensRow('All set members (incl. distorted)', sens.all, `Adds Central Bank and UCO: ${pc1(ALL.move)}`),
      [`Reported Fairfax bid (₹${deal.bid})`, `${x2(deal.pbSep28)}x`, `₹${deal.bid}`, pc(deal.vsPrice), `Press report (ET via Business Today, 15-Jul-2026); not confirmed; paid to minorities only via an open offer`],
    ], source: 'GAM Research; multiples on Sep-28E book (₹' + n1(bvSep28) + '), rounded to 0.05x' } },
    { pair: [
      { type: 'line', title: `One-year-forward P/B: our ${pbMult}x vs history`, unit: 'Price ÷ next full-year book (x) (orange line = our multiple)', x: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PB21.med * 100) / 100, text: `Median since Apr-2021: ${x2(PB21.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E' },
      { type: 'line', title: `One-year-forward P/E: ${n1(price / F.eps[1])}x now vs ${n1(PE21.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPe.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPe.filter(x => x[0] >= '2021-04-01').map(x => Math.round(x[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: Math.round(PE21.med * 10) / 10, text: `Median since Apr-2021: ${n1(PE21.med)}x` }], source: 'Screener.in prices and EPS; GAM estimates. Loss years (FY16-FY20) have no P/E' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bull}x (own 75th percentile × set move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +15% / +14% / +13%; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE ~9%; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bear}x (own 25th percentile × set move).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 8%' },
    ] },
    { exhibit: { type: 'table', title: `PSU banks at the ${ASOF_TXT} close (trailing P/B on the last published book)`, head: ['Bank', 'P/B (x)', 'Median since Apr-2021', 'vs median', 'ROE FY26', 'In the set?'], wide: [5], rows: PEERS.map(p => [p.sym === 'IDBI' ? '**IDBI Bank**' : p.name, x2(p.pb), x2(p.med21), pc1(p.mv21), `${n1(p.roe)}%`, p.sym === 'IDBI' ? 'Self' : p.excluded ? `No: ${p.excluded}` : 'Yes']), source: 'SBIN.psuset.js (Screener book value series, exact closes); ROE from Screener FY26 net profit on average equity' } },
  ],
};

module.exports = { valuation, ...require('./IDBI.part6b') };
