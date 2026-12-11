// Elgi Equipments report, part 4: Q1FY27, earnings quality, ownership, governance, forecasts vs street.
const X = require('./ELGIEQUIP.ctx');
const { C, D, F, A, n0, n1, b, SQ, QL, Q1, FY26, latest, epsCagr, epsCore } = X;
const MG = C.management, OI = FY26.otherIncomeNote, R = Q1.regions, ONE = Object.fromEntries(C.oneOffs.map(o => [o.q || o.fy, o]));
const yy = (a, p) => `${a >= p ? '+' : ''}${Math.round((a / p - 1) * 100)}%`;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +23% (7 points currency), EBITDA +28%, a restructuring charge',
  blocks: [
    { p: `Revenue ₹${n1(Q1.revenue)} cr (+${n1(Q1.yoy)}%, of which ~${Q1.fxPts} points exchange), EBITDA ₹${n1(Q1.ebitda)} cr (${Q1.opm}% margin, +60 bp), PBT before exceptional items ₹${n1(Q1.pbtPreExc)} cr, a ₹${n1(-Q1.exceptional)} cr restructuring charge (Australia, Europe, the US, South-East Asia), net profit ₹${n1(Q1.pat)} cr (₹${n1(Q1.patPrior)} cr a year earlier), EPS ₹${Q1.eps}. Material cost rose to ${Q1.materialPct}% of sales (${Q1.materialPctPrior}%) on metals, tariffs and mix; employee cost rose only 12% and other expenses 17% (new rented premises for the motor plant and the US facilities sold), so operating leverage carried the margin. Compressors ₹${n1(Q1.compRev)} cr (${yy(Q1.compRev, Q1.compRevPrior)}), automotive ₹${n1(Q1.autoRev)} cr (${yy(Q1.autoRev, Q1.autoRevPrior)}). By region: India standalone ₹${n0(R.india)} cr (${yy(R.india, R.indiaPrior)}), North America ₹${n0(R.na)} cr (${yy(R.na, R.naPrior)}), Europe ₹${n0(R.europe)} cr (${yy(R.europe, R.europePrior)}), Australia ₹${n0(R.australia)} cr (${yy(R.australia, R.australiaPrior)}). Net cash ₹${n0(Q1.netCash)} cr.` },
    { exhibit: { type: 'table', title: 'What management said (Feb-2026 investor meet; Q4FY26 call, 29-May-2026; Q1FY27 call, 14-Aug-2026)', head: ['Topic', 'Comment'], wide: [1], rows: C.guidance.map(([t, c]) => [t, c]), source: 'Transcripts as cited' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: a step up from Q2FY26', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Quarterly net profit: Q2FY26 property gain, Q3FY26 labour codes, Q1FY27 restructuring', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Net profit', values: SQ.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: cash-backed, with property gains to strip out',
  blocks: [
    { p: `Cash from operations was ₹${n0(A.cfo[b])} cr in FY26 (${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit) and ₹${n0(A.cfo.slice(-5).reduce((s, x) => s + x, 0))} cr over FY22-26 against ₹${n0(A.pat.slice(-5).reduce((s, x) => s + x, 0))} cr of profit; FY22-23 conversion was weak as inventories built up, and FY25-26 strong as they were cut. The auditors gave a clean opinion. **Other income** of ₹${n1(FY26.otherIncomeCo)} cr in FY26 comprised deposit interest ₹${n1(OI.depositInterest)} cr, fund gains ₹${n1(OI.fundGains)} cr, foreign-exchange gains ₹${n1(OI.fxGain)} cr, a ₹${n1(OI.assetSaleGain)} cr profit on selling US property and small items (AR FY26 note 30). **One-offs:** FY23 ₹${n0(ONE[2023].pat)} cr and FY26 ₹${n1(ONE[2026].pat)} cr after tax (net), Q1FY27 -₹${n1(ONE.Q1FY27.pat)} cr; EPS before them was ₹${n1(epsCore[2023])} (FY23), ₹${n1(epsCore[2024])}, ₹${n1(epsCore[2025])} and ₹${n1(epsCore[2026])} (FY26).` },
    { p: `**Judgement areas.** Goodwill of ₹${n0(FY26.goodwill)} cr sits on overseas acquisitions in businesses that earn little; Europe's losses and the restructuring of the distribution businesses are the place an impairment would come from. Restructuring costs have become a regular feature (wage settlements in FY26, ₹7.3 cr in Q1FY27, more expected in FY27), and the US tariff refund (~US$4 mn approved) will flow back as income when received.` },
    { callout: '**Accounting flag: GREEN.** Profits turn into cash; the adjustments are visible and disclosed. Strip the property gains when you compare years.' },
  ],
};

const OW = D.ownership;
const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 the promoter group (the Varadaraj family and its investment companies) held ${OW.categoriesPct.promoter}%, foreign investors ${OW.categoriesPct.fii}%, domestic institutions ${OW.categoriesPct.dii}% and the public ${OW.categoriesPct.public}% across ${n0(OW.shareholders)} shareholders; no pledges. ${OW.change}.` },
    { exhibit: { type: 'table', title: 'Named holders', head: ['Holder', '% of shares', 'As of / source'], wide: [0], rows: OW.named.map(([h, p, s]) => [h, p.toFixed(2) + '%', s]), source: 'AR FY26 notes on share capital (holders above 5% and promoter list, Mar-2026); Jun-2026 categories from the BSE shareholding pattern' } },
    ...base.blocks,
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a long-serving owner-MD, a second generation in the business, clean books',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'View'], wide: [1], rows: [
      ['Promoter', '31.19% (Dark Horse Portfolio Investment 20.10%, MD 8.91%); unchanged for years', 'Aligned, but a modest stake'],
      ['Management', `${MG.md}; ${MG.ed}; ${MG.cfo}`, 'Candid on calls; owner\'s long horizon'],
      ['Track record on plans', 'FY21-26 plan: US$450 mn revenue, 16% EBITDA margin; achieved ~US$440 mn (floating FX), ~15% margin, ROCE above target', 'Close, not quite'],
      ['Capital allocation', 'Light capex, 20% payout, net cash; small overseas acquisitions, Europe a long drag', 'Mixed'],
      ['Disclosure', 'Quarterly calls, EBITDA bridges, annual investor meet; no regional profit split', 'Good'],
      ['Credit', 'Crisil AA/Stable / A1+ (22-May-2026)', 'Strong'],
    ], source: 'AR FY26; call transcripts; Crisil' } },
  ],
};

const SB = latest.filter(s => s.eps && s.eps.FY28E);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our EPS is a little below the brokers: a slower margin climb',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (consolidated)', head: ['₹ crore', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['growth', `${Math.round(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Depreciation', n0(A.dep[b]), '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Other income', n0(A.otherIncome[b]), '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Net profit', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      { hl: true, cells: ['**EPS (₹)**', `**${n1(A.eps[b])}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
    ], source: 'Screener.in; GAM estimates. FY26 other income and profit include the one-offs described under Earnings quality.' } },
    { exhibit: { type: 'table', title: 'EPS: GAM vs brokers (₹)', head: ['Source (date)', 'FY27E', 'FY28E', 'GAM FY28E vs'], rows: [
      ...SB.map(s => [`${s.broker} (${s.date})`, n1(s.eps.FY27E), n1(s.eps.FY28E), `${Math.round((F.eps[1] / s.eps.FY28E - 1) * 100)}%`]),
      { hl: true, cells: ['**GAM Research**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', ''] },
    ], source: 'ICICI Direct (16-Aug-2026); PL (15-Aug-2026)' } },
    { p: `Why: (1) revenue {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}}, close to PL (13% / 13%) and ICICI Direct (12.5% a year): India and North America lead, Europe and Australia trail, and we assume no further currency help after FY27; (2) EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, against PL's 15.8% / 16.2% for FY27-28E, because the CFO guided a flat profit trajectory for another year or two and restructuring continues; (3) other income on a growing cash pile (₹{{F.otherIncome.0|num}} cr in FY27E, no property gains). EPS grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n1(epsCore[2026])} before one-offs.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
