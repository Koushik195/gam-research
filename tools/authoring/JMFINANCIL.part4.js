// JM Financial report, part 4: capital allocation, ROA → ROE tree, moat scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./JMFINANCIL.ctx');
const { C, SG, SP, F, V, n0, n1, n2, pc } = X;
const cap = SG.capital, seg = ['cacm', 'pm', 'wm', 'am', 'hl', 'tr'];
const NM = { cacm: 'CACM (investment bank)', pm: 'Private Markets', wm: 'Wealth Management', am: 'Asset Management', hl: 'Affordable Home Loans', tr: 'Treasury & others' };
const fy26 = SG.annual[2], avgCap = k => (cap[0][k] + cap[1][k]) / 2;
const segRoe = k => fy26[k + 'Pat'] != null ? `${n0(fy26[k + 'Pat'] / avgCap(k) * 100)}%` : 'n.a.';
const QK = C.quarterlyKpis, yoy = (a, b) => (a > 0 && b > 0 ? pc((b / a - 1) * 100) : 'n.m.');

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital', title: 'Capital allocation: 61% of the equity still sits in the lowest-return business',
  blocks: [
    { exhibit: { type: 'table', title: 'Where the ₹11,200 cr of capital sits, and what it earned in FY26', head: ['Segment', 'Mar-25', 'Mar-26', 'Jun-26', 'Share (Jun-26)', 'FY26 PAT', 'FY26 ROE'], rows: [
      ...seg.map(k => [NM[k], n0(cap[0][k]), n0(cap[1][k]), n0(cap[2][k]), `${n0(cap[2][k] / cap[2].total * 100)}%`, fy26[k + 'Pat'] != null ? n0(fy26[k + 'Pat']) : 'n.a.', segRoe(k)]),
      { hl: true, cells: ['**Group (incl. minorities)**', n0(cap[0].total), n0(cap[1].total), n0(cap[2].total), '100%', n0(C.fy26.opPat), `${n1(C.fy26.roe)}% (reported)`] },
    ], source: 'Q4FY26 press release p.3; Q1FY27 deck p.10-22. Segment ROE = FY26 operating PAT after NCI ÷ average of Mar-25 and Mar-26 capital (GAM); Private Markets includes ₹258 cr of write-backs. Asset Management FY25 PAT not split out' } },
    { pair: [
      { type: 'column', title: 'Capital by segment: little has moved in 15 months', unit: 'Segment capital incl. minorities (₹ crore)', x: cap.map(c => c.at), series: seg.map(k => ({ name: NM[k], values: cap.map(c => c[k]), fmt: 'num' })), stacked: true, source: 'Q4FY26 press release; Q1FY27 deck p.10' },
      { type: 'column', title: 'Dividend per share up 20% in FY26', unit: 'DPS (₹); FY27-29E GAM at a 40% payout', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'DPS', values: [C.annualKpis[1].dps, C.annualKpis[2].dps, ...F.dps], fmt: 'num' }], labels: 'all', source: 'AR FY26; GAM estimates' },
    ] },
    { p: `**What management did with the money.** Since 2024 the group has (1) shrunk the wholesale loan book from ₹10,215 cr to ₹4,045 cr of standard loans; (2) spent ~₹426 cr net (Jul-2024 restructuring) plus ₹88.97 cr (Jul-2025, Moraine's last 2.98%) to own 100% of JM Financial Credit Solutions, which lifts JM's share of the wholesale profits; (3) put capital into wealth (RM hiring) and home loans; (4) paid out more: ₹3.25 a share for FY26 and ~₹5.95 a share paid or proposed over four quarters (~₹570 cr, CFO on the Q4 call). No new shares have been issued except ESOPs (last raise: QIP, June 2020), so the share count barely moved (95.58 cr to 95.65 cr).` },
    { callout: `**Our view:** the direction is right but the pace is slow. Private Markets capital went *up* (₹6,171 cr to ₹6,814 cr) even as its loans fell, because ARC investments and fund commitments replaced them. Management says it "cannot pay more dividend or give capital back because of restrictions" on NBFC payout ratios (Q1 call). Until capital actually moves from Private Markets to the fee businesses, group ROE stays near 10-11%: our FY27-29E is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}.` },
  ],
};

