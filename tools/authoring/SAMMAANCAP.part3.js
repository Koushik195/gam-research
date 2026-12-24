// Sammaan Capital report, part 3: franchise and AUM growth, spread and margins, asset quality / credit cost / recoveries.
const X = require('./SAMMAANCAP.ctx');
const { C, F, AS, fin, fi, n0, n1, pc, Q1, QK, PJ, recShare, patExRec, rec500 } = X;
const i26 = fi('FY26');

const franchise = {
  id: 'franchise', nav: 'Franchise & AUM growth', kicker: 'Franchise and growth', title: 'Growth: a plan to triple the book in three years, from a company that has shrunk for seven',
  blocks: [
    { p: `AUM fell from ₹72,211 cr (Mar-2022) to ₹62,346 cr (Mar-2025) as the legacy book ran down, and to ₹53,160 cr after the Mar-2026 clean-up. In Q1FY27 it grew ${pc((Q1.aum / 53160 - 1) * 100)} to ₹${n0(Q1.aum)} cr on ₹${n0(Q1.disbursement)} cr of disbursals to ~12,000 new customers, 97% secured. The company's plan (20-May-2026) is far more ambitious: disbursals of ₹30,100 / 50,500 / 72,500 cr and AUM of ₹70,700 cr / ₹1.03 lakh cr / ₹1.42 lakh cr in FY27-29, on a branch network growing from 217 to ~1,300 and staff from ~6,000 to ~16,500. In mid-August the MD said the first half was "bang on" for ~₹10,000 cr of disbursals, leaving ~₹20,000 cr for the second half.` },
    { pair: [
      { type: 'column', title: 'AUM: our path vs the company\'s plan', unit: 'AUM at March (₹ \'000 crore)', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'GAM', values: [53.2, ...F.aum.map(v => Math.round(v / 100) / 10)], fmt: 'n1' }, { name: 'Company plan', values: [53.2, ...PJ.aum.slice(0, 3).map(v => Math.round(v / 100) / 10)], fmt: 'n1' }], labels: 'all', source: 'Q4FY26 earnings update p17; GAM estimates' },
      { type: 'column', title: 'Q1FY27 disbursals: mostly LAP and CRE', unit: 'Disbursed in Q1FY27 (₹ crore)', x: ['Home loans', 'Secured business / LAP', 'CRE (with a credit fund)', 'Loans against securities', 'Unsecured'], series: [{ name: 'Disbursed', values: [664, 2010, 840, 262, 99], fmt: 'num' }], labels: 'all', source: 'Q1FY27 earnings update p9' },
    ] },
    { p: 'Two features of the new lending stand out. First, home loans (56% of AUM) got only 17% of Q1 disbursals; the growth is in LAP / secured business loans (52%) and developer-related CRE (22%), higher-yield but riskier products, the CRE loans made alongside "one of Asia\'s leading alternate credit funds". Second, roughly 30% of disbursals are meant to be sold to banks, so AUM grows faster than the balance sheet but also earns less interest per rupee of AUM.' },
    { callout: `**Our view:** we model AUM growth of {{F.aumGrowth.0|pct0}} / {{F.aumGrowth.1|pct0}} / {{F.aumGrowth.2|pct0}} (₹{{F.aum.2|num}} cr by FY29E, ${n0(F.aum[2] / PJ.aum[2] * 100)}% of the plan). The plan triples disbursals in a year and needs ~600 new branches by FY28; the company has not grown its book since FY19. If it delivers, the bull case ({{scen.bull.tp|inr}}) covers some of it; the multiple, not the AUM, is what drives our target.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & margins', kicker: 'Margins', title: 'Margins: interest income no longer covers interest cost; funding cost is the whole story',
  blocks: [
    { p: `On our basis (NII ÷ average AUM, before fees), the margin fell from {{fin.nim.8|pct}} in FY23 to about zero in FY26 and was negative in Q1FY27: interest income of ₹${n0(Q1.interestIncome)} cr against finance costs of ₹${n0(Q1.financeCost)} cr. Three things did it. Only ~69% of AUM is on the balance sheet as interest-earning loans; ₹${n0(Q1.investments)} cr of investments (security receipts and treasury) and ₹${n0(Q1.cash + Q1.bankBalances)} cr of cash earn fair-value gains or little at all but are funded with debt; and the stock cost of funds is still ~10% after years of sub-AA ratings. The company's own "NIM" (6.9% in Q1FY26, 5.3% in Q3FY26; guided 3.5% for FY27) includes fees and gains.` },
    { exhibit: { type: 'table', title: 'Spread and margin: history and our forecast', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'Yield on average AUM (%)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds on average borrowings (%)', ref: 'fin.costOfFunds', fmt: 'pct' },
      { name: 'NIM: NII ÷ average AUM (%)', ref: 'fin.nim', fmt: 'pct', hl: true },
      { name: 'Fees, assignment and fair-value gains ÷ average AUM (%)', ref: 'fin.feePct', fmt: 'pct' }, { name: 'Net total income ÷ average AUM (%)', ref: 'fin.ntiPct', fmt: 'pct' },
    ], source: 'Company, Screener.in; GAM estimates. Our cost of funds (finance cost ÷ average year-end borrowings) is not the company\'s stock cost of funds: FY26 shows 11.9% against the company\'s 10.4% at Mar-2026, because borrowings fell through the year while Q4 finance cost spiked (₹1,679 cr).' } },
    { pair: [
      { type: 'column', title: 'Fees and gains were most of FY26 income above interest', unit: 'FY26 revenue from operations (₹ crore)', x: ['Interest income', 'Gains on selling loans', 'Fair-value gains', 'Fees and commission'], series: [{ name: '₹ cr', values: [5587, 1417, 969, 193], fmt: 'num' }], labels: 'all', source: 'Q1FY27 earnings update p11 (FY26 column)' },
      { type: 'line', title: 'Our NIM: back above 3% only by FY29E', unit: 'NII ÷ average AUM (%), excl. fees', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'pct' }, { name: 'Yield on AUM', ref: 'fin.yieldOnAum', fmt: 'pct' }], labels: 'ends', min: -2, max: 12, source: 'Company, Screener.in; GAM estimates' },
    ] },
    { callout: `**Our view:** we let yield rise from ~7.9% (Q1 annualised) to {{F.yieldOnAum.0|pct}} / {{F.yieldOnAum.1|pct}} / {{F.yieldOnAum.2|pct}} as new loans replace security receipts and cash, and cost of funds fall to {{F.costOfFunds.0|pct}} / {{F.costOfFunds.1|pct}} / {{F.costOfFunds.2|pct}}, a year behind the company's path (no AAA in our base). NIM recovers to {{F.nim.2|pct}} by FY29E, against the company's 7.2% "NIM" (which includes fees). Each 10bp of funding cost is ~${n1(X.cof10)}% of FY28E profit.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality & recoveries', kicker: 'Asset quality', title: 'Asset quality: clean by construction; profit now depends on recovering what was written off',
  blocks: [
    { p: `Credit cost on our basis (impairment ÷ average AUM) was ${n1(fin.creditCost[fi('FY25')])}% in FY25 and ${n1(fin.creditCost[i26])}% in FY26, against ~1% in FY23-FY24. After the Q4FY26 sale and fair-valuation of the ₹14,953 cr pool, gross and net NPA were nil at Mar-2026; in Jun-2026 net NPA was 0.15% (gross 0.21% on Screener). Management says the opening ₹53,160 cr book is "fully provided" and needs no further net provisions. Q1FY27 impairment was a **₹240 cr write-back**: gross recoveries of ₹424 cr less provisions on the new book.` },
    { pair: [
      { type: 'line', title: 'Gross and net NPA: reset to zero in Mar-2026', unit: 'Gross / net NPA (% of loans), quarter-end', x: QK.map(q => q.q), series: [{ name: 'Gross NPA', values: QK.map(q => q.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: QK.map(q => q.nnpa), fmt: 'n2' }], labels: 'ends', min: 0, max: 2, source: 'Earnings updates; Q1FY27 gross NPA from Screener.in' },
      { type: 'column', title: 'Recoveries in our forecast vs management\'s ~₹7,000 cr', unit: 'Recoveries on the provided pool, pre-tax (₹ crore)', x: ['FY27E', 'FY28E', 'FY29E', 'GAM total', 'Management ("in due course")'], series: [{ name: '₹ cr', values: [...AS.otherIncome, AS.otherIncome.reduce((a, c) => a + c, 0), 7000], fmt: 'num' }], labels: 'all', highlight: 'GAM total', source: 'Q4FY26 call (20-May-2026); GAM estimates' },
    ] },
    { p: `**Why this matters.** The pool behind the recoveries consists of security receipts (net ~₹5,654 cr at Mar-2026), fair-valued loans held for sale and written-off accounts. Recoveries above their carrying value come back through the P&L as write-backs and fair-value gains. Management expects "close to about INR7,000 crores" and said in August it would beat its internal projections. We take ₹${n0(AS.otherIncome.reduce((a, c) => a + c, 0))} cr over three years. In our forecast they are ${n0(recShare[0])}% of FY27E and ${n0(recShare[1])}% of FY28E profit; without them we would forecast PAT of ₹${n0(patExRec[0])} / ${n0(patExRec[1])} / ${n0(patExRec[2])} cr for FY27-29E. Every ₹500 cr of extra recoveries adds ~${n0(rec500)}% to FY28E profit, which is why recoveries are the swing factor and also why they deserve a low multiple: they do not recur.` },
    { callout: `**Our forecast:** new-book credit cost of {{F.creditCost.0|n2}}% / {{F.creditCost.1|n2}}% / {{F.creditCost.2|n2}}% of average AUM for FY27-29E (the old Indiabulls ran at ~1% in FY23-FY24), rising as unsecured, micro-LAP and rural products in the plan season. Low today because a "fully provided" book cannot generate losses and the new loans are months old. The real test is FY28-29, when the CRE and LAP loans made in 2026 are two to three years on book.` },
  ],
};

module.exports = { franchise, spread, quality };
