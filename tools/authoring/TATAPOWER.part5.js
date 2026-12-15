// Tata Power report, part 5: ownership (Tata Sons, institutions, the subsidiary minorities, dividends), governance and
// our forecasts against the two full broker notes (MOSL and PL, 28-Jul-2026).
const X = require('./TATAPOWER.ctx');
const { D, F, AS, n0, n1, n2, segE, A26 } = X;
const OH = D.ownership, CT = OH.categories, DV = D.dividends;
const ST = { PL: { sales: [72577, 77904], ebitda: [14912, 16533], pat: [4421, 4894], eps: [13.8, 15.3] }, MOSL: { sales: [78090, 86960], ebitda: [17140, 21040], pat: [4940, 6420], eps: [15.5, 20.1] } };

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.notes} Dividends per share: ₹${DV.fy24} (FY24), ₹${DV.fy25} (FY25), ₹${DV.fy26} (FY26), a payout of ${DV.payoutPct.FY24}-${DV.payoutPct.FY26}% of owners' profit: the cash goes into the build-out.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
      ['Promoter group (Tata Sons and group companies)', CT.promoters.toFixed(2) + '%'], ['Foreign portfolio investors', CT.fii.toFixed(2) + '%'], ['Indian institutions (mutual funds, insurers)', CT.dii.toFixed(2) + '%'], ['Government', CT.government.toFixed(2) + '%'], ['Public and others', CT.public.toFixed(2) + '%'], ['Shareholders (number)', n0(OH.shareholders)],
    ], source: 'BSE shareholding pattern (Jun-2026), Screener.in' } },
  { exhibit: { type: 'table', title: 'Who else owns Tata Power\'s profits: minorities in the subsidiaries', head: ['Subsidiary', 'Outside shareholder', 'Outside stake', 'Note'], wide: [3], rows: [
    ['Tata Power Renewable Energy (TPREL)', 'GreenForest New Energies (BlackRock Real Assets, Mubadala)', '11.43%', '₹4,000 cr invested in 2022-23 in two tranches'],
    ['Four Odisha discoms', 'GRIDCO (Odisha government)', '49%', 'Taken over in 2020-21'],
    ['Tata Power Delhi Distribution', 'Delhi government', '49%', 'Earned ₹1,299 cr of PAT in FY26, incl. a ₹239 cr post-tax true-up'],
    ['Maithon Power', 'Damodar Valley Corporation', '26%', '1,050 MW coal plant on a regulated tariff'],
    { hl: true, cells: ['**Minorities\' share of profit**', '', `**₹${n0(X.C.fy26.nci)} cr (FY26)**`, `**${Math.round(X.C.fy26.nci / X.C.fy26.patBeforeExc * 100)}% of consolidated profit; ₹${n0(X.NCI)} cr at book (Mar-26)**`] },
  ], source: 'Company filings; Q4FY26 and Q1FY27 presentations' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a Tata company with a long-serving team; the issues are minorities, related-party flows and Mundra\'s history, not integrity',
  blocks: [
    { p: D.governance.join(' ') },
    { verdicts: [
      ['Promoter and board', 'Strong', 'Tata Sons holds 46.86%, unchanged since Dec-2023; chairman N Chandrasekaran; MD & CEO Praveer Sinha since 2018.', 'A conservative group culture and a long-term owner.'],
      ['Capital allocation record', 'Moderate', 'Mundra (bid 2006) cost a decade of losses; Odisha and the TPREL fund-raise were well done; the solar factory has earned well so far, behind protection.', 'Big bets are made at the group level; returns on the newest ones (PSP, Bhutan, nuclear studies) are years away.'],
      ['Related parties', 'Watch', 'Tata Steel captive power (Jojobera, IEL, hybrid RE), Tata Projects (EPC; associate with legacy losses), group-captive RE.', 'Structural and disclosed; the FY26 related-party schedule was not read in full (gap).'],
      ['Minorities', 'Watch', `~26% of FY26 profit (₹${n0(X.C.fy26.nci)} cr) goes to outside shareholders in subsidiaries.`, 'Consolidated EBITDA overstates what the listed shareholder owns; we deduct minorities in the valuation.'],
      ['Disclosure', 'Strong', 'Detailed cluster and entity tables every quarter (revenue, EBITDA, PAT, debt, regulated equity).', 'Better than most Indian utilities; it is why we can forecast cluster by cluster.'],
      ['Credit', 'Strong', 'AA+/Stable from all four Indian agencies; S&P BBB/Stable; Moody\'s Ba1/Positive.', 'Funding cost advantage, but net debt is rising faster than EBITDA on our numbers.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Q1FY27 presentation; company filings; GAM Research' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n2(F.eps[0])} in FY27E, ₹${n2(F.eps[1])} in FY28E, ₹${n2(F.eps[2])} in FY29E; close to PL, well below MOSL`,
  blocks: [
    { p: `Built cluster by cluster from the company's entity tables (chapters on Mundra, renewables and T&D), then bridged to Screener's operating basis (company EBITDA less ₹${AS.unallocated.map(n0).join(' / ')} cr of company and regulatory other income, which we carry in other income). Other income ₹${F.otherIncome.map(n0).join(' / ')} cr: company other income ₹${AS.segBuild.otherIncome.company.map(n0).join(' / ')} cr (interest on deposits, late-payment surcharge; FY26 ₹1,743 cr), regulatory income ₹${AS.segBuild.otherIncome.regulatory.map(n0).join(' / ')} cr (~₹400 cr FY25, ~₹1,100 cr FY26 incl. Delhi's true-up) and the JV share ₹${AS.segBuild.otherIncome.jv.map(n0).join(' / ')} cr (FY26 ₹708 cr; Q1FY27 ₹241 cr). Capex ₹${n0(AS.capex[0])} cr a year; depreciation ${AS.depRateOnGrossBlock}% of the average gross block (FY26 4.0%; lower because the engine puts all capex, incl. pumped storage still being built, straight into the block: FY27E ₹${n0(F.dep[0])} cr vs Q1FY27's ₹5,040 cr annualised); finance cost ₹${AS.interest.map(n0).join(' / ')} cr; tax and minorities ${AS.taxRate[0]}% of PBT; payout ${AS.payout[0]}%.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (Screener basis)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (incl. regulatory income, JV share; exceptional items in actuals)', ref: 'fin.otherIncome' }, { name: 'Finance cost', fn: "g('fin.ebitda')[i] - g('fin.dep')[i] + g('fin.otherIncome')[i] - g('fin.pbt')[i]" },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (FY23-FY26, owners\' profit; FY25-26 capex from the company cash flow); GAM estimates (FY27-29E)' } },
    { exhibit: { type: 'table', title: 'GAM vs the two full broker notes (28-Jul-2026), ₹ crore; EPS ₹', head: ['', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E', 'PL FY27E', 'PL FY28E', 'MOSL FY27E', 'MOSL FY28E'], rows: [
      ['Revenue', ...F.sales.map(n0), ...ST.PL.sales.map(n0), ...ST.MOSL.sales.map(n0)],
      ['EBITDA', ...F.ebitda.map(n0), ...ST.PL.ebitda.map(n0), ...ST.MOSL.ebitda.map(n0)],
      ['Net profit (owners)', ...F.pat.map(n0), ...ST.PL.pat.map(n0), ...ST.MOSL.pat.map(n0)],
      ['EPS', ...F.eps.map(n2), ...ST.PL.eps.map(n1), ...ST.MOSL.eps.map(n1)],
    ], source: 'PL and MOSL Q1FY27 result updates (28-Jul-2026); EBITDA on the operating basis (both close to Screener\'s FY26 ₹13,271 cr: PL ₹13,095 cr, MOSL ₹13,100 cr). GAM.' } },
    { callout: `**Where we differ:** FY27E sits between PL and MOSL. For FY28E our EBITDA is ₹${n0(F.ebitda[1])} cr against MOSL's ₹21,040 cr: MOSL has renewables EBITDA of ~₹9,800 cr in FY28E (ours ₹${n0(segE('re')[1])} cr, company basis) on faster RE additions and steadier manufacturing margins. Our profit grows only ${Math.round((F.pat[2] / F.pat[0] - 1) * 100)}% over two years because each ₹24,000 cr of capex adds ~₹900 cr of depreciation and ~₹700-800 cr of interest a year before the new plants earn in full. PL's FY28E profit (₹4,894 cr) is within 2% of ours.` },
  ],
};

module.exports = { ownership, governance, forecasts };
