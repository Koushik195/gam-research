// J&K Bank report, part 6: valuation (street table, multiple derivation with the PSU-bank set move, sensitivity rows,
// forward P/B and P/E charts, cross-checks, scenarios, peers). Risks, glossary and statement notes are in part6b.
const X = require('./J&KBANK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB21, PB21raw, PB23, PB5, PB16, PE21, fwdPb, fwdPbRaw, fwdPe, fwdPbNow, trailPbNow, PEERS, SET, SET5, SET23, LARGE, ALL12, MIDPVT, sensRows, rating, ST, tpMed, tpAt, PS } = X;
const x2 = v => (Math.round(v * 100) / 100).toFixed(2);
const shortDate = d => d.split('-').reverse().join('-');
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const P = Object.fromEntries(PEERS.map(p => [p.sym, p]));
const mvTxt = SET.syms.map(s => `${P[s].name} ${pc1(P[s].mv21)}`).join(', ');
const sensRow = (name, mult, note) => [name, `${x2(mult)}x`, `₹${n0(tpAt(mult))}`, pc((tpAt(mult) / price - 1) * 100), note];
const SC = X.M.forecast.scenarios, bk = [['Bear', SC.bear.blend.methods.find(m => m.key === 'pb').metric], ['Base', bvSep28], ['Bull', SC.bull.blend.methods.find(m => m.key === 'pb').metric]];
const usablePb =SET.syms.map(s => P[s].pb).sort((a, b) => a - b), setPbMed = PS.med(usablePb);
const usableRoe = SET.syms.map(s => P[s].roe).filter(v => v != null), setRoeMed = PS.med(usableRoe);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; the stock trades well above its own history`,
  blocks: [
    ...streetBlocks('J&KBANK', {
      rating, noOurEps: true,
      streetIntro: 'The one broker with a dated 2026 note and a disclosed method, Anand Rathi, values J&K Bank on **price to book** (1.0x FY28E in May, 1.1x in July 2026), the same method used for PSU banks. Adjusted book (book less net NPAs) is ~95% of the bank\'s own NAV (₹134.47 vs ₹141.46 at Jun-2026), and we have no long enough series to build an own P/ABV history, so we use book. We apply the multiple to the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), after the ECL transition charge. Targets as they stood on 30-Sep-2026.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'The re-rating is earned, but ROE is past its peak; ECL and a lower margin take it to ~13%, and the stock already trades ~30% above its own forward median',
      streetSource: 'Anand Rathi, Q1FY27 result update (29-Jul-2026), via DSIJ; earlier note 6-May-2026 (₹198, 1.0x)',
      derivationIntro: `House rule (PLAYBOOK §4/§7b; PSU-bank set note at the top of SBIN.ctx.js): own one-year-forward P/B median × the set's trailing-P/B move, on Sep-28E book. J&K-specific steps. (1) Peer set: J&K Bank is classified as an old private bank but is controlled by the UT government and priced like a PSU bank (0.9x trailing book vs ~2x for mid-size private banks), so we use the PSU set (ten usable names after the set note's exclusions of Central Bank and UCO Bank; J&K itself excluded) and show the mid-size private set as a sensitivity. (2) Window: the loss years are FY17 and FY20 (FY19 was a ₹464 cr profit); FY21 was the first full profit year after FY20, so under the turnaround rule the window starts on 1-Apr-2021, the same as the default. ROE stayed ~7% until FY22 and doubled in FY23; the post-FY23 window is shown as a flagged sensitivity. (3) The five share issues of Sep-2021 to Dec-2023 (₹1,832 cr in all) are neutralised as in GODREJPROP/RBLBANK; the effect is negligible (${x2(PB21.med)}x vs ${x2(PB21raw.med)}x unadjusted).`,
      derivation: [
        ['1. Own history', `Forward P/B (weekly closes, exact book): median ${x2(PB21.med)}x since Apr-2021 on the issue-neutral series (25th-75th percentile ${x2(PB21.p25)}-${x2(PB21.p75)}x; range ${x2(PB21.min)}-${x2(PB21.max)}x); ${x2(PB23.med)}x since Apr-2023; ${x2(PB5.med)}x over five years; ${x2(PB16.med)}x in FY17-FY20 before the turnaround. ${x2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${x2(PB21.med)}x`],
        ['2. PSU-set move', `Trailing P/B on ${ASOF_TXT} vs own median since Apr-2021: ${mvTxt} (median ${pc1(SET.move)})`, `${x2(PB21.med)}x × ${(1 + SET.move / 100).toFixed(3)} = ${x2(PB21.med * (1 + SET.move / 100))}x → **${pbMult}x** (nearest 0.05x)`],
        ['3. Growth and returns', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} (FY27-29E) vs a ${n1(V.ke)}% cost of equity; advances +17% / +14% / +13%`, 'ROE about equal to the cost of equity argues for ~0.9x; we do not adjust the base (§7c), see cross-checks'],
        ['4. Peers', `Ten usable PSU banks: median trailing P/B ${x2(setPbMed)}x on a median FY26 ROE of ${n1(setRoeMed)}%; J&K ${x2(P['J&KBANK'].pb)}x on ${n1(P['J&KBANK'].roe)}%`, 'J&K trades at a discount to PSU peers of similar ROE: regional concentration and a past of losses'],
        ['5. Street', `Anand Rathi 1.1x FY28E book (₹${n0(tpMed)} = ${x2(tpMed / bvSep28)}x our Sep-28E book, which is after ECL)`, 'Our multiple is half the street\'s'],
      ],
      derivationSource: 'Screener.in weekly prices (to 30-Sep-2026) and book per share; model book for FY27-28E; SBIN.psuset.js for the set; GAM Research',
      crossNote: `**What the cross-checks tell us.** Justified P/B ((ROE − g) ÷ (Ke − g) with a 13% long-run ROE, 8% growth and a ${n1(V.ke)}% cost of equity) is ${x2(V.justifiedPb)}x Sep-27E book, ₹${n0(jpbV)}; residual income (ROE fading to 13%) gives ₹${n0(riV)}. Both are above our rule-based target and close to today's price: on fundamentals the stock looks about fairly valued for a 13% ROE bank, while on its own trading history it looks expensive. P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}; own forward median since Apr-2021 ${x2(PE21.med)}x) gives ₹${n0(peV)}, in line with the P/B target. The rule anchors on a history (2021-22) when the bank earned ~7% ROE; the post-2023 window, when ROE was 13-16%, still gives only ${x2(sensRows[2][1])}x.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the rule\'s choices (flagged rows)', head: ['Variant', 'Multiple', 'Target', 'vs CMP', 'Why we show it'], wide: [4], rows: [
      { hl: true, cells: ['**Base: since Apr-2021, issue-neutral, × PSU-set move**', `**${x2(pbMult)}x**`, '**{{dcf.tp|inr}}**', '**{{dcf.upside|chg}}**', 'Turnaround rule (FY20 loss → FY21 first profit year) + share-issue rule'] },
      sensRow(sensRows[0][0], sensRows[0][1], 'First flagged row (share-issue rule)'),
      sensRow(sensRows[1][0], sensRows[1][1], `Five-year own median ${x2(PB5.med)}x × set move ${pc1(SET5.move)}`),
      sensRow(sensRows[2][0], sensRows[2][1], `Post-FY23 regime (ROE 13-16%): own ${x2(PB23.med)}x × set ${pc1(SET23.move)}`),
      sensRow(sensRows[3][0], sensRows[3][1], `Incl. Central Bank and UCO: move ${pc1(ALL12.move)}`),
      sensRow(sensRows[4][0], sensRows[4][1], `Move ${pc1(LARGE.move)}`),
      sensRow(sensRows[5][0], sensRows[5][1], `If priced as an old private bank: move ${pc1(MIDPVT.move)}`),
      sensRow(sensRows[6][0], sensRows[6][1], 'Own median only'),
      sensRow('Anand Rathi\'s multiple', 1.1, 'Street'),
    ], source: 'GAM Research; multiples on Sep-28E book (after ECL), rounded targets' } },
    { pair: [
      { type: 'line', title: `One-year-forward P/B: our ${pbMult}x vs history`, unit: 'Price ÷ next full-year book (x); issue-neutral before each 2021-23 issue (orange line = our multiple)', x: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }, { name: 'Unadjusted', values: fwdPbRaw.filter(x => x[0] >= '2018-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true, color: '#9aa5b1' }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PB21.med * 100) / 100, text: `Median since Apr-2021: ${x2(PB21.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E' },
      { type: 'line', title: `One-year-forward P/E: ${n1(price / F.eps[1])}x now vs ${x2(PE21.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPe.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPe.filter(x => x[0] >= '2021-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: Math.round(PE21.med * 100) / 100, text: `Median: ${x2(PE21.med)}x` }], source: 'Screener.in prices and EPS; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bull}x (75th percentile × set move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +17% / +14% / +13%; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ECL ~₹1,500 cr to reserves; ROE ~13%; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bear}x (25th percentile × set move).`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', head: ['P/B \\ book', ...bk.map(([k, b]) => `${k} ₹${n1(b)}`)], rows: [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0].map(m => (m === pbMult ? { hl: true, cells: [`**${m.toFixed(2)}x**`, ...bk.map(([, b]) => `**₹${n0(Math.round(m * b / 5) * 5)}**`)] } : [`${m.toFixed(2)}x`, ...bk.map(([, b]) => `₹${n0(Math.round(m * b / 5) * 5)}`)])), source: 'GAM Research (the engine\'s own grid steps ±0.5x, too coarse at a 0.6x multiple, so we show 0.1x steps)' } },
    { exhibit: { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 8%, book at Sep-27E' } },
    { exhibit: { type: 'table', title: `PSU-bank set at the ${ASOF_TXT} close (trailing P/B on the last published book)`, head: ['Bank', 'P/B (x)', 'Median since Apr-2021', 'vs median', 'ROE FY26', 'In the set?'], wide: [5], rows: PEERS.map(p => [p.sym === 'J&KBANK' ? '**J&K Bank**' : p.name, x2(p.pb), x2(p.med21), pc1(p.mv21), p.roe == null ? '–' : `${n1(p.roe)}%`, p.sym === 'J&KBANK' ? 'This report' : p.excluded ? `No: ${p.excluded}` : 'Yes']), source: 'SBIN.psuset.js (Screener consolidated book value series, NSE closes); ROE from each bank\'s model (Screener FY26 profit on average equity)' } },
  ],
};

module.exports = { valuation, ...require('./J&KBANK.part6b') };
