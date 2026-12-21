// REC Ltd report, part 3b: spread and NIM; asset quality (Stage 2 and 3, coverage, stressed-asset resolution).
const X = require('./RECLTD.ctx');
const { C, SG, F, AS, n0, n1, n2, pc, Q1, F26, GD } = X;
const AK = C.annualKpis, k25 = AK.find(k => k.fy === 'FY25'), k26 = AK.find(k => k.fy === 'FY26'), ST = SG.staging, QR = SG.quarterlyRatios;

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread down from 2.94% to 2.53% in five quarters: loan yields reset faster than bond costs',
  blocks: [
    { p: `REC's margin is thin because its risk is low. On the company's figures the yield on loans fell from ${k25.yieldCo}% (FY25) to ${k26.yieldCo}% (FY26) and ${Q1.yieldCo}% (Q1FY27), while the cost of funds went from ${k25.cofCo}% to ${k26.cofCo}% and then ${Q1.cofCo}%. The spread, the difference, fell from ${k25.spreadCo}% to ${k26.spreadCo}% and ${Q1.spreadCo}%; NIM from ${k25.nimCo}% to ${k26.nimCo}% and ${Q1.nimCo}%. NIM is above the spread because ~14% of the book is funded by REC's own equity, which costs no interest. Three things squeezed the spread: the 2025 repo cuts (REC's floating-rate and reset loans repriced within months while its fixed-rate bonds did not), competition from banks for state borrowers, and the growing share of renewable loans, which carry lower yields than discom loans.` },
    { pair: [
      { type: 'line', title: 'Calculated yield, cost of funds and spread, by quarter', unit: '% (Motilal Oswal calculation)', x: QR.periods, series: [{ name: 'Yield', values: QR.yield, fmt: 'n2' }, { name: 'Cost of funds', values: QR.cof, fmt: 'n2' }, { name: 'Spread', values: QR.spread, fmt: 'n2' }], labels: 'ends', min: 0, max: 11, source: 'Motilal Oswal (25-Jul-2026), company data' },
      { type: 'line', title: 'Our NIM and spread: ~30bp lower by FY29E', unit: '% of average loan book / borrowings (consolidated)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'n2' }, { name: 'Spread', ref: 'fin.spread', fmt: 'n2' }], labels: 'all', min: 2, max: 4.5, source: 'Screener.in (consolidated), company loan book; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Margin build: company basis vs ours', head: ['', 'FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Yield, company (%)', k25.yieldCo, k26.yieldCo, Q1.yieldCo, '', '', ''],
      ['Cost of funds, company (%)', k25.cofCo, k26.cofCo, Q1.cofCo, '', '', ''],
      ['NIM, company (%)', k25.nimCo, k26.nimCo, Q1.nimCo, '', '', ''],
      ['Yield on average loan book, ours (%)', '{{fin.yieldOnAum.10|n2}}', '{{fin.yieldOnAum.11|n2}}', '~9.7', '{{F.yieldOnAum.0|n2}}', '{{F.yieldOnAum.1|n2}}', '{{F.yieldOnAum.2|n2}}'],
      ['Cost of average borrowings, ours (%)', '{{fin.costOfFunds.10|n2}}', '{{fin.costOfFunds.11|n2}}', '~6.8', '{{F.costOfFunds.0|n2}}', '{{F.costOfFunds.1|n2}}', '{{F.costOfFunds.2|n2}}'],
      { hl: true, cells: ['NIM on average loan book, ours (%)', '{{fin.nim.10|n2}}', '{{fin.nim.11|n2}}', '~3.7', '{{F.nim.0|n2}}', '{{F.nim.1|n2}}', '{{F.nim.2|n2}}'] },
    ], source: 'Q4FY26 and Q1FY27 presentations (company basis); Screener.in consolidated interest lines on the company loan book (ours); GAM estimates' } },
    { p: `**Guidance vs delivery.** In Oct-2025 the CMD said REC could hold "NIM between 3.5% to 3.75% and a spread between 2.75% to 3.5%" even as renewables rise to a quarter of a ₹10 lakh cr book, because net worth would grow to ~₹1.4 lakh cr. Two quarters later the company's own NIM was 3.43% and then 3.34%. Some relief is coming: Q1FY27 funding cost fell ~20bp QoQ (calculated) as bank loans repriced after the FY26 repayment of ₹39,699 cr of FCNR loans, and new institutional bonds cost ~6.8%. But by 30-Sep-2026 the 10-year government bond was back at ~6.8%, oil at $85-94 and the rupee at ~95-96, so the cheap-money phase looked over.` },
    { callout: `**Our forecast:** yield ${F.yieldOnAum.map(v => n2(v)).join(' / ')}% and cost of funds ${F.costOfFunds.map(v => n2(v)).join(' / ')}% (our basis), so the spread narrows from {{fin.spread.11|n2}}% (FY26) to {{F.spread.2|n2}}% (FY29E) and NIM from {{fin.nim.11|n2}}% to {{F.nim.2|n2}}%. Each 10bp of NIM is ~₹${n0(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100))} cr, ~${n1(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100)}% of FY28E profit. This is the single biggest swing factor in our numbers.` },
  ],
};

