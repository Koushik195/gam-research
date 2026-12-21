// CESC report, part 4b: our forecasts and how they compare with the street.
const X = require('./CESC.ctx');
const { F, AS, OB, CLB, FB, RS, PL, IS, HD, nd, ndEb, streetEb, clusters, n0, n1, n2, pc } = X;
const bridge = F.years.map((_, i) => clusters[i] - F.ebitda[i]);
const kg = k => F.seg[k].adjEbitda.map(n0).join(' / ');
const dv = [PL, IS, HD].flatMap(b => [0, 1].map(i => (F.eps[i] / b.eps[i] - 1) * 100)), dLo = Math.min(...dv), dHi = Math.max(...dv);
const rng = `${pc(dLo)} to ${pc(dHi)}`;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}, ${rng} vs the street: renewables EBITDA arrives, but so do their interest and depreciation`,
  blocks: [
    { p: `Four cluster builds on the company's basis (EBITDA including each cluster's other and regulatory income). **Kolkata** ₹${kg('kol')} cr; **thermal subsidiaries** ₹${kg('gen')} cr (Dhariwal's tariff step-up fades in FY29E); **other distribution** ₹${kg('dist')} cr; **renewables** ₹${kg('re')} cr (${RS.rows.map(r => n0(r.mwpEnd)).join(' / ')} MWp at year-end). Clusters total ₹${clusters.map(n0).join(' / ')} cr. Less inter-company eliminations (renewables sold to Kolkata and Noida, ₹${CLB.elim.map(n0).join(' / ')} cr), other income and regulatory income, plus deposit interest (which Screener puts in interest), operating EBITDA on Screener's basis is ₹${F.ebitda.map(n0).join(' / ')} cr. **Other income** ₹${F.otherIncome.map(n0).join(' / ')} cr = interest on cash ₹${OB.cashInterest.join('/')} cr + fund gains ₹${OB.fundGains.join('/')} cr + other non-operating ₹${OB.otherNonOp.join('/')} cr + regulatory income ₹${OB.regulatory.join('/')} cr. **Depreciation** ₹${F.dep.map(n0).join(' / ')} cr (existing assets ~₹1,230 cr rising with distribution capex, plus 4% a year on renewables in service). **Finance cost** ₹${F.interest.map(n0).join(' / ')} cr (${FB.rate.join('% / ')}% on average net debt plus ₹4,000 cr of cash kept, less interest capitalised on renewables under construction, plus deposit interest). **Tax and minorities** 27% (FY26 27.2%). **Dividend** ₹6 a share (payout ${AS.payout.map(n0).join('% / ')}%).` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (before other and regulatory income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income incl. regulatory income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex (FY27E incl. ReNew EV)', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (FY23-FY26, reported; profit to owners); GAM estimates (FY27-29E, no one-offs)' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore; EPS ₹)', head: ['', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E', 'PL FY27E', 'PL FY28E', 'I-Sec FY27E', 'I-Sec FY28E', 'HDFC FY27E', 'HDFC FY28E'], rows: [
      ['EBITDA, brokers\' basis (incl. regulatory income, after deposit interest)', ...streetEb.map(n0), ...PL.ebitda.map(n0), ...IS.ebitda.map(n0), ...HD.ebitda.map(n0)],
      ['EPS', ...F.eps.map(n2), ...PL.eps.map(n2), ...IS.eps.map(n2), ...HD.eps.map(n2)],
      ['GAM EPS vs broker', '', '', '', pc((F.eps[0] / PL.eps[0] - 1) * 100), pc((F.eps[1] / PL.eps[1] - 1) * 100), pc((F.eps[0] / IS.eps[0] - 1) * 100), pc((F.eps[1] / IS.eps[1] - 1) * 100), pc((F.eps[0] / HD.eps[0] - 1) * 100), pc((F.eps[1] / HD.eps[1] - 1) * 100)],
    ], source: 'Prabhudas Lilladher (14-Aug-2026; its EPS is on profit before minorities: FY26 ₹12.1 vs ₹11.63 to owners, so ~4% above an owners\' basis), ICICI Securities (7-May-2026), HDFC Securities (24-May-2026; EBITDA basis not fully disclosed); GAM (owners\' EPS)' } },
    { callout: `**Where we differ:** our EBITDA on the brokers' basis is ${pc((streetEb[0] / PL.ebitda[0] - 1) * 100)} vs PL in FY27E and ${pc((streetEb[1] / PL.ebitda[1] - 1) * 100)} in FY28E: close. Our EPS is ${rng} vs the brokers (PL\'s is before minorities, ~4% above an owners\' basis). It is lower mainly because we take Kolkata\'s regulatory income down faster (CARE\'s standalone series halves every year: ₹1,496 / 1,135 / 535 cr in FY24-26; Q1FY27 ₹22 cr) and because we carry the whole renewables build on the balance sheet: net debt ₹${nd.map(n0).join(' / ')} cr (${ndEb.map(n1).join('x / ')}x Screener EBITDA) including ReNew's project debt and the cell plant, and depreciation on renewables from the day they earn. We assume no new equity: an equity raise at today's price would lower interest but also spread profit over more shares. Each ₹100 cr of pre-tax profit is ~₹${n2(100 * 0.73 / X.shares)} of EPS.` },
  ],
};

module.exports = { forecasts, bridge };
