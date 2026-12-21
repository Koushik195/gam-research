// Larsen & Toubro report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, forecasts.
const X = require('./LT.ctx');
const { C, D, F, A, AS, n0, n1, n2, pc, lcr, b, SA, SQ, FY, Q1, SK, SUB, SUBS, shares, BUILD, CB, ppmMargin, segEbitda, shortName, fy26Core, fy26CoreEps, subPat, price, M } = X;
const q26 = SQ[0], q27 = SQ[1], f26 = SA.at(-1), Qm = M.quarterly, ql = Qm.labels.length - 1;
const gr = (a, z) => `${z >= a ? '+' : '−'}${Math.abs(Math.round((z / a - 1) * 100))}%`;
const mgv = (o, k) => o[k + 'Ebitda'] / o[k + 'Rev'] * 100;
const NM = { iu: 'Infrastructure & Urban', econv: 'Energy - Conventional', egreen: 'Energy - Green', mp: 'Manufacturing & Precision', tps: 'Technology Products & Services', fs: 'Financial Services', realty: 'Realty', dev: 'Development Projects' };
const JM = D.street.brokers.find(s => s.broker === 'JM Financial'), PL = D.street.brokers.find(s => s.broker === 'Prabhudas Lilladher');
const CONS = { FY27E: 20000, FY28E: 24600 }; // consensus profit quoted by JM Financial (27-Jul-2026)

