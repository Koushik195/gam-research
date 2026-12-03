// Emami report, part 4b: the other-income build (appended to Earnings quality) and our forecasts vs the street
// (estimates standing on 30-Sep-2026).
const X = require('./EMAMILTD.ctx');
const { C, F, A, AS, n0, n1, n2, YRS, BL, build, buildRev, coreRev, share, share26, FY26, TR, oi26, treas26, yieldOpen26, yieldAvg26, oiTreas, openGross, acqLost, RECUR, ttmOi, matOpen, PATCH, br, medOf, epsCagrFwd, pbtCagrFwd, Q1, coreMargin26 } = X;
const hs = br('HDFC Securities'), mo = br('Motilal Oswal'), pl = br('Prabhudas Lilladher');

const otherIncomeBlocks = [
  { h: 'Other income: how we build it' },
  { p: `Other income was ₹${n1(oi26.total)} cr in FY26: treasury income ₹${n1(treas26)} cr (interest on deposits and loans ₹${n1(oi26.interestLoansDeposits)} cr, commercial paper ₹${n1(oi26.commercialPaper)} cr, gains on mutual funds and AIFs ₹${n1(oi26.mfAifGains)} cr), which is ${n1(yieldOpen26)}% of the opening earning treasury (₹${n0(TR.mar25.earningTotal)} cr) or ${n1(yieldAvg26)}% of the average; plus recurring non-treasury income of ₹${n1(RECUR)} cr (rent ₹${n2(oi26.rent)} cr, miscellaneous ₹${n2(oi26.misc)} cr, write-backs ₹${n2(oi26.writeBacks)} cr, the Emami Paper dividend ₹${n2(oi26.dividendFvoci)} cr) and a ₹${n2(oi26.ppeSale)} cr gain on asset sales that we do not repeat. For FY27-29E we apply a yield to the opening earning treasury (${AS.treasuryYield.join('% / ')}%; two-thirds of the treasury is in funds marked to market, and FY26 was a good year for them), add the recurring items, and take off the income lost on the ₹521 cr paid for Axiom and IncNut during the first quarter. The MAT credit sits in our net treasury but earns nothing until it is used. FY27E other income is ₹${n0(F.otherIncome[0])} cr against ₹${n1(oi26.total)} cr in FY26 and ₹${n0(ttmOi)} cr in the twelve months to Jun-26; the whole fall is the acquisition cash. Q1FY27 was ₹${Q1.otherIncome} cr (−14%) with most of that cash still on the books for part of the quarter. It then rebuilds as cash accumulates, unless there are more deals.` },
  { exhibit: { type: 'table', title: 'Other-income build (₹ crore)', head: ['', 'FY26 (actual)', ...YRS], rows: [
    ['Opening gross earning treasury', n0(TR.mar25.earningTotal), ...openGross.map(n0)],
    ['Yield on the opening balance', `${n1(yieldOpen26)}%`, ...AS.treasuryYield.map(y => `${y}%`)],
    ['Treasury income', n1(treas26), ...oiTreas.map(n1)],
    ['Less: income lost on ₹521 cr paid for Axiom and IncNut in Q1FY27', '–', ...acqLost.map(v => (v ? `(${n1(v)})` : '–'))],
    ['Recurring non-treasury income (rent, miscellaneous, dividend)', n1(RECUR), ...YRS.map(() => n1(RECUR))],
    ['Gain on sale of assets (not forecast)', n2(oi26.ppeSale), '–', '–', '–'],
    { hl: true, cells: ['**Other income**', `**${n1(oi26.total)}**`, ...F.otherIncome.map(v => `**${n1(v)}**`)] },
    ['Memo: MAT credit inside net treasury, earning nothing (present value)', '–', ...matOpen.map(n0)],
    ['Memo: borrowings and leases (held flat)', n0(TR.mar26.borrowings + TR.mar26.leases), ...YRS.map(() => n0(PATCH.DEBT))],
  ], source: `AR FY26 consolidated notes 3.5, 3.11-3.16, 3.34; GAM (EMAMILTD.ctx.js checks the build against the engine, which applies the yield to net treasury and takes the acquisition cash out at year-end). Screener shows FY26 other income as ₹${n0(A.otherIncome.at(-1))} cr because it nets the ₹10.15 cr exceptional charge` } },
];

