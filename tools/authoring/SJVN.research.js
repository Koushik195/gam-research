// SJVN report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and power peers,
// how it earns, growth pipeline and delivery record, operations, the group, moat, guidance record, earnings quality,
// ownership and governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in SJVN.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./SJVN.ctx');
const { M, V, n0, n1, n2, price, eps, rating, medTp, withTp, EPS26ADJ, EPS26, ADJ, CX, CAP, HPB, HPB_RR, HPB_PRE, PB5, pbLong, mcap, pbMult, bvSep28, pbImplied, BK, proj, mv, C } = X;
const P2 = require('./SJVN.part2'), P2b = require('./SJVN.part2b'), P2c = require('./SJVN.part2c'), P3 = require('./SJVN.part3'), P3b = require('./SJVN.part3b'), P4 = require('./SJVN.part4');
const QM = M.quarterly, EL = BK('Elara Securities'), HD = BK('HDFC Securities (retail)'), MN = BK('Monarch Networth');
const LU = proj('Luhri'), DH = proj('Dhaulasidh'), AR = proj('Arun-3'), BX = proj('Buxar');
const over = p => n1(p.anticipated / p.approved);
const capY = ['Mar21', 'Mar22', 'Mar23', 'Mar24', 'Mar25', 'Mar26', 'Sep26'], cxY = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const cover = {
  headline: `Buxar and solar should lift earnings from a FY26 low, but the price target leans on a multiple from the 2023-24 rally: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; ${rating}, with low conviction`,
  lead: `SJVN, 55% owned by the Government of India and 26.85% by Himachal Pradesh, spent 20 years as two run-of-river hydro plants on the Sutlej. It is turning itself into a hydro, coal and solar group: ${n0(CAP.Sep26)} MW at 30-Sep-2026 after Buxar's second 660 MW coal unit began commercial operation on 12-Sep-2026, from ${n0(CAP.Mar21)} MW five years ago. It borrowed ~₹30,000 cr to do it, and earnings have not yet followed: FY26 EPS was ₹${n2(EPS26)}, ~₹${n2(EPS26ADJ)} before true-ups and impairments, against ₹4.19 in FY21. At ₹${n2(price)} (market value ~₹${n0(Math.round(mcap / 100) * 100)} cr) the stock is 61% below its Jul-2024 peak. The street's median target is ₹${n0(medTp)}.`,
  arguments: [
    { h: 'FY26 should be the low; FY27-28 add Buxar and ~2 GW of solar', p: `Buxar (1,320 MW, ~₹4,000 cr of regulated equity when both units run at the norm), the 850 MW GUVNL solar, a full year of Bikaner (1,000 MW) and Dhaulasidh take our EPS from ₹${n2(EPS26ADJ)} before one-offs in FY26 to ₹${n2(eps[0])} / ₹${n2(eps[1])} / ₹${n2(eps[2])} in FY27-29E. FY27 starts weak: an El Nino year cut Q1 hydro output 41%.` },
    { h: 'But SJVN delivers late and over budget, and its hydro pipeline is contested', p: `Luhri-I and Dhaulasidh now cost ~${over(LU)}x their approvals, Arun-3 ${over(AR)}x; Buxar came ~2.5 years late at ${over(BX)}x. The 25 GW-by-2030 target (${n0(CAP.Sep26)} MW built) is "under review". Himachal Pradesh wants Luhri-I, Sunni Dam and Dhaulasidh back (₹${n0(C.hpDispute.booked)} cr spent); the High Court has stopped it for now.` },
    { h: 'Our estimates are below most of the street', p: `Our FY28E EPS of ₹${n2(eps[1])} is ${Math.round((1 - eps[1] / EL.eps.FY28E) * 100)}% below Elara's ₹${n1(EL.eps.FY28E)} and far below Monarch's ₹${n1(MN.eps.FY28E)}, above HDFC Securities' ₹${n1(HD.eps.FY28E)}. We assume Buxar runs below its 85% availability norm (coal still partly moves by road) and that new solar is a quarter or two late, as it has been.` },
    { h: `Valuation: the rule gives ${pbMult}x book and a BUY; we flag how fragile that is`, p: `The street mostly values SJVN on book (HDFC Securities 2.0x; Elara 2.0x on regulated equity). Our ${pbMult}x is SJVN's own median since Apr-2021 (${n2(HPB.med)}x) less the sector's ${Math.abs(PB5.f).toFixed(1)}% de-rating. That median straddles a regime break: ${n2(HPB_PRE.med)}x before Jul-2023, ${n2(HPB_RR.med)}x after. The price implies ${n2(pbImplied)}x our Sep-28E book. The DCF gives ₹${n0(mv('dcf').value)}: returns stay below the cost of capital.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['Book value/share (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Balance sheet', v: 'RED' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due early November 2026): the monsoon quarter, Buxar Unit-2\'s first weeks and any NJHPS 2024-29 tariff order.',
    'CERC tariff orders for Buxar (petition ₹6.16 a unit for Unit-1) and NJHPS for 2024-29, which decide how much of Buxar\'s ₹13,757 cr cost earns a return.',
    'Commissioning: 700 MW of GUVNL solar (Dec-2026), Dhaulasidh (Mar-2027), SGEL\'s ~855 MW under construction; Arun-3 by Dec-2028.',
    'The HP High Court case on Luhri-I, Sunni Dam and Dhaulasidh, and SJVN\'s revised business plan (the 25 GW target is under review).',
    'An SJVN Green Energy IPO (on the government\'s FY27 listing list, "subject to market conditions") or a further government stake sale (55.00% held).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue per quarter: Buxar lifted it from Q3FY26; Q4FY26 includes ₹671 cr of true-ups', unit: 'Revenue per quarter (₹ crore)', x: QM.labels, series: [{ name: 'Revenue', values: QM.sales, fmt: 'num' }], labels: 'extremes', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Profit per quarter: no growth yet; Q4FY26 a loss after impairments and exchange losses', unit: 'Net profit to owners (₹ crore)', x: QM.labels, series: [{ name: 'Net profit', values: QM.pat, fmt: 'num' }], labels: 'all', source: 'Screener.in (profit to owners)' },
    ] },
    { pair: [
      { type: 'column', title: `Installed capacity: ${n0(CAP.Mar21)} MW (Mar-21) to ${n0(CAP.Sep26)} MW (Sep-26); 25,000 MW was the 2030 goal`, unit: 'MW', x: ['Mar-21', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Sep-26'], series: [{ name: 'Installed MW', values: capY.map(y => CAP[y]), fmt: 'num' }], labels: 'all', source: 'Company presentations and AR FY26; Sep-26 adds Buxar Unit-2 only' },
      { type: 'column', title: `Capex: ₹${n0(CX.FY22)} cr (FY22) to a ₹${n0(CX.FY23)} cr peak; ₹${n0(CX.FY27guided)} cr guided for FY27`, unit: '₹ crore (consolidated, company)', x: [...cxY, 'FY27 guided'], series: [{ name: 'Capex', values: [...cxY.map(y => CX[y]), CX.FY27guided], fmt: 'num' }], labels: 'all', source: 'FY26 investor presentation; Q4FY26 call' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before one-offs: ₹${n2(ADJ[2021])} (FY21), ₹${n2(EPS26ADJ)} (FY26), ₹${n2(eps[2])} (FY29E)`, unit: 'EPS (₹; before one-offs)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [ADJ[2021], ADJ[2022], ADJ[2023], ADJ[2024], ADJ[2025], ADJ[2026], ...eps].map(v => Math.round(v * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Company; GAM Research (one-offs: earnings quality section)' },
      { type: 'line', title: `Forward P/B since FY17: ~0.8x until mid-2023, ~4x in mid-2024, ${n2(pbLong.at(-1)[1])}x now`, unit: 'Price ÷ next year-end book (x)', x: pbLong.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbLong.map(x => x[1]), fmt: 'n2', thin: true }], labels: 'extremes', yearTicks: true, yearStep: 2, source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: `P/B we pay vs what the street pays: ${pbMult}x vs ${n2(medTp / bvSep28)}x`, unit: 'x Sep-28E book (₹' + n2(bvSep28) + ')', x: ['Bear', 'Price today', 'GAM base', 'Street median', 'Bull'], series: [{ name: 'P/B', values: [X.MULT.pb.bear, Math.round(pbImplied * 100) / 100, pbMult, Math.round(medTp / bvSep28 * 100) / 100, X.MULT.pb.bull], fmt: 'n2' }], labels: 'all', source: 'GAM Research; broker notes' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...withTp.map(s => s.broker.replace(' (retail)', '') + (s.verified ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'num' }], labels: 'all', source: 'Broker notes and press reports (* = press report); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2b.industry, P2b.regulated, P2c.growth, P2c.operations, P2c.group, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance,
    { ...P3.ownership, blocks: [...p.ownershipBase.blocks, ...P3.ownership.blocks] }, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
