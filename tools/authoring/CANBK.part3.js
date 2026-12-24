// Canara Bank report, part 3: franchise and loan mix, spread and NIM, asset quality and credit cost.
const X = require('./CANBK.ctx');
const { C, SG, F, n0, n1, Q1, AS } = X;
const AK = C.annualKpis, QK = C.quarterlyKpis, kq = q => QK.find(r => r.q === q) || {};
const qRows = SG.quarterly, lab = r => r.q;
const Qs = ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'];

const franchise = {
  id: 'franchise', nav: 'Franchise & loan mix', kicker: 'Franchise', title: 'Loan mix: retail from 22% to 25% of the book in a year, corporate steady, overseas fastest',
  blocks: [
    { p: 'Canara has grown every book since Mar-2025, but not evenly. Retail (mostly housing, vehicles, gold-backed and other personal loans) grew 36% in the year to Jun-2026; MSME 15%; agriculture 11%; domestic corporate lending ~10%, with infrastructure shrinking and NBFC lending up 31%; overseas branches 34%. Management\'s stated aim is a larger RAM share for yield, credit cost and priority-sector reasons, and less low-yield corporate lending ("we are not entertaining low yield advances", Q4FY26 call).' },
    { exhibit: { type: 'stacked', title: 'Gross advances by business (₹ lakh crore)', unit: '₹ lakh crore', x: qRows.map(lab), series: ['retail', 'agri', 'msme', 'corporate', 'overseas'].map(k => ({ name: SG.lines.find(l => l.key === k).name.replace(/ \(.*\)$/, ''), values: qRows.map(r => Math.round(r[k] / 1000) / 100), fmt: 'n2' })), source: 'Q4FY26 presentation p6, p8; Q1FY27 presentation p6, p8 (Q2FY26 not shown)' } },
    { callout: '**So what:** the mix shift raises yields at the margin, but much of the retail growth is gold-backed lending, where every bank is competing, and the corporate book (still ~37% of domestic advances, more with overseas) is priced thinly. NBFC lending, the fastest-growing corporate segment, is almost entirely to A-rated or better borrowers but concentrates risk on a sector that refinances itself through banks.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: NIM down from 3.05% to 2.52% in two years, lowest among large PSU banks; guidance is to hold it',
  blocks: [
    { exhibit: { type: 'table', title: 'Margin drivers', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['NIM (company, global, %)', AK[1].nim, AK[2].nim, AK[3].nim, AK[4].nim, kq('Q1FY27').nim, '–', '–', '–'],
      ['Interest earned ÷ avg net advances (our basis, %)', '{{fin.yieldOnAum.8|pct}}', '{{fin.yieldOnAum.9|pct}}', '{{fin.yieldOnAum.10|pct}}', '{{fin.yieldOnAum.11|pct}}', '10.6', '{{F.yieldOnAum.0|pct}}', '{{F.yieldOnAum.1|pct}}', '{{F.yieldOnAum.2|pct}}'],
      ['Interest expended ÷ avg deposits + borrowings (%)', '{{fin.costOfFunds.8|pct}}', '{{fin.costOfFunds.9|pct}}', '{{fin.costOfFunds.10|pct}}', '{{fin.costOfFunds.11|pct}}', '5.2', '{{F.costOfFunds.0|pct}}', '{{F.costOfFunds.1|pct}}', '{{F.costOfFunds.2|pct}}'],
      ['NII ÷ avg net advances (our basis, %)', '{{fin.nim.8|pct}}', '{{fin.nim.9|pct}}', '{{fin.nim.10|pct}}', '{{fin.nim.11|pct}}', '3.3', '{{F.nim.0|pct}}', '{{F.nim.1|pct}}', '{{F.nim.2|pct}}'],
      ['CASA ratio (domestic, %)', AK[1].casa, AK[2].casa, AK[3].casa, AK[4].casa, Q1.casa, '–', '–', '–'],
    ], source: 'Company presentations (NIM on interest-earning assets); Screener.in (standalone); GAM estimates. Our yield includes interest on ~₹4 lakh cr of investments, so it reads above the bank\'s yield on advances (8.00% in Q1FY27). Q1FY27 annualised on the Mar/Jun average.' } },
    { p: 'Three things cut the margin. The repo-rate cuts of 2025-26 (100bp in all) repriced the 53% of loans linked to the repo rate at once; yield on advances fell from 8.47% (Jun-25) to 8.00% (Jun-26). Deposits repriced more slowly: cost of deposits fell only from 5.74% to 5.27%. And CASA slipped from 35.9% (Mar-22) to 29.7%, so more of the funding is term and bulk deposits. Management says the rate-cut effect has now fully played out, new loans are priced above the book average, maturing bulk deposits roll over ~30bp cheaper each month, and FCNR/ECB funding at ~6.5% comes with CRR/SLR relief (Q1FY27 call; PL Capital). It guides NIM of 2.50-2.60% for FY27.' },
    { callout: `**So what:** we assume the margin holds, not that it widens: NII ÷ average advances {{F.nim.0|pct}} in FY27E (Q1 ~3.3%), drifting to {{F.nim.2|pct}} by FY29E as the CD ratio rises and investments shrink relative to loans. Each 10bp on NII ÷ advances is ~₹${n0(F.avgAum[1] * 0.001)} cr of FY28E pre-tax profit, ~${n1(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100)}% of FY28E profit.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: the best in two decades; the residual risk is in agriculture and MSME',
  blocks: [
    { exhibit: { type: 'table', title: 'Asset quality, by quarter', head: ['', ...Qs], rows: [
      ['Gross NPA (%)', ...Qs.map(q => kq(q).gnpa ?? '–')],
      ['Net NPA (%)', ...Qs.map(q => kq(q).nnpa ?? '–')],
      ['Provision coverage incl. write-offs (%)', ...Qs.map(q => kq(q).pcr ?? '–')],
      ['Credit cost, annualised (company, %)', ...Qs.map(q => kq(q).creditCost ?? '–')],
      ['Fresh slippages (₹ cr)', '2,129', '–', '–', '2,771', '1,781'],
      ['Write-offs (₹ cr)', '3,115', '–', '–', '3,771', '3,036'],
    ], source: 'Q1FY27 presentation p19, p27-28; Q4FY26 presentation p19, p27-28. Provision coverage includes technical write-offs (the bank\'s headline PCR).' } },
    { exhibit: { type: 'table', title: 'Gross NPA by sector (₹ crore)', head: SG.gnpaBySector.head, rows: SG.gnpaBySector.rows.map(r => r.map((v, i) => (i === 0 ? v : i === 4 ? `${v}%` : n0(v)))), source: 'Q1FY27 presentation p29' } },
    { p: `Gross NPA of ₹${n0(Q1.gnpaCr)} cr (1.57%) is concentrated in agriculture (₹5,695 cr, 2.1% of the book) and MSME (₹7,079 cr, 4.2%); retail is 0.36% and corporate 1.2%. Net NPA is ₹${n0(Q1.nnpaCr)} cr, ~4% of net worth. Special-mention accounts (₹5 cr and above, 1-90 days overdue) were 0.58% of advances at Jun-26 against 0.46% at Mar-26; management said the rise was a few large government-guaranteed consortium loans paid a day late, since regularised. Accounts at the NCLT (₹29,096 cr) are 99% provided. Our credit cost of {{F.creditCost.0|pct}} of average advances in FY27E (company basis 0.49% in Q1, guidance 0.75%) rises to {{F.creditCost.2|pct}} with ECL.` },
    { callout: '**So what:** we see little downside left in reported asset quality, which is also why we see little upside left in credit cost. Two things to watch: write-offs have been large (₹3,036 cr in Q1FY27 alone), so recoveries from written-off loans (₹6,537 cr of FY26 income) should fade as the pool is worked down; and the agri and MSME books, where most remaining NPAs sit, are the ones the bank is growing.' },
  ],
};

module.exports = { franchise, spread, quality };
