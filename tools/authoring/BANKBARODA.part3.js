// Bank of Baroda report, part 3: deposit franchise and funding, loan book, spread and NIM, asset quality.
const X = require('./BANKBARODA.ctx');
const { C, SG, F, fin, fi, n0, n1, n2, pc, Q1, K, AK, AS } = X;
const q = K.map(k => k.q), SA = Q1.standalone, CO = Q1.consolidated, DP = SG.loanBookQ1FY27.deposits, q1 = K[2];
const yrs = SG.annual.map(a => a.fy);

const franchise = {
  id: 'franchise', nav: 'Deposits & funding', kicker: 'Funding', title: 'Deposits: ₹16 lakh crore and sticky, but CASA is slipping and bulk money is filling the gap',
  blocks: [
    { p: `Global deposits were ₹${n0(SA.globalDeposits)} cr at Jun-2026 (+${SA.depYoY}% YoY; domestic ₹13.8 lakh crore, international ₹${n0(DP.international)} cr). Domestic CASA (current and savings accounts, the cheapest money) was ₹${n0(DP.domesticCasa)} cr, ${DP.casaRatio}% of domestic deposits, down from 39.33% a year earlier; CASA grew 10% while bulk deposits of ₹3 crore and above (including certificates of deposit) grew ${DP.bulkYoY}% to ₹${n0(DP.bulkInclCd)} cr. Cost of deposits still fell (5.05% → ${q1.costOfDeposits}%) as term deposits repriced after the rate cuts. Consolidated borrowings were ₹${n0(CO.borrowings)} cr (8% of the balance sheet). The quarterly average liquidity coverage ratio was ~${q1.lcr}%; the bank targets 120-127% and is raising USD 4-5 bn of NRI (FCNR) funding (PL, 25-Jul-2026).` },
    { pair: [
      { type: 'column', title: 'Consolidated deposits, FY21-FY26', unit: 'Deposits at March (₹ \'000 crore)', x: yrs, series: [{ name: 'Deposits', values: SG.annual.map(a => Math.round(a.deposits / 1000)), fmt: 'num' }], labels: 'all', source: 'Analyst presentations, consolidated balance sheets' },
      { type: 'line', title: 'Cost of funds: back to ~4.6% after the FY25 peak', unit: 'Interest expended ÷ average deposits + borrowings, consolidated (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 3, max: 6, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**What the engine does and does not model:** deposits and borrowings are one funding line that balances the sheet, at one blended cost of funds (${AS.costOfFunds.map(v => v + '%').join(' / ')} for FY27-29E). CASA, the cash reserve ratio (CRR) and the statutory liquidity ratio (SLR: investments in SLR securities were 24% of net demand and time liabilities at Jun-2026) are not modelled; we hold investments and cash at their FY26 share of advances and track CASA and liquidity as reported KPIs.` },
  ],
};

const loans = {
  id: 'loans', nav: 'Loan book', kicker: 'Lending', title: 'The loan book: 17% growth in Q1, led by retail, gold, MSME and overseas; corporate cut for price',
  blocks: [
    { p: `Global gross advances grew ${SA.advYoY}% YoY to ₹${n0(SA.globalAdvances)} cr (−0.9% QoQ, seasonal plus the corporate cut). Domestic retail grew ${SA.retailYoY}% (home 14.7%, auto 25.3%, mortgages 27.4%, gold loans 84.9%), agriculture 18.7% (agri gold +${SA.goldYoY}%), MSME 20.3%, corporate 15.3% YoY but −6.5% QoQ as the bank let low-yield loans go and moved pricing to MCLR/EBLR benchmarks. Management kept its FY27 guidance at 12-14% "because of geopolitics", well below the run-rate. The domestic credit-deposit ratio was ${SA.domesticCdRatio}% against an 84-86% operating range, so deposits, not demand, set the pace.` },
    { pair: [
      { type: 'column', title: 'Consolidated advances growth', unit: 'Growth in net advances (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', source: 'Analyst presentations; GAM estimates' },
      { type: 'hbar', title: 'Domestic credit mix, Jun-2026', unit: 'Share of gross domestic credit (%)', x: ['Corporate', 'Retail (incl. pool, staff, others)', 'Agriculture', 'MSME'], series: [{ name: 'Share', values: [37.1, 31.6, 16.7, 14.6], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p.13-14' },
    ] },
    { callout: '**The engine has one loan line.** It does not model products, risk weights or the international book separately; mix shows up only through our yield and credit-cost assumptions. We take {{F.aumGrowth.0|pct0}} / {{F.aumGrowth.1|pct0}} / {{F.aumGrowth.2|pct0}} for FY27-29E: the top of guidance, below the Q1 run-rate.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: NIM at the bottom of guidance as loan yields fell 72bp in a year',
  blocks: [
    { p: `On the company's basis, global NIM was 2.91% in Q1FY26, 2.89% for FY26 and ${q1.nim}% in Q1FY27 (domestic ${q1.nimDomestic}%), at the bottom of the 2.75-2.95% guided range. Yield on advances fell from 8.09% to ${q1.yieldOnAdvances}% in a year while cost of deposits fell only from 5.05% to ${q1.costOfDeposits}%. PL computes a core NIM of 2.69% after stripping interest on an income-tax refund. Our engine measures NII against average advances only, so its NIM is higher (3.9% in FY26), but the direction is the same.` },
    { pair: [
      { type: 'line', title: 'Our basis: yield on advances and cost of funds', unit: '% (interest earned ÷ average advances; interest expended ÷ average funding)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'ends', min: 3, max: 12, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'NII ÷ average advances, our basis', unit: '%', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NIM (advances basis)', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 3, max: 5.5, source: 'GAM estimates' },
    ] },
    { callout: '**Our assumption:** yield (interest earned ÷ average advances) of {{F.yieldOnAum.0|pct}} in FY27E and {{F.yieldOnAum.1|pct}} after (10.03% FY26, 9.79% annualised in Q1FY27); cost of funds {{F.costOfFunds.0|pct}} / {{F.costOfFunds.1|pct}}. NIM on our basis: {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}, roughly flat on Q1\'s annualised 3.85%. Brokers model a reported NIM near 2.5-2.8% (PL 2.5% calculated on assets).' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: clean and over-provisioned, with ECL the next cost',
  blocks: [
    { p: `Gross NPA was ${q1.gnpa}% (₹${n0(q1.gnpaCr)} cr) at Jun-2026 against 2.28% a year earlier; net NPA ${q1.nnpa}% (₹${n0(q1.nnpaCr)} cr). Provision coverage was ${q1.pcr}% including technically written-off accounts (${q1.pcrExTwo}% excluding). Fresh slippages were ₹3,183 cr in Q1FY27 (slippage ratio ${q1.slippage}%, guidance 1.0-1.25%); recoveries from written-off accounts (₹1,006 cr) sit in other income. SMA-1 and SMA-2 loans (31-90 days overdue) were 7bp of standard advances against 40bp a year earlier, and collection efficiency ex-agriculture was 99.2%. A ₹2,500 cr floating provision is held for the ECL transition.` },
    { pair: [
      { type: 'line', title: 'Credit cost: from 1.9% (FY22) to ~0.8%', unit: 'Consolidated provisions ÷ average advances (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 2, source: 'Analyst presentations; GAM estimates' },
      { type: 'column', title: 'Provision coverage incl. write-offs stays ~93%', unit: 'PCR (%), standalone', x: q, series: [{ name: 'PCR incl. TWO', values: K.map(k => k.pcr), fmt: 'pct' }], labels: 'all', min: 80, max: 100, source: 'Q1FY27 presentation p.21' },
    ] },
    { callout: `**Our assumption:** credit cost {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} of average advances (consolidated, all provisions excl. tax and the NMC item), with ~13bp added from FY28E for ECL (management: 15-20bp). Each 10bp is ~₹${n0(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100))} cr of FY28E profit (~${n1(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100)}%). The one-time ECL transition (~₹9,500-10,000 cr net) is not in our base book; see Valuation.` },
  ],
};

module.exports = { franchise, loans, spread, quality };
