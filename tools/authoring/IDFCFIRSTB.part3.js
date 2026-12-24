// IDFC First Bank report, part 3: franchise and loan mix, spread and NIM, asset quality and credit cost.
const X = require('./IDFCFIRSTB.ctx');
const { C, SG, F, fin, fi, n0, n1, n2, pc, Q1, K26 } = X;
const AK = Object.fromEntries(C.annualKpis.map(r => [r.fy, r])), QK = Object.fromEntries(C.quarterlyKpis.map(r => [r.q, r]));
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), QO = SG.quarterly.find(q => q.q === 'Q1FY26');

const franchise = {
  id: 'franchise', nav: 'Franchise & loan mix', kicker: 'Franchise and growth', title: 'Growth: ~20% a year on both sides of the balance sheet, led by consumer, vehicle and corporate loans',
  blocks: [
    { p: `Loans grew ${pc((QN.total / QO.total - 1) * 100)} in the year to Jun-2026 to ₹${n0(QN.total)} cr: retail ${pc((C.loanMix.jun26.retail / C.loanMix.jun25.retail - 1) * 100)}, wholesale ${pc((QN.wholesale / QO.wholesale - 1) * 100)}, rural only ${pc((QN.rural / QO.rural - 1) * 100)} because microfinance shrank ${pc((C.loanMix.jun26.mfi / C.loanMix.jun25.mfi - 1) * 100)}. Mortgages, the safest retail book, grew only ${pc((QN.mortgage / QO.mortgage - 1) * 100)}; growth came from consumer loans (${pc((QN.consumer / QO.consumer - 1) * 100)}), vehicles (${pc((QN.vehicle / QO.vehicle - 1) * 100)}) and gold (+103%). Deposits grew ${Q1.depositGrowth}%, CASA ${pc(24.6)}. Management guides ~20% loan growth ("5% QoQ, that kind of growth") with deposits keeping pace.` },
    { pair: [
      { type: 'column', title: 'Customer deposits: 7.8x since the merger', unit: 'Customer deposits at March / June (₹ \'000 crore)', x: ['Dec-18', 'Mar-21', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Customer deposits', values: [38455, 82725, 93214, 136812, 193753, 242543, 284453, 299405].map(v => Math.round(v / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 deck p14' },
      { type: 'line', title: 'CASA ratio: from 8.7% at the merger to ~50%', unit: 'CASA ÷ total deposits (%)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'CASA ratio', values: [AK.FY22.casaRatio, AK.FY23.casaRatio, AK.FY24.casaRatio, AK.FY25.casaRatio, AK.FY26.casaRatio, Q1.casaRatio], fmt: 'pct' }], labels: 'all', min: 40, max: 55, source: 'Company presentations (Q4FY22-Q1FY27)' },
    ] },
    { callout: `**So what:** growth is not the problem; the bank has the deposits to fund ~20% a year. The question is the mix: the fastest-growing books (consumer loans +27%, cards +19%, gold +103%) carry higher credit cost, while the safest (mortgages +8%) are lagging, and wholesale (+30%) carries a lower margin.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: a ~6% NIM, drifting down by design',
  blocks: [
    { p: `The bank reports a net interest margin of ${K26.nim}% for FY26 and ${Q1.nim}% for Q1FY27 (${Q1.nimExOneOffs}% without ~6bp of interest on an income-tax refund), on interest-earning assets. Our engine measures NII against average loans only, so its "NIM" reads ~2pp higher ({{fin.nim.11|pct}} FY26); the trend is what matters. Cost of funds fell from 6.00% (Q4FY26) to ${Q1.costOfFunds}% as CASA grew. Management guides FY27 NIM at ~5.8% (raised from 5.75%): the loan mix is moving toward corporate and prime loans with lower yields, and the cost of funds should stay "range bound around the 6% mark".` },
    { pair: [
      { type: 'line', title: 'Yield and funding cost (our basis): the spread narrows slowly', unit: 'Interest earned ÷ average loans; interest expended ÷ average deposits + borrowings (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Yield on loans (incl. investment income)', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'ends', min: 4, max: 18, source: 'Screener.in, company loans; GAM estimates' },
      { type: 'column', title: 'NII grows ~17-19% a year in our forecast', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Margin bridge: company basis vs our engine basis', head: ['Measure', 'FY26', 'Q1FY27', 'FY27E (ours)', 'Note'], wide: [4], rows: [
      ['NIM, company (on interest-earning assets)', `${K26.nim}%`, `${Q1.nim}%`, '~5.8% guided', 'Gross of IBPC and sell-downs'],
      ['NII ÷ average loans (engine)', '{{fin.nim.11|pct}}', '~8.1% annualised', '{{F.nim.0|pct}}', 'Excludes investments from the denominator'],
      ['Cost of funds, company', '6.00% (Q4)', `${Q1.costOfFunds}%`, '~6% guided', ''],
      ['Interest expended ÷ avg deposits + borrowings (engine)', '{{fin.costOfFunds.11|pct}}', '~5.9% annualised', '{{F.costOfFunds.0|pct}}', 'Year-end balances averaged'],
      ['Fee & other income ÷ average loans', '{{fin.feePct.11|pct}}', '2.9% annualised', '{{F.feePct.0|pct}}', 'Fees ÷ average total assets 2.09% (Q1FY27, company)'],
    ], source: 'Q4FY26 deck p3, p50; Q1FY27 deck p3, p45-46; GAM Research' } },
  ],
};

const NM = C.npaMovement;
const quality = {
  id: 'quality', nav: 'Asset quality & credit cost', kicker: 'Asset quality', title: 'Asset quality: record-low NPAs and falling slippage, after a costly microfinance cycle',
  blocks: [
    { p: `Gross NPA fell to ${Q1.gnpa}% in Jun-2026 (1.97% a year earlier) and net NPA to ${Q1.nnpa}%, with provision coverage of ${Q1.pcr}%. Gross slippage (new bad loans) fell from ₹2,486 cr in Q1FY26 to ₹1,736 cr in Q1FY27 (2.49% annualised); write-offs are running at ₹1,100-1,800 cr a quarter. Credit cost was 2.13% of average funded assets in FY26 (MFI-heavy) and 1.53% in Q1FY27. Q1 provisions included a voluntary ₹515 cr contingency provision for "macro and geopolitical uncertainties", offset by a ₹514.8 cr claim received under the CGFMU guarantee scheme on microfinance loans. Management cut its FY27 credit-cost guidance to 1.5-1.6% from 1.7-1.8%. We take 1.6% of average loans for FY27, then {{F.creditCost.1|pct}} and {{F.creditCost.2|pct}}.` },
    { pair: [
      { type: 'line', title: 'Gross and net NPA: lowest since the merger', unit: '% of advances, quarter-end', x: ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Gross NPA', values: ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => QK[q].gnpa), fmt: 'pct' }, { name: 'Net NPA', values: ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => QK[q].nnpa), fmt: 'pct' }], labels: 'all', min: 0, max: 2.5, source: 'Q1FY27 deck p42' },
      { type: 'column', title: 'Gross slippage down 30% in a year', unit: 'Gross additions to NPA (₹ crore)', x: NM.head.slice(1), series: [{ name: 'Gross additions', values: NM.rows[0].slice(1), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p42' },
    ] },
    { exhibit: { type: 'table', title: 'NPA movement (₹ crore)', head: NM.head, rows: NM.rows.map(r => [r[0], ...r.slice(1).map(v => n0(v))]), source: 'Q1FY27 deck p42' } },
    { callout: `**Our view:** the microfinance cycle cost the bank roughly two years of earnings (provisions of ₹5,515 cr in FY25 and ₹5,653 cr in FY26 vs ₹2,382 cr in FY24), but asset quality outside MFI held up: the RAM book's gross NPA is ~1.4% and SMA (30-90 days overdue) 0.77%. The risk now is the newer unsecured books growing 20-30% a year; a credit cost of ~2% (bear case +0.6pp) would take FY28E EPS to ₹{{scen.bear.eps.1|n2}}.` },
  ],
};

module.exports = { franchise, spread, quality };
