// Engineers India report, part 5: street view and valuation (SOTP: core forward P/E x capital-goods move + stakes at book;
// regime-break and peer-set rows flagged; consolidated P/E and DCF cross-checks; peers).
const X = require('./ENGINERSIN.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, n2, pc, pc1, rup, sd, ASOF, ASOF_TXT, price, b, shares, CO, COR, COW, COP, COPRE, HA, FM, GRIDS, byFY, core, plain, coreNow, coreSepNow, fwdNow, sepNow, trailPe, P, dr5, MED5, USED, CONS, PSU, sector, k, sectorCons, sectorPsu, sectorB, own5, kx, shortName,
  MULT, SOTP, ALT, altTp, PEC, mvM, rating, ratingAt, ST, latest, medTp, coreCagr, PEERS, coreX, epsRep, stakePs, stakeVal, STK, coreF, yr } = X;
const up = t => pc((t / price - 1) * 100);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;
const kf = v => kx(v).toFixed(4);
const pl = ST.find(s => s.broker === 'PL Capital');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three Buys set at ₹242-275; median target ₹${n0(medTp)}, below the 30-Sep price`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'How the targets have moved', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Note'], wide: [4], rows: D.street.history.map(r => r.map(rup)), source: rup(D.street.src) } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: `Broker notes, the annual report and company calls to ${ASOF_TXT}` } },
    { callout: `**Where we differ from the street.** On earnings we are close to ICICI Direct for FY27E and below both brokers for FY28E. The bigger difference is the multiple. PL pays 24x for consultancy and 10x for turnkey earnings, about ${n1(ALT.pl)}x core EPS overall, and ICICI Direct 22x consolidated EPS; EIL's own core P/E has averaged ${n1(CO.med)}x since 2021 and ${n1(COP.med)}x since the July 2023 re-rating. Both brokers set their targets in August with the stock at ₹242-244; it then rose ${Math.round((price / 244 - 1) * 100)}% to ₹${n2(price)}, so at today's price even the street's targets imply no upside.` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own core forward P/E median since Apr-2021 × five-year move of the capital-goods set, + stakes at book**', `${n1(CO.med)}x × ${kf(sector)}`, MULT.base, V.tp).map((c, i) => i ? `**${c}**` : c) },
  row('**Regime break: window from Jul-2023 × the set\'s same-window move**', `${n1(COP.med)}x × ${kf(sectorB)}`, ALT.post, altTp.post),
  row('**Regime break: window from Jul-2023 × five-year move**', `${n1(COP.med)}x × ${kf(sector)}`, ALT.postFive, altTp.postFive),
  row('**Regime break: window before Jul-2023 × five-year move**', `${n1(COPRE.med)}x × ${kf(sector)}`, ALT.pre, altTp.pre),
  row('Core EPS with the lumpy items left in (FY25-26)', `${n1(COR.med)}x × ${kf(sector)}`, ALT.reported, altTp.reported),
  row('Peer set: construction (LT, KPIL, H.G. Infra, Ahluwalia, NCC)', `${n1(CO.med)}x × ${kf(sectorCons)}`, ALT.cons, altTp.cons),
  row('Peer set: government-owned consultants and contractors (RITES, Ircon, RVNL, NBCC)', `${n1(CO.med)}x × ${kf(sectorPsu)}`, ALT.psu, altTp.psu),
  row('No sector move', `${n1(CO.med)}x`, ALT.noMove, altTp.noMove),
  row('EIL\'s own move against its five-year median instead of the sector\'s', `${n1(CO.med)}x × ${kf(own5)}`, ALT.ownMove, altTp.ownMove),
  row('Sampling: every weekly close', `${n1(COW.med)}x × ${kf(sector)}`, ALT.weekly, altTp.weekly),
  ['Sampling: the other four 5-week grids', `${n1(Math.min(...GRIDS))}-${n1(Math.max(...GRIDS))}x × ${kf(sector)}`, `${ALT.gridLo}-${ALT.gridHi}x`, `${n0(altTp.gridLo)}-${n0(altTp.gridHi)}`, `${up(altTp.gridLo)} to ${up(altTp.gridHi)}`, ratingAt(altTp.gridHi)],
  row('Numaligarh at 1.5x book (PL Capital\'s basis) instead of 1.0x', `${MULT.base}x core + stakes ₹${n1(X.nrl15 / shares)}`, MULT.base, altTp.nrl15),
  row('PL Capital\'s blended core multiple (₹261 ÷ ₹12.1) on our Mar-28E core EPS, its stake basis', `${n1(ALT.pl)}x × ₹${n2(coreF[1])}`, ALT.pl, altTp.pl),
  ['ICICI Direct\'s 22x on our FY28E consolidated EPS', `22x × ₹${n2(F.eps[1])}`, '22x', n0(altTp.icici), up(altTp.icici), ratingAt(altTp.icici)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x core earnings plus the stakes gives {{dcf.tp|inr}}; the price needs ${n1(coreSepNow)}x`,
  blocks: [
    ...streetBlocks('ENGINERSIN', {
      rating,
      streetIntro: `Both brokers that disclose a method use **P/E**: PL Capital as a sum of the parts (consultancy and turnkey earnings on separate multiples, plus Numaligarh and Ramagundam on book), ICICI Direct on consolidated FY28E EPS. 360 ONE Capital's method was not reported. We follow the fuller form: P/E on core earnings (consolidated EPS less the Ramagundam share and the Numaligarh dividend) on Sep-28E (half FY28E, half FY29E), plus the two stakes at book. The engine carries the sum as an implied multiple of consolidated Sep-28E EPS (${n2(SOTP.base.implied)}x).`,
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method && s.method !== 'not stated' ? s.method : 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      noOurEps: true,
      ourThesis: 'A strong consultancy franchise at a multiple well above its own history; the stakes add ₹27 a share',
      streetSource: rup(D.street.src),
      derivationTitle: `Our core multiple: ${MULT.base}x, and why`,
      derivationIntro: `We derive the core multiple from EIL's own history and adjust it for how the sector stands against its history today. **Core history.** At each sample date we take the stakes out of the price (Numaligarh's fair value and Ramagundam's book value at the previous March, ₹${n1(yr('FY21').stakesPerShare)}-${n1(yr('FY26').stakesPerShare)} a share) and divide by the next fiscal year's core EPS before lumpy items (FY23 ₹${coreX[2023].toFixed(2)}, FY24 ₹${coreX[2024].toFixed(2)}, FY25 ₹${coreX[2025].toFixed(2)}, FY26 ₹${coreX[2026].toFixed(2)}; our FY27E ₹${n2(coreX[2027])} and FY28E ₹${n2(coreX[2028])}). Without this the history would count the stakes twice. **One-offs:** the FY25 change orders and the FY26 turnkey release are taken out (house rule for material one-offs); the median with them left in is a sensitivity row. **Trough rule:** no forward year is a loss or below half the highest of the three before it, on core or reported EPS. **Not a turnaround:** core EPS was ₹5-6 in FY22-24, never near zero.`,
      derivation: [
        ['1. Its own history', `Core one-year-forward P/E since Apr-2021: median ${n1(CO.med)}x (${CO.n} points; middle half ${n1(CO.p25)}-${n1(CO.p75)}x). By forward year: FY23 ${n1(byFY(2023).med)}x, FY24 ${n1(byFY(2024).med)}x, FY25 ${n1(byFY(2025).med)}x, FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x`, `Starting point: ${n1(CO.med)}x`],
        ['2. Sector move', `Capital-goods set (BHEL.ctx.js): trailing P/E on ${ASOF_TXT} vs each name's five-year median: ${USED.map(rr).join(', ')}; median ${pc1(sector)}`, `${n1(CO.med)}x × ${kf(sector)} = ${n1(CO.med * k)}x → **${MULT.base}x**`],
        ['3. Growth (check)', `Core EPS ~${Math.round(coreCagr)}% a year FY26-29E from ₹${yr('FY26').coreEpsBefore.toFixed(2)}`, 'Consistent with a high-teens multiple; no premium added'],
        ['4. Peers (check)', `Trailing P/E: ${USED.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}`, `EIL's ${n1(trailPe)}x trailing (consolidated) is below ${USED.filter(s => P[s].pe > trailPe).length} of the ${USED.length}; a check only, we add no premium or discount`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.2|pct}} in FY29E vs our ${n1(V.ke)}% cost of equity, with cash and stakes in the equity`, `The target is ${n1(V.tp / F.bvps[1])}x Mar-28E book`],
      ],
      derivationSource: `Screener.in (prices, P/E history to ${ASOF_TXT}); AR FY22, FY24, FY26 (stakes, joint-venture share, note 48); GAM Research`,
      crossNote: `**What the cross-checks tell us.** The plain consolidated P/E, ICICI Direct's form, on the house rule as written (EIL's ${n1(FM.median)}x median one-year-forward P/E since Apr-2021 × ${kf(sector)}) gives ${PEC.base}x and ₹${n0(mvM('pecons').value)}: lower than the SOTP because past prices included the stakes and the core business on the same earnings. The DCF gives ₹${n0(mvM('dcf').value)}: 15 years of free cash flow at ${n1(V.ke)}% plus net treasury, which includes the stakes at book. All three methods value EIL at ₹${n0(Math.min(V.tp, mvM('pecons').value, mvM('dcf').value))}-${n0(Math.max(V.tp, mvM('pecons').value, mvM('dcf').value))}, against a price of ₹${n2(price)}.`,
    }),
    { pair: [
      { type: 'line', title: `Core forward P/E: ${n1(COPRE.med)}x to mid-2023, ${n1(COP.med)}x since; ${n1(coreNow)}x today`, unit: '(Price − stakes per share) ÷ next full-year core EPS (x)', x: [...core.map(x => x[0]), ASOF], series: [{ name: 'Core forward P/E', values: [...core.map(x => x[1]), Math.round(coreNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: MULT.base, text: `Our target: ${MULT.base}x (median ${n1(CO.med)}x)`, color: "#cf8f1f" }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); GAM core EPS' },
      { type: 'line', title: `Consolidated forward P/E: median ${n1(FM.median)}x; ${n1(fwdNow)}x today`, unit: 'Price ÷ next full-year reported EPS (x)', x: [...plain.map(x => x[0]), ASOF], series: [{ name: 'Forward P/E', values: [...plain.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: FM.median, text: `Median since Apr-2021: ${n1(FM.median)}x` }], source: 'Screener.in prices and reported EPS; GAM estimates for FY27-28E' },
    ] },
    { exhibit: { type: 'table', title: 'What else the multiple could be (rating shown for each row)', head: ['Approach', 'Derivation', 'Core multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: `GAM Research; Screener.in P/E series. All rows add the stakes at book (₹${n1(stakePs)} a share) to the core value on our Sep-28E core EPS of ₹${n2(SOTP.base.coreEps)} unless stated` } },
    { callout: `**One flag: a regime break.** EIL re-rated with other public-sector stocks from July 2023: the core forward P/E had a median of ${n1(COPRE.med)}x before and ${n1(COP.med)}x since. Our ${n1(CO.med)}x full-window median sits close to the post-break level because ${COP.n} of the ${CO.n} sample points are after the break. The post-break window, paired with the capital-goods set's move over the same window (${pc1(sectorB)}), gives ${ALT.post}x and ₹${n0(altTp.post)}; that is the value we would underwrite if the 2023 re-rating is permanent. Of the ${Object.keys(altTp).length} alternative values we compute, ${Object.values(altTp).filter(t => ratingAt(t) === 'SELL').length} are SELL; the highest is ICICI Direct's multiple on our FY28E EPS (₹${n0(altTp.icici)}, ${ratingAt(altTp.icici)}), so the rating does not hang on one choice.` },
    { exhibit: { type: 'table', title: 'The sum of the parts (₹ per share)', head: ['Part', 'Basis', 'Bear', 'Base', 'Bull'], rows: [
      ['Core business', 'Core Sep-28E EPS × core P/E', ...['bear', 'base', 'bull'].map(s => `₹${n2(SOTP[s].coreEps)} × ${SOTP[s].mult}x = ${n0(SOTP[s].core)}`)],
      ['Numaligarh Refinery (4.37%)', `Fair value in EIL's books, ₹${n0(STK.nrl)} cr`, ...[0, 0, 0].map(() => n1(STK.nrl / shares))],
      ['Ramagundam Fertilizers (26%)', `Carrying value, ₹${n0(STK.rfcl)} cr`, ...[0, 0, 0].map(() => n1(STK.rfcl / shares))],
      { hl: true, cells: ['**Value per share**', '', ...['bear', 'base', 'bull'].map(s => `**${n0(SOTP[s].perShare)}**`)] },
      ['Implied multiple of consolidated Sep-28E EPS', '', ...['bear', 'base', 'bull'].map(s => `${n2(SOTP[s].implied)}x on ₹${n2(SOTP[s].eps)}`)],
    ], source: 'GAM Research; AR FY26. Bull / bear core multiples = upper / lower quartile of the core history × the sector move' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Core multiple ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x core Sep-28E EPS of ₹${n2(SOTP.base.coreEps)} + stakes.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Core multiple ${MULT.bear}x, the lower quartile of its history (mostly 2021-23).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27 (cash, liquid funds, Numaligarh and Ramagundam at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n0(mvM('dcf').value)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ${n1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%, long-run EBITDA margin ${AS.dcf.fadeMarginTo}%. Free cash flow excludes interest, the Ramagundam share and the Numaligarh dividend (the stakes are in net treasury)` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹, rounded to the nearest 10): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Peers at the ${ASOF_TXT} close`, head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median', 'vs that median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ENGINERSIN' ? '**Engineers India**' : shortName(p.symbol), p.symbol === 'ENGINERSIN' ? '–' : USED.includes(p.symbol) ? 'Base (capital goods)' : CONS.includes(p.symbol) ? 'Construction (sensitivity)' : 'Government-owned (sensitivity)', n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe ? n1(p.pe) : '–', MED5[p.symbol] ? n1(MED5[p.symbol]) : '–', dr5[p.symbol] != null ? pc1(dr5[p.symbol]) : '–', p.evEbitda ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in (trailing multiples at the ${ASOF_TXT} close; five-year medians from 30-Sep-2021). L&T appears in two sets. EIL's P/E here is Screener's (reported, including the FY26 one-off in the last four quarters); NCC is standalone` } },
  ],
};
module.exports = { street, valuation };
