// IndusInd Bank report, part 3: loan franchise and mix, spread and NIM, asset quality and credit cost.
const X = require('./INDUSINDBK.ctx');
const { C, SG, K, AK, n0, n1, Q1 } = X;
const MX = Q1.mix;
const kq = q => K.find(r => r.q === q);

const franchise = {
  id: 'franchise', nav: 'Loan franchise & mix', kicker: 'Franchise', title: 'The loan book: vehicles steady, micro loans halved, wholesale now driving growth',
  blocks: [
    { p: `Net advances fell from ₹3.45 lakh cr (Mar-25) to ₹3.16 lakh cr (Mar-26) as the bank cut micro loans (−46%), large corporates (−25%) and SME (−5%) and slowed cards and personal loans, where it is "correcting the portfolio quality" (Q1FY27 call). Vehicle finance grew 4% and consumer banking 8%. In Q1FY27 advances rose 3.3% QoQ to ₹${n0(Q1.advances)} cr, all of it wholesale (+11% QoQ; large corporates +16%), with 82% of the corporate book rated A− or better. Retail was flat in a seasonally weak quarter; retail disbursements outside vehicles rose 16% QoQ (call).` },
    { exhibit: { type: 'table', title: 'Business lines: size, growth and direction', head: ['Line', 'Jun-26 (₹ cr)', 'YoY', 'What management says'], wide: [3], rows: [
      ['Vehicle finance', n0(MX.vehicle), '+3%', `Disbursements ₹${n0(Q1.vfDisbursements)} cr (−4% YoY; two-wheeler recalibration, GST change); "medium-term ambition" to regain lost share`],
      ['Micro loans (rural)', n0(MX.microLoans), '−43%', `Disbursements ₹${n0(Q1.microDisbursements)} cr, flat QoQ; target ~7% of the book plus 3-4% merchant and 3-4% other rural loans over three years`],
      ['Merchant (Bharat Super Shop) loans', n0(MX.merchant), '+11%', '575,000 borrowers'],
      ['Affordable housing', n0(MX.affordableHousing), '+21%', 'Small, growing'],
      ['Consumer banking', n0(MX.consumer), '+3%', 'Slowing cards and personal loans; home loans and other secured retail growing'],
      ['SME', n0(MX.sme), '−5%', 'Building blocks being put in place; intent to grow "significantly faster"'],
      ['Wholesale', n0(MX.wholesale), '+1%', 'Selective, RAROC and reciprocity-based; share to fall over three years'],
    ], source: 'Q1FY27 presentation p14-16 and call (22-Jul-2026)' } },
    { callout: '**So what:** the growth mix in Q1 (wholesale first) is the opposite of what earns IndusInd its margin. The bet in the street\'s numbers, and in ours, is that vehicle, micro, SME and retail pick up from Q2FY27. If they do not, the bank grows but NIM keeps falling.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'NIM: down from ~4% before the crisis to 3.35% normalised; deposit costs falling, loan yields falling faster',
  blocks: [
    { p: `The bank's reported NIM was ${kq('Q1FY26').nim}% in Q1FY26 and ${kq('Q1FY27').nim}% in Q1FY27, but Q1FY27 included ₹${Q1.oneOffInterest} cr of interest on an income-tax refund; excluding it, NIM was 3.35%, down 4bp QoQ (wholesale mix 2bp, RIDF 1bp, JM Financial). Cost of deposits fell from ${kq('Q1FY26').costOfDeposits}% to ${kq('Q1FY27').costOfDeposits}% and cost of funds from ${kq('Q1FY26').costOfFunds}% to ${kq('Q1FY27').costOfFunds}%, but loan yields fell too as rates were cut and the mix moved to wholesale (presentation p30). Management expects more pressure in Q2 and a recovery in H2 as higher-yield books grow.` },
    { exhibit: { type: 'table', title: 'Margin components, company basis (%)', head: ['', 'Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Net interest margin (reported)', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => kq(q).nim)],
      ['Cost of deposits', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => kq(q).costOfDeposits)],
      ['Cost of funds', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => kq(q).costOfFunds)],
    ], source: 'Q1FY27 presentation p30 (22-Jul-2026). Q1FY27 NIM includes the tax-refund interest; normalised 3.35%' } },
    { pair: [
      { type: 'line', title: 'Yield and funding cost, our basis', unit: '% of average net advances (interest earned incl. investments, NII) or of average deposits + borrowings (cost)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Interest earned ÷ advances', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 0, max: 16, source: 'Company, Screener.in; GAM estimates' },
      { type: 'column', title: 'Other income: down from ₹9,396 cr (FY24)', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates. FY25 is after the ₹1,960 cr derivative charge' },
    ] },
    { callout: '**Our basis vs the bank\'s:** the engine divides all interest earned (loans plus ~₹1.15 lakh cr of investments) by net advances, so its "NII ÷ advances" (~5.5%) reads well above the bank\'s 3.35% NIM on all earning assets. Trends are what matter: we hold our yield roughly flat ({{F.yieldOnAum.0|pct}} → {{F.yieldOnAum.2|pct}}) and let cost of funds fall ~15bp, so NII grows a little faster than advances.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: the micro-loan stress has passed its peak; vehicles and cards are the watch items',
  blocks: [
    { p: `Gross NPA fell from ${kq('Q1FY26').gnpa}% (Jun-25) to ${kq('Q1FY27').gnpa}% (Jun-26) and net NPA from ${kq('Q1FY26').nnpa}% to ${kq('Q1FY27').nnpa}%, helped by ₹${n0(Q1.writeOffs)} cr of write-offs in Q1 alone; coverage (PCR) was ${kq('Q1FY27').pcr}%. Fresh slippages were ₹${n0(Q1.freshSlippages)} cr in Q1 against ₹2,537-2,567 cr a quarter in Q1-Q3FY26; annualised net slippages fell to ${Q1.netSlippagesAnn}% (2.43% a year earlier). SMA-1 and SMA-2 (loans 31-90 days overdue) were ${Q1.sma12}% of advances. Loan-related provisions of ₹${n0(Q1.loanProvisions)} cr equal ${Q1.loanProvisionsPctLoans}% of loans.` },
    { exhibit: { type: 'table', title: 'Asset quality by quarter', head: ['', 'Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Gross NPA (%)', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => kq(q).gnpa)],
      ['Net NPA (%)', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => kq(q).nnpa)],
      ['Provision coverage (%)', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => kq(q).pcr)],
      ['Provisions (₹ cr)', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(kq(q).provisions))],
      ['Credit cost (% avg loans, annualised)', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => kq(q).creditCost)],
      ['Net profit (₹ cr)', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => n0(kq(q).pat))],
    ], source: 'Q1FY27 presentation p25-28 (22-Jul-2026)' } },
    { p: `By segment (call): micro-loan gross slippages fell to ₹${Q1.microSlippages} cr from ₹${Q1.microSlippagesQ1FY26} cr a year earlier and 31-90 day overdues to ${Q1.micro31to90}%; ${Q1.cgfmuCover}% of the micro book is covered by the government CGFMU guarantee. Vehicle-finance net slippages were 2.01% annualised (seasonally higher in Q1; tighter underwriting in two-wheelers and tractors). Consumer banking slippages are "the tail of personal loans and credit cards".` },
    { callout: `**Our view (Asset quality AMBER):** the worst is behind the micro book, and the bank is writing off aggressively (₹1,435-2,612 cr a quarter over the last four quarters). We take credit cost of {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} of average advances for FY27-29E, above FY24's 1.2% because the ECL rules from April 2027 will add to steady-state provisions and because vehicle finance (31% of the book) is cyclical. The one-time ECL transition hit (1-1.5% of loans) would reduce net worth, with some offset to capital ratios from Basel changes on the same date (CFO, Q1FY27 call); we do not model it (sensitivity in the valuation chapter).` },
  ],
};

module.exports = { franchise, spread, quality };
