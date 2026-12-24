// Central Bank of India report, part 3: loan book (franchise), spread and NIM, asset quality, deposits and funding.
const X = require('./CENTRALBK.ctx');
const { AK, QK, Q1, SG, fin, fi, n0, n1, n2 } = X;
const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const cagr = (a, z, n) => ((z / a) ** (1 / n) - 1) * 100;
const A0 = SG.annual[0], A4 = SG.annual[4];

const franchise = {
  id: 'franchise', nav: 'Loan book', kicker: 'Lending', title: 'The loan book: RAM (retail, agri, MSME) is two-thirds; corporate is back to a third after PCA',
  blocks: [
    { p: `Gross domestic advances grew from ₹${n0(A0.total)} cr (Mar-22) to ₹${n0(A4.total)} cr (Mar-26), ${n1(cagr(A0.total, A4.total, 4))}% a year: retail ${n1(cagr(A0.retail, A4.retail, 4))}%, agriculture ${n1(cagr(A0.agri, A4.agri, 4))}%, MSME ${n1(cagr(A0.msme, A4.msme, 4))}%, corporate ${n1(cagr(A0.corporate, A4.corporate, 4))}%. Management guides a 65:35 RAM-to-corporate mix (±5%); it was 68:32 at Jun-26 against 72:28 a year earlier, because corporate lending jumped 46.5% YoY (on a base the MD & CEO called "very low"). Within retail, housing is ₹59,946 cr (57%); gold loans (₹36,000 cr) and self-help-group lending are the new focus, with a dedicated gold-loan vertical.` },
    { exhibit: { type: 'table', title: 'Gross advances by sector (₹ crore)', head: ['', ...yrs, 'Jun-26'], rows: ['retail', 'agri', 'msme', 'corporate', 'total'].map(k => [{ retail: 'Retail', agri: 'Agriculture', msme: 'MSME', corporate: 'Corporate and others', total: '**Total**' }[k], ...SG.annual.map(r => n0(r[k])), n0(SG.quarterly[0][k])]), source: 'Corporate presentation p13 (30-Sep-2026); Q1FY27 presentation p27' } },
    { callout: '**So what:** RAM loans earn more and diversify risk, but agri and MSME are also where the NPAs are (5-6% gross). The corporate surge lifts growth and cuts yields; it also makes the bank more like every other PSU lender.' },
  ],
};

