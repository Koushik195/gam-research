// Bandhan Bank report, part 3: franchise and loan mix, spread and NIM, asset quality and credit cost.
const X = require('./BANDHANBNK.ctx');
const { C, SG, F, n0, n1, Q1 } = X;
const AK = C.annualKpis, QK = C.quarterlyKpis, kq = q => QK.find(r => r.q === q) || {};
const qRows = SG.quarterly, lab = r => r.q;

const franchise = {
  id: 'franchise', nav: 'Franchise & loan mix', kicker: 'Franchise', title: 'Loan mix: micro-loans from 41% to 34% of the book in 15 months, by design',
  blocks: [
    { p: 'Since Mar-2025 the bank has grown everything except micro-loans. Wholesale banking (loans to mid-size companies, NBFCs and SMEs) is the fastest-growing book and now as large as EEB; housing is steady at ~22%; retail (gold, vehicle, personal, cards, overdrafts against deposits) has grown from a small base. Management\'s plan is for EEB to settle at about 33-34% of the book and grow 5-10% in FY27 while the rest grows 20%+ (Q1FY27 call).' },
    { exhibit: { type: 'stacked', title: 'Gross advances by business (₹ \'000 crore)', unit: '₹ \'000 crore', x: qRows.map(lab), series: ['eeb', 'housing', 'retail', 'wbg'].map(k => ({ name: SG.lines.find(l => l.key === k).name.replace(/ \(.*\)$/, ''), values: qRows.map(r => Math.round(r[k] / 100) / 10), fmt: 'num' })), source: 'Q4FY26 presentation p9; Q1FY27 presentation p9 (Q2FY26 not shown)' } },
    { callout: `**So what:** the mix shift is the right call for risk, but it is a different bank. Wholesale lending to companies and NBFCs is the most competitive and lowest-margin part of Indian banking, where Bandhan has no obvious edge over HDFC Bank, ICICI Bank or Axis. The secured share rose from 50.5% (Mar-25) to 56.8% (Jun-26); every point of mix shift costs yield, which is why NIM fell from 7.1% (FY25) to 6.2% (Q1FY27).` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Margins: NIM down ~1 point in two years, and management no longer expects it to rise',
  blocks: [
    { exhibit: { type: 'table', title: 'Margin drivers', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['NIM (company, %)', AK[1].nim, AK[2].nim, AK[3].nim, AK[4].nim, kq('Q1FY27').nim, '–', '–', '–'],
      ['Interest earned ÷ avg advances (our basis, %)', '{{fin.yieldOnAum.8|pct}}', '{{fin.yieldOnAum.9|pct}}', '{{fin.yieldOnAum.10|pct}}', '{{fin.yieldOnAum.11|pct}}', '14.9', '{{F.yieldOnAum.0|pct}}', '{{F.yieldOnAum.1|pct}}', '{{F.yieldOnAum.2|pct}}'],
      ['Interest expended ÷ avg deposits + borrowings (%)', '{{fin.costOfFunds.8|pct}}', '{{fin.costOfFunds.9|pct}}', '{{fin.costOfFunds.10|pct}}', '{{fin.costOfFunds.11|pct}}', '6.0', '{{F.costOfFunds.0|pct}}', '{{F.costOfFunds.1|pct}}', '{{F.costOfFunds.2|pct}}'],
      ['NII ÷ avg advances (our basis, %)', '{{fin.nim.8|pct}}', '{{fin.nim.9|pct}}', '{{fin.nim.10|pct}}', '{{fin.nim.11|pct}}', '7.7', '{{F.nim.0|pct}}', '{{F.nim.1|pct}}', '{{F.nim.2|pct}}'],
      ['CASA ratio (%)', AK[1].casa, AK[2].casa, AK[3].casa, AK[4].casa, Q1.casa, '–', '–', '–'],
    ], source: 'Company presentations (NIM on interest-earning assets; FY23 NIM is Q4FY23); Screener.in; GAM estimates. Our yield includes interest on ~₹38,000 cr of investments, so it reads above the bank\'s loan yield (12.2% in Q1FY27). Q1FY27 annualised.' } },
    { p: `Three things pushed NIM down: the shrinking micro-loan share, the fall in CASA (cheaper current and savings deposits) from 39.3% to 29.4% as the bank paid up for term deposits to fund growth, and interest reversals on bad micro-loans. On the Q1FY27 call management said NIM held at 6.2% but the improvement it had planned will not come this year because deposit costs are not falling as fast as expected. We hold NII ÷ advances at ~{{F.nim.0|pct}} in FY27E and let it drift down ~5-10bp a year as the mix shifts further.` },
    { callout: '**So what:** the bank\'s margin edge came from micro-loans. As they shrink, Bandhan\'s margin converges toward that of a mid-size bank with a weaker deposit franchise. That is the main reason we think ROE settles in the low teens, not the 20%+ of FY17-FY20.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: much better than a year ago, but still the swing factor',
  blocks: [
    { exhibit: { type: 'table', title: 'Asset quality, by quarter', head: ['', 'Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Gross NPA (%)', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => kq(q).gnpa ?? '–')],
      ['Net NPA (%)', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => kq(q).nnpa ?? '–')],
      ['Credit cost, annualised (company, %)', ...['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'].map(q => kq(q).creditCost ?? '–')],
      ['Fresh slippages (₹ cr)', '1,550', '1,590', '1,310', '1,030', '1,080'],
      ['NPA sold to ARC (₹ cr)', '–', '–', '2,600', '–', '170'],
      ['Technical write-offs (₹ cr)', '1,050', '870', '10', '450', '600'],
    ], source: 'Q1FY27 presentation p21 (NPA movement); Q4FY26 presentation p21' } },
    { exhibit: { type: 'table', title: 'EEB (micro-loan) stress pool (₹ crore)', head: SG.eebStress.head, rows: SG.eebStress.rows.map(r => r.map((v, i) => (i ? n0(v) : v))), source: 'Q1FY27 presentation p24. SMA = special mention accounts (SMA1: 31-60 days overdue; SMA2: 61-90 days)' } },
    { p: `Provision coverage on NPAs is 71.1% (74.3% including security receipts; 85.9% including technical write-offs). Net NPA is ₹${n0(Q1.nnpaCr)} cr, ~5% of net worth. Our credit cost assumption of {{F.creditCost.0|pct}} of average advances for FY27E (the bank's basis: 1.8% in Q1) falls to {{F.creditCost.2|pct}} by FY29E; each 10bp is ~₹${n0(F.avgAum[1] * 0.001)} cr of FY28E provisions, ~${n1(F.avgAum[1] * 0.001 * 0.747 / F.pat[1] * 100)}% of FY28E profit.` },
    { callout: '**So what:** the micro-loan clean-up is real (slippages down a third, stress pool down a third), but much of the GNPA fall came from an ARC sale and write-offs, and the book is still concentrated in the eastern states hit by every recent shock. We would not underwrite credit cost below ~1.5% for this mix.' },
  ],
};

module.exports = { franchise, spread, quality };
