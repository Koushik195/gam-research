// Yes Bank report, part 3: loan book (franchise), spread and NIM, asset quality, deposits and funding.
const X = require('./YESBANK.ctx');
const { C, SG, F, fin, fi, n0, n1, n2, pc, Q1, QK, AK } = X;
const qx = QK.map(q => q.q), qv = k => QK.map(q => q[k] ?? null);
const AQ = SG.assetQuality, FE = SG.fees;

const franchise = {
  id: 'franchise', nav: 'Loan book', kicker: 'Franchise', title: 'Loan book: corporate lending carries the growth while retail is rebuilt from a flat base',
  blocks: [
    { p: `Net advances grew ${Q1.advGrowth}% in the year to Jun-2026 to ₹${n0(Q1.advances)} cr, the fastest since the rescue, but unevenly: Corporate & Institutional Banking +41%, Commercial Banking +17%, Retail Banking +7%. The CFO said part of the corporate growth is "transitional and shorter tenure in nature" and that underlying growth on average balances is "in the 15% to 16% handle". Retail growth had been deliberately "calibrated" (presentation) while retail slippages ran high (4.3% of retail advances in Q1FY26); retail disbursements rose 27.5% YoY in Q1FY27 (41% in Q4FY26), and the retail head expects the book to reach mid-teens growth in time (call). Retail was 45% of advances at Jun-26, down from 49% a year earlier.` },
    { pair: [
      { type: 'column', title: 'Advances: +11% in FY26, +18% YoY at Jun-26', unit: 'Net advances at March (₹ \'000 crore); FY27-29E GAM', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Advances', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates' },
      { type: 'column', title: 'Q1FY27 disbursements: half corporate', unit: 'Disbursements and sanctions in Q1FY27 (₹ crore)', x: ['Retail', 'Commercial', 'Corporate & institutional'], series: [{ name: 'Q1FY27', values: [15005, 1485, 17454], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation PDF p17' },
    ] },
    { callout: `**So what:** we assume +{{F.aumGrowth.0|pct}} / +{{F.aumGrowth.1|pct}} / +{{F.aumGrowth.2|pct}} for FY27-29E, inside the CEO's "15% to 17%". Growth is not the constraint; what it earns is. Each point of mix shift from corporate to retail lifts yields, which is why we hold the yield on advances roughly flat even as corporate loans grow faster today.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread and NIM: 2.7% today, "north of 3%" is management\'s FY28 goal; we get about halfway',
  blocks: [
    { p: `The bank's NIM (NII ÷ average interest-earning assets) was ${Q1.nim}% in Q1FY27, up from 2.5% a year earlier: the cost of deposits fell 50bp (to 5.4%) while the yield on advances fell 80bp (to 9.1%) as rate cuts passed through. Three things hold the NIM below peers': ₹${n0(Q1.pslDeposits)} cr of priority-sector shortfall deposits with NABARD and others (${Q1.pslDepositsPctAssets}% of assets, earning well below market), a CASA ratio of ${Q1.casaRatio}%, and a loan mix tilted to low-spread corporate loans. Management's levers are the run-down of those deposits (to below 5% of assets within a year), deposit repricing and the CASA mix; it targets "the 3% plus handle over the next 2 years".` },
    { pair: [
      { type: 'line', title: 'Deposit costs fall faster than loan yields', unit: 'Yield on advances and cost of deposits (%), quarterly', x: qx, series: [{ name: 'Yield on advances', values: qv('yieldOnAdvances'), fmt: 'pct' }, { name: 'Cost of deposits', values: qv('costOfDeposits'), fmt: 'pct' }], labels: 'all', min: 4, max: 11, source: 'Company presentations' },
      { type: 'line', title: 'Our NII ÷ advances rises ~30bp to FY29E', unit: 'Interest earned ÷ avg advances, interest expended ÷ avg funding, NII ÷ avg advances (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Yield (all interest ÷ advances)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 2, max: 14, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Our view:** our funding cost falls from 5.5% (FY26) to {{F.costOfFunds.2|pct}} and the all-asset yield from 11.6% to {{F.yieldOnAum.2|pct}}, so NII ÷ advances rises from {{fin.nim.11|pct}} to {{F.nim.2|pct}}. In the bank's own terms that is a NIM of roughly 2.8-2.9% by FY28E, short of "north of 3%". Reaching 3% needs the RIDF run-down and CASA gains together; we treat that as the bull case.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: clean ratios, but provisions are flattered by write-backs from the 2022 bad-loan sale',
  blocks: [
    { p: `GNPA was ₹${n0(Q1.gnpaCr)} cr (${Q1.gnpa}%) at Jun-26 and NNPA ${Q1.nnpa}% with ${Q1.pcr}% coverage. Gross slippages were ₹${n0(Q1.slippages)} cr in Q1FY27 (1.4% of advances annualised, from 2.4% a year earlier), almost all in retail (₹${n0(Q1.retailSlippages)} cr, the lowest in ten quarters). Reported provisions look tiny: ₹912 cr in FY26 (0.35% of average advances) and ₹${Q1.provisions} cr in Q1FY27. But they are net of write-backs on the security receipts received for the loans sold to the J.C. Flowers ARC: ₹1,559 cr in FY26 and ₹${Q1.srGains} cr in Q1FY27; provisions on NPAs alone were ₹${Q1.npaProvisions} cr in Q1FY27. Management guides ₹800-1,000 cr of SR gains in FY27; after that the pool is largely exhausted.` },
    { exhibit: { type: 'table', title: 'Gross NPA movement by segment, Q1FY27 (₹ crore)', head: AQ.head, rows: AQ.rows.map(r => r[0] === 'Total' ? { hl: true, cells: r.map((v, i) => `**${i >= 6 ? `${v}%` : (typeof v === 'number' ? n0(v) : v)}**`) } : r.map((v, i) => (i >= 6 ? `${v}%` : (typeof v === 'number' ? n0(v) : v)))), source: 'Q1FY27 presentation PDF p20 (segments may not add because of rounding)' } },
    { pair: [
      { type: 'column', title: 'GNPA 1.6% to 1.3% in a year', unit: 'Gross and net NPA (% of advances), quarter-end', x: qx, series: [{ name: 'Gross NPA', values: qv('gnpa'), fmt: 'pct' }, { name: 'Net NPA', values: qv('nnpa'), fmt: 'pct' }], labels: 'all', min: 0, max: 2, source: 'Company presentations' },
      { type: 'column', title: 'Provisions net of SR write-backs vs gross', unit: '₹ crore', x: ['FY25', 'FY26', 'Q1FY27 ×4'], series: [{ name: 'Reported provisions', values: [1086, 912, Q1.provisions * 4], fmt: 'num' }, { name: 'SR write-backs', values: [1737, 1559, Q1.srGains * 4], fmt: 'num' }], labels: 'all', source: 'Q4FY25 presentation PDF p19 (FY25 write-back on investments); Q4FY26 presentation PDF p5, p12; Q1FY27 presentation PDF p16' },
    ] },
    { callout: `**Our view:** asset quality is genuinely better, but the P&L benefit from the old bad loans is ending. We take credit cost up from 0.35% (FY26) to {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} for FY27-29E, below the ~0.7% gross NPA provisioning rate of Q1FY27 because recoveries continue. RBI's expected-credit-loss rules from Apr-2027 may add a one-off charge; the bank has not disclosed it.` },
  ],
};

const funding = {
  id: 'funding', nav: 'Deposits & funding', kicker: 'Funding', title: 'Deposits and funding: rebuilt from the 2020 run, still dearer than peers\'',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-26 (+${Q1.depGrowth}% YoY), three times the ₹1,05,311 cr left after the March-2020 run. CASA was ₹${n0(Q1.casa)} cr (${Q1.casaRatio}%; 35.1% at Mar-26 helped by quarter-end current-account flows); retail and branch-led deposits were ${Q1.retailBranchDepShare}% of the total. Borrowings were ₹${n0(Q1.borrowings)} cr. The credit-to-deposit ratio rose to ${Q1.cdRatio}% as loans outgrew deposits; liquidity coverage averaged ${Q1.lcr}%. Rating upgrades in May-July 2026 (Moody's to Ba1, CARE to AA+, ICRA to AA; a first S&P rating of BB+) should cheapen wholesale and foreign-currency money; the bank is also building FCNR deposits with international bank lines, including SMBC's (call).` },
    { pair: [
      { type: 'column', title: 'CASA ratio ~33-35%', unit: 'CASA ÷ deposits (%), quarter-end', x: qx, series: [{ name: 'CASA', values: qv('casa'), fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: 'Company presentations' },
      { type: 'column', title: 'Credit-to-deposit ratio back above 90%', unit: 'Net advances ÷ deposits (%), quarter-end', x: qx, series: [{ name: 'CD ratio', values: QK.map(q => Math.round(q.aum / q.deposits * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 60, max: 100, source: 'Company presentations; our arithmetic' },
    ] },
    { callout: '**So what:** the deposit franchise is no longer a solvency risk, but it is not cheap. With the CD ratio above 90%, loan growth of 16% needs deposits to grow about as fast, in a market where every bank is chasing them. This is why we take only part of the funding-cost benefit management expects.' },
  ],
};

module.exports = { franchise, spread, quality, funding };