const nimRows = yrs.map(y => [y, n2(AK[y].yieldOnAdvances), n2(AK[y].costOfDeposits), n2(AK[y].nim)]);
const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread and NIM: ~3.1%, held up by cheap deposits; falling loan yields are the pressure',
  blocks: [
    { p: `The bank's NIM (NII ÷ interest-earning assets) was 3.07% in FY26 and 3.06% in Q1FY27, down from 3.40% in FY24-FY25: yield on advances fell from 8.78% (FY25) to 7.89% (Q1FY27) as the repo rate was cut and corporate loans (priced off benchmarks, thin spreads) grew fastest, while the cost of deposits fell more slowly (4.82% FY26, 4.60% Q1FY27). Management guides NIM "above 3%" and expects the yield to move back toward 8% by March 2027 on gold and SHG loans. Q4FY26 NII included a one-off of ₹428 cr (NII excluding it ₹3,574 cr).` },
    { pair: [
      { type: 'table', title: 'Yields, costs and NIM (company basis, %)', head: ['Year', 'Yield on advances', 'Cost of deposits', 'NIM'], rows: [...nimRows, ['Q1FY27', '7.89', '4.60', '3.06']], source: 'Corporate presentation p14; Q1FY27 presentation p10' },
      { type: 'line', title: 'Our engine basis: NII ÷ average advances falls as loans outgrow bonds', unit: 'Interest earned and NII ÷ avg advances; interest expended ÷ avg funding (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Interest earned ÷ advances', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 0, max: 14, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Our view:** we model NII growth of {{F.niiGrowth.0|pct}} / {{F.niiGrowth.1|pct}} / {{F.niiGrowth.2|pct}}, below loan growth, because the investment book shrinks relative to loans and corporate spreads are thin. Our ratio (NII ÷ average advances) falls from {{fin.nim.11|pct}} in FY26 to {{F.nim.2|pct}} in FY29E; on the bank's definition that is roughly a 3.0% NIM held flat.` },
  ],
};

const qRows = QK.map(q => [q.q, n0(q.grossAdvances), n2(q.gnpa), n2(q.nnpa), q.pcr ? n2(q.pcr) : '–', n0(q.slippage)]);
const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: from the worst in the system to ordinary, with agri and MSME still the soft spots',
  blocks: [
    { p: `Gross NPAs fell from ₹28,156 cr (14.84%) at Mar-22 to ₹9,225 cr (2.60%) at Jun-26 and net NPAs from ₹6,675 cr (3.97%) to ₹1,715 cr (0.49%), helped by write-offs: the bank holds ₹32,900 cr+ of technically written-off loans, from which it recovered ₹1,300 / 1,400 / 1,700 / 2,100 cr in the last four years and expects ₹2,200-2,500 cr in FY27. Provision coverage is 95.9% including technical write-offs (81.4% without). Slippages were ₹939 cr in Q1FY27 (0.29% of advances), of which agriculture KCC loans are the largest part (0.19% excluding them, per the MD & CEO). The standard restructured book is ₹3,818 cr and SMA-1/2 accounts above ₹5 cr are ₹402 cr.` },
    { pair: [
      { type: 'table', title: 'Asset quality by quarter (standalone)', head: ['Quarter', 'Gross advances (₹ cr)', 'GNPA %', 'NNPA %', 'PCR % (incl. TWO)', 'Slippages (₹ cr)'], rows: qRows, source: 'Q1FY27 presentation p20-p23' },
      { type: 'table', title: 'NPAs by sector, Jun-2026', head: ['Sector', 'GNPA %', 'NNPA %'], rows: [['Retail', '1.00', '0.19'], ['Agriculture', '5.82', '1.70'], ['MSME', '5.19', '0.55'], ['Corporate', '0.65', '0.08'], ['**Total**', '**2.60**', '**0.49**']], source: 'Q1FY27 presentation p22' },
    ] },
    { callout: `**Expected credit loss (ECL) from 1-Apr-2027:** management estimates a ₹4,500-5,000 cr stage 1-2 requirement, of which ₹1,525 cr is already provided; taken at once it would cost ~80bp of capital, or it can be spread over up to five years. We add ~₹600 cr a year from FY28E (credit cost {{F.creditCost.1|pct}} in FY28E vs {{F.creditCost.0|pct}} in FY27E). Each 10bp of credit cost is ~${n1(X.cc10)}% of FY28E profit.` },
  ],
};

const funding = {
  id: 'funding', nav: 'Deposits & funding', kicker: 'Funding', title: 'Deposits: the best asset the bank has, a 47% CASA ratio from small-town savers, but growing slower than loans',
  blocks: [
    { p: `Deposits were ₹4,78,972 cr at Jun-26 (+11.7% YoY): savings ₹2,01,691 cr, current ₹21,201 cr (CASA 46.61%, 47.30% at Mar-26) and core term deposits ₹2,55,315 cr; only ₹765 cr is inter-bank. Guidance for FY27 is deposit growth of 10-12% and CASA of 48% (±1%). Because loans grew 28.6% and deposits 11.7%, the credit-deposit ratio rose from 64.4% to 74.1% in a year, the liquidity coverage ratio fell from 235% to 156% ("liquidity optimisation", per management) and borrowings rose to ₹28,376 cr (incl. ₹9,535 cr of certificates of deposit).` },
    { exhibit: { type: 'table', title: 'Funding at a glance', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
      ['Deposits (₹ cr, standalone)', n0(AK.FY22.deposits), n0(AK.FY24.deposits), n0(AK.FY25.deposits), n0(AK.FY26.deposits), n0(QK.at(-1).deposits)],
      ['Cost of deposits (%)', n2(AK.FY22.costOfDeposits), n2(AK.FY24.costOfDeposits), n2(AK.FY25.costOfDeposits), n2(AK.FY26.costOfDeposits), '4.60'],
      ['Net advances ÷ deposits (%)', n1(AK.FY22.aum / AK.FY22.deposits * 100), n1(AK.FY24.aum / AK.FY24.deposits * 100), n1(AK.FY25.aum / AK.FY25.deposits * 100), n1(AK.FY26.aum / AK.FY26.deposits * 100), n1(QK.at(-1).aum / QK.at(-1).deposits * 100)],
    ], source: 'FY26 presentation p21; corporate presentation p14; Q1FY27 presentation p18, p28' } },
    { callout: '**So what:** the deposit base is the reason this bank survived and the reason it can lend profitably at 7.9% yields. The constraint now is that loans cannot outgrow deposits for long without dearer bulk money; our model lets advances grow 14-16% a year with liquidity falling from 52% to 45% of advances.' },
  ],
};

module.exports = { franchise, spread, quality, funding };
