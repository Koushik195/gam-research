// Bank of India report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks,
// scenarios, sensitivities, PSU-bank set). Risks, glossary and statement notes are in part6b.
const X = require('./BANKINDIA.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB21, PB21raw, PB5, PB24, PE21, fmPb, fwdPbNow, fwdPeNow, trailPbNow, pe27,
  SET, SET5, LARGE, ALL, own, PS, shortName, setPe, pbBull, pbBear, sensRows, rating, ST, bvps26, ISSUES } = X;

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = r => `${shortName(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`;
const ke = V.ke, S0 = AS.valuation.sustainableRoe, g = AS.valuation.g;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; the intrinsic checks are higher, the street higher still`,
  blocks: [
    ...streetBlocks('BANKINDIA', {
      rating, noOurEps: true,
      streetIntro: 'Brokers that disclose a method value PSU banks, Bank of India included, on **price to adjusted book (P/ABV)** of FY27E or FY28E book; Systematix put Bank of India at ~0.9x adjusted book in May-2026. Book value is the right yardstick for a bank whose earnings swing with the credit cycle. Net NPA is ₹4,019 cr (~₹9 a share), so P/B and P/ABV differ by only ~4%. We use Screener\'s consolidated book, which includes revaluation reserves and is ~₹30 a share above the bank\'s own figure; our multiples are measured on that same series, so the two are consistent.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Clean-up done and ROE near Ke, but margin is the weak point and PSU banks have not re-rated against their own history',
      streetSource: 'Systematix via Business Today (7-Jul-2026); Mirae Asset Sharekhan via Business Today (14-May-2026); Geojit BNP Paribas via Trendlyne (30-Jan-2026). n.d. = not disclosed in the source we found.',
      derivationIntro: `We start from the stock's own one-year-forward P/B (price ÷ book at the next-but-one March) since April 2021, on every weekly close, then apply the PSU-bank set's move against its own history (set note at the top of SBIN.ctx.js). Three equity issues fall inside the window (Jun-2021 government preferential ₹3,000 cr at ₹71.23, Aug-2021 QIP ₹2,550 cr at ₹62.89, Dec-2023 QIP ₹4,500 cr at ₹100.20), so per the house rule we use a share-issue-neutral series: before each issue, its proceeds are added to price and its shares to the forward book. All three were priced below book, so the adjustment is small (${PB21raw.med.toFixed(3)}x as written, ${PB21.med.toFixed(3)}x adjusted). Bank of India's last loss year was FY20, before the window, so no turnaround rule applies.`,
      derivation: [
        ['1. Its own history', `Forward P/B median ${n2(PB21.med)}x since Apr-2021 (25th-75th percentile ${n2(PB21.p25)}-${n2(PB21.p75)}x; range ${n2(PB21.min)}-${n2(PB21.max)}x; ${PB21.n} weekly points); ${n2(PB5.med)}x over five years; ${n2(PB24.med)}x since Apr-2024; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book. House tool (rounded series): ${fmPb.median}x`, `${n2(PB21.med)}x`],
        ['2. The PSU set\'s move', `Trailing P/B vs own median since Apr-2021: ${SET.rows.map(mvTxt).join('; ')}. Median ${pc1(SET.move)}. Excluded as distorted: ${Object.keys(PS.EXCLUDED).map(shortName).join(', ')} (a loss year FY21-FY26 or P/E above 100x); Bank of India itself ${pc1(own.moveTrail)} (excluded as self)`, `${n2(PB21.med)}x × ${n2(1 + SET.move / 100)} = ${n2(PB21.med * (1 + SET.move / 100))}x → ${pbMult}x`],
        ['3. Growth and returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs Ke ${n1(ke)}%; justified P/B (${S0} − ${g}) ÷ (${n1(ke)} − ${g}) = ${n2(V.justifiedPb)}x on a ${S0}% long-run ROE`, 'Supports more than our multiple if ROE holds at 12.5%'],
        ['4. Other peer cuts', `Five-year window move ${pc1(SET5.move)}; the four large private banks ${pc1(LARGE.move)} (a different business); all usable members incl. distorted ${pc1(ALL.move)}`, 'Sensitivity only (table below)'],
        ['5. Street', 'Systematix ~0.9x adjusted book (May-2026); others undisclosed', `Our ${pbMult}x on a wider book is well below`],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; consolidated book FY19-FY26, GAM estimates FY27-29E; peers: Screener book-value series and closes on ${ASOF_TXT}; SBIN.psuset.js; GAM Research`,
      history: { field: 'bvps', from: '2019-01-01', median: Math.round(PB21.med * 100) / 100, label: `Median since 2021: ${n2(PB21.med)}x`, title: `One-year-forward P/B: our ${pbMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** Justified P/B (${n2(V.justifiedPb)}x Sep-27E book) gives ₹${n0(mv('jpb').value)}; residual income (ROE fading to ${S0}% over 8 years) ₹${n0(mv('ri').value)}; P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}: own forward P/E median ${n1(PE21.med)}x × the set's P/E move ${pc1(setPe)}) ₹${n0(mv('pe').value)}. The intrinsic methods sit above our target because they take a 12.5% ROE at face value; the market has never paid that for a PSU bank's ROE in this window, which is why we anchor on the traded multiple. At ₹${n1(price)} the price implies a long-run ROE of ~{{dcf.impliedRoe|pct0}} (residual income).`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the method choices', head: ['Variant', 'P/B (x)', 'Value on Sep-28E book (₹)', 'vs CMP'], rows: [
      { hl: true, cells: ['**Base: share-issue-neutral median × PSU set move, rounded to 0.05x**', `**${pbMult}**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**'] },
      ...sensRows.map(([k, x, v]) => [k, n2(x), n0(v), pc1((v / price - 1) * 100)]),
    ], source: 'GAM Research; SBIN.psuset.js' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pbBull}x Sep-28E book (own upper quartile × set move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +{{F.aumGrowth.0|pct0}}/+{{F.aumGrowth.1|pct0}}/+{{F.aumGrowth.2|pct0}}; credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}}; ROE ~12-13%; ${pbMult}x Sep-28E book of ₹${n1(bvSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pbBear}x Sep-28E book (own lower quartile × set move).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹ per share)', head: ['P/B \\ book', ...V.sensPrimary.cases.map((c, j) => c + ' ₹' + n1(V.sensPrimary.metrics[j]))], rows: [0.45, 0.5, 0.55, 0.6, 0.65].map(x => ({ hl: x === pbMult, cells: [n2(x) + 'x', ...V.sensPrimary.metrics.map(b => '₹' + n0(x * b))] })), source: 'GAM Research; the engine\'s own grid steps by 1.0x, too coarse at ~0.5x, so we show 0.05x steps' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${g}%, book at Sep-27E` },
    ] },
    { p: `**What the price implies.** At ₹${n1(price)} Bank of India trades at ${n2(trailPbNow)}x FY26 consolidated book (₹${n1(bvps26)}, Screener basis incl. revaluation reserves), ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E and ${n1(fwdPeNow)}x FY28E EPS. Our target is {{dcf.impliedPb|n2}}x Sep-28E book and {{dcf.impliedPe|n1}}x FY28E EPS. (The trailing ${n2(trailPbNow)}x and the forward ${n2(fwdPbNow)}x differ because they divide by different years' book. The set table below shows ${n2(own.pbNow)}x because it uses the last published book, Jun-2026, ₹${n1(own.bookNow)}.)` },
    { exhibit: { type: 'table', title: 'PSU-bank set at the 30-Sep-2026 close (trailing P/B on last published book)', head: ['Bank', 'In the set?', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'Five-year move'], rows: [own, ...SET.rows, ...Object.keys(PS.EXCLUDED).map(PS.bank)].map(r => [r.sym === 'BANKINDIA' ? '**Bank of India**' : shortName(r.sym), r.sym === 'BANKINDIA' ? 'Self (excluded)' : SET.syms.includes(r.sym) ? 'Yes' : 'Excluded: distorted', n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), pc1(r.moveTrail5)]), source: 'Screener.in book-value series; closes 30-Sep-2026; SBIN.psuset.js; GAM Research' } },
  ],
};

module.exports = { valuation, ...require('./BANKINDIA.part6b') };
