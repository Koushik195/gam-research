// Union Bank report, part 3: lender chapters - deposit franchise, loan book, spread and NIM, asset quality.
const X = require('./UNIONBANK.ctx');
const { SG, K, Q1, FY26, n0, n1 } = X;
const q = K.map(k => k.q);
const IE = SG.industryExposureQ1FY27, NPA = SG.sectorNpaQ1FY27;

const franchise = {
  id: 'franchise', nav: 'Deposit franchise', kicker: 'Funding', title: 'Deposits: CASA up to 35%, but total deposits grew only 3.5% as bulk money was let go',
  blocks: [
    { p: `Union funds itself with ₹${n0(Q1.deposits)} cr of deposits (Jun-2026), of which ₹${n0(Q1.casa)} cr (35.1%) are current and savings accounts (CASA). Over the past year management deliberately ran down expensive bulk term deposits: their share fell from ~27% to ~19.6% and the target is ~15% (Q1 call). CASA plus retail term deposits grew 12.1% YoY; total deposits only 3.5%. The result is lower funding cost (cost of deposits 5.05% in Q1FY27, −48bp YoY) but a credit-deposit ratio that has risen from 74% (Mar-2025) to 86%, which management calls "a good comfortable range. We will not go much beyond that." To keep lending, it plans US$1.5-2bn of FCNR (foreign-currency) deposits and US$200-300mn of overseas borrowings.` },
    { pair: [
      { type: 'line', title: 'CASA ratio up 260bp in a year', unit: 'CASA ÷ domestic deposits (%)', x: q, series: [{ name: 'CASA ratio', values: K.map(k => k.casa), fmt: 'pct' }], labels: 'all', min: 30, max: 37, source: 'Q1FY27 presentation p.9' },
      { type: 'line', title: 'Cost of deposits down 48bp in a year', unit: 'Cost of deposits (%), quarterly', x: q, series: [{ name: 'Cost of deposits', values: K.map(k => k.costOfDeposits), fmt: 'n2' }], labels: 'all', min: 4.5, max: 6, source: 'Q4FY26 and Q1FY27 presentations p.13' },
    ] },
    { callout: '**So what:** the deposit strategy improves quality but limits growth. If deposits keep growing ~2 points below loans (management\'s guide), the CD ratio stays near its ceiling and loan growth cannot exceed ~12% for long without more borrowings, which cost more than deposits.' },
  ],
};

const loans = {
  id: 'loans', nav: 'Loan book', kicker: 'Assets', title: 'Loans: corporate and MSME lead growth; NBFCs are the biggest single exposure at 16%',
  blocks: [
    { p: `Gross advances were ₹${n0(Q1.grossAdvances)} cr at Jun-2026 (+${Q1.advYoY}% YoY). Large corporates grew 15.3%, MSME 16.5%, retail 12.1%, agriculture only 6.8% (the gold-loan rule changes slowed farm gold loans) and overseas loans fell 3.3%. Management guides credit growth at "industry plus 1%" with RAM at 18-20% (PL's call notes), and has ~₹1 lakh cr of corporate loans sanctioned but not yet disbursed. Lending to NBFCs and housing-finance companies is ₹${n0(IE.rows[0][1])} cr (${IE.rows[0][2]}% of domestic advances), up from 13.6% a year earlier.` },
    { pair: [
      { type: 'hbar', title: 'Largest industry exposures, Jun-2026', unit: 'Share of domestic advances (%)', x: IE.rows.map(r => r[0]), series: [{ name: 'Share', values: IE.rows.map(r => r[2]), fmt: 'pct' }], labels: 'all', source: IE.src },
      { type: 'hbar', title: 'Where the bad loans are: farm and MSME', unit: 'Gross NPA by segment, Jun-2026 (%)', x: NPA.rows.map(r => r[0]), series: [{ name: 'GNPA', values: NPA.rows.map(r => r[1]), fmt: 'pct' }], labels: 'all', source: NPA.src },
    ] },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'NIM: down from 3.1% (FY24) to 2.64% (Q4FY26), back to 2.80% in Q1FY27',
  blocks: [
    { p: `The 2025-26 rate cuts hit Union's loan yields first: yield on advances fell from 8.72% (Q4FY25) to 7.90% (Q1FY27). Deposit costs followed with a lag (5.61% → 5.05%). NIM bottomed at 2.64% in Q4FY26 and recovered to 2.80% in Q1FY27, helped by using surplus liquidity as loans grew faster than deposits (PL). Management says it will "defend" the NIM and hopes to improve it; PL expects some moderation as liquidity normalises. In our engine NIM is measured on advances (NII ÷ average advances: {{fin.nim.11|pct}} FY26, {{F.nim.0|pct}} FY27E), which is higher than the company's measure on all earning assets.` },
    { pair: [
      { type: 'line', title: 'Yield on advances fell faster than deposit costs', unit: 'Quarterly (%)', x: q, series: [{ name: 'Yield on advances', values: K.map(k => k.yieldOnAdvances), fmt: 'n2' }, { name: 'Cost of deposits', values: K.map(k => k.costOfDeposits), fmt: 'n2' }], labels: 'all', min: 4, max: 9, source: 'Q4FY26 and Q1FY27 presentations p.13' },
      { type: 'column', title: 'NIM back to 2.80%', unit: 'Net interest margin, company basis (%)', x: q, series: [{ name: 'NIM', values: K.map(k => k.nim), fmt: 'n2' }], labels: 'all', min: 2, max: 3, source: 'Q4FY26 and Q1FY27 presentations p.13' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: gross NPA from 13.7% (FY21) to 2.65%, 95% provided; ECL is the next test',
  blocks: [
    { p: `Gross NPA fell from 13.74% at Mar-2021 to ${Q1.gnpa}% at Jun-2026 and net NPA from 4.62% to ${Q1.nnpa}%, with provision coverage of ${Q1.pcr}% (incl. technical write-offs). Fresh slippages are ~₹2,000 cr a quarter (₹${n0(Q1.slippage)} cr in Q1FY27, ~0.8% of loans annualised) and are more than covered by recoveries and upgrades; write-offs (₹${n0(Q1.writeOff)} cr in Q1) keep the ratio down. Management said write-offs are also used "to maintain the gross NPA and to have the proper tax planning". SMA loans above ₹5 cr (overdue 1-90 days) were only ₹${n0(Q1.smaAbove5cr)} cr. The risk sits in farm loans (7.5% GNPA; a Maharashtra farm-loan waiver was raised on the call) and micro enterprises (5.8%).` },
    { pair: [
      { type: 'column', title: 'Gross and net NPA keep falling', unit: '% of advances', x: q, series: [{ name: 'Gross NPA', values: K.map(k => k.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: K.map(k => k.nnpa), fmt: 'n2' }], labels: 'all', source: 'Q1FY27 presentation p.5, 15' },
      { type: 'column', title: 'Credit cost: low and lumpy', unit: 'Credit cost, company basis (bp, annualised)', x: q, series: [{ name: 'Credit cost', values: K.map(k => k.creditCostBps), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.12' },
    ] },
    { callout: `**ECL:** management estimates the total ECL requirement at ~₹11,300 cr, against ~₹5,500 cr of additional provisions already held (incl. ₹800 cr of buffers built in Q4FY26-Q1FY27), so ~₹6,000 cr more is needed around the 1-Apr-2027 start; absorbing all of it at once would take CRAR from 18.10% to 17.54%. We charge it through FY27-28E provisions (credit cost {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} on advances), which is why FY27E profit falls.` },
  ],
};

module.exports = { franchise, loans, spread, quality };
