// PNB Housing Finance report, part 3: franchise and loan mix, spread and NIM, asset quality and credit cost.
const X = require('./PNBHOUSING.ctx');
const { C, SG, Q1, QK, n0, n1, n2, F } = X;
const S = SG.stages;

const franchise = {
  id: 'franchise', nav: 'Franchise & loan mix', kicker: 'Franchise', title: 'Growth has returned: retail loans +16%, led by Affordable (+49%) and Emerging Markets (+22%)',
  blocks: [
    { p: `After shrinking in FY21-22 and barely growing in FY23, the loan book grew 10% in FY24, 16% in FY25 and 15% in FY26 to ₹87,347 cr, and 15% YoY to ₹${n0(Q1.loanAsset)} cr in Jun-2026. Q1FY27 disbursements were ₹5,882 cr (+18%), but from Q1FY27 the company records a disbursement only when the cheque is realised rather than handed over; on the old basis Q1 disbursements were ₹7,752 cr (+56%) and the loan book would have grown ~18% (CFO). Run-off (repayments plus balance transfers) eased to ~17% of the book from 19-20%. Sanctions were ₹12,019 cr (+52%).` },
    { pair: [
      { type: 'stacked', title: 'Prime still dominates, but its share is falling', unit: 'Loan asset by segment (₹ \'000 crore)', x: SG.quarterly.map(q => q.q), series: SG.lines.map(l => ({ name: l.name, values: SG.quarterly.map(q => Math.round(q[l.key] / 100) / 10), fmt: 'n1' })), colors: [null, null, null, '#7a6a9a'], minLabel: 3, source: 'Q1FY27 and Q4FY26 presentations' },
      { type: 'column', title: 'Disbursements: a record Q4FY26, then a new accounting basis', unit: 'Disbursements (₹ crore)', x: ['Q1FY26', 'Q4FY26', 'Q1FY27 (reported)', 'Q1FY27 (old basis)'], series: [{ name: 'Disbursements', values: [4980, 9355, Q1.disbursement, Q1.disbChequeHandover], fmt: 'num' }], labels: 'all', highlight: 'Q1FY27 (reported)', source: 'Q1FY27 presentation p4-5' },
    ] },
    { callout: '**So what:** the growth guidance (18-20%) is achievable: sanctions and old-basis disbursements are running well ahead of it. The question is the mix. Affordable (10% of retail) and Emerging (31%) carry the growth and the yield; Prime (59%) grows ~9% and loses share to banks. In two to three years nearly half the book will be loans made since 2024 to borrowers PNBHF did not serve before.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'NIM fell 24bp in a year; management says it has bottomed',
  blocks: [
    { p: `The company's spread (loan yield minus cost of borrowing) was ${Q1.spread}% in Q1FY27, flat on the quarter and down 11bp YoY; NIM (on average earning assets) fell to ${Q1.nim}% from 3.74% a year earlier. Yield fell from 9.99% to 9.48% as repo-linked prime loans repriced after the 2025 rate cuts, while cost of borrowing fell only from 7.76% to 7.36%. Management says yield and NIM have "bottomed out" and will improve from H2FY27 on mix (Affordable incremental yield 11.85%, construction finance ~11.75-12%); FY27 NIM guidance is 3.55-3.65%. Incremental cost of borrowing rose 18bp in Q1 to 7.41% as money-market rates firmed. We model NII ÷ average loan asset of {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}} (FY27-29E): mix gains roughly offset by rising leverage (each extra rupee of loans is now funded with debt, not spare equity).` },
    { exhibit: { type: 'table', title: 'Margin tree, company basis (%)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Yield', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n2(QK.find(k => k.q === q).yield))],
      ['Cost of borrowing', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n2(QK.find(k => k.q === q).cob))],
      ['Spread', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n2(QK.find(k => k.q === q).spread))],
      ['NIM', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n2(QK.find(k => k.q === q).nim))],
      ['ROA', ...['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => n2(QK.find(k => k.q === q).roa))],
    ], source: 'Q1FY27 presentation p6 (Q4FY26 NIM includes a 7bp day-count effect, per the CFO)' } },
    { pair: [
      { type: 'line', title: 'Our model: yield and funding cost on loans', unit: '% of average loan asset (yield, NII) or average borrowings (cost)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Interest income ÷ loans', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ loans', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 2, max: 12, source: 'Company, Screener.in; GAM estimates' },
      { type: 'table', title: 'Incremental yield by segment (%)', head: SG.incrementalYield.head, rows: SG.incrementalYield.rows.map(r => [r[0], n2(r[1]), n2(r[2]), n2(r[3])]), source: 'Q1FY27 presentation p12' },
    ] },
    { callout: `**So what:** a 10bp change in NII margin is worth about ${n0(0.001 * F.avgAum[1] * 0.775 / F.pat[1] * 100)}% of FY28E profit. Management\'s "bottomed out" call depends on Affordable growing 50-60% and on two more rating upgrades; neither is in the bag. We give it partial credit (yield +4-8bp a year).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality & credit cost', kicker: 'Asset quality', title: 'Bad loans under 1% and a cleaner book than ever; the write-backs that flattered profit are running down',
  blocks: [
    { p: `Gross NPA (Stage 3) was ${Q1.gnpa}% (₹${n0(S.jun26.s3)} cr) and net NPA ${Q1.nnpa}% at Jun-2026, against 8.1% gross at Mar-22. Stage 2 (30-90 days overdue) is ${Q1.stage2Pct}%. Corporate NPAs have been nil since Jun-2024. Retail loans booked in the last 12 months show 0.08% 30+ and 0.03% 90+ overdue; those booked in 24 months 0.24% and 0.14%. Total expected-credit-loss provisions are ₹${n0(Q1.ecl)} cr, ${Q1.eclPct}% of loans; Stage 3 coverage 39%.` },
    { p: 'Credit cost was negative in FY25 and FY26 as a whole and in every quarter from Q1FY26 to Q1FY27 because recoveries from loans written off in FY20-FY23 exceed new losses: ₹332 cr recovered in FY26 (incl. ₹143 cr corporate in Q4FY26) and ₹67 cr in Q1FY27 (₹22 cr retail, ₹45 cr corporate). The written-off pool left at Mar-26 was ~₹500 cr corporate and ~₹325 cr retail. Management expects credit cost to stay negative in FY27 but recoveries to slow. Underlying losses on the retail book, before recoveries, are small but not zero; FY24, the first clean year, showed +25bp (company).' },
    { exhibit: { type: 'table', title: 'Stage-wise loans and provisions (₹ crore)', head: ['', 'Jun-25', 'Mar-26', 'Jun-26'], rows: [
      ['Stage 1 loans', n0(S.jun25.s1), n0(S.mar26.s1), n0(S.jun26.s1)], ['Stage 2 loans', n0(S.jun25.s2), n0(S.mar26.s2), n0(S.jun26.s2)], ['Stage 3 loans', n0(S.jun25.s3), n0(S.mar26.s3), n0(S.jun26.s3)],
      ['ECL Stage 1 / 2 / 3', `${S.jun25.ecl1} / ${S.jun25.ecl2} / ${S.jun25.ecl3}`, `${S.mar26.ecl1} / ${S.mar26.ecl2} / ${S.mar26.ecl3}`, `${S.jun26.ecl1} / ${S.jun26.ecl2} / ${S.jun26.ecl3}`],
      ['Stage 3 coverage', `${n1(S.jun25.ecl3 / S.jun25.s3 * 100)}%`, `${n1(S.mar26.ecl3 / S.mar26.s3 * 100)}%`, `${n1(S.jun26.ecl3 / S.jun26.s3 * 100)}%`],
    ], source: 'Q1FY27 presentation p25 (consolidated, with SICR)' } },
    { pair: [
      { type: 'line', title: 'Gross and net NPA: below 1% since Mar-26', unit: '% of loan asset', x: QK.map(q => q.q), series: [{ name: 'GNPA', values: QK.map(q => q.gnpa), fmt: 'n2' }, { name: 'NNPA', values: QK.map(q => q.nnpa), fmt: 'n2' }], labels: 'all', min: 0, max: 1.4, source: 'Q1FY27 presentation p24' },
      { type: 'column', title: 'Quarterly credit cost: negative, but less so', unit: 'Credit cost, annualised (% of loans; company)', x: QK.map(q => q.q), series: [{ name: 'Credit cost', values: QK.map(q => q.creditCostPct), fmt: 'n2' }], labels: 'all', source: 'Q1FY27 presentation p24' },
    ] },
    { callout: `**So what:** asset quality is genuinely good, and the Stage 1 coverage cut (0.59% → 0.34% of Stage 1 loans in a year) has already been taken. Our credit cost of {{F.creditCost.0|n2}}% / {{F.creditCost.1|n2}}% / {{F.creditCost.2|n2}}% (FY27-29E) assumes recoveries end in FY28 and the Affordable book seasons to normal losses. That swing alone costs ~${n0((F.creditCost[2] - F.creditCost[0]) / 100 * F.avgAum[2] * 0.775)} cr of FY29E profit versus FY27E-style write-backs.` },
  ],
};

module.exports = { franchise, spread, quality };
