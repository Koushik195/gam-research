// Zydus Wellness report, part 4: Q1FY27 results and guidance; earnings quality (the three things that distort EPS:
// one-off items, brand amortisation and the tax rate); ownership detail.
const X = require('./ZYDUSWELL.ctx3');
const { C, D, F, AS, n0, n1, n2, FY26, Q1, SQ, BS, YRS, epsBase, epsRep, epsAdj, epsTax, epsNorm, AMORT, amortPs, SHARES, price, mcap, BL } = X;
const q1p = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), G = C.guidance, TX = C.tax, OWN = D.ownership;
const chg = (a, c) => `${a >= c ? '+' : '−'}${Math.abs(Math.round((a / c - 1) * 1000) / 10)}%`;
const EY = [2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029], lab = y => `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`;
const taxPath = [-1, -6.5, -2.7, 3.3, 14.4, ...AS.taxRate], cashConv = [69, 27, 80, 100, 44];

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest results', title: 'Q1FY27: revenue +67% with Comfort Click, EBITDA +55%, net profit −7%; the summer brands fell 12% but everything else grew',
  blocks: [
    { p: `Results for the June 2026 quarter came on 4-Aug-2026. Net sales rose ${Q1.netSalesGrowthPct}% to ₹${n0(Q1.netSales)} cr: domestic +${Q1.domesticGrowthPct}% (summer brands −${Math.abs(Q1.seasonalGrowthPct)}%, skin and hair care +${Q1.skinHairGrowthPct}%, food and nutrition +${Q1.foodNutritionGrowthPct}%) and international +${Q1.internationalLflGrowthPct}% like-for-like. Gross margin was ${Q1.grossMarginPct}% against ${Q1.grossMarginPrevPct}%; EBITDA rose 55.3% to ₹${n1(Q1.ebitda)} cr but the margin fell from ${Q1.ebitdaMarginPrevPct}% to ${Q1.ebitdaMarginPct}% (on a like-for-like basis management puts it ~0.4 points higher). Below EBITDA the acquisition shows: depreciation and amortisation ₹${n1(Q1.dep)} cr against ₹${n1(q1p.dep)} cr, finance cost ₹${n1(Q1.financeCost)} cr against ₹${n1(q1p.interest)} cr and a 26.6% tax rate against 12%. Net profit fell ${Math.abs(Q1.patGrowthPct)}% to ₹${n1(Q1.pat)} cr (EPS ₹${Q1.eps}); before ₹${n1(Q1.brandAmortisation)} cr of brand amortisation it rose ${Q1.adjPatGrowthPct}% to ₹${n1(Q1.adjPat)} cr (the company's adjusted EPS: ₹${Q1.adjEps}). The share price fell ~4.5% on the day.` },
    { exhibit: { type: 'table', title: 'Q1FY27 against Q1FY26 (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change', 'Comment'], wide: [4], rows: [
      ['Revenue from operations', n1(q1p.revenue), n1(q1.revenue), chg(q1.revenue, q1p.revenue), 'Comfort Click was not in the base; we estimate it at ~₹525 cr and the core business at ~₹912 cr (+6%)'],
      ['Gross margin (% of net sales)', `${q1p.grossMarginPct}%`, `${q1.grossMarginPct}%`, '+10.7pp', 'Mostly Comfort Click\'s mix; core gross margin also up'],
      ['EBITDA', n1(q1p.ebitda), n1(q1.ebitda), chg(q1.ebitda, q1p.ebitda), `Margin ${q1p.ebitdaMarginPct}% to ${q1.ebitdaMarginPct}%; advertising ${Q1.adSpendPctOfSales}% of sales incl. Comfort Click`],
      ['Depreciation and amortisation', n1(q1p.dep), n1(q1.dep), chg(q1.dep, q1p.dep), `Brand amortisation ₹${n1(q1.brandAmort)} cr (₹${n1(q1p.brandAmort)} cr)`],
      ['Finance cost', n1(q1p.interest), n1(q1.interest), '10.5x', 'Euro acquisition loan; down from ₹38.7 cr in Q4FY26 on the bridge loan'],
      ['Profit before tax', n1(q1p.pbt), n1(q1.pbt), chg(q1.pbt, q1p.pbt), ''],
      { hl: true, cells: ['**Net profit**', `**${n1(q1p.pat)}**`, `**${n1(q1.pat)}**`, `**${chg(q1.pat, q1p.pat)}**`, 'Tax 12% a year ago, 26.6% now'] },
      ['Adjusted net profit (before brand amortisation)', n1(q1p.adjPat), n1(q1.adjPat), chg(q1.adjPat, q1p.adjPat), 'The company\'s preferred measure'],
    ], source: 'Q1FY27 presentation slide 46; Screener.in quarterly table; Q1FY27 call; GAM (Comfort Click / core split)' } },
    { exhibit: { type: 'table', title: 'What management guides and what we assume', head: ['Item', 'Management', 'GAM'], wide: [1, 2], rows: [
      ['Summer brands', G.seasonal, 'Flat for FY27E as a whole (Q1 −12%, Q4 on a low base); recovery in FY28E on a normal summer'],
      ['Core business growth', 'Double-digit growth outside the summer brands; double-digit for the whole business over time', `Core +${BL.growth.core[0]}% / +${BL.growth.core[1]}% / +${BL.growth.core[2]}%`],
      ['Comfort Click', G.comfortClick, `+22% like-for-like in FY27E, then +${BL.growth.comfortClick[1]}% / +${BL.growth.comfortClick[2]}%; margin ${BL.marginPct.comfortClick.join('% / ')}%`],
      ['Margins', `${G.grossMargin}; ${G.baseMargin}`, `Core ${BL.marginPct.core.join('% / ')}%: below the target, which has been missed since FY23`],
      ['Finance cost', C.debt.cfoOnRate, `₹${AS.interest.join(' / ')} cr as the loan is repaid from cash flow`],
      ['Tax', TX.guidance[2], `${AS.taxRate.join('% / ')}%`],
      ['Capital', 'No equity raise and no divestments planned', 'No equity issue or acquisition modelled'],
    ], source: 'Q3FY26, Q4FY26 and Q1FY27 call transcripts; GAM estimates' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting flag: AMBER', title: 'Earnings quality: which EPS? One-offs in six of the last seven years, ₹6 a share of brand amortisation, and a tax rate going from zero to 26%',
  blocks: [
    { p: `Three things make Zydus Wellness' EPS hard to read, and the choice matters for valuation. **(1) One-off items.** Exceptional items appeared in FY20, FY21, FY23, FY24, FY25 and FY26 (FY26: ₹${n1(-FY26.exceptional)} cr of deal, merger and labour-code costs, 17% of profit). We use EPS before them throughout. **(2) Brand amortisation.** The RiteBite and Comfort Click brands (₹2,773 cr at cost) are written off over 15 years: ₹${n1(FY26.brandAmortisation)} cr in FY26 and ~₹${n0(AMORT)} cr a year from FY27 (₹${n1(amortPs)} a share before tax). It is a non-cash charge, and the Heinz brands and all goodwill (₹${n0(BS.goodwill)} cr) are not amortised at all, so the charge depends on an accounting label. The company and Motilal Oswal add it back ("adjusted EPS"); Anand Rathi and Sharekhan do not. **(3) Tax.** For five years the company paid almost no tax (losses and unrecognised deferred tax assets from the Heinz merger, the Sikkim plants' section 80-IE deduction, MAT credit). That is over: the charge was ${TX.ratesPct.FY26}% in FY26 and 26.6% in Q1FY27 (25% plus interest disallowed under the UK thin-capitalisation rule), and the CFO guides ~25% from here, about half of it in cash in FY27 (₹${n0(BS.matCredit)} cr of MAT credit and ₹${n0(BS.taxLosses)} cr of losses remain) and all of it in cash from FY28. Had FY25 been taxed at 25%, EPS would have been ₹${n1(epsTax[2025])}, not ₹${n1(epsBase[2025])}.` },
    { exhibit: { type: 'table', title: 'EPS on five bases (₹ per share, 31.816 cr shares)', head: ['Basis', ...EY.map(lab), 'Who uses it'], rows: [
      ['Reported', ...EY.map(y => n1(epsRep[y])), 'Statutory accounts; Screener'],
      { hl: true, cells: ['**Before exceptional items (our basis)**', ...EY.map(y => `**${n1(epsBase[y])}**`), 'Anand Rathi, Sharekhan; our forecasts and multiple'] },
      ['Also before brand amortisation ("adjusted EPS")', ...EY.map(y => n1(epsAdj[y])), 'The company; Motilal Oswal'],
      ['Before exceptional items, taxed at 25.17% in every year', ...EY.map(y => n1(epsTax[y])), 'Nobody; shows what the tax holiday was worth'],
      ['Before amortisation and taxed at 25.17%', ...EY.map(y => n1(epsNorm[y])), 'Nobody; the cleanest like-for-like series'],
      ['Tax rate booked (%)', ...taxPath.map(t => `${t}%`), 'Screener (P&L); CFO guidance; GAM'],
    ], source: 'Screener.in; AR FY26; company presentations (adjusted profit); GAM estimates for FY27-29E (ZYDUSWELL.ctx2.js)' } },
    { pair: [
      { type: 'column', title: 'Same company, three EPS figures', unit: '₹ per share; FY27-29E = GAM', x: EY.map(lab), series: [{ name: 'Before exceptional items (our basis)', values: EY.map(y => +n1(epsBase[y])), fmt: 'n1' }, { name: 'Also before brand amortisation', values: EY.map(y => +n1(epsAdj[y])), fmt: 'n1' }, { name: 'Before amortisation, at 25% tax', values: EY.map(y => +n1(epsNorm[y])), fmt: 'n1' }], labels: 'all', source: 'GAM (ZYDUSWELL.ctx2.js)' },
      { type: 'column', title: 'Cash conversion is erratic: 27% to 100% of EBITDA', unit: 'Cash from operations ÷ EBITDA (%), company', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Cash conversion', values: cashConv, fmt: 'pct' }], labels: 'all', source: 'Q4FY26 presentation slide 49' },
    ] },
    { exhibit: { type: 'table', title: 'Accounting and disclosure checklist', head: ['Item', 'What we found', 'Flag'], wide: [1], rows: [
      ['Exceptional items', 'In six of the last seven years; FY25\'s was a gain on a brand sold to the parent', 'AMBER'],
      ['Goodwill and brands', `₹${n0(BS.goodwill + BS.otherIntangibles)} cr, 80% of assets; goodwill never amortised; the yearly test (growth 6-6.5%, discount rate 11.76%) shows no impairment, headroom not disclosed. Comfort Click's purchase-price allocation is still provisional`, 'AMBER'],
      ['Adjusted profit', 'The company\'s headline "adjusted net profit" adds back brand amortisation: fair for cash earnings, but it treats bought growth as free', 'AMBER'],
      ['Tax', 'Effective rate rising to ~26%; deferred tax liability of ₹632 cr on acquired brands unwinds without cash; MAT credit ₹93 cr still to use', 'GREEN'],
      ['Cash flow', `Operating cash flow ₹226 cr on ₹510 cr of EBITDA in FY26 (inventory and payables); inventory ₹${n0(BS.inventories)} cr`, 'AMBER'],
      ['Other operating income', 'Small: ₹21 cr in FY26 incl. ₹9 cr of production-linked incentive; ₹9 cr of GST support flattered Q3FY25', 'GREEN'],
      ['Contingent liabilities', `₹${n0(BS.contingentLiabilities)} cr, mostly tax disputes. ${BS.heinzTaxIndemnity}`, 'GREEN'],
      ['Segment disclosure', 'One segment; no revenue by brand, no Comfort Click P&L. Analysts asked for more on three straight calls', 'AMBER'],
    ], source: 'AR FY26 notes 3, 7, 28, 30, 36, 39, 45; call transcripts; GAM' } },
    { callout: `**So what.** None of this is aggressive accounting; the accounts are clean and audited without qualification. The problem is comparability. FY25's ₹10.9 of EPS was untaxed and had no acquisition costs; FY28E's ₹${n1(F.eps[1])} is fully taxed and carries ₹${n1(amortPs * (1 - AS.taxRate[1] / 100))} a share of after-tax amortisation. Taxed at 25% and before amortisation, EPS goes from ₹${n1(epsNorm[2025])} (FY25) to ₹${n1(epsNorm[2028])} (FY28E): the underlying business has grown far more than reported EPS suggests, and it has done so with ₹${n0(BS.netDebt)} cr of new debt. We keep one basis (reported, before exceptional items) in both the history and the forecasts of our valuation, and show the others as sensitivity rows there.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group holds ${OWN.categories.promoters}%: Zydus Lifesciences ${OWN.holders[0][1]}% and the Zydus Family Trust ${OWN.holders[1][1]}%, little changed for three years and unpledged. Indian institutions hold ${OWN.categories.diis}% and foreign funds ${OWN.categories.fiis}% (June 2026); the public ${OWN.categories.public}% across ${n0(OWN.categories.shareholders)} shareholders. The institutional holding is concentrated: at 31-Mar-2026 three mutual-fund schemes (Parag Parikh Flexi Cap ${OWN.holders[2][1]}%, Nippon India Small Cap ${OWN.holders[3][1]}%, Quant Small Cap ${OWN.holders[4][1]}%) owned ${n1(OWN.holders[2][1] + OWN.holders[3][1] + OWN.holders[4][1])}% of the company, more than half of the free float. The free float is ${n1(OWN.freeFloatPct)}%, worth ~₹${n0(mcap * OWN.freeFloatPct / 100)} cr at ₹${n0(price)}.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest shareholders (31-Mar-2026)', head: ['Holder', '% of shares', 'Type'], rows: OWN.holders.map(([nm, p], i) => [nm, `${p.toFixed(2)}%`, i < 2 ? 'Promoter' : /Fund/.test(nm) && !/Vanguard/.test(nm) ? 'Indian mutual fund' : /Vanguard/.test(nm) ? 'Foreign index fund' : 'Individual']), source: 'AR FY26 corporate governance report (top ten equity members)' } },
  { callout: '**So what.** Three funds own most of the tradable shares. That has kept the register stable, but it also means the price is set by a handful of holders in a stock with a small float; any one of them selling would move it. Foreign ownership is negligible, so the stock gets no help from index flows.' },
] });

module.exports = { guidance, quality, ownership };