const roaTree = {
  id: 'roa-tree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'From loan yield to ROE: fees carry the group, leverage is low',
  blocks: [
    { exhibit: { type: 'table', title: 'ROA → ROE tree (% of average loan AUM unless stated; group consolidated)', head: ['', 'FY27E', 'FY28E', 'FY29E', 'What it means'], wide: [4], rows: [
      ['Yield on AUM', '{{F.yieldOnAum.0|pct}}', '{{F.yieldOnAum.1|pct}}', '{{F.yieldOnAum.2|pct}}', 'Interest income incl. ARC and treasury income, on the loan book'],
      ['Cost of funds (on borrowings)', '{{F.costOfFunds.0|pct}}', '{{F.costOfFunds.1|pct}}', '{{F.costOfFunds.2|pct}}', 'Borrowings are ~1x equity (Jun-26: ₹10,882 cr vs ₹10,899 cr)'],
      ['Net interest margin', '{{F.nim.0|pct}}', '{{F.nim.1|pct}}', '{{F.nim.2|pct}}', 'Falls as high-yield wholesale loans give way to home loans and MTF'],
      ['Fee income', '{{F.feePct.0|pct}}', '{{F.feePct.1|pct}}', '{{F.feePct.2|pct}}', 'Banking, broking, wealth and AMC fees: more than the whole interest margin'],
      ['Operating costs', '{{F.opexPct.0|pct}}', '{{F.opexPct.1|pct}}', '{{F.opexPct.2|pct}}', 'Mostly people in the fee businesses'],
      ['Credit cost', '{{F.creditCost.0|pct}}', '{{F.creditCost.1|pct}}', '{{F.creditCost.2|pct}}', 'FY26 was a net write-back (₹237 cr); we assume a normal charge'],
      ['ROA (attributable profit ÷ average AUM)', '{{F.roaAum.0|pct}}', '{{F.roaAum.1|pct}}', '{{F.roaAum.2|pct}}', 'High for a lender because fees need little balance sheet'],
      ['ROA on total assets', '{{F.roa.0|pct}}', '{{F.roa.1|pct}}', '{{F.roa.2|pct}}', ''],
      ['Assets ÷ equity (x)', '{{F.assetsToEquity.0|n2}}', '{{F.assetsToEquity.1|n2}}', '{{F.assetsToEquity.2|n2}}', 'Low: 2.5x, against 5-7x for a typical NBFC'],
      { hl: true, cells: ['**ROE**', '**{{F.roe.0|pct}}**', '**{{F.roe.1|pct}}**', '**{{F.roe.2|pct}}**', `**Cost of equity ${n1(V.ke)}%**`] },
    ], source: 'GAM estimates (lender engine; consolidated loans as AUM)' } },
    { p: `The tree explains the stock. JM is not really a lender: fees are larger than the net interest margin, and the balance sheet carries only 2.5x leverage because half of the equity is in investments (security receipts, fund units, treasury) rather than loans. That makes ROA high but ROE ordinary: ~4% ROA × 2.5x = ~10% ROE, below the ${n1(V.ke)}% cost of equity. Each point of ROE needs either ~₹110 cr more profit or ~₹1,000 cr less equity.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real franchise in deals, a challenger everywhere else',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Score (0-5)', 'Evidence'], wide: [2], rows: [
      ['Investment-banking relationships', '4', 'Franchise built since the 1970s; 41 equity capital-market deals worth ~₹95,000 cr closed in FY26; segment ROE 47-77% in FY24-26'],
      ['Distressed-credit know-how (ARC)', '3', 'One of the larger private ARCs; Q1FY27 resolutions over ₹2,000 cr; but FY24 brought an ₹847 cr write-down'],
      ['Wealth franchise', '2', 'Recurring AUM ₹33,394 cr vs ₹2-3 lakh cr at 360 ONE and Nuvama; segment ROE 12% vs peers\' 14-47%'],
      ['Asset management', '1', '₹13,205 cr average MF AUM; SIP book shrinking; loss-making'],
      ['Home loans', '2', 'Clean book (GNPA 0.75%), 151 branches, but sub-scale against Aavas or Aptus'],
      ['Funding and brand', '3', 'Borrowings only ~1x equity, so funding is not a constraint (credit ratings not re-verified for this report); the brand was dented by the 2024 RBI/SEBI actions'],
    ], source: 'Q1FY27 and Q4FY26 decks; AR FY26; listed peer disclosures; GAM Research' } },
    { callout: '**Verdict:** narrow moat in investment banking, none elsewhere. The deal franchise earns very high returns on little capital, but it is cyclical and is only ~8% of group equity. The rest competes with larger, better-capitalised specialists.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: an ARC quarter, not a fee quarter',
  blocks: [
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ...[['Net revenue', 'netRevenue'], ['Pre-provision operating profit', 'ppop'], ['Impairment (− = write-back)', 'impairment'], ['PAT before minorities', 'patPreNci'], ['Minorities', 'nci'], ['**PAT after minorities**', 'pat'], ['EPS (₹, not annualised)', 'eps'], ['Book value per share (₹)', 'bvps']].map(([l, k]) => [l, ...QK.map(q => (k === 'eps' || k === 'bvps' ? n1(q[k]) : n0(q[k]))), yoy(QK[0][k], QK[2][k])]),
    ], source: 'Q1FY27 deck p.8; Q4FY26 deck p.9. Sign of impairment as the company reports it' } },
    { exhibit: { type: 'table', title: 'What management said', head: ['Guidance', 'Who / when'], wide: [0], rows: C.guidance.map(g => [g.what, `${g.who} (${g.published})`]), source: 'Q4FY26 and Q1FY27 calls; Q1FY27 press release' } },
    { p: `**How our forecasts compare.** We take the Private Markets recovery guidance (₹250-300 cr a year) as a floor that Q1 has already largely met, but assume no repeat of FY26's write-backs. We assume CACM recovers in H2 as management expects, but only to its FY26 level. Our FY27E attributable profit of ₹${n0(F.patAttrib[0])} cr is ${n0((1 - F.patAttrib[0] / C.fy26.pat) * 100)}% below FY26's reported ₹${n0(C.fy26.pat)} cr and ${n0((1 - F.patAttrib[0] / C.fy26.opPat) * 100)}% below its operating ₹${n0(C.fy26.opPat)} cr; Q1FY27 alone gave ₹292 cr. The swing factors are the ARC (lumpy, could beat) and the IPO market (could stay shut).` },
  ],
};

const earningsQuality = {
  id: 'earnings-quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: FY26\'s record was helped by write-backs; FY24 by the opposite',
  blocks: [
    { bullets: [
      '**FY26 one-offs.** Impairment was a net write-back of ₹237 cr (provisions released on recoveries), there was ₹112.8 cr of interest on an income-tax refund (AR FY26 p.29), and a ₹21 cr labour-code charge. The company\'s own operating PAT is ₹1,133 cr vs reported ₹1,202 cr; on our reading of the write-backs the underlying figure is closer to ~₹950 cr (reported less the write-back and the tax-refund interest, after tax).',
      '**FY24 exceptional loss.** The ARC booked a ₹846.86 cr fair-value loss and impairment on one large exposure after a change in resolution strategy (₹379 cr borne by minorities). With JM now owning 100% of the credit arm and ~82% of the ARC, a repeat would fall mostly on JM\'s shareholders.',
      '**Fair-value accounting.** Security receipts, fund units and other investments are carried at fair value (Level 3 for much of the ARC book), so profits move with valuation judgements; the auditor lists fair valuation of investments as a key audit matter alongside ECL on loans and investment-banking revenue recognition.',
      '**Segment numbers are management estimates.** FY24 segment figures are restated and unaudited; the segment table and the consolidated P&L do not tie exactly.',
      '**Minorities change the picture each year.** The 2024-25 buy-outs cut minorities\' share of profit (Q1FY27 NCI ₹77 cr, almost all ARC); comparing attributable profit across years needs care.',
      '**Auditor:** KKC & Associates LLP (formerly Khimji Kunverji & Co LLP).',
    ] },
  ],
};

module.exports = { capital, roaTree, moat, guidance, earningsQuality };
