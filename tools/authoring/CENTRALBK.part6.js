// Central Bank of India report, part 6: valuation (street table, multiple derivation with the PSU-set move, sensitivity
// rows, forward P/B and P/E charts, cross-checks, scenarios, peers). Risks, glossary and statement notes are in part6b.
const X = require('./CENTRALBK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, x2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB22, PB21, PBpca, PBofs, fwdPb, fwdPe, PE22, fmPb, fwdPbNow, trailPbNow, pabvCo,
  set22, set21, set5, setPca, setOfs, setLarge, setAll, setSmall, sens, rating, ST, tpMed, tpAt, PEERS, PS, yearMed } = X;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const usable = PEERS.filter(p => !p.excluded && p.sym !== 'CENTRALBK');
const SHORT = { SBIN: 'SBI', BANKBARODA: 'Bank of Baroda', PNB: 'PNB', CANBK: 'Canara Bank', UNIONBANK: 'Union Bank', INDIANB: 'Indian Bank', BANKINDIA: 'Bank of India', IOB: 'IOB', MAHABANK: 'Bank of Maharashtra', IDBI: 'IDBI Bank', 'J&KBANK': 'J&K Bank', UCOBANK: 'UCO Bank' };
const mvList = usable.map(p => `${SHORT[p.sym] || p.name} ${pc1(p.mv22)}`).join(', ');
const SP = V.sensPrimary, gMults = [0.55, 0.65, 0.75, 0.85, 0.95];
const gRows = gMults.map(m => ({ hl: m === pbMult, cells: [x2(m), ...SP.metrics.map(b => `₹${n0(m * b)}`)] }));
const sensRow = (name, mult, note) => [name, x2(mult), `₹${n0(tpAt(mult))}`, pc((tpAt(mult) / price - 1) * 100), note];
const fwd = s => s.filter(x => x[0] >= '2018-04-01');

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; every cross-check is above the price`,
  blocks: [
    ...streetBlocks('CENTRALBK', {
      rating, noOurEps: true,
      streetIntro: 'Brokers value state-owned banks on **price to (adjusted) book** of FY28E or Sep-27E book (adjusted book = book less net NPAs), with SBI as the only sum-of-the-parts (PSU-bank set note, top of SBIN.ctx.js). For Central Bank we found one dated call (HDFC Securities, fair value ₹44, Feb-2026) and could not read its method; we follow the sector\'s method. Net NPAs are ₹1,715 cr (₹1.9 a share), so adjusted book is ~5% below the bank\'s book; our multiple is derived on the same (Screener) book it is applied to. Sep-28E = half FY28E, half FY29E.',
      street: ST.map(s => [`${s.broker} (Feb-26)`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'Clean-up done, ROE ~12%, stock below its own post-turnaround multiple; share supply caps it',
      streetSource: 'HDFC Securities via HDFC Sky (4-Mar-2026)',
      derivationIntro: `House rule (PLAYBOOK §4/§7b; PSU-bank set note at the top of SBIN.ctx.js): own one-year-forward P/B median × the PSU set's P/B move, on Sep-28E book. Central Bank-specific steps, both from the note: (1) it had a loss year inside the window (FY21, −₹995 cr) and its earnings broke structurally upward (EPS −₹1.70 in FY21 to ₹1.24 in FY22 and ₹5.00 in FY26), so under the 24-Nov turnaround rule its own window starts on 1-Apr-2022, the April after FY22, its first full profit year since FY15, and is paired with the set's move over the same window; (2) it is excluded from the set as distorted (loss year), so it uses all eleven usable members.`,
      derivation: [
        ['1. Own history', `Forward P/B (every weekly close, exact book): median ${x2(PB22.med)} since Apr-2022 (25th-75th percentile ${x2(PB22.p25)}-${x2(PB22.p75)}; yearly medians 2022 ${x2(yearMed(2022))}, 2023 ${x2(yearMed(2023))}, 2024 ${x2(yearMed(2024))}, 2025 ${x2(yearMed(2025))}, 2026 ${x2(yearMed(2026))}); ${x2(PB21.med)} since Apr-2021; house function (every 5th weekly point) ${x2(fmPb.median)}; ${x2(fwdPbNow)} on ${ASOF_TXT} on our FY28E book`, `Starting point: ${x2(PB22.med)}`],
        ['2. PSU-set move (same window)', `Trailing P/B on ${ASOF_TXT} vs own median since Apr-2022: ${mvList} (median ${pc1(set22.move)}). Excluded as distorted (set note): UCO Bank (P/E above 100x), Central Bank itself (FY21 loss)`, `${x2(PB22.med)} × ${(1 + set22.move / 100).toFixed(4)} = ${x2(PB22.med * (1 + set22.move / 100))} → **${pbMult}x** (nearest 0.05x)`],
        ['3. Growth and returns', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} (FY27-29E) vs a ${n1(V.ke)}% cost of equity; advances +16% / +15% / +14%`, `Justified P/B ${x2(V.justifiedPb)} (12% ROE, 7% growth): close to the rule; no adjustment (§7c)`],
        ['4. Peers', `PSU set median trailing P/B ${x2(PS.med(usable.map(p => p.pb)))} (FY26 ROE median ${n1(PS.med(usable.map(p => p.roe)))}%); Central Bank ${x2(trailPbNow)} Jun-26 book (${x2(pabvCo)} on the bank's adjusted book)`, 'A discount to the set is consistent with its history and supply'],
        ['5. Street', `HDFC Securities fair value ₹${n0(tpMed)} = ${x2(tpMed / bvSep28)} our Sep-28E book`, 'Our target is a little below the only dated call'],
      ],
      derivationSource: 'Screener.in prices (every weekly close plus the 30-Sep-2026 NSE close); book per share from the model; SBIN.psuset.js for the set; GAM Research',
      crossNote: `**What the cross-checks tell us.** Justified P/B ((ROE − g) ÷ (Ke − g) with a 12% long-run ROE, 7% growth and a ${n1(V.ke)}% cost of equity) is ${x2(V.justifiedPb)} Sep-27E book, ₹${n0(jpbV)}; residual income (ROE fading to 12%) gives ₹${n0(riV)}; P/E (${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}; own forward median since Apr-2022, no sector factor) gives ₹${n0(peV)}. All three are above the ₹${n2(price)} price, and the price implies a long-run ROE of only ~{{dcf.impliedRoe|pct}} (residual income). The cross-checks sit ₹3-8 below the P/B target because our ROE (~11-12% after FY27E) is below the cost of equity: the stock is cheap, but not a compounder.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the rule\'s choices (flagged rows)', head: ['Variant', 'Multiple', 'Target', 'vs CMP', 'Why we show it'], wide: [4], rows: [
      { hl: true, cells: ['**Base: since Apr-2022 (turnaround rule) × same-window set move**', `**${x2(pbMult)}**`, '**{{dcf.tp|inr}}**', '**{{dcf.upside|chg}}**', `Own ${x2(PB22.med)} × ${pc1(set22.move)}`] },
      sensRow('Since Apr-2021 (set-note default window)', sens.since21, `Own ${x2(PB21.med)} × ${pc1(set21.move)}`),
      sensRow('Five-year set window', sens.five, `Own since-2021 median × five-year move ${pc1(set5.move)}`),
      sensRow('Since the PCA exit (Oct-2022) × same-window move', sens.pca, `Own ${x2(PBpca.med)} × ${pc1(setPca.move)}`),
      sensRow('Since the May-2026 OFS × same-window move (flagged)', sens.ofs, `Free-float regime break: own ${x2(PBofs.med)} × ${pc1(setOfs.move)}; four months only`),
      sensRow('No sector factor', sens.noFactor, 'Own median alone'),
      sensRow('All thirteen members incl. distorted', sens.all, `Move ${pc1(setAll.move)}`),
      sensRow('Smaller PSU banks only (BOI, IOB, BoM, J&K, UCO)', sens.small, `Move ${pc1(setSmall.move)}`),
      sensRow('Large four private banks\' move', sens.large, `Move ${pc1(setLarge.move)} (thin-peer widening, not needed)`),
    ], source: 'GAM Research; multiples on Sep-28E book, rounded to 0.05x' } },
    { pair: [
      { type: 'line', title: `One-year-forward P/B: our ${pbMult}x vs history`, unit: 'Price ÷ next full-year book (x); orange line = our multiple', x: fwd(fwdPb).map(x => x[0]), series: [{ name: 'Forward P/B', values: fwd(fwdPb).map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PB22.med * 100) / 100, text: `Median since Apr-2022: ${x2(PB22.med)}` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E' },
      { type: 'line', title: `One-year-forward P/E: ${n1(price / F.eps[1])}x now vs ${n1(PE22.med)}x median since Apr-2022`, unit: 'Price ÷ next full-year EPS (x); loss years have no value', x: fwd(fwdPe).map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd(fwdPe).map(x => Math.round(x[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PE22.med * 10) / 10, text: `Median since Apr-2022: ${n1(PE22.med)}x` }], source: 'Screener.in prices and EPS; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bull}x (75th percentile of the own window × the set move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +16% / +15% / +14%; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE ~11-13%; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bear}x (25th percentile × the set move).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', head: ['P/B', ...SP.cases.map((c, i) => `${c[0].toUpperCase() + c.slice(1)} book ₹${n1(SP.metrics[i])}`)], rows: gRows, source: 'GAM Research; 0.10x steps (the engine grid steps 0.5x, too coarse for a 0.75x multiple)' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 7%, book at Sep-27E' },
    ] },
  ],
};

module.exports = { valuation, ...require('./CENTRALBK.part6b') };
