// HDFC Bank report, part 3: deposit franchise and funding, loan book, spread and NIM, asset quality.
const X = require('./HDFCBANK.ctx');
const { C, SG, F, fin, fi, n0, n1, n2, pc, Q1, K, AK, AS } = X;
const fy = AK.map(a => a.fy), MIX = SG.aumMix;

const franchise = {
  id: 'franchise', nav: 'Deposits & funding', kicker: 'Funding', title: 'Deposits: growing faster than the system, but CASA has slipped and the merger borrowings are still being replaced',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-2026 (+${Q1.depYoY}% YoY; average deposits +${Q1.avgDepYoY}%), and borrowings ₹${n0(Q1.borrowings)} cr, down from ₹6.6 lakh cr at Mar-2024 when HDFC Ltd's borrowings came across. Borrowings are now 11% of liabilities against 21% in Sep-2023 and a 5-6% norm for banks (ICICI Direct call summary). The CASA ratio (current and savings accounts, the cheapest money) fell from 38% at the merger to 32% at Jun-2026 as depositors moved to term deposits. Management targets a return towards pre-merger CASA levels over the medium term through customer acquisition and is running an FCNR(B) foreign-currency deposit window.` },
    { pair: [
      { type: 'column', title: 'Deposits: ₹13 lakh crore to ₹31 lakh crore in five years', unit: 'Total deposits at March, standalone (₹ lakh crore)', x: fy, series: [{ name: 'Deposits', values: AK.map(a => Math.round(a.deposits / 1000) / 100), fmt: 'n1' }], labels: 'all', source: 'AR FY26 p.238-239' },
      { type: 'line', title: 'Cost of funds peaked in FY25 (our basis)', unit: 'Interest expended ÷ average deposits + borrowings (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 3, max: 7, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**What the engine does and does not model:** deposits and borrowings are one funding line that balances the sheet, priced at one blended cost of funds (${AS.costOfFunds.map(v => v + '%').join(' / ')} for FY27-29E). CASA, the borrowing run-off, CRR and SLR are not modelled separately; investments + cash are held at their FY26 share of advances. The run-off of >7% borrowings is in our falling cost of funds.` },
  ],
};

const loans = {
  id: 'loans', nav: 'Loan book', kicker: 'Lending', title: 'The loan book: back to mid-teens growth, led by corporate and SME rather than retail',
  blocks: [
    { p: `Gross advances grew ${Q1.grossAdvYoY}% YoY in Q1FY27 (net ₹${n0(Q1.netAdvances)} cr). Growth came from corporate and wholesale (+${Q1.corporateYoY}%) and SME/business banking (+${Q1.msmeBbYoY}%, helped by ~₹14,000 cr of ECLGS 5.0 disbursements); mortgage disbursements grew ~${Q1.mortgageDisbYoY}% and the card book only 2-3% (ICICI Direct call summary). Retail fell to ${Q1.retailMix}% of the book; management's long-run aim is ~60%, which would lift yields. FY25 was a deliberate slowdown (+5.4%) to bring the loan-to-deposit ratio down after the merger (AR FY26 p.14 gives 5.4% and 12.1%).` },
    { pair: [
      { type: 'stacked', title: 'Mix: corporate and SME gaining on retail', unit: 'Share of assets under management (%)', x: MIX.periods, series: Object.entries(MIX.rows).map(([k, v]) => ({ name: k, values: v, fmt: 'pct0' })), minLabel: 10, source: MIX.src },
      { type: 'column', title: 'Growth we model: 13.5-14% a year', unit: 'Standalone advances growth (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', source: 'AR FY26; GAM estimates' },
    ] },
    { callout: '**The engine has one loan line.** Product mix, risk weights and priority-sector targets are not modelled; a mix shift shows up only through our yield and credit-cost assumptions. FY24 growth (+55%) is the merger, not organic.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: NIM 3.26%, still falling; management would not call the bottom',
  blocks: [
    { p: 'On the company\'s basis (NII ÷ average total assets) NIM was ~3.5% through FY25 and fell to 3.38% in Q4FY26 and 3.26% in Q1FY27 (Q1FY27 deck p.13). Loan yields fell faster than funding costs because external-benchmark loans repriced at once after the 2025 rate cuts and corporate loans (lower yield) grew fastest. Management declined to call a margin bottom in July, citing volatile system liquidity (ICICI Direct call summary). Our engine measures NII against average advances, so its NIM is higher (~4.5%), but the direction is the same.' },
    { pair: [
      { type: 'line', title: 'Our basis: yield on advances and cost of funds', unit: '% (interest earned ÷ average advances; interest expended ÷ average funding)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'ends', min: 3, max: 13, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'NII ÷ average advances, our basis', unit: '%', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NIM (advances basis)', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 3.5, max: 6, source: 'GAM estimates' },
    ] },
    { callout: '**Our assumption:** yield on advances eases from 11.07% (FY26) to {{F.yieldOnAum.0|pct}} in FY27E and {{F.yieldOnAum.1|pct}} after; cost of funds falls to {{F.costOfFunds.0|pct}} / {{F.costOfFunds.1|pct}} / {{F.costOfFunds.2|pct}} as borrowings roll off. NIM on our basis: {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}. PL models company NIM of 3.3%/3.4% for FY27/28E; Motilal Oswal 3.3%/3.4%.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: GNPA ~1.2% for years, and large buffers for the ECL switch',
  blocks: [
    { p: `Gross NPA was ${K[2].gnpa}% at Jun-2026 (₹35,846 cr; ex-agriculture 0.91%) and net NPA ${K[2].nnpa}% (₹12,357 cr). Slippages were ~₹8,000 cr in Q1FY27, seasonally high in agriculture; credit cost was ~40bp (29bp net of recoveries). Specific provision coverage was 66% (70% ex-agri). On top of specific provisions the bank holds ₹21,400 cr of floating and ₹15,600 cr of contingent provisions (Motilal Oswal, 19-Jul-2026; ₹9,000 cr of the floating provision was created in Q1FY26, results note 8). Expected-credit-loss (ECL) rules start on 1-Apr-2027; management expects no material P&L impact given these buffers.` },
    { pair: [
      { type: 'column', title: 'Gross and net NPA by quarter', unit: '% of advances, standalone', x: K.map(k => k.q), series: [{ name: 'Gross NPA', values: K.map(k => k.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: K.map(k => k.nnpa), fmt: 'n2' }], labels: 'all', source: 'Q1FY27 results p.1; Q4FY26 presentation' },
      { type: 'column', title: 'Provisions: FY24 and FY26 included buffers', unit: 'Provisions and contingencies (₹ crore)', x: fy, series: [{ name: 'Provisions', values: AK.map(a => a.provisions), fmt: 'num' }], labels: 'all', source: 'AR FY26 p.238-239' },
    ] },
    { callout: `**Our assumption:** credit cost {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} of average advances. Each 10bp of credit cost is ~₹${n0(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100))} cr of FY28E profit (~${n1(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100)}%). The engine has no stage-wise ECL or NPA forecast; we cite NPA ratios as reported.` },
  ],
};

module.exports = { franchise, loans, spread, quality };