const med = (k, y) => { const v = [hs, mo, pl].map(b => (k === 'eps' ? (b.basis === 'adjusted' ? b.epsReported?.[y] : b.eps?.[y]) : b[k]?.[y])).filter(v => v != null); return v.length ? medOf(v) : null; };
const vs = (ours, m) => (m ? `${ours >= m ? '+' : '−'}${Math.abs((ours / m - 1) * 100).toFixed(0)}%` : '–');
const mg = (b, y) => `${n1(b.ebitda[y] / b.sales[y] * 100)}%`;
const lrow = (label, k, gk) => [label, n0(BL.base[k]), ...build[k].map(n0), `${BL.growth[gk || k].map(v => Math.round(v * 10) / 10).join(' / ')}%`];
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts vs the street: similar revenue and EBITDA, lower EPS, because we take the 26% tax rate and the lost treasury income at face value`,
  blocks: [
    { p: `We forecast revenue of ₹${F.sales.map(n0).join(' / ')} cr (+${F.salesGrowth.map(n1).join('% / +')}%), an EBITDA margin of ${F.ebitdaMargin.map(n1).join('% / ')}% and EPS of ₹${F.eps.map(n1).join(' / ')} for FY27-29E. Pre-tax profit grows ${n1(pbtCagrFwd)}% a year over FY26-29E; EPS grows only ${n1(epsCagrFwd)}% a year because tax takes ~26% instead of 8%. Revenue is built from three lines: the core domestic brands, the strategic investments and international. FY27E revenue growth of ${n1(F.salesGrowth[0])}% is mostly consolidation: the strategic investments add ~12 points. Against the three brokers whose models we could read, our FY27E revenue is close to HDFC Securities and above Motilal Oswal and PL (both left revenue unchanged after Q1), our EBITDA is within 5% of each, mostly a little below, and our EPS is ${vs(F.eps[0], med('eps', 'FY27E'))} vs their median for FY27E and ${vs(F.eps[1], med('eps', 'FY28E'))} for FY28E. The gap is below the operating line: tax (we use ${AS.taxRate[0]}%; HDFC Securities' numbers imply ~15%, Motilal Oswal uses 21%), other income (₹${n0(F.otherIncome[0])} cr vs ₹85-87 cr at PL and Motilal Oswal) and interest.` },
    { exhibit: { type: 'table', title: 'The build: three business lines (₹ crore)', head: ['', 'FY26', ...YRS, 'Growth FY27-29E'], rows: [
      lrow('Core domestic brands', 'coreDom'), lrow('Strategic investments (The Man Company, Brillare, Axiom, IncNut)', 'strategic'), lrow('International', 'intl'),
      { hl: true, cells: ['**Revenue**', `**${n0(FY26.revenue)}**`, ...buildRev.map(v => `**${n0(v)}**`), `${F.salesGrowth.map(n1).join(' / ')}%`] },
      ['Share of revenue: strategic investments', `${n1(share26('strategic'))}%`, ...YRS.map((_, i) => `${n1(share('strategic', i))}%`), ''],
      ['Core (domestic + international) EBITDA margin', `~${n1(coreMargin26)}%*`, ...BL.margin.core.map(m => `${m}%`), '*before start-up losses and the Axiom write-down'],
      ['Strategic investments EBITDA margin', 'negative', ...BL.margin.strategic.map(m => `${m}%`), 'Management: high single digit in ~3 years'],
      ['Core EBITDA / strategic EBITDA / associates', '–', ...YRS.map((_, i) => `${n0(coreRev[i] * BL.margin.core[i] / 100)} / ${n0(build.strategic[i] * BL.margin.strategic[i] / 100)} / (${-BL.margin.associates[i]})`), ''],
      { hl: true, cells: ['**EBITDA / margin (Screener basis)**', `**${n0(A.ebitda.at(-1))} / ${n1(A.ebitdaMargin.at(-1))}%**`, ...YRS.map((_, i) => `**${n0(F.ebitda[i])} / ${n1(F.ebitdaMargin[i])}%**`), ''] },
    ], source: 'AR FY26 note 3.40 and Board report; Q1FY27 update and call; GAM (EMAMILTD.ctx.js checks the build against the engine)' } },
    { exhibit: { type: 'table', title: 'GAM vs street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'GAM FY28E', 'HDFC Sec FY27E', 'HDFC Sec FY28E', 'MOFSL FY27E', 'MOFSL FY28E', 'PL FY27E', 'PL FY28E'], rows: [
      ['Revenue (₹ cr)', n0(F.sales[0]), n0(F.sales[1]), n0(hs.sales.FY27E), n0(hs.sales.FY28E), n0(mo.sales.FY27E), n0(mo.sales.FY28E), n0(pl.sales.FY27E), n0(pl.sales.FY28E)],
      ['EBITDA (₹ cr)', n0(F.ebitda[0]), n0(F.ebitda[1]), n0(hs.ebitda.FY27E), n0(hs.ebitda.FY28E), n0(mo.ebitda.FY27E), n0(mo.ebitda.FY28E), n0(pl.ebitda.FY27E), n0(pl.ebitda.FY28E)],
      ['EBITDA margin', `${n1(F.ebitdaMargin[0])}%`, `${n1(F.ebitdaMargin[1])}%`, mg(hs, 'FY27E'), mg(hs, 'FY28E'), mg(mo, 'FY27E'), mg(mo, 'FY28E'), mg(pl, 'FY27E'), mg(pl, 'FY28E')],
      ['Tax rate', `${AS.taxRate[0]}%`, `${AS.taxRate[1]}%`, '~15% (implied)', 'n.d.', '21%', '25%', '26%', '26%'],
      ['EPS (₹)', n1(F.eps[0]), n1(F.eps[1]), n1(hs.eps.FY27E), n1(hs.eps.FY28E), `${n1(mo.epsReported.FY27E)} (adj. ${n1(mo.eps.FY27E)})`, `adj. ${n1(mo.eps.FY28E)}`, n1(pl.eps.FY27E), n1(pl.eps.FY28E)],
    ], source: 'HDFC Securities (5-Aug-2026), Motilal Oswal (4-Aug-2026; adjusted EPS adds back brand amortisation after tax), PL (4-Aug-2026). n.d. = not disclosed in the pages read' } },
    { pair: [
      { type: 'column', title: 'FY27E EPS: GAM vs brokers (reported basis)', unit: 'EPS (₹), FY27E', x: ['GAM', 'PL', 'Motilal Oswal', 'HDFC Securities'], series: [{ name: 'FY27E EPS', values: [F.eps[0], pl.eps.FY27E, mo.epsReported.FY27E, hs.eps.FY27E], fmt: 'n1' }], labels: 'all', highlight: 'GAM', source: 'Broker notes (Aug-2026); GAM. Tax rates assumed: GAM 26.7%, PL 26%, Motilal Oswal 21%, HDFC Securities ~15%' },
      { type: 'column', title: 'Revenue mix: start-ups go from 6% to 20% of revenue', unit: '% of revenue', x: ['FY26', ...YRS], series: [['Core domestic', 'coreDom'], ['International', 'intl'], ['Strategic investments', 'strategic']].map(([nm, k]) => ({ name: nm, values: [share26(k), ...YRS.map((_, i) => share(k, i))].map(v => Math.round(v * 10) / 10), fmt: 'pct' })), labels: 'none', source: 'AR FY26; GAM' },
    ] },
    { callout: `**Where we could be wrong.** Upside: a normal summer and winter (the core could grow 9-10% in FY27 on its bases), faster margin recovery (Motilal Oswal models 26%), and brokers may be right that tax lands below 26% if losses at the start-ups shrink. Downside: we take management's word that the start-ups get to break-even and beyond; a second weak season; more acquisitions at low returns. Our FY28E EPS of ₹${n1(F.eps[1])} compares with PL ₹${n1(pl.eps.FY28E)} and HDFC Securities ₹${n1(hs.eps.FY28E)}.` },
  ],
};

module.exports = { otherIncomeBlocks, forecasts, _c: C };
