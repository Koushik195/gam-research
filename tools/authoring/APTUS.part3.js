// Aptus report, part 3: franchise and AUM growth, spread and NIM, asset quality and credit cost.
const X = require('./APTUS.ctx');
const { C, F, Q1, n0, n1, n2, pc } = X;
const AK = C.annualKpis, QK = C.quarterlyKpis;

const franchise = {
  id: 'franchise', nav: 'Franchise & growth', kicker: 'Franchise', title: 'Growth slowed from 30% to 21% as Aptus moved up the ticket size; guidance is 22-24%',
  blocks: [
    { p: `AUM grew 27-30% a year in FY22-FY24, 25% in FY25 and 21% in FY26 (₹${n0(AK.at(-1).aum)} cr). The slowdown was partly chosen. In July 2025 Aptus stopped lending below ₹7 lakh, where bounce rates ran 2-3 points higher, and it cut rates on selected home-loan ticket sizes to win better customers. Disbursement growth fell to low single digits in Q2FY26 and recovered to +17% in Q4FY26 and +${Q1.disbGrowth}% in Q1FY27 (₹${n0(Q1.disbursements)} cr), helped by 33 new branches in the quarter and a new connector channel. Management guides to 22-24% AUM growth for FY27; Q1 came in at +${Q1.aumGrowth}%.` },
    { pair: [
      { type: 'column', title: 'AUM: ₹4,068 cr to ₹13,107 cr in five years', unit: 'AUM at March (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'column', title: 'Disbursements rebounded after the sub-₹7 lakh exit', unit: 'Disbursements by quarter (₹ crore)', x: QK.map(q => q.q), series: [{ name: 'Disbursements', values: QK.map(q => q.disbursements), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Emkay (2-Aug-2026) Exhibit 1; Q4FY26 presentation' },
    ] },
    { exhibit: { type: 'table', title: 'Franchise in numbers', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Branches', ...AK.slice(1).map(k => n0(k.branches))],
      ['Customers (lakh)', ...AK.slice(1).map(k => n1(k.customers / 1e5))],
      ['Disbursements (₹ cr)', ...AK.slice(1).map(k => n0(k.disbursements))],
      ['AUM (₹ cr)', ...AK.slice(1).map(k => n0(k.aum))],
      ['AUM per branch (₹ cr)', ...AK.slice(1).map(k => n1(k.aum / k.branches))],
    ], source: 'Q4FY26 presentation p11' } },
    { callout: `**Our view:** we take the bottom of guidance (+{{F.aumGrowth.0|pct}} in FY27) and fade a point a year. The engine is branches: AUM per branch is ~₹39 cr, and branches under three years old average ₹4-21 cr (Q4FY26 presentation), so the 60-70 new branches add little AUM in their first year. The upside is the larger ticket size (+₹1 lakh a year) and the connector channel; the risk is that rate cuts to win customers keep eating into the yield.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'A 9% spread, held by cutting funding costs as fast as loan rates',
  blocks: [
    { p: `Aptus's portfolio yield (company basis) has been 17.0-17.4% for six years; its cost of borrowing fell from 8.6% (FY25) to 8.3% (FY26) and 8.0% in Q1FY27 as the AA rating and cheaper bank lines came through. The spread was therefore steady at ~8.7-9.0%. Net income margin (net interest income plus fees, over average AUM) was 13.3% in FY26. Management expects the spread to stay at ~9% in FY27: lower lending rates on selected home-loan tickets are being offset by cheaper funding (new bank sanctions at 7.9-8.25%, NHB refinance at ~7.9%). Two-thirds of borrowings are floating (35% repo-linked), so a repo hike would cost only ~6bp (MD).` },
    { pair: [
      { type: 'line', title: 'Yield steady at ~17%; cost of borrowing down to 8.0%', unit: 'Company-reported portfolio yield and cost of borrowing (%)', x: ['FY25', 'FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Portfolio yield', values: [17.3, 17.2, 17.1, 17.1], fmt: 'n1' }, { name: 'Cost of borrowing', values: [8.6, 8.3, 8.1, 8.0], fmt: 'n1' }], labels: 'all', min: 0, max: 20, source: 'Q4FY26 presentation p3-4, p26; Emkay (2-Aug-2026)' },
      { type: 'line', title: 'NIM on AUM drifts down in our model as fee income fades', unit: 'Net interest income ÷ average AUM (%)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'NIM (NII only)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Net total income ÷ AUM', ref: 'fin.ntiPct', fmt: 'pct' }], labels: 'all', min: 0, max: 15, source: 'Screener.in, company; GAM estimates' },
    ] },
    { p: 'Two items need care. First, the **assignment gain**: when Aptus sells a pool of loans to a bank it books the present value of the excess interest up front (₹122 cr in FY26, ₹16 cr in FY25). That lifted FY26 fee income to 1.6% of AUM and helped ROE cross 20%. The margin on these deals has fallen from ~40% to ~23% of off-book AUM and management expects 12-15% (1-Aug-2026 call), so we fade fee income from 2.0% of AUM in FY27 to 1.8% by FY29. Second, our yield on AUM (interest income ÷ average AUM, 16.6% in FY26) reads below the company\'s 17.2% because assigned loans sit in AUM but earn no interest on Aptus\'s books.' },
    { callout: `**Our view:** we model a cost of funds of {{F.costOfFunds.0|pct}} (our basis, incl. lease interest) and an interest yield of {{F.yieldOnAum.0|pct}} → {{F.yieldOnAum.2|pct}}, so NIM on AUM goes from {{fin.nim.10|pct}} in FY26 to {{F.nim.0|pct}} / {{F.nim.2|pct}} (FY27/29E), as leverage rises and yields drift down with larger tickets. That is a gentler path than the 15-20bp spread squeeze the MD sketched on the May-2026 call for "the next 2 years"; the street (Emkay NIM 10.7% → 10.2% FY27-29E on its basis) has a similar drift.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: low losses, but bad loans have crept up for five quarters, mostly in business loans',
  blocks: [
    { p: `Gross NPA (Stage 3) rose from 1.19% in Mar-2025 to ${Q1.gnpa}% in Jun-2026 and net NPA from 0.89% to ${Q1.nnpa}%. Loans 30+ days overdue were ${Q1.dpd30}% in Jun-2026 (6.21% in Mar-2026). Collection efficiency fell to ${Q1.ce}% in Q1FY27: ${Q1.ceHfc}% in the HFC but ${Q1.ceNbfc}% in the NBFC, which management blamed on borrowers missing "commitments" at the end of June that were made good in July (30+ DPD down ~20bp in July). Provisions cover only 25% of Stage 3 loans and ~1.0% of the whole book: Aptus relies on the collateral (a self-occupied home at ~40% loan-to-value) and writes off loans past ~${Q1.writeOffDays} days overdue rather than holding large provisions.` },
    { pair: [
      { type: 'line', title: 'Gross NPA: 1.49% → 1.70% in a year (1.19% in Mar-2025)', unit: 'Stage 3 (% of loans), quarter-end', x: QK.map(q => q.q), series: [{ name: 'Gross NPA', values: QK.map(q => q.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: QK.map(q => q.nnpa), fmt: 'n2' }], labels: 'all', min: 0, max: 2.5, source: 'Emkay (2-Aug-2026) Exhibit 1; Q1FY27 call' },
      { type: 'column', title: 'Credit cost: higher than in FY24-25, guided at 0.5% ± 0.1%', unit: 'Loan losses ÷ average AUM (%); Q1FY27 annualised', x: [...AK.map(k => k.fy), 'Q1FY27'], series: [{ name: 'Credit cost', values: [...AK.map(k => Math.round(k.provisions / ((k.aum + (AK[AK.indexOf(k) - 1]?.aum || 3179)) / 2) * 10000) / 100), QK.at(-1).creditCost], fmt: 'n2' }], labels: 'all', highlight: 'Q1FY27', source: 'Q4FY26 presentation p11; Emkay (2-Aug-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Stage-wise loans and provisions (₹ crore)', head: ['', 'Mar-2025', 'Mar-2026', 'Share of loans Mar-26', 'Provision cover Mar-26'], rows: [
      ['Stage 1 (performing)', '10,105', '11,634', '93.8%', '0.3%'],
      ['Stage 2 (30-90 days overdue)', '508', '581', '4.7%', '7.7%'],
      ['Stage 3 (non-performing)', '128', '189', '1.5%', '25.0%'],
      ['Total loans / ECL', '10,741 / 111', '12,404 / 127', '100%', '1.0%'],
    ], source: 'Q4FY26 presentation p29 (consolidated)' } },
    { callout: `**Our view:** losses are still small (0.52% of AUM in FY26) and the collateral is strong, but the trend is the wrong way and it is concentrated in the faster-growing NBFC book (credit cost ${Q1.creditCostNbfc}% vs ${Q1.creditCostHfc}% in the HFC in Q1). We model {{F.creditCost.0|n2}}% in FY27 and {{F.creditCost.1|n2}}% after, inside guidance; the bear case adds 35bp. Thin provision cover means a jump in write-offs would go straight to the P&L.` },
  ],
};

module.exports = { franchise, spread, quality };
