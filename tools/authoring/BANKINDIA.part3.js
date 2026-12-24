// Bank of India report, part 3: deposit franchise and funding, loan book, spread and NIM, asset quality.
const X = require('./BANKINDIA.ctx');
const { F, fin, n0, n1, n2, pc, Q1, K, AK, AS } = X;
const q = K.map(k => k.q), fy = AK.map(a => a.fy);
const casaFy = AK.filter(a => a.casa);

const franchise = {
  id: 'franchise', nav: 'Deposits & funding', kicker: 'Funding', title: 'The deposit franchise: large and government-backed, but CASA is slipping and deposits lag loans',
  blocks: [
    { p: `Global deposits were ₹${n0(Q1.deposits)} cr at Jun-2026 (+${Q1.depYoY}% YoY; domestic ₹${n0(Q1.depDomestic)} cr, +${Q1.domesticDepYoY}%; overseas ₹${n0(Q1.depOverseas)} cr). Domestic CASA was ₹${n0(Q1.casaCr)} cr, ${Q1.casaRatio}% of domestic deposits, down from 39.88% a year earlier and 43.21% in Mar-2024: savers have moved to term deposits, and CASA grew only 7% in FY26 against 20% for term deposits. Retail term deposits fell from 46.5% to 42.0% of domestic deposits in a year, so the bank leans more on bulk money. The credit-deposit ratio is 83.3% and management guides deposits (+13-14%) slower than loans (+15-16%) for FY27.` },
    { pair: [
      { type: 'column', title: 'Domestic CASA ratio: 43% to 37% in two years', unit: 'CASA ÷ domestic deposits at March (%)', x: casaFy.map(a => a.fy), series: [{ name: 'CASA ratio', values: casaFy.map(a => a.casa), fmt: 'pct' }], labels: 'all', min: 30, max: 46, source: 'Q4 presentations FY24-FY26' },
      { type: 'line', title: 'Cost of funds: from 3.7% to 5.3% and back to ~4.8% (our basis)', unit: 'Interest expended ÷ average deposits + borrowings, consolidated (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 3, max: 6, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**What the engine does and does not model:** our model treats deposits and borrowings as one funding line that balances the sheet, priced at one blended cost of funds (${AS.costOfFunds.map(v => v + '%').join(' / ')} for FY27-29E). It does not model CASA, the cash reserve ratio (CRR) or the statutory liquidity ratio (SLR); we hold investments + cash at their FY26 share of advances instead. CASA and liquidity are tracked as reported KPIs.` },
  ],
};

const loans = {
  id: 'loans', nav: 'Loan book', kicker: 'Lending', title: 'The loan book: 19% growth, broad-based, with the corporate book back in growth',
  blocks: [
    { p: `Gross advances grew ${Q1.advYoY}% YoY to ₹${n0(Q1.grossAdvances)} cr at Jun-2026 (domestic +${Q1.domesticAdvYoY}%, overseas +16%). RAM grew ${Q1.ramYoY}% (retail +${Q1.retailYoY}%, agriculture +${Q1.agriYoY}%, MSME +${Q1.msmeYoY}%) and corporate +18.4%. Inside retail, mortgage loans grew 51% and vehicle loans 20%, while personal loans grew only 3% after the bank put "guardrails" on small-ticket personal loans (MD & CEO, Q1 call). Priority-sector lending is 47.1% of adjusted net bank credit against a 40% target. Large corporate loans are 90% investment grade; NBFC exposure is ₹1,00,722 cr, 96% rated AA or better.` },
    { pair: [
      { type: 'column', title: 'Gross advances, FY21-FY26', unit: 'Global gross advances at March, standalone (₹ \'000 crore)', x: fy, series: [{ name: 'Advances', values: AK.map(a => Math.round(a.grossAdvances / 1000)), fmt: 'num' }], labels: 'all', source: 'Q4 presentations FY21-FY26' },
      { type: 'column', title: 'Growth we model: 15.5% then slowing to 13%', unit: 'Net advances growth (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', source: 'GAM estimates' },
    ] },
    { callout: '**The engine has one loan line.** It does not model products, risk weights or the overseas book separately; a mix shift shows up only through our yield and credit-cost assumptions. Growth above deposit growth cannot last: we slow loan growth toward the guided deposit growth by FY29E.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: NIM down from 3.0% to 2.5% as two-thirds of loans re-priced to lower repo rates',
  blocks: [
    { p: 'On the company\'s basis (NII ÷ average interest-earning assets, global) NIM was 3.01% in FY23, 2.97% in FY24, 2.82% in FY25 and 2.52% in FY26, and 2.52% again in Q1FY27 (2.58% in Q4FY26). Yield on advances fell from 8.46% (FY25) to 7.80% (FY26) and 7.46% (Q1FY27) as 66% of domestic loans are linked to the repo rate; cost of deposits fell only from 4.93% (FY25) to 4.80% (FY26) and 4.69% (Q1FY27). Domestic NIM is far higher than overseas (3.34% vs 1.20% in FY24, the last year the bank split it in our sources). Our engine measures NII against average advances only, so its NIM is higher (~3.5%), but the direction is the same.' },
    { pair: [
      { type: 'line', title: 'Our basis: yield on advances and cost of funds', unit: '% (interest earned ÷ average advances; interest expended ÷ average funding)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'ends', min: 3, max: 13, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Company NIM by quarter: no recovery yet', unit: 'Global NIM (%)', x: q, series: [{ name: 'NIM', values: K.map(k => k.nim), fmt: 'n2' }], labels: 'all', min: 2, max: 3, source: 'Q1FY27 presentation p.20' },
    ] },
    { callout: `**Our assumption:** yield on advances (our basis) eases from 10.73% in FY26 to {{F.yieldOnAum.0|pct}} in FY27E and {{F.yieldOnAum.1|pct}} after; cost of funds {{F.costOfFunds.0|pct}} / {{F.costOfFunds.1|pct}}. That keeps NIM (our basis) at {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}: flat. Management guides company NIM up to 2.55-2.60% for FY27 from 2.52%; we do not assume a recovery.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: the cleanest book in over a decade, with 94% coverage',
  blocks: [
    { p: `Gross NPA fell from ₹56,535 cr (13.77%) at Mar-2021 to ₹${n0(Q1.gnpaCr)} cr (${Q1.gnpaPct}%) at Jun-2026; net NPA to ₹${n0(Q1.nnpaCr)} cr (${Q1.nnpaPct}%), with provision coverage of ${Q1.pcr}%. Fresh slippages were ₹${n0(Q1.slippagesCr)} cr in Q1FY27 (0.24%; half from agriculture), against ₹${n0(Q1.cashRecoveryCr)} cr of cash recovery and ₹392 cr of upgrades. Early-stress (SMA, ₹5 cr and above) loans fell to ₹${n0(Q1.smaCr)} cr (${Q1.smaPct}% of standard advances) from ₹7,021 cr a year earlier; restructured loans are 0.47% of advances. NCLT cases (₹31,729 cr) are 94% provided. Agriculture (45%) and MSME (38%) now make up most of the remaining NPAs.` },
    { pair: [
      { type: 'column', title: 'Gross NPA (₹ crore): down three-quarters in five years', unit: 'Gross NPA at March, standalone (₹ crore)', x: fy, series: [{ name: 'Gross NPA', values: AK.map(a => a.gnpaCr), fmt: 'num' }], labels: 'all', source: 'Q4 presentations FY21-FY26' },
      { type: 'column', title: 'Credit cost (our basis): 1.6% to 0.4%; we model 0.5-0.6%', unit: 'Provisions ÷ average advances (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: 'Company; GAM estimates' },
    ] },
    { callout: `**Our assumption:** credit cost {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} of average advances, above FY26's 0.44%: slippages from agriculture and MSME (West Asia disruption) and a seasoning book. Each 10bp of credit cost is ~₹${n0(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100))} cr of FY28E profit (~${n1(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100)}%). The engine has no stage-wise expected-credit-loss (ECL) or NPA forecast; the ECL transition impact is not in our numbers.` },
  ],
};

module.exports = { franchise, loans, spread, quality };
