// United Spirits report, part 4: moat, Q1FY27 & momentum, earnings quality, ownership, governance.
const X = require('./UNITDSPR.ctx');
const { C, D, F, A, n0, n1, pc, Q1S, Q1C, FY26, FY25, sq } = X;
const q0 = sq('Q1FY26'), q1 = sq('Q1FY27'), ch = (a, c) => pc((c / a - 1) * 100);
const SCORE = ['', 'Weak', 'Below average', 'Average', 'Strong', 'Very strong'];

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: strong brands and one of the deepest routes to market in Indian spirits, but no pricing power: states hold that',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard (1 = weak, 5 = very strong)', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat.map(m => [m.k, `${m.score} (${SCORE[m.score]})`, m.v]), source: 'GAM Research from company releases, calls and AR FY26' } },
    { callout: '**Verdict: a narrow-to-moderate moat.** USL\'s brands, scale and access to Diageo\'s Scotch are real and hard to copy; that is why it earns a 46% gross margin and ~22% ROE with net cash. But the moat stops at the state border: governments set or approve prices, can create a protected local category overnight (Maharashtra) or reset taxes (Karnataka), and advertising is banned. Challengers have taken share in lower and mid prestige. We would not pay a premium-staples multiple for this franchise without faster volume growth.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: P&A value +10.1% on volume −1.3% (+6.4% outside Maharashtra); EBITDA +4.1% at a 16.0% margin as A&P jumped; H2 "definitely" better',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone, ₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Volume (thousand cases)', n0(Q1S.volumeKly), n0(Q1S.volumeK), ch(Q1S.volumeKly, Q1S.volumeK)],
      ['  P&A volume / Popular volume', `${n0(Q1S.paVolKly)} / ${n0(Q1S.popVolKly)}`, `${n0(Q1S.paVolK)} / ${n0(Q1S.popVolK)}`, `${ch(Q1S.paVolKly, Q1S.paVolK)} / ${ch(Q1S.popVolKly, Q1S.popVolK)}`],
      ['Net sales', n0(Q1S.nsvLy), n0(Q1S.nsv), ch(Q1S.nsvLy, Q1S.nsv)],
      ['  P&A / Popular net sales', `${n0(Q1S.paNsvLy)} / ${n0(Q1S.popNsvLy)}`, `${n0(Q1S.paNsv)} / ${n0(Q1S.popNsv)}`, `${ch(Q1S.paNsvLy, Q1S.paNsv)} / ${ch(Q1S.popNsvLy, Q1S.popNsv)}`],
      ['Gross margin', `${Q1S.grossMarginLy.toFixed(1)}%`, `${Q1S.grossMargin.toFixed(1)}%`, '+212bp (mix, productivity; −₹30 cr West Asia costs)'],
      ['A&P (% of net sales)', `${Q1S.apPctLy}%`, `${Q1S.apPct}%`, 'IPL, FIFA World Cup, McDowell\'s No.1 relaunch'],
      { hl: true, cells: ['**EBITDA (margin)**', `**${n0(Q1S.ebitdaLy)} (16.3%)**`, `**${n0(Q1S.ebitda)} (16.0%)**`, `**${ch(Q1S.ebitdaLy, Q1S.ebitda)}**`] },
      ['Other income', '61', n0(Q1S.otherIncome), `Includes a ₹${Q1S.rcbDividend} cr dividend from RCSPL (eliminated in the consolidated accounts)`],
      ['Exceptional items', '(11)', `(${-Q1S.exceptional})`, 'Restructuring (~₹50 cr) and closure of a unit'],
      ['PAT, standalone', n0(Q1S.patLy), n0(Q1S.pat), ch(Q1S.patLy, Q1S.pat)],
      ['PAT, consolidated: continuing / RCB / total', '–', `${Q1C.patContinuing} / ${Q1C.rcbPat} / ${Q1C.patTotal}`, 'RCB\'s IPL-season profit sits in discontinued operations'],
    ], source: 'Q1FY27 press release (22-Jul-2026); consolidated results (NSE integrated filing); Q1FY27 call (23-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management said (to 30-Sep-2026)', head: ['Statement', 'When'], wide: [0], rows: [
      ['P&A: 5-6% volume and 6-7% price/mix (double-digit) over the medium term; double-digit P&A in FY27', 'Q4FY26 release; Q1FY27 call'],
      ['"Second half will definitely be better than first half" (Maharashtra laps; Karnataka tailwind)', 'Q1FY27 call (CFO)'],
      ['A&P 10.5-11% of net sales in FY27', 'Q1FY27 call'],
      ['"Aspire to grow our profit a little ahead of our revenue growth"; gross margin "could move a little bit here and there"', 'Q1FY27 call (CFO)'],
      ['FTA: first shipment cleared at the concessional duty; 60-70 days of duty-paid stock in the system; consumer benefit from ~October; BIO prices down 7-9%', 'Q1FY27 call'],
      ['"We\'ve had 3 good years [of pricing]... brace up for a little bit of moderation"', 'Q1FY27 call (CFO)'],
      ['RCB: CCI approved; BCCI "in the next 60 to 90 days"; completion "September, October"', 'Q1FY27 call (CFO)'],
    ], source: 'Q1FY27 call transcript (23-Jul-2026); Q4FY26 press release (14-May-2026)' } },
    { callout: '**Why it matters:** Q1 confirmed that the core (P&A outside Maharashtra) is growing double digits in value and mid-single digits in volume. But the reported numbers will look weak until Q3FY27, A&P is rising, and the price/mix tailwind is fading. The stock rose ~6% in three sessions after the results to ~₹1,516 (31-Jul) and gave it back by 30-Sep (₹1,354).' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean operating profit, but every year has one-offs (brand-sale gains, restructuring, tax-refund interest, RCB) and cash conversion is held back by state receivables',
  blocks: [
    { exhibit: { type: 'table', title: 'One-offs in reported profit (₹ crore, consolidated)', head: ['Item', 'FY23', 'FY24', 'FY25', 'FY26', 'Treatment'], wide: [5], rows: [
      ['Exceptional items (pre-tax)', '+176', '−17', '−65', '−91', 'Excluded from core EPS (taxed at 25.17%)'],
      ['  of which slump sale of popular brands', '+380', '+31', '–', '–', ''],
      ['  of which supply restructuring / VSS / labour code', '−196', '−48', '−65', '−91', 'Recurring "one-offs" for four years'],
      ['RCB profit after tax', '−12', '+222', '+137', '+129', 'Excluded: sold, valued separately'],
      ['Interest on tax refunds (other income)', '–', '–', '+47', '+241', 'In core EPS (not an exceptional item); not forecast'],
      ['Litigation and excise interest provisions (finance cost)', '–', '–', '–', '~−76', 'In core EPS; not forecast'],
      ['Prior-year tax credits', '−115', '−10', '–', '−5', 'FY23 tax rate 12%'],
    ], source: 'AR FY24 notes 29 and tax; AR FY26 notes 22, 28-30, 42; Q4FY26 press release' } },
    { pair: [
      { type: 'column', title: 'Cash from operations vs EBITDA: 64% conversion in FY26', unit: '₹ crore (FY24 and earlier include RCB)', x: 'A.labels', from: 'FY20', series: [{ name: 'EBITDA', ref: 'A.ebitda', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'none', source: 'Screener.in' },
      { type: 'column', title: 'Receivables rising faster than sales', unit: '₹ crore at March (trade receivables, Screener)', x: ['Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Receivables', values: [2374, 2434, 3056, 3410, 3609], fmt: 'num' }], labels: 'all', source: 'Screener.in balance-sheet schedule' },
    ] },
    { callout: `**Accounting flag: AMBER.** The audits are clean (Price Waterhouse & Co), but (1) reported EPS has carried a material one-off every year; (2) RCB's reclassification changes the history (we restate FY25; FY24 and earlier include RCB); (3) tie-up bottlers' sales are booked gross, so their inventory and receivables sit on USL's balance sheet; (4) in FY26 Diageo Scotland disclosed under-invoicing of bulk spirits for six years (customs liability ₹113 cr, covered by Diageo); (5) contingent liabilities are modest (₹820 cr at Mar-26: income tax ₹385 cr, state excise ₹112 cr, sales/entry tax ₹215 cr, civil ₹108 cr). Cash conversion (64% of EBITDA in FY26, 87% in FY25) is the real watch-point.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `**Diageo** holds 56.67% through Diageo Relay BV and group companies (unchanged since 2014; no pledge). Indian institutions hold 17.1% (Jun-2026; 14.6% a year earlier) and foreign institutions 12.9% (15.0%): foreign funds have sold for two years and domestic funds have bought. A further 2.38% (1.73 cr shares) is held by the **USL Benefit Trust**, of which USL itself is the sole beneficiary: in effect treasury shares from the UB era, so the economic share count is ~71.0 cr, not 72.7 cr. Retail shareholders hold ~13%. We do not have named institutional holders for Jun-2026.` },
  ...base.blocks,
  { callout: '**What it means:** a 56.7% parent with a clear strategy and no need to sell. The free float is ~43% (~₹42,000 cr at the 30-Sep price) and widely owned by Indian funds, so liquidity is not a constraint; the risk for minorities is alignment, not exit.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a Diageo-run, independent-chaired board; the UB-era legacy is provided for but still in the courts',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Grade', 'Evidence'], wide: [2], rows: [
      ['Board', 'GREEN', 'Chaired by an independent director (V K Viswanathan); 50% independent; 11 meetings in FY26; external board evaluation'],
      ['Management', 'GREEN', 'MD & CEO Praveen Someshwar since 1-Apr-2025 (three decades in media and FMCG); ED & CFO Pradeep Jain; CEO transition completed smoothly'],
      ['Parent conflicts', 'AMBER', 'Transfer prices on ~₹1,424 cr of purchases from Diageo; Diageo decides which brands USL owns; royalty small'],
      ['Legacy litigation', 'AMBER', 'SEBI, ED and SFIO notices on the 2014-16 inquiries; UBHL liquidator claims on set-offs; IDBI dispute (₹46 cr deposited); overseas subsidiaries in liquidation; ₹1,238 cr UBHL loan written off (Mar-2026)'],
      ['RCB', 'AMBER', 'Stampede inquiries (FIRs partly stayed by the High Court); indemnities to buyers; proceeds use undecided'],
      ['Disclosure', 'GREEN', 'Detailed segment and bridge disclosure each quarter; transcripts published'],
      ['Capital allocation', 'AMBER', 'Payout 68%; small venture stakes; RCB proceeds (₹197 a share) not yet allocated'],
    ], source: 'AR FY26 (Board\'s report, notes 37, 41, 44); Q1FY27 call' } },
    { callout: '**Bottom line:** governance today is good and much better than a decade ago; the residual risks are the open legacy cases (whose financial impact management says it cannot estimate, but which have not cost much for years) and the alignment of a 57% parent on transfer prices and on the RCB cash.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
