// Nava report, part 4b: our forecasts (no broker estimates were current on 30-Sep-2026 to compare with).
const X = require('./NAVA.ctx');
const { F, AS, TB, IB, OB, zb, n0, n1, n2, pc, X: MX } = X;
const yrs = F.years;
const seg = k => F.seg[k].adjEbitda.map(n0).join(' / ');

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA ₹${F.ebitda.map(n0).join(' / ')} cr, EPS ₹${F.eps.map(n1).join(' / ')}: Phase II lifts FY29E, tax and interest take a bigger share`,
  blocks: [
    { p: `Four segment builds. **Zambia** (100%): Phase I US$${AS.zamBuild.p1.revUsd.join(' / ')} m of revenue at a 48% margin, Phase II from mid-2027 (half a year in FY28E) at 40%, solar from October 2026 at 85%: EBITDA ₹${seg('zam')} cr. **India power, services and corporate**: ₹${seg('inp')} cr. **Ferro alloys**: ₹${seg('fap')} cr. **Agribusiness and others**: ₹${seg('oth')} cr (sugar from FY29E). Total EBITDA before other income ₹${F.ebitda.map(n0).join(' / ')} cr (FY26 ₹1,581 cr before the ECL write-back). Other income ₹${F.otherIncome.map(n0).join(' / ')} cr; depreciation ₹${F.dep.map(n0).join(' / ')} cr; finance cost ₹${F.interest.map(n0).join(' / ')} cr as Phase II interest stops being capitalised; tax and ZCCM-IH's share ${AS.taxRate.join('% / ')}% of PBT; payout 30%.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (before other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (FY23-FY26, reported, incl. ECL write-backs and one-offs); GAM estimates (FY27-29E, no one-offs)' } },
    { exhibit: { type: 'table', title: 'From PBT to profit to owners (₹ crore)', head: ['', ...yrs], rows: [
      ['Profit before tax (model)', ...TB.map(t => n0(t.pbt))],
      ['of which Zambia (Maamba and solar)', ...TB.map(t => n0(t.zPbt))],
      ['Zambian tax (power 15%; mining, Phase II, solar 30%)', ...TB.map(t => n0(t.zTax))],
      ['Indian tax (25.17%, incl. on dividends from Nava Global)', ...TB.map(t => n0(t.restTax))],
      ['ZCCM-IH\'s 35% of Zambian profit', ...TB.map(t => n0(t.nci))],
      { hl: true, cells: ['**Profit to owners**', ...F.pat.map(p => `**${n0(p)}**`)] },
      ['Tax + minorities, % of PBT', ...TB.map(t => n1(t.rate) + '%')],
    ], source: 'GAM estimates (taxBuild). FY26: 47.5% reported, ~35% before the kwacha deferred tax and ECL write-backs; Q1FY27 42%.' } },
    { exhibit: { type: 'table', title: 'Other income and finance cost builds (₹ crore)', head: ['', ...yrs, 'Basis'], wide: [4], rows: [
      ['Treasury income', ...OB.map(o => n0(o.treasury)), '4.0% on ₹3,000-3,200 cr of gross liquidity (FY26: ₹110.5 cr on ₹2,767 cr)'],
      ['Dividends and miscellaneous', ...OB.map(o => n0(o.other)), 'FY26 ₹1.0 cr + ₹36.8 cr'],
      { hl: true, cells: ['**Other income**', ...F.otherIncome.map(v => `**${n0(v)}**`), 'FY26 ₹188 cr incl. ₹39 cr of FX and property gains'] },
      ['Phase II interest (expensed)', ...IB.map(i => n0(i.phase2)), 'US$290 m at ~9.2% from commissioning (60% of FY28E)'],
      ['Solar debt', ...IB.map(i => n0(i.msel)), 'US$55-61 m at 9.15% from Oct-2026'],
      ['Sugar debt', ...IB.map(i => n0(i.sugar)), 'US$90 m at ~9% from Q4FY28'],
      ['Bank charges, unwinding, working capital', ...IB.map(i => n0(i.base)), 'FY26 ₹11.9 cr'],
      { hl: true, cells: ['**Finance cost**', ...F.interest.map(v => `**${n0(v)}**`), ''] },
    ], source: 'AR FY26 (other income and borrowings notes); Q1FY27 call; GAM estimates' } },
    { callout: `**No street to compare with.** No broker published estimates for Nava within the 12 months to 30-Sep-2026. Against the company's own record: FY26 EPS before one-offs was ₹${n2(MX.EPSA[2026])}; our FY27E ₹${n2(F.eps[0])} is ${pc((F.eps[0] / MX.EPSA[2026] - 1) * 100)} (the ECL write-backs are over, depreciation and solar interest start, Maamba's margin is lower), and Q1FY27 alone delivered ₹9.80 (₹10.37 before the deferred-tax charge) because Q1 is the seasonal peak. FY28-29E grow ${pc((F.eps[1] / F.eps[0] - 1) * 100)} and ${pc((F.eps[2] / F.eps[1] - 1) * 100)} on Phase II. Each US$10 m of Zambian EBITDA is ~₹${n1(10 * 9.75 * 0.65 * 0.8 / F.shares)} of EPS.` },
  ],
};

module.exports = { forecasts };
