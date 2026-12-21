// REC Ltd report, part 4: funding (bonds, 54EC, foreign borrowing and hedging), capital and leverage, the ROA tree.
// PFC and the merger, moat: part4b. Q1FY27, guidance and earnings quality: part4c.
const X = require('./RECLTD.ctx');
const { C, SG, F, A, AS, fin, fi, n0, n1, n2, pc, Q1, F26, XI } = X;
const BR = SG.borrowings, FB = F26.borrowings, BD = F26.bondsDetail, FR = F26.fundRaised, AK = C.annualKpis;

const funding = {
  id: 'funding', nav: 'Funding', kicker: 'Funding', title: 'Funding: ₹5.1 lakh cr of borrowings at ~7%; a quarter is in foreign currency, almost all of it hedged',
  blocks: [
    { p: `REC takes no deposits, so every rupee it lends is borrowed or retained. At Mar-2026 it owed ₹${n0(FB.total)} cr: domestic bonds ₹${n0(BR.rows[0].values[3])} cr (53%), foreign-currency borrowings ₹${n0(FB.ecb)} cr (27%: syndicated loans and ₹${n0(BD.foreignCurrencyBonds)} cr of bonds), bank term loans ₹${n0(BR.rows[2].values[3])} cr, ₹10,000 cr from the government's National Small Savings Fund, ₹3,000 cr of commercial paper and ₹22,745 cr of short-term and other loans. Within the domestic bonds sit two cheap, sticky pools that only government-owned issuers can offer: **54EC capital-gains bonds** (₹${n0(BD.cgte54ec)} cr; individuals who sell property can defer the capital-gains tax by investing up to ₹50 lakh for five years, so REC pays only ~5-5.75%) and **tax-free bonds** issued in 2011-2016 (₹${n0(BD.taxFree)} cr, running off). The rest is ₹${n0(BD.institutional)} cr of institutional bonds sold to banks, insurers, pension and mutual funds.` },
    { pair: [
      { type: 'stacked', title: 'Foreign borrowing tripled since FY20; bank loans doubled', unit: 'Borrowings at March (₹ \'000 crore)', x: BR.periods, series: BR.rows.map(r => ({ name: r.name, values: r.values.map(v => Math.round(v / 100) / 10), fmt: 'n1' })), minLabel: 15, grey: true, source: 'AR FY24 p32 (Mar-20 to Mar-24); AR FY26 at a glance (Mar-26)' },
      { type: 'column', title: 'Exchange losses: small most years, ₹910 cr in Q1FY27 alone', unit: 'Net exchange loss (₹ crore)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'FX loss', values: [330, 800, 1110, 170, 210, 273, Q1.fxLoss], fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Motilal Oswal (25-Jul-2026; FY21-FY25 in ₹ bn, rounded), AR FY26, company' },
    ] },
    { p: `**FY26 fund-raising: ₹${n0(FR.total)} cr.** Institutional bonds ₹${n0(FR.institutionalBonds)} cr at a weighted ${FR.institutionalBondCost}% (29bp below comparable PSU paper, per the annual report), bank loans ₹${n0(FR.bankLoans)} cr, ECB ₹${n0(FR.ecb)} cr (USD 967 mn, EUR 90 mn), FCNR ₹${n0(FR.fcnr)} cr, 54EC ₹${n0(FR.cg54ec)} cr (₹${n0(FR.cg54ecRepaid)} cr repaid), CP ₹3,000 cr. REC repaid ₹${n0(FR.repaid)} cr, including ₹${n0(FR.fcnrRepaid)} cr of FCNR loans. Ratings: ${F26.ratings.domestic}; ${F26.ratings.international}. Undrawn cash-credit lines: ₹11,981 cr of ₹17,350 cr.` },
    { p: `**The foreign-currency book is the funding risk to watch.** ₹1.38 lakh cr (27%) is borrowed in dollars, euros and yen. RBI's ECB rules require a board-approved hedging policy; REC says ~99% is hedged (Q1FY27), largely with options structures ("seagulls") that protect up to roughly ₹100 per dollar (Oct-2025 call). Two costs leak into the accounts anyway: the premium for the options (higher as the rupee weakens; Director Finance, Oct-2025) and translation losses on the unhedged slices, which run through "exchange loss" (₹${n0(F26.fxLoss)} cr in FY26, ₹${n0(Q1.fxLoss)} cr in Q1FY27 as the rupee fell ~6-7% in 2026). The hedges' fair-value swings go mostly to other comprehensive income: −₹4,166 cr in FY26, roughly +₹${n0(Q1.ociImplied)} cr in Q1FY27. If the rupee breaks well past ₹100, the protection thins out.` },
    { callout: `**Our forecast:** cost of funds ${F.costOfFunds.map(v => n2(v)).join(' / ')}% (our basis); FX and fair-value losses ₹${n0(AS.opexBuild.fxFvLoss[0])} cr in FY27E (Q1's ₹1,210 cr plus ~₹120 cr a quarter) and ₹${n0(AS.opexBuild.fxFvLoss[1])} cr a year after (the FY21-26 average). Other comprehensive income is not forecast.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & leverage', kicker: 'Capital', title: 'Capital: CRAR 23%, debt 5.5x equity, 30% payout; more capital than growth needs',
  blocks: [
    { p: `At Jun-2026 REC's capital adequacy ratio was ${Q1.crar}% (Tier 1 ${Q1.tier1}%, Tier 2 ${Q1.tier2}%) against a 15% minimum (Tier 1 10%). Standalone net worth was ₹${n0(Q1.netWorthSa)} cr and debt ${Q1.deCo}x equity, down from ${AK.find(k => k.fy === 'FY25').deCo}x a year earlier. Most state-sector loans carry lower risk weights where a state guarantee applies, which is why a 7x-levered balance sheet still shows a 23% ratio. Equity includes ₹558 cr of perpetual debt instruments (7.97-8.03%) treated as equity, and a statutory reserve under section 45-IC of the RBI Act of ₹18,058 cr.` },
    { p: `**Dividends.** REC paid ₹${F26.dividends.total} a share for FY26 (four interims of ₹4.60, ₹4.60, ₹4.60 and ₹3.20 plus a ₹1.55 final), ${F26.dividends.payoutPct}% of profit, and ₹18.00 for FY25. The government's DIPAM guideline sets a floor of 30% of profit for financial CPSEs; REC has paid exactly that since FY21 (38-44% in FY19-FY20). Q1FY27 interim: ₹${Q1.interimDividend} (record date 31-Jul-2026). PFC, which owns 52.63%, receives ~₹2,570 cr a year from REC, a large part of PFC's own dividend capacity.` },
    { pair: [
      { type: 'line', title: 'Debt ÷ equity falling as profit outruns growth', unit: 'Borrowings ÷ net worth (x), consolidated', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Debt ÷ equity', ref: 'fin.debtEquity', fmt: 'n1' }], labels: 'all', min: 0, max: 9, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Dividend per share: ₹11.5 (FY22) → ₹18.55 (FY26)', unit: 'DPS (₹)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'DPS', ref: 'fin.dps', fmt: 'n2' }], labels: 'all', source: 'Company; GAM estimates (30% payout)' },
    ] },
    { callout: `**So what:** at 7-10% loan growth and a 30% payout, REC builds capital faster than it can use it: equity rises to ~{{F.equityToAum.2|pct}} of the book by FY29E (FY26 {{fin.equityToAum.11|pct}}) and ROE falls with leverage. A higher payout (Motilal Oswal assumes 34-36%) would be the shareholder-friendly answer; the merger with PFC, whose capital ratios are lower, is the government's.` },
  ],
};

const L = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], ix = L.map(fi);
const pct = (num, i) => (fin[num][i] / fin.avgAum[i]) * 100;
const roaRows = [
  ['Interest income', ix.map(i => n2(fin.yieldOnAum[i]))],
  ['− Interest expense', ix.map(i => n2(pct('interest', i)))],
  ['= Net interest margin', ix.map(i => n2(fin.nim[i]))],
  ['+ Fees, consultancy, dividends', ix.map(i => n2(fin.feePct[i]))],
  ['− Operating costs incl. FX and fair-value losses', ix.map(i => n2(fin.opexPct[i]))],
  ['− Credit cost', ix.map(i => n2(fin.creditCost[i]))],
  ['= Pre-tax return (+ other income)', ix.map(i => n2(pct('pbt', i)))],
  ['= ROA on average loan book', ix.map(i => n2(fin.roaAum[i]))],
  ['× Average loan book ÷ average equity (x)', ix.map(i => n2(fin.roe[i] / fin.roaAum[i]))],
  ['= ROE', ix.map(i => n1(fin.roe[i]))],
];
const roaTree = {
  id: 'roatree', nav: 'ROA → ROE', kicker: 'Returns', title: 'ROA → ROE: a ~2.5% return on loans, levered ~7x, gives 16-20%',
  blocks: [
    { exhibit: { type: 'table', title: 'Return tree (% of average loan book)', head: ['', ...L], rows: roaRows.map(([k, v], j) => (j === 2 || j === 7 || j === 9 ? { hl: true, cells: [`**${k}**`, ...v] } : [k, ...v])), source: 'Screener.in (consolidated), company loan book; GAM estimates' } },
    { p: `The tree shows where FY26-29E returns go. NIM falls ~${n0((fin.nim[ix[1]] - fin.nim[ix[4]]) * 100)}bp (spread and rate reset); costs stay tiny (~0.2-0.3% of loans outside FX years); credit cost moves from a write-back in FY27E to a normal 20bp. ROA on the loan book drops from ${n2(fin.roaAum[ix[1]])}% to ${n2(fin.roaAum[ix[4]])}%, and leverage falls as equity builds, so ROE goes from ${n1(fin.roe[ix[1]])}% to ${n1(fin.roe[ix[4]])}%. That is still well above a ${n1(X.V.ke)}% cost of equity: REC is not a value-destroying lender, it is a high-return lender whose returns are normalising.` },
  ],
};

module.exports = { funding, capital, roaTree, ...require('./RECLTD.part4b'), ...require('./RECLTD.part4c') };
