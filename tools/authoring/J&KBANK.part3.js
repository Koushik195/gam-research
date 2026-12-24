// J&K Bank report, part 3: loan franchise and mix, spread and NIM, asset quality and credit cost, deposits and funding.
const X = require('./J&KBANK.ctx');
const { C, SG, F, n0, n1, n2, pc, Q1, QK, AK } = X;
const AQ = SG.assetQuality, AKL = C.annualKpis;
const qx = QK.map(q => q.q), qv = k => QK.map(q => q[k] ?? null);
const SEC = Q1.sectorGnpa;
const cc10 = F.avgAum[1] * 0.001 * 0.74;

const franchise = {
  id: 'franchise', nav: 'Loan book & mix', kicker: 'Franchise', title: 'Growth has moved from the home retail book to corporate loans in the rest of India',
  blocks: [
    { p: `In the year to Jun-2026 gross advances grew 25% to ₹${n0(Q1.grossAdvances)} cr (net ₹${n0(Q1.advances)} cr, +26.6%), but almost all of the growth came from outside J&K: rest-of-India loans rose 62.6% to ₹${n0(Q1.roi.grossAdvances)} cr and are now ${Q1.roi.advShare}% of the book, while J&K and Ladakh loans grew ${Q1.advGrowthJkl}%. Corporate loans rose from 24% to 34% of the book. On the Q1FY27 call the MD said credit growth would be "not less than 18-20%" (J&K 12-13%, rest of India ~25%), well above the 12% the bank's own guidance shows; an investor asked whether the growth "is coming at the cost of profitability".` },
    { exhibit: { type: 'table', title: 'Gross advances by sector and their NPA ratio (Jun-2026)', head: ['Sector', 'Gross advances (₹ cr)', 'Share', 'Gross NPA %'], rows: SEC.map(s => [s[0], n0(s[1]), `${n1(s[1] / Q1.grossAdvances * 100)}%`, `${n2(s[2])}%`]), source: 'Earnings Update Jun-2026 (sector-wise exposure; sectors as the bank defines them, overlapping categories possible)' } },
    { callout: '**So what:** the J&K book is high-yield and well-known to the bank; the rest-of-India book is large-ticket corporate and "financial markets" exposure priced against every other bank. Mixing toward it lowers the yield (8.56% on advances in Q1FY27 vs 9.35% a year earlier) and concentrates risk in fewer, larger names.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'NIM fell from 3.92% (FY25) to 3.28% (Q1FY27): rate cuts, mix and a one-off',
  blocks: [
    { p: 'The bank\'s NIM (NII ÷ average interest-earning assets) was 3.89-3.92% in FY23-FY25, 3.60% in FY26 and 3.28% in Q1FY27 (3.72% a year earlier). Yield on advances fell from 9.35% to 8.56% in a year while the cost of deposits fell only from 4.83% to 4.74%. Anand Rathi (29-Jul-2026) reads core NIM as flat once a ₹105 cr one-off is excluded; management guides ~3.5% for FY27. Our basis (NII ÷ average advances, all interest earned) is higher than the bank\'s NIM because it includes investment income and divides by advances only.' },
    { pair: [
      { type: 'column', title: 'Bank-reported NIM: 3.92% in FY24-25, 3.28% in Q1FY27', unit: 'NIM (%), FY22-FY26 and Q1FY27', x: [...AKL.map(r => r.fy), 'Q1FY27'], series: [{ name: 'NIM', values: [...AKL.map(r => r.nim), Q1.nim ?? QK.at(-1).nim], fmt: 'pct' }], labels: 'all', min: 2.5, max: 4.5, source: 'Earnings Updates Mar-2023 to Jun-2026' },
      { type: 'line', title: 'Yield on advances vs cost of deposits', unit: '% (company basis), FY22-FY26', x: AKL.map(r => r.fy), series: [{ name: 'Yield on advances', values: AKL.map(r => r.yieldAdv), fmt: 'pct' }, { name: 'Cost of deposits', values: AKL.map(r => r.costDep), fmt: 'pct' }], labels: 'all', min: 3, max: 10, source: 'Earnings Updates Mar-2023 to Mar-2026' },
    ] },
    { callout: '**Our view:** NII ÷ average advances goes from {{fin.nim.11|pct}} (FY26) to {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}} in FY27-29E: yield {{F.yieldOnAum.0|pct}} (all interest ÷ advances) and cost of funds {{F.costOfFunds.0|pct}} in FY27E. That is consistent with a bank NIM of ~3.3-3.4%, below the ~3.5% guided: the corporate mix keeps the yield down and term deposits keep the funding cost up.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality & credit cost', kicker: 'Asset quality', title: 'Gross NPA down from 8.7% to 2.4%; the provisions holiday is over',
  blocks: [
    { p: `Gross NPAs fell from 8.67% (FY22) to 2.50% (FY26) and 2.37% in Jun-2026; net NPAs to 0.60% with a provision coverage of 90.5%. In Q1FY27 fresh slippages were ₹${n0(Q1.slippages)} cr (~0.4% of loans annualised), against recoveries of ₹${n0(Q1.recoveries)} cr, upgrades of ₹${n0(Q1.upgrades)} cr and write-offs of ₹${n0(Q1.writeOffs)} cr; gross NPAs fell from ₹${n0(Q1.gnpaOpen)} cr to ₹${n0(Q1.gnpaClose)} cr. Provisions were ₹${n0(Q1.provisions)} cr, of which ₹${n0(Q1.provisionSplit.standard)} cr standard-asset provisions on the fast-growing book. The restructured standard book was ₹${n0(Q1.restructured)} cr (1.7% of gross advances). Weak spots by sector: real estate (22.9% gross NPA on a small ₹722 cr), services (6.4%), manufacturing (5.8%) and trade (4.9%).` },
    { pair: [
      { type: 'column', title: 'Quarterly slippages: lowest in two years in Q1FY27', unit: 'Gross slippages (₹ crore)', x: AQ.map(q => q.q), series: [{ name: 'Slippages', values: AQ.map(q => q.slippage), fmt: 'num' }], labels: 'all', min: 0, source: 'Anand Rathi (29-Jul-2026) fig. 9 from company data; Earnings Update Jun-2026 p6' },
      { type: 'line', title: 'Gross NPA ratio: 4.1% to 2.4% in seven quarters', unit: 'Gross NPA (% of gross advances)', x: AQ.map(q => q.q), series: [{ name: 'Gross NPA', values: AQ.map(q => q.gnpa), fmt: 'pct' }], labels: 'ends', min: 0, max: 5, source: 'Anand Rathi (29-Jul-2026) fig. 9; Earnings Update Jun-2026' },
    ] },
    { callout: `**Our view:** with 90% coverage the legacy book is provided for, and the recoveries that held FY24-FY26 provisions near zero will shrink. We take credit cost to {{F.creditCost.0|pct}} of average advances in FY27E (Q1 annualised ~0.27%) and {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} in FY28-29E under ECL, with the one-time ECL transition charged to reserves. Each 10bp of credit cost is ~₹${n0(cc10)} cr of FY28E profit (~${n1(cc10 / F.pat[1] * 100)}%).` },
  ],
};

const DQ = SG.quarterly.filter(q => q.casaJkl != null);
const funding = {
  id: 'funding', nav: 'Deposits & funding', kicker: 'Funding', title: 'A strong home deposit base; the growth outside is funded by term money',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr in Jun-2026 (+16.7% YoY): term deposits ₹${n0(Q1.termDeposits)} cr, savings ₹${n0(Q1.savings)} cr and current accounts ₹${n0(Q1.current)} cr, a CASA ratio of 42.1% (45.7% a year earlier and 56.6% in FY22). ${Q1.jkl.depositShare}% of deposits come from J&K and Ladakh, where CASA is ${Q1.jkl.casa}%; the rest-of-India deposits (₹${n0(Q1.roi.deposits)} cr) carry a CASA ratio of ${Q1.roi.casa}% as reported (28.5% at Mar-2026). Borrowings are small (₹${n0(Q1.borrowings)} cr). The credit-to-deposit ratio rose from ${n1(QK[0].advances / QK[0].deposits * 100)}% to ${n1(Q1.advances / Q1.deposits * 100)}% in a year: loans grew faster than deposits.` },
    { pair: [
      { type: 'column', title: 'CASA ratio: 56.6% (FY22) to 42.1% (Jun-26)', unit: 'CASA ÷ deposits (%), March and Jun-2026', x: [...AKL.map(r => r.fy), 'Q1FY27'], series: [{ name: 'CASA', values: [...AKL.map(r => r.casa), QK.at(-1).casa], fmt: 'pct' }], labels: 'all', min: 30, max: 60, source: 'Earnings Updates Mar-2023 to Jun-2026' },
      { type: 'column', title: 'Credit-to-deposit ratio: up ~6pp in a year', unit: 'Net advances ÷ deposits (%), quarter-end', x: qx, series: [{ name: 'CD ratio', values: QK.map(q => Math.round(q.advances / q.deposits * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 50, max: 80, source: 'Earnings Updates; our arithmetic' },
    ] },
    { exhibit: { type: 'table', title: 'Deposits by region (₹ crore, quarter-end)', head: ['Quarter', 'J&K and Ladakh', 'Rest of India', 'CASA J&K', 'CASA rest of India'], rows: DQ.map(q => [q.q, n0(q.depJkl), n0(q.depRoi), `${n1(q.casaJkl)}%`, `${n1(q.casaRoi)}%`]).concat([['Q1FY27', n0(Q1.jkl.deposits), n0(Q1.roi.deposits), `${Q1.jkl.casa}%`, `${Q1.roi.casa}%`]]), source: 'Earnings Updates Mar-2025, Mar-2026, Jun-2026' } },
    { callout: '**Our view:** management guides deposit growth of 10% and credit growth of 12% for FY27 (the MD says 18-20% for credit). If credit grows 17% as we model, the gap must be filled with term deposits from outside J&K at market rates. We hold the cost of funds at {{F.costOfFunds.0|pct}} / {{F.costOfFunds.1|pct}} / {{F.costOfFunds.2|pct}} (FY26 {{fin.costOfFunds.11|pct}}), with no help from a higher CASA ratio.' },
  ],
};

module.exports = { franchise, spread, quality, funding };
