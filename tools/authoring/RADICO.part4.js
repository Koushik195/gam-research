// Radico Khaitan report, part 4: moat, Q1FY27 & momentum, earnings quality, ownership, governance.
const X = require('./RADICO.ctx');
const { C, D, F, A, n0, n1, pc, Q1S, Q1C, FY26, ix, b } = X;
const ch = (a, c) => pc((c / a - 1) * 100), G = C.governance, SCORE = ['', 'Weak', 'Below average', 'Average', 'Strong', 'Very strong'];
const promoterPay = G.pay.lalitKhaitan + G.pay.abhishekKhaitan;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a proven brand-builder with integrated, grain-based supply and the leading vodka franchise; no pricing power and a fraction of the leader\'s scale',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard (1 = weak, 5 = very strong)', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat.map(m => [m.k, `${m.score} (${SCORE[m.score]})`, m.v]), source: 'GAM Research from company presentations, calls and AR FY26' } },
    { callout: '**Verdict: a narrow moat, built on execution rather than structure.** Radico\'s edge is a two-decade record of creating brands (no acquisitions), a 60% vodka share and premium-grade grain spirit from its own plants: that is why it has outgrown the P&A market for a decade on lower A&SP than the leaders. But states set prices, advertising is banned, the leader is three times its P&A size, and flavoured vodka is easy to copy. We would pay a premium for this franchise, not an unlimited one.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: record quarter (P&A volume +36%, gross margin 49.1%, EBITDA +51% at a 20.7% margin); guidance raised to P&A volume above 25% and a ~20% margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone, ₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Volume incl. royalty brands (mn cases)', n1(Q1S.totalVolLy), n1(Q1S.totalVol), ch(Q1S.totalVolLy, Q1S.totalVol)],
      ['  P&A / Regular / Royalty', `${Q1S.paVolLy} / ${Q1S.regVolLy} / ${Q1S.royVolLy}`, `${Q1S.paVol} / ${Q1S.regVol} / ${Q1S.royVol}`, `${ch(Q1S.paVolLy, Q1S.paVol)} / ${ch(Q1S.regVolLy, Q1S.regVol)} / ${ch(Q1S.royVolLy, Q1S.royVol)}`],
      ['IMFL revenue', n1(Q1S.imflLy), n1(Q1S.imfl), ch(Q1S.imflLy, Q1S.imfl)],
      ['  P&A / Regular', `${n1(Q1S.paRevLy)} / ${n1(Q1S.regRevLy)}`, `${n1(Q1S.paRev)} / ${n1(Q1S.regRev)}`, `${ch(Q1S.paRevLy, Q1S.paRev)} / ${ch(Q1S.regRevLy, Q1S.regRev)}`],
      ['Non-IMFL revenue', n1(Q1S.nonImflLy), n1(Q1S.nonImfl), ch(Q1S.nonImflLy, Q1S.nonImfl)],
      ['Net revenue', n1(Q1S.nsvLy), n1(Q1S.nsv), ch(Q1S.nsvLy, Q1S.nsv)],
      ['Gross margin', `${Q1S.grossMarginLy.toFixed(1)}%`, `${Q1S.grossMargin.toFixed(1)}%`, '+610bp (raw materials 75bp, price 75bp, mix; −₹30 cr packaging)'],
      ['A&SP (% of IMFL revenue)', `${Q1S.apPctLy}%`, `${Q1S.apPct}%`, 'Launches, IPL (8PM Premium Black with Sunrisers Hyderabad)'],
      { hl: true, cells: ['**EBITDA (margin)**', `**${n1(Q1S.ebitdaLy)} (${Q1S.ebitdaMarginLy}%)**`, `**${n1(Q1S.ebitda)} (${Q1S.ebitdaMargin}%)**`, `**${ch(Q1S.ebitdaLy, Q1S.ebitda)}**`] },
      ['Finance cost / depreciation', '15.9 / 36.3', `${Q1S.interest} / ${Q1S.dep}`, 'Debt repaid / Sitapur in full'],
      ['Profit before tax', n1(Q1S.pbtLy), n1(Q1S.pbt), `${ch(Q1S.pbtLy, Q1S.pbt)} (Q1FY26 after a ₹7.0 cr exceptional charge)`],
      ['Net profit (standalone / consolidated)', `${n1(Q1S.patLy)} / 131`, `${n1(Q1S.pat)} / ${Q1C.pat}`, `Consolidated adds the JV share (₹${Q1C.jvShare} cr) less the ₹3.6 cr RNV dividend`],
    ], source: 'Q1FY27 earnings presentation (28-Jul-2026); Screener.in (consolidated); ICICI Securities (JV share)' } },
    { exhibit: { type: 'table', title: 'What management said (to 30-Sep-2026)', head: ['Statement', 'When'], wide: [0], rows: [
      ...C.guidance.items.map(g => [`${g.k}: ${g.v}`.replace(/Rs ?(?=[0-9])/g, '₹'), /raised|Q1|on target|23%|7-8%/.test(g.v) ? 'Q1FY27 call (29-Jul-2026)' : 'Q4FY26 call (7-May-2026); Q1FY27 call']),
      ['"Radico never believes in loading the trade" (on the 43% Magic Moments growth: "absolutely the tertiary sales")', 'Q1FY27 call (MD)'],
    ], source: 'Q4FY26 and Q1FY27 call transcripts; earnings presentations' } },
    { callout: '**Why it matters:** Q1 beat expectations (Motilal Oswal, for one, expected 4.6 mn P&A cases and an 18.6% margin) and management raised both guidance numbers within three months of setting them. The remaining nine months need only ~23% P&A growth to hit 26% for the year. The risks are the comparison base (P&A grew 22-41% a quarter in FY26) and costs: the West Asia packaging hit continues and A&SP rises with launches. The stock rose from ₹4,265 on results day to a ₹4,655 weekly close in mid-August and ended September at ₹4,366.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean profit with small one-offs and a growing JV share; cash conversion is decent, but acceptances flatter the working capital and the "debt-free" claim',
  blocks: [
    { exhibit: { type: 'table', title: 'What is in reported profit (₹ crore, consolidated)', head: ['Item', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'Treatment'], wide: [5], rows: [
      ['Exceptional items (pre-tax)', '0.1', '0.0', '−16.6', '0', 'FY26: Rampur municipal tax (FY19-25) and new labour code; immaterial (1.7% of profit after tax)'],
      ['Share of JV profit (RNV, D\'YAVOL)', 'n.d.', '0.5', '5.5', '7.2', 'Recurring; RNV makes Maharashtra Made Liquor; in other income; forecast ₹18-20 cr'],
      ['Sitapur government grant (other income)', '–', '–', '3.9', 'n.d.', 'Recurring for the asset life (~₹4 cr a year)'],
      ['Gain on asset sales, write-backs, tax-refund interest', '–', '–', '3.4', 'n.d.', 'Not forecast'],
      ['Expected-credit-loss provision (other expenses)', '–', '1.4', '14.2', 'n.d.', 'Ten-fold jump on receivables; a watch-point'],
      ['Foreign-exchange gain (other expenses)', '–', '4.8', '17.6', 'n.d.', 'Rupee fall helps exports; inside EBITDA'],
    ], source: 'AR FY26 notes 31, 38, 39; Screener.in; ICICI Securities (Q1FY27 JV share)' } },
    { pair: [
      { type: 'column', title: 'Cash from operations vs EBITDA: 73% conversion in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'EBITDA', ref: 'A.ebitda', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'none', source: 'Screener.in' },
      { type: 'column', title: 'Receivables and inventory: up ~60% in three years', unit: '₹ crore at March (Screener)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Receivables', values: [824, 978, 1182, 1190], fmt: 'num' }, { name: 'Inventory', values: [720, 789, 1105, 1189], fmt: 'num' }], labels: 'all', source: 'Screener.in balance-sheet schedule' },
    ] },
    { callout: `**Accounting flag: GREEN, with two watch-points.** The audit is clean (Walker Chandiok & Co, reappointed for a second term at the 2026 AGM), one-offs are small and the profit is cash-backed (CFO ₹${n0(A.cfo[b])} cr against EBITDA ₹${n0(A.ebitda[b])} cr in FY26; FY24-25 conversion was weaker at 33-54% as working capital grew with Andhra). Watch (1) ₹300 cr of acceptances, interest-bearing supplier credit reclassified out of other liabilities in FY26, which the company keeps outside "net debt"; and (2) the expected-credit-loss provision (₹14.2 cr vs ₹1.4 cr) as state receivables grow.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `**The Khaitan family** (Dr Lalit Khaitan, chairman, his son Abhishek Khaitan, MD, and group entities) holds 40.2%, unchanged for years; we found no pledge in our sources. Indian institutions own 28.1% (Jun-2026; 26.8% at Mar-25) and foreign institutions 18.2% (17.0%); retail and others hold 13.5%, down from 16.0%, across 147,000 shareholders. Mukul Agrawal, a well-known individual investor who held 1.05% from Dec-2020, fell below the 1% disclosure level in the Jun-2026 quarter. We do not have named institutional holders for Jun-2026.` },
  ...base.blocks,
  { callout: '**What it means:** a 40% family holding is enough for control without crowding out institutions; the free float (~60%, ~₹35,000 cr at the 30-Sep price) is liquid and increasingly owned by Indian funds. The risk for minorities is how the family uses its control (pay, related parties, capital allocation), not exit.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: `Management & governance: a capable founder-family team with a clean operating record, but family pay of ~₹${n1(promoterPay)} cr (~5% of profit), a third generation on the payroll and land-holding subsidiaries`,
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Grade', 'Evidence'], wide: [2], rows: [
      ['Management', 'GREEN', 'Abhishek Khaitan (MD) built the brand portfolio since 1996; CFO Dilip Banthiya; guidance met or beaten in FY26-Q1FY27'],
      ['Board', 'AMBER', 'Executive chairman (Dr Lalit Khaitan); 4 of 7 directors independent; father and son both managing directors'],
      ['Pay', 'AMBER', `Lalit Khaitan ₹${G.pay.lalitKhaitan} cr and Abhishek Khaitan ₹${G.pay.abhishekKhaitan} cr in FY26 (₹${n1(promoterPay)} cr, ~${n1(promoterPay / FY26.patConsol * 100)}% of profit); Shivraj Khaitan (Abhishek's son) ₹${G.pay.shivrajKhaitan} cr as "Chief Executive Trainee"`],
      ['Related parties', 'AMBER', `Small and disclosed: rent to promoter company Sapphire Intrex ₹${G.rpt.sapphireIntrexRent} cr; purchases from the RNV JV ₹${n1(G.rpt.rnvPurchases)} cr; capital advance of ₹${n1(G.rpt.capitalAdvanceToRadicoSpiritzs)} cr to a subsidiary holding seven land companies (no turnover; merger pending)`],
      ['Capital allocation', 'AMBER', 'Debt repaid and a 20% payout policy; D\'YAVOL (₹38.9 cr for 47.5%) is a new, unlisted luxury venture'],
      ['Disclosure', 'GREEN', 'Volume and revenue split by segment every quarter; transcripts and recordings published'],
      ['Audit and legal', 'GREEN', 'Clean audit; contingent liabilities ₹160 cr (VAT/GST on ENA, excise), modest'],
    ], source: 'AR FY26 (note 49, AOC-2, directors\' report, AGM notice); call transcripts' } },
    { callout: '**Bottom line:** the operating record is excellent and the books are clean; the governance discount, if any, comes from family pay and family employment, and from small, unexplained diversions of capital (land companies, an unlisted luxury start-up). None is large against a ₹58,000 cr company, but together they argue against paying a premium for governance.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