const q1 = {
  id: 'q1', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: `Q1FY27: orders +${Q1.orderInflowGrowth}%, revenue +${Q1.revenueGrowth}%, margin ${Q1.ebitdaMargin.toFixed(1)}% (${Q1.ebitdaMarginPrev}%); profit +${Q1.patGrowth}% on other income`,
  blocks: [
    { p: `Results on 28-Jul-2026: revenue ₹${n0(Q1.revenue)} cr (+${Q1.revenueGrowth}%), EBITDA ₹${n0(Q1.ebitda)} cr at ${Q1.ebitdaMargin.toFixed(1)}% (${Q1.ebitdaMarginPrev}% a year earlier), other income ₹${n0(Q1.otherIncome)} cr (+${Q1.otherIncomeGrowth}%) and profit attributable to shareholders ₹${n0(Q1.pat)} cr (+${Q1.patGrowth}%). Project revenue grew only ${gr(q26.ppmRev, q27.ppmRev)} and the project margin slipped to ${n1(mgv(q27, 'ppm'))}% (${n1(mgv(q26, 'ppm'))}%). Other income rose by about ₹1,020 cr, more than the whole rise in profit before tax: without it profit would not have grown.` },
    { exhibit: { type: 'table', title: 'Q1FY27 by segment (₹ crore)', head: ['Segment', 'Revenue Q1FY26', 'Revenue Q1FY27', 'Growth', 'Margin Q1FY26', 'Margin Q1FY27'], rows: [
      ...SK.map(k => [NM[k], n0(q26[k + 'Rev']), n0(q27[k + 'Rev']), gr(q26[k + 'Rev'], q27[k + 'Rev']), n1(mgv(q26, k)) + '%', n1(mgv(q27, k)) + '%']),
      { hl: true, cells: ['**Group (segment EBITDA)**', `**${n0(q26.sales)}**`, `**${n0(q27.sales)}**`, gr(q26.sales, q27.sales), n1(q26.segEbitda / q26.sales * 100) + '%', n1(q27.segEbitda / q27.sales * 100) + '%'] },
    ], source: 'Q1FY27 presentation and results (28-Jul-2026). Segment EBITDA includes other income booked in the segments, so the group line is above the company EBITDA margin of 9.0%.' } },
    { p: `**What management said.** Guidance for FY27 is unchanged (${C.q1fy27.guidanceFY27.split(':')[0]}). On the conflict: hydrocarbon execution was little affected in Q1 because fabrication for the Qatar jobs is in Oman; solar jobs did face supply-chain disruption; if the conflict runs into next year 'it will become a problem'. On awards: 'I am not expecting much delay in the finalization of awards' in the Gulf. On other income: the Q1 level is reasonable for 'the next one or two quarters' but 'it would be unfair for me to say this is the new norm'.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue', unit: '₹ crore', x: Qm.labels.slice(-9), series: [{ name: 'Revenue', values: Qm.sales.slice(-9), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Quarterly profit attributable to shareholders', unit: '₹ crore (after exceptional items)', x: Qm.labels.slice(-9), series: [{ name: 'Net profit', values: Qm.pat.slice(-9), fmt: 'num' }], labels: 'all', source: 'Screener.in (profit for EPS). Q3FY26 carries the labour-code charge.' },
    ] },
    { callout: `**Our read:** a quarter that kept the order story intact and did nothing for the margin story. Revenue must grow about 11% in the remaining nine months to reach the low end of guidance; we assume group revenue of +{{F.salesGrowth.0|pct}} for FY27E (about 11% excluding the Development Projects that were sold).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: sound accounts, but a fifth of pre-tax profit is other income and minorities take a sixth of the profit after tax',
  blocks: [
    { exhibit: { type: 'table', title: 'What to adjust for', head: ['Item', 'FY26', 'What we do'], wide: [2], rows: [
      ['Exceptional items', `−₹${n0(-FY.exceptional)} cr after tax and minorities: provisions for the new labour codes across the group (₹1,722 cr before tax)`, `Base the valuation on profit before exceptional items (₹${n0(FY.recurringPat)} cr, EPS ₹${n1(FY.epsRecurring)}); reported EPS was ₹${FY.eps}`],
      ['Other income', `₹${n0(FY.otherIncome)} cr (company basis), ${Math.round(FY.otherIncome / 27698 * 100)}% of profit before tax and exceptional items; ₹${n0(Q1.otherIncome)} cr in Q1FY27 alone`, `Built from liquid funds and yield (₹${n0(F.otherIncome[0])} cr, ₹${n0(F.otherIncome[1])} cr, ₹${n0(F.otherIncome[2])} cr); we do not annualise Q1`],
      ['Minority interests', 'Outside shareholders own 26-34% of the three listed subsidiaries and took about 16% of group profit after tax', 'Engine has no minority line: net profit is profit attributable to owners, and the tax line carries tax plus minorities (combined rate ' + AS.taxRate.map(v => n1(v) + '%').join(', ') + ')'],
      ['Standalone impairment', `₹${n0(6013)} cr write-down of the Hyderabad Metro investment in the parent's accounts`, 'No effect on consolidated profit, which had absorbed the metro\'s losses year by year'],
      ['Working capital', `Net working capital ${FY.nwcPct}% of revenue (${FY.nwcPctPrev}% a year earlier) on customer advances and vendor credit`, 'Management guides to ~10% for FY27: FY26 operating cash flow is not a run-rate'],
      ['Credit-loss provisions', `About ₹${n0(Q1.eclProvision)} cr extra in Q1FY27 on water and old India projects`, 'Treated as recurring risk of the business, not adjusted out'],
      ['Contingent liabilities', `Claims not acknowledged ₹${n0(FY.contingent.claimsNotAcknowledged)} cr (₹${n0(FY.contingent.claimsNotAcknowledgedPrev)} cr)`, 'Flagged; not provided for by the company'],
    ], source: 'FY26 annual report; Q4FY26 results and presentation; Q1FY27 presentation and call' } },
    { p: `Auditors: ${C.governance.auditor}. We found no audit qualification in the FY26 report. The main judgement areas are the ones every contractor has: revenue recognised on percentage of completion, unbilled revenue, and provisions for expected credit losses and cost overruns. The Energy-Conventional margin fall of FY25-26 shows how these estimates can move.` },
    { callout: '**Accounting flag: GREEN.** The adjustments above are disclosed and explainable. **Predictability: AMBER**: project margins depend on estimates and on recovery of extension costs, and other income is a large and volatile part of profit.' },
  ],
};

const ownership = base => ({
  ...base,
  blocks: [
    { p: `L&T has no promoter. ${D.ownership.trend} Mutual funds held ${D.ownership.mutualFundsPct}% and insurers ${D.ownership.insurersPct}% at 30-Jun-2026; there were ${D.ownership.shareholdersLakh} lakh shareholders.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Largest holders at 30-Jun-2026', head: ['Holder', '% of shares'], rows: D.ownership.named.map(([n, v]) => [n, n2(v) + '%']), source: D.ownership.src } },
  ],
});

const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Governance', title: 'Professionally run, with no promoter; the chairman is also the chief executive',
  blocks: [
    { p: `${C.governance.board}. ${C.governance.chairAndCeo}. ${C.governance.regulatory}.` },
    { p: `Points an investor should weigh: (1) capital allocation outside contracting has a mixed record (the Hyderabad Metro write-off) and Lakshya 31 commits ₹42,400 cr to new areas; (2) with no promoter, the largest shareholder is the employees' trust, so outside challenge to management rests on the institutions that own most of the rest; (3) the roles of chairman and chief executive are combined.` },
    { callout: '**Governance flag: GREEN**, with capital allocation the item to monitor.' },
  ],
};

const bRow = (name, f, bold) => bold ? { hl: true, cells: [`**${name}**`, ...BUILD.map((x, i) => `**${f(x, i)}**`)] } : [name, ...BUILD.map((x, i) => f(x, i))];
const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Forecasts', title: `EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E: in line with consensus for FY27, about ${Math.round((1 - F.pat[1] / CONS.FY28E) * 100)}% below for FY28`,
  blocks: [
    { p: `We forecast the eight segments separately, taking the Technology and Financial Services lines from our own models of the listed subsidiaries. Group revenue grows {{F.salesGrowth.0|pct}}, {{F.salesGrowth.1|pct}} and {{F.salesGrowth.2|pct}}; the Lakshya 31 target is 12-15% a year. Profit is built bottom-up: the core business (projects, realty, corporate treasury, less the new ventures' losses) plus L&T's share of the three subsidiaries' profit.` },
    { exhibit: { type: 'table', title: 'Segment forecasts (₹ crore)', head: ['Revenue', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Margin FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...SK.map(k => [NM[k], n0(f26[k + 'Rev']), ...F.seg[k].revenue.map(n0), n1(mgv(f26, k)) + '%', ...F.seg[k].adjEbitda.map((e, i) => F.seg[k].revenue[i] > 500 ? n1(e / F.seg[k].revenue[i] * 100) + '%' : '–')]),
      { hl: true, cells: ['**Group**', `**${n0(f26.sales)}**`, ...F.sales.map(v => `**${n0(v)}**`), n1(f26.segEbitda / f26.sales * 100) + '%', ...segEbitda.map((e, i) => n1(e / F.sales[i] * 100) + '%')] },
    ], source: 'Q4FY26 presentation; GAM estimates. Margins are segment EBITDA (company basis).' } },
    { exhibit: { type: 'table', title: 'Profit build: core business plus share of listed subsidiaries (₹ crore)', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      bRow('Core segment EBITDA (projects, realty, development) + corporate', x => n0(x.ebitda)),
      bRow('less core depreciation and finance cost', (x, i) => n0(-(CB.coreDep[i] + CB.coreFinance[i]))),
      bRow(`less tax at ${CB.taxRate[0]}%`, x => n0(-x.tax)),
      bRow('Minorities, joint ventures, new-venture losses, one-offs', (x, i) => n0(-CB.minorities[i] + CB.jv[i] + CB.tpsOther[i] + CB.oneOff[i])),
      bRow('Core profit', x => n0(x.core), true),
      ...SUBS.map(s => bRow(`Share of ${shortName(s)} (${SUB[s].pctHeld}%)`, x => n0(x.bySub[s]))),
      bRow('Profit attributable to shareholders', x => n0(x.pat), true),
      bRow('EPS (₹)', x => n1(x.eps)),
      bRow('of which core EPS (₹)', x => n1(x.coreEpsBuild)),
      ['Consensus profit (JM Financial, 27-Jul-2026)', n0(CONS.FY27E), n0(CONS.FY28E), '–'],
      ['Prabhudas Lilladher adjusted profit (29-Jul-2026)', n0(PL.pat.FY27E), n0(PL.pat.FY28E), '–'],
    ], source: `GAM estimates (assumptions.json, coreBuild); our LTM, LTTS and LTF models. FY26 on the same basis: core profit ₹${n0(fy26Core)} cr (₹${n1(fy26CoreEps)} a share), share of subsidiaries ₹${n0(subPat(2026))} cr before their labour-code charges.` } },
    { pair: [
      { type: 'column', title: 'EPS: FY26 reported, FY27-29E before exceptional items', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates. FY21 includes a gain on a business sale.' },
      { type: 'column', title: 'Core profit vs share of subsidiaries', unit: '₹ crore', x: ['FY26', ...BUILD.map(x => x.y)], series: [{ name: 'Core business', values: [Math.round(fy26Core), ...BUILD.map(x => Math.round(x.core))], fmt: 'num' }, { name: 'Share of listed subsidiaries', values: [Math.round(subPat(2026)), ...BUILD.map(x => Math.round(x.subs))], fmt: 'num' }], labels: 'all', source: 'GAM Research (FY26 before exceptional items)' },
    ] },
    { callout: `**Where we differ.** Core profit grows ${gr(fy26Core, BUILD[0].core)} in FY27E (helped by ₹${n0(F.otherIncome[0])} cr of other income and the exit of the metro) and ${gr(BUILD[0].core, BUILD[1].core)} in FY28E. JM Financial has EPS of ₹${JM.eps.FY27E} and ₹${JM.eps.FY28E}; we are lower mainly because we keep the project margin near 7.6-8.0% and do not repeat Q1's other income. Working capital in the engine is a fixed share of revenue that includes L&T Finance's loan book, so the forecast cash-flow lines are not a guide to the contractor's cash generation.` },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
