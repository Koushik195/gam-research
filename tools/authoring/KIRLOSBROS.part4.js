// Kirloskar Brothers report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts vs street.
const X = require('./KIRLOSBROS.ctx');
const { C, D, F, A, n0, n1, b, SQ, QL, Q1, FY26, epsCagr, epsCore } = X;
const MG = C.management, OI = FY26.otherIncomeNote, QE = Q1.entities, QP = Q1.entitiesPrior;
const yy = (a, p) => `${a >= p ? '+' : ''}${Math.round((a / p - 1) * 100)}%`;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +13%, EBITDA +2%, profit flat; India better, SPP UK worse',
  blocks: [
    { p: `Revenue ₹${n1(Q1.revenue)} cr (+${n1(Q1.yoy)}%), EBITDA including other income ₹${n1(Q1.ebitdaCo)} cr (${Q1.marginCo}% vs ${Q1.marginCoPrior}%; Screener basis ${SQ.at(-1).opm}%), gross margin ${Q1.grossMargin}% (${Q1.grossMarginPrior}%), finance cost ₹${n1(Q1.finance)} cr (+31%), depreciation ₹${n1(Q1.dep)} cr, PBT ₹${n1(Q1.pbt)} cr (-3%), tax ₹${n1(Q1.tax)} cr (a 30% rate: overseas losses get no tax credit), net profit ₹${n1(Q1.pat)} cr (flat), EPS ₹${Q1.eps}. By company: KBL standalone revenue ₹${n0(QE.kbl[0])} cr (${yy(QE.kbl[0], QP.kbl[0])}), EBITDA ${yy(QE.kbl[1], QP.kbl[1])}, PAT ₹${n0(Q1.standalonePat)} cr (+${Q1.standalonePatYoy}%); KPML ₹${n0(QE.kpml[0])} cr (${yy(QE.kpml[0], QP.kpml[0])}) but EBITDA ${yy(QE.kpml[1], QP.kpml[1])}; international ₹${n0(QE.kbibv[0])} cr (${yy(QE.kbibv[0], QP.kbibv[0])}), EBITDA ₹${n1(QE.kbibv[1])} cr (₹${n1(QP.kbibv[1])} cr). Orders received ₹${n0(Q1.orders.received)} cr (+4%; a large order slipped); pending orders ₹${n0(Q1.orders.pendingTotal)} cr (+21%).` },
    { exhibit: { type: 'table', title: 'What management said (Q4FY26 call, 15-May-2026; Q1FY27 call, 03-Aug-2026)', head: ['Topic', 'Comment'], wide: [1], rows: C.guidance.map(([t, c]) => [t, c]), source: 'Transcripts as cited' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: seasonal, with Q4 the peak', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly net profit: Q4FY26 after the labour-code charge', unit: 'Net profit, owners (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean, with a few items to adjust',
  blocks: [
    { p: `Cash from operations was ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) and ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over FY22-26 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit; conversion has slipped since FY24 as inventory and receivables grew with the order book. **Other income** of ₹${n1(FY26.otherIncomeCo)} cr in FY26 was interest ₹${n1(OI.interest)} cr, mutual-fund gains ₹${n1(OI.mfGains)} cr, other non-operating income ₹${n1(OI.otherNonOp)} cr and foreign-exchange gains ₹${n1(OI.fxGain)} cr (AR FY26 note 20). **Exceptional items:** FY26 -₹${n1(-FY26.exceptional)} cr (labour codes), FY25 -₹${n1(-FY26.exceptionalFY25)} cr; EPS before them (Screener basis) was ₹${n1(epsCore[2024])} (FY24), ₹${n1(epsCore[2025])} (FY25) and ₹${n1(epsCore[2026])} (FY26). **Tax:** FY26's 20% rate included an ₹${n1(FY26.priorYearTaxCredit)} cr credit for earlier years.` },
    { p: `**Judgement areas.** Work in progress on engineered orders (₹323 cr of WIP at Mar-2026, up from ₹292 cr) and project-related provisions (₹2.8 cr reversed in FY26) are the estimates that move profit. Kolhapur Steel's goodwill has been written off; overseas goodwill (SPP, Rodelta) remains and SPP UK's slump is where an impairment test would bite. The family litigation brings legal costs and, in the trademark case, royalties deposited with the Pune court from 2018 to Q1FY26 rather than paid to Kirloskar Proprietary (AR FY26).` },
    { callout: '**Accounting flag: GREEN.** Profits are cash-backed over time and one-offs are disclosed. Adjust for the FY26 labour-code charge and tax credit when comparing years.' },
  ],
};

const OW = D.ownership;
const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the promoter group held ${OW.categoriesPct.promoter}%, foreign investors ${OW.categoriesPct.fii}%, domestic institutions ${OW.categoriesPct.dii}% and the public ${OW.categoriesPct.public}% across ${n0(OW.shareholders)} shareholders; no pledges. ${OW.change}.` },
    { exhibit: { type: 'table', title: 'Named holders', head: ['Holder', '% of shares', 'As of / source'], wide: [0], rows: OW.named.map(([h, p, s]) => [h, p.toFixed(2) + '%', s]), source: 'AR FY26 note on share capital (holders above 5%, Mar-2026); Jun-2026 categories from the BSE shareholding pattern; PTI (24-May-2024) for the KIL group' } },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a capable family management, but a long feud with the rest of the family',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', 'Promoter group 65.95%: Sanjay Kirloskar 22.48% and Pratima Kirloskar 17.44% directly; Kirloskar Industries 23.91% (the Atul/Rahul Kirloskar side)', 'Aligned, but split'],
      ['Management', `${MG.cmd}; ${MG.jmd}; ${MG.intl}; ${MG.cfo}`, 'A family team; candid on calls'],
      ['Family dispute', 'Since 2016 over the 2009 family settlement deed. NCLT order (21-May-2024) on KIL\'s oppression and mismanagement petition (KIL said it found mismanagement; appeals not verified). Trademark suit against Kirloskar Proprietary: Pune court stayed KPL\'s licence termination (Jan-2025); Bombay HC orders (Jul and Oct-2025); Supreme Court made its stay absolute and asked the HC to decide in three months (Jan-2026)', '**RED flag item**'],
      ['Track record', 'Turned the margin from ~7% to ~14% in FY22-25; promised double-digit growth "for the last few years" (CMD, Q4FY26) but delivered +1% in FY26', 'Good, uneven'],
      ['Capital allocation', 'Capex ≈ depreciation, ~15% payout, net cash building; no acquisitions since 2015', 'Conservative'],
      ['Board', 'Independent directors include a former Thermax MD and a former Foreign Secretary; three independent directors served up to 24-May-2026 (Q1FY27 presentation)', 'Adequate'],
      ['Credit', FY26.credit + ' (AR FY26)', 'Strong'],
    ], source: 'AR FY26; Q1FY27 presentation; call transcripts; PTI / Outlook Business (24-May-2024)' } },
    { callout: '**Governance flag: AMBER.** Nothing in the accounts troubles us, and the management team has delivered the turnaround. But a quarter of the shares sit with relatives who have sued the company and its board, the right to the Kirloskar name is in court, and the litigation costs money and management time. A settlement would remove a discount; a loss in the trademark case would be a real business risk.' },
  ],
};

const SB = X.latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: a recovery to double-digit growth and a 13% margin',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (consolidated)', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation', n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Other income (incl. JV share, less minorities)', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit (owners)', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates. FY26 other income is net of exceptional items (Screener basis).' } },
    ...(SB.length ? [] : [{ p: `**The street.** We found no broker earnings estimates we could read for FY27-28E. Axis Securities' Rs2,330 target at 25x Sep-27E EPS (Nov-2025 note) implies Sep-27E EPS of ~₹93, against our ₹${n1((F.eps[0] + F.eps[1]) / 2)} for the same 12 months; we cannot reconcile the two from what was published and flag it in the valuation chapter.` }]),
    { p: `Why: (1) revenue {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}}, built company by company: KBL standalone +11% (guided double-digit; pending orders +23%), international +13% then +10-11% (pending orders +19%), with Karad Projects & Motors and eliminations moving together; (2) a Screener-basis EBITDA margin of {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, above FY26's ${n1(A.ebitdaMargin[b])}% but below FY25's 13.6%; (3) a 27% tax rate easing to 26%, against 20% in FY26 (prior-year credit) and 30% in Q1FY27. EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(epsCore[2026])} before exceptionals.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
