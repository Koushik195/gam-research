// Capri Global Capital report, part 3: franchise and AUM mix, spread and NIM, asset quality and credit cost.
const X = require('./CGCL.ctx');
const { SG, QK, Q1, n0, n1, cc10 } = X;
const Q = SG.quarterly, QN = Q.at(-1), ST = SG.stages, GD = SG.gold;
const s2pct = ST.s2.map((s, i) => Math.round(s / (ST.s1[i] + s + ST.s3[i]) * 1000) / 10);

const franchise = {
  id: 'franchise', nav: 'Franchise & AUM mix', kicker: 'Franchise', title: 'Headline AUM ₹40,112 cr; ₹31,286 cr on the balance sheet; gold is the engine',
  blocks: [
    { p: `Capri reports "AUM" including loans it originated and then co-lent or sold to banks (₹${n0(QN.coLending)} cr, 20% of the total in Jun-2026). Those loans earn Capri a servicing fee and part of the spread, but no interest income and no capital charge. Our model therefore uses the on-book loan book (₹${n0(Q1.loansOnBook)} cr) as AUM, so that yield and credit cost line up with interest income and provisions. Growth: on-book loans +${n0((Q1.loansOnBook / Q[0].onBook - 1) * 100)}% YoY, headline AUM +62%.` },
    { pair: [
      { type: 'stacked', title: 'On-book loans and co-lent loans', unit: '₹ \'000 crore', x: Q.filter(q => q.onBook).map(q => q.q), series: [{ name: 'On book', values: Q.filter(q => q.onBook).map(q => Math.round(q.onBook / 100) / 10), fmt: 'n1' }, { name: 'Co-lent / assigned (off book)', values: Q.filter(q => q.onBook).map(q => Math.round(q.coLending / 100) / 10), fmt: 'n1' }], minLabel: 2, source: 'Q1FY27 presentation p7, p31 (headline AUM less co-lending can differ from on-book loans by ECL and accrued items)' },
      { type: 'line', title: 'Gold: more tonnes, steady LTV', unit: 'Gold in custody (tonnes)', x: GD.head, series: [{ name: 'Tonnes', values: GD.tonnes, fmt: 'n1' }], labels: 'all', min: 0, max: 25, source: `Q1FY27 presentation p8; disbursement LTV ${GD.ltvDisb.join(' / ')}%` },
    ] },
    { p: `**Mix shift.** Gold went from 37% of AUM (Jun-2025) to 48% (Jun-2026); MSME fell from 22% to 17%. Management wants gold at ~55% "in the medium term" and says capital goes to gold first because it earns the most once a branch matures (₹19 cr AUM per gold branch in Q1FY27, up from ₹17 cr a quarter earlier). The MD's arithmetic for gold growth: ~25% a year from existing branches with a flat gold price, plus new branches (about 400 in FY27, all by Dec-2026).` },
    { callout: '**So what:** this is increasingly a gold lender with three side books. That is good for returns (short loans, high yields, collateral in the vault) but it concentrates risk in one commodity price.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread at a record 7.8%: gold mix up, funding cost down; management sees it stabilising near 8%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Yield and cost of funds (our basis)', unit: 'Interest income ÷ average on-book loans; interest expense ÷ average borrowings (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in; company presentations; GAM estimates' },
      { type: 'column', title: 'Company spread, quarterly', unit: 'Yield on net advances − cost of borrowings (%), company basis', x: QK.map(q => q.q), series: [{ name: 'Spread', values: QK.map(q => q.spreadCo), fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', min: 0, max: 9, source: 'Q1FY27 presentation p19' },
    ] },
    { p: `The company's yield on net advances rose from 16.3% (Q1FY26) to 17.0% (Q1FY27) and its cost of borrowings fell from 9.7% to 9.1%, so the spread widened from 6.7% to 7.8% and NIM (on interest-earning assets) from 8.9% to 9.7%. Gold yields rose to ~18.5% as Capri pushed smaller tickets; the MD expects "another 50 to 75 basis" points. On funding he expects no further fall in FY27. We model a yield of {{F.yieldOnAum.0|pct}} in FY27E (17.8% annualised in Q1 on our basis) and cost of funds of {{F.costOfFunds.0|pct}}, giving NIM on average loans of {{F.nim.0|pct}} → {{F.nim.2|pct}}.` },
    { callout: `**Risk to the margin:** gold yields are where competition from banks and new gold lenders would bite first. Each 10bp of yield on FY28E average loans is ~₹${n0(X.F.avgAum[1] * 0.001)} cr of pre-tax profit (~${n1(X.cc10)}% of FY28E profit).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Clean books today; the test is a falling gold price and seasoning of fast-grown loans',
  blocks: [
    { exhibit: { type: 'table', title: 'ECL stages (consolidated, ₹ crore)', head: ['', ...ST.head], rows: [
      ['Stage 1 (performing)', ...ST.s1.map(n0)],
      ['Stage 2 (30-90 days overdue)', ...ST.s2.map(n0)],
      ['Stage 3 (non-performing)', ...ST.s3.map(n0)],
      ['Total ECL provisions', ...ST.ecl.map(n0)],
      ['Gross Stage 3 (%)', ...ST.gnpa.map(n1)],
      ['Net Stage 3 (%)', ...ST.nnpa.map(n1)],
      ['Stage 2 (% of loans, our calc.)', ...s2pct.map(n1)],
    ], source: 'Q1FY27 presentation p30' } },
    { p: `Gross Stage 3 fell from 1.7% (Jun-2025) to 0.9% (Mar-2026) and ticked up to 1.1% in Jun-2026, mainly one construction-finance account (provided 70%) — the company recovered ₹30 cr from an older one in the same quarter. A ₹125 cr construction exposure with a deferred completion date is still classified standard. Stage 2 jumped by ₹385 cr in Q1, of which ₹373 cr was gold: "the gold prices have been on the lower side ... and that has resulted in more Stage 2 cases" (MD). Auction notices go out when LTV passes 85%. Credit cost (ECL + write-offs) was ₹62 cr in Q1, 0.7% of average assets, in line with the "historical average of 0.6% to 0.8%".` },
    { pair: [
      { type: 'column', title: 'Credit cost has stayed below 1% of loans since FY23', unit: 'Provisions ÷ average on-book loans (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 2, source: 'Company presentations (provisions); GAM estimates' },
      { type: 'column', title: 'Gross NPA: down from 2.4% (FY22)', unit: 'Gross Stage 3 at March (%)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'GNPA', values: [2.4, 1.7, 1.9, 1.5, 0.9, 1.1], fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', min: 0, max: 3, source: 'Q1FY27 presentation p41' },
    ] },
    { callout: `**Our view:** we model credit cost of {{F.creditCost.0|pct}} / {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} (FY27-29E), a little above Q1's 0.84%, because the MSME, micro-LAP and housing books grown in 2024-26 have not been through a downturn and gold is at a price peak. Each 10bp of credit cost is ~${n1(cc10)}% of FY28E profit. The bear case (credit cost ~1.5%, close to FY22's 1.9%) is in the valuation chapter.` },
  ],
};

module.exports = { franchise, spread, quality };
