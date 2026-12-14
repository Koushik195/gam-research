// NTPC report, part 3b: our forecasts (drivers, P&L and cash summary, other-income build, tax plus minorities, GAM vs street).
const X = require('./NTPC.ctx');
const { F, A, AS, ASJ, n0, n1, n2, b, eps, OI, TX, C26, Q1, EPS26ADJ, K, shortDate, BK, debt0, cash0, netDebt0 } = X;
const O = ASJ.oiBuild, T = ASJ.taxBuild, NB = ASJ.ngelBuild, oi26 = X.C.otherIncomeFY26;
const gapE = (v, s) => `${v >= s ? '+' : '−'}${Math.abs((v / s - 1) * 100).toFixed(0)}%`;
const AX = BK('Axis Securities'), GJ = BK('Geojit'), MO = BK('Motilal Oswal'), PLB = BK('Prabhudas Lilladher'), ID = BK('ICICI Direct');
const nd = F.treasury.map(t => -t), ndE = nd.map((v, i) => v / F.ebitda[i]);
const g = (a, z) => ((a / z - 1) * 100);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])} (FY27-29E), ~${n0((Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100)}% a year from FY26's ₹${n1(EPS26ADJ)} before one-offs`,
  blocks: [
    { p: `Consolidated, attributable to NTPC's owners, with no regulatory-deferral movements, prior-period true-ups or tax one-offs. **Revenue** grows ${AS.revenueGrowth.join(' / ')}% (about 60% of revenue is fuel passed through, so revenue follows generation and coal prices; capacity charges follow commissioned regulated equity). **EBITDA margin** ${AS.ebitdaMargin.join(' / ')}% (Q1FY27 32.0%; the fixed charge rises as units are commissioned, the new tax regime lifts the tariff's tax gross-up, NGEL's 87% margin grows its share). **Depreciation** ₹${F.dep.map(n0).join(' / ')} cr; **finance cost** ₹${F.interest.map(n0).join(' / ')} cr on debt rising with capex (FY26 cost of debt ${K.avgCostOfDebtPct.FY26}%). **Capex** ₹${AS.capex.map(n0).join(' / ')} cr (consolidated, excluding JVs' own capex), below the corporate plan. **Payout** ${AS.payout[0]}% of EPS.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda' }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income incl. JV share (history also nets regulatory-deferral movements)', ref: 'fin.otherIncome' },
      { name: 'Net profit (attributable; history as reported)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Book value per share (₹, owners)', ref: 'fin.bvps', fmt: 'n1' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
      { name: 'Capex (consolidated cash)', ref: 'fin.capex' }, { name: 'Free cash flow (operating cash flow less capex)', ref: 'fin.fcf' },
    ], source: `Company (Screener.in, consolidated), GAM Research estimates. Reported FY26 EPS ₹27.9 includes ~₹3.7 of one-offs (earnings quality section). Net debt: ₹${n0(netDebt0)} cr at Mar-26 (borrowings ₹${n0(debt0)} cr less cash and investments ₹${n0(cash0)} cr), ₹${nd.map(n0).join(' / ')} cr at Mar-27/28/29E (${ndE.map(n1).join('x / ')}x EBITDA).` } },
    { exhibit: { type: 'table', title: 'Other income: built from its parts, not plugged (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Interest on bank deposits', n0(oi26.depositInterest), ...O.depositInterest.map(n0)],
      ['Other interest (employee loans, contractors, JV loans, receivables)', n0(oi26.otherInterest), ...O.otherInterest.map(n0)],
      ['Income-tax refunds', n0(oi26.taxRefunds), ...O.taxRefunds.map(n0)],
      ['Late-payment surcharge (falling with receivables)', n0(oi26.lps), ...O.lps.map(n0)],
      ['Scrap, miscellaneous, provisions written back, dividends', n0(oi26.scrapMiscDividends), ...O.scrapMisc.map(n0)],
      ['Less transferred to construction', n0(oi26.transfers), ...O.transfers.map(n0)],
      { hl: true, cells: ['**Other income (AR note 43)**', `**${n0(oi26.total)}**`, ...OI.map(o => `**${n0(o.nonJv)}**`)] },
      ['Share of JV profit (post-tax; engine workaround: carried here)', n0(C26.jvShare), ...O.jvShare.map(n0)],
      { hl: true, cells: ['**Other income in the model (= engine)**', `**${n0(oi26.total + C26.jvShare)}**`, '**{{F.otherIncome.0|num}}**', '**{{F.otherIncome.1|num}}**', '**{{F.otherIncome.2|num}}**'] },
    ], source: `AR FY26 note 43 and consolidated P&L; Q1FY27 other income ₹${n0(Q1.otherIncome)} cr and JV share ₹628 cr. Screener's FY26 "other income" (₹${n0(A.otherIncome[b])} cr) also nets the regulatory-deferral movement. JV share FY26 included APCPL's CERC order and NSPCL's tax revision; we grow it ~7-10% a year (Meja, Sinnar and new JV units).` } },
    { exhibit: { type: 'table', title: 'Tax and minorities (₹ crore): the engine\'s single "tax plus minorities" rate, built from parts', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Profit before tax incl. JV share (model)', ...TX.map(t => n0(t.pbt))], ['  of which before JV share (taxable)', ...TX.map(t => n0(t.exJv))],
      [`Tax at ${T.etrExJv.join('% / ')}% of PBT before JVs`, ...TX.map(t => n0(t.tax))],
      ['Minorities: THDC (25.5%)', ...TX.map(t => n0(t.miParts.thdc))], ['  BRBCL and PVUNL (26%)', ...TX.map(t => n0(t.miParts.brbcl + t.miParts.pvunl))],
      [`  NGEL (10.99% of PAT ₹${NB.pat.map(n0).join(' / ')} cr)`, ...TX.map(t => n0(t.miParts.ngel))], ['  Others', ...TX.map(t => n0(t.miParts.others))],
      { hl: true, cells: ['**Tax plus minorities, % of PBT (= model)**', ...AS.taxRate.map(v => `**${n2(v)}%**`)] },
      { hl: true, cells: ['**Net profit attributable**', ...TX.map(t => `**${n0(t.pat)}**`)] },
    ], source: `GAM Research (NTPC.build.js). Q1FY27 tax ${n0(Q1.tax)} cr (28.2% of PBT before JVs and regulatory deferral); standalone 25.17% under Sec 115BAA from FY26. Minorities ₹493 cr in FY26, ₹175 cr in Q1FY27.` } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['Source (date)', 'EPS FY27E', 'EPS FY28E', 'Basis'], rows: [
      ['**GAM**', `**${n1(eps[0])}**`, `**${n1(eps[1])}**`, '**Consolidated attributable, before one-offs**'],
      [`Axis Securities (${shortDate(AX.date)})`, n1(AX.eps.FY27E), n1(AX.eps.FY28E), AX.eps._basis],
      [`Geojit (${shortDate(GJ.date)})`, n1(GJ.eps.FY27E), n1(GJ.eps.FY28E), GJ.eps._basis],
      [`Motilal Oswal (${shortDate(MO.date)})`, n1(MO.eps.FY27E), n1(MO.eps.FY28E), MO.eps._basis],
      [`ICICI Direct (${shortDate(ID.date)})`, n1(ID.eps.FY27E), n1(ID.eps.FY28E), ID.eps._basis],
      [`Prabhudas Lilladher (${shortDate(PLB.date)})`, n1(PLB.eps.FY27E), n1(PLB.eps.FY28E), PLB.eps._basis],
      ['GAM vs Geojit (same basis)', gapE(eps[0], GJ.eps.FY27E), gapE(eps[1], GJ.eps.FY28E), 'Consolidated'],
    ], source: 'Broker notes (Jul-Sep 2026); GAM Research' } },
    { callout: `**Where we differ:** on a comparable consolidated basis we are ${gapE(eps[0], GJ.eps.FY27E)} / ${gapE(eps[1], GJ.eps.FY28E)} vs Geojit and close to Axis in FY27E; Axis's FY28E (₹${n1(AX.eps.FY28E)}) is ${gapE(AX.eps.FY28E, eps[1]).replace('+', '')} above ours even after a regulatory-deferral charge it deducts every year. MOSL's lower numbers strip out more (all regulatory-deferral income), and standalone estimates (PL, ICICI Direct) leave out subsidiaries and JVs. The bigger difference with the street is not earnings but the multiple (valuation section).` },
  ],
};
module.exports = { forecasts };