const RES = F26.resolved, WO = F26.writtenOff;
const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'The private-power clean-up is finished: Stage 3 ₹1,383 cr (0.23%), Stage 2 ₹12,352 cr, mostly state loans',
  blocks: [
    { p: `REC's bad loans came almost entirely from private thermal plants financed in 2009-2014. Gross Stage 3 was 7.24% of loans in Mar-2019 and has fallen every year since: 4.84% (FY21), 3.42% (FY23), 1.35% (FY25), 0.24% (FY26), 0.23% (Jun-2026). In FY26 Stage 3 fell 82%, from ₹7,653 cr to ₹1,385 cr. Four accounts worth ₹4,842 cr were resolved (table) and five long-provided loans worth ₹1,398 cr were written off; REC recovered ₹${n0(F26.stage3Recovered)} cr from Stage 3 in FY26 (₹${n0(F26.stage3RecoveredFy25)} cr in FY25). What is left: two projects of ₹1,380 cr in NCLT, 51% provided (Hiranmaye Energy, whose case was before the Supreme Court in Oct-2025, is likely one; the deck does not name them), and one ₹3 cr loan outside NCLT.` },
    { pair: [
      { type: 'table', title: 'Stressed assets resolved in FY26', head: ['Project', '₹ crore', 'Route'], rows: [...RES.map(r => [r.name, n0(r.amount), r.route]), { hl: true, cells: ['**Total**', `**${n0(RES.reduce((s, r) => s + r.amount, 0))}**`, ''] }], source: 'Annual Report FY26, Board\'s report' },
      { type: 'table', title: 'Technical write-offs in FY26 (fully provided)', head: ['Borrower', '₹ crore'], rows: [...WO.map(r => [r.name, n0(r.amount)]), { hl: true, cells: ['**Total**', `**${n0(WO.reduce((s, r) => s + r.amount, 0))}**`] }], source: 'Annual Report FY26, Board\'s report' },
    ] },
    { exhibit: { type: 'table', title: 'Staging and expected-credit-loss cover (₹ crore)', head: ['', 'Mar-26', 'Jun-26', 'ECL Mar-26', 'ECL Jun-26', 'Cover Jun-26'], rows: [
      ['Stage 1 (performing)', n0(ST.stage1[0]), n0(ST.stage1[1]), n0(ST.ecl1[0]), n0(ST.ecl1[1]), `${n2(ST.ecl1[1] / ST.stage1[1] * 100)}%`],
      ['Stage 2 (overdue 31-90 days, restructured or unrated)', n0(ST.stage2[0]), n0(ST.stage2[1]), n0(ST.ecl2[0]), n0(ST.ecl2[1]), `${n2(ST.ecl2[1] / ST.stage2[1] * 100)}%`],
      ['Stage 3 (credit-impaired)', n0(ST.stage3[0]), n0(ST.stage3[1]), n0(ST.ecl3[0]), n0(ST.ecl3[1]), `${n1(ST.ecl3[1] / ST.stage3[1] * 100)}%`],
      { hl: true, cells: ['**Total**', n0(ST.stage1[0] + ST.stage2[0] + ST.stage3[0]), n0(Q1.loanBook), n0(ST.ecl1[0] + ST.ecl2[0] + ST.ecl3[0]), n0(ST.ecl1[1] + ST.ecl2[1] + ST.ecl3[1]), `${n2(Q1.eclTotalPct)}%`] },
    ], source: 'Q4FY26 and Q1FY27 presentations' } },
    { p: `**Stage 2 is a state-sector story.** Of Jun-2026's ₹12,352 cr, ₹${n0(Q1.stage2State)} cr is owed by state entities that pay late (a state utility 31+ days behind lands here even when it pays in full later) and ₹${n0(Q1.stage2Private)} cr by private borrowers. Management named Teesta Urja and TRN Energy (restructured, so Stage 2 by rule) and O2 Power (unrated) as the private cases (Oct-2025). Stage 2 was much larger a year earlier: ~₹33,000 cr in mid-2025, ₹16,000 cr after Kaleshwaram prepaid in Q2FY26, and down ~75% YoY at Mar-2026. The ₹${n0(Q1.writeBack)} cr write-back in Q1FY27 came from lower standard-asset cover (0.85% from 1.06%) as these loans were repaid or upgraded.` },
    { callout: `**Our forecast:** credit cost ${F.creditCost.map(v => n2(v)).join(' / ')}% of the average book (FY27-29E). FY27E includes Q1's ₹962 cr write-back and ~12bp for the rest of the year; after that 20bp, for the RBI's project-finance rules (1% standard provision during construction for new loans since 1-Oct-2025) on a growing under-construction renewable and infrastructure book. We assume no further write-backs. The tail risk is not the old private book (almost gone) but a state that stops paying: none has since the LPS rules, and the centre has every reason to prevent it.` },
  ],
};

module.exports = { spread, quality };
