// ZENSARTECH report, part 3: moat, guidance record, earnings quality, ownership, governance. Forecasts in part3b (re-exported).
const X = require('./ZENSARTECH.ctx');
const { n0, n1, rup, A, b, Q1, FY26, FY25, C, D, EX, RPG, PG, mcap, shortDate, op, MD } = X;
const SH = X.M.shareholding, shAt = (k, p) => SH.rows[k][SH.periods.indexOf(p)];
const pr = shAt('Promoters', 'Jun 2026'), ffVal = mcap * (100 - pr) / 100;

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: sticky mid-market clients and a clean balance sheet; no scale, no niche and a book exposed to AI',
  blocks: [
    { verdicts: [
      ['Client relationships', 'Medium', `${FY26.activeClients} active clients (FY26), ${Q1.clients10m} above $10m a year (up from 14-15); won a $${MD.tcvUsdM}m deal against larger rivals.`, 'Proves it can win big once; repeat wins not yet seen.'],
      ['Domain depth', 'Medium', 'Insurance (Guidewire), banking agents, retail in South Africa and the UK; BridgeView in life sciences.', 'Useful in BFS; thin in TMT and HLS, which shrank.'],
      ['Scale', 'Weak', `$${FY26.usdRevM}m of FY26 revenue vs $1.6-1.9bn for Coforge, Persistent and Mphasis (₹${n0(PG.COFORGE.salesFy26)} / ${n0(PG.PERSISTENT.salesFy26)} / ${n0(PG.MPHASIS.salesFy26)} cr).`, 'Too small to bid alone for $100m+ deals often; Tier-1s now bid for its size of deal.'],
      ['Margins', 'Medium', `EBITDA ${FY26.ebitdaPct}% in FY26 vs 16-19% for most mid-cap peers (Screener, Q1FY27); utilisation already ${Q1.utilisationPct}%.`, 'In line with peers, with little room left to improve.'],
      ['Growth record', 'Weak', 'USD revenue +2.1% a year FY23-26; aim to reach the top growth quadrant in three to four years from 2023 not met.', 'The market does not pay for growth it has not seen.'],
      ['AI exposure', 'Weak', 'App services (28%) and testing are first in line for AI deflation; CFO sees budget shifts to AI pressuring renewals.', 'Revenue risk larger than the AI upside today.'],
      ['Balance sheet', 'Strong', `₹${n0(FY26.treasuryCr)} cr of treasury (~${Math.round(FY26.treasuryCr / mcap * 100)}% of market value), no borrowings.`, 'Downside protection and acquisition firepower.'],
    ].map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (company filings and calls; Screener peer data, 30-Sep-2026)' },
    { callout: '**Honest verdict:** Zensar has no moat in the sense of something rivals cannot copy. It has decent client relationships, a steady margin and a lot of cash. That is worth something at the right price, but it does not justify a premium multiple.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Credibility', title: 'Guidance record: margin promises kept; growth hopes (management\'s and the street\'s) missed for three years',
  blocks: [
    { exhibit: { type: 'table', title: 'What was said and what happened', head: ['When', 'Who', 'Said', 'Outcome'], wide: [2, 3], rows: C.guidanceHistory.map(g => [shortDate(g.date), g.who === 'street' ? 'Street (BOB)' : 'Company', g.said, g.outcome].map(rup)), source: 'Earnings-call transcripts (BSE), Jul-2025 to Jul-2026; BOB Capital Markets (24-Jan-2025); company presentations' } },
    { bullets: C.callPoints.map(rup) },
    { callout: `**Our read:** this management keeps its margin promises (mid-teens EBITDA for three years running) and delivered double-digit profit growth in FY26. Growth is where it has fallen short, and the street has been too hopeful with it (double-digit FY26 growth was expected in Jan-2025; FY26 came in at +1.7% CC). We model FY27E USD growth of +${n1(X.usdGrowth[0])}%, below BOB and MOSL ($656m), and an EBITDA margin of {{F.ebitdaMargin.0|pct}}, inside the 14-16% band.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts and full cash conversion; a fifth of PBT is other income, and ESOP cost tripled',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings quality checks', head: ['Check', 'Finding', 'Verdict'], wide: [1], rows: [
      ['Structure', 'All subsidiaries 100% owned (AR FY26); minorities until FY22 only (we restate Screener\'s Net Profit for FY16-FY22 to the attributable figure)', 'Simple'],
      ['Cash conversion', `Operating cash flow ₹${n0(A.cfo[b])} cr in FY26 = ${Math.round(A.cfo[b] / A.pat[b] * 100)}% of profit; ₹${n0(A.cfo[b - 1])} cr in FY25 (${Math.round(A.cfo[b - 1] / A.pat[b - 1] * 100)}%), ₹${n0(A.cfo[b - 2])} cr in FY24 (${Math.round(A.cfo[b - 2] / A.pat[b - 2] * 100)}%)`, 'Good'],
      ['Receivables', `Company DSO 68 days (Q3FY25) → 75 (Q1FY27), peaking at 78 in Q4FY26; management calls 74-79 'acceptable'`, 'Watch'],
      ['Exceptional item', `Labour Codes: ₹${EX.labourCodesCr} cr pre-tax in FY26 (₹${EX.afterTaxCr} cr after tax, ${n1(EX.afterTaxCr / FY26.patCr * 100)}% of profit)`, 'Small one-off; base EPS keeps it'],
      ['Other income', `₹${n1(op.total)} cr in FY26 incl. FX = ${Math.round(op.total / FY26.pbtCr * 100)}% of PBT: treasury ₹${n1(X.treIncFy26)} cr, FX +₹${op.fx} cr (−₹${Math.abs(FY25.fxGainCr)} cr in FY25), write-backs ₹${op.provisionsWrittenBack} cr (mostly lease terminations), earn-out fair-value gain ₹${op.earnoutFvGain} cr`, 'Watch: FX and write-backs do not repeat'],
      ['Stock options', `ESOP cost ₹${n0(FY26.esopCostCr)} cr in FY26 (₹${n0(FY25.esopCostCr)} cr in FY25), ${n1(FY26.esopCostCr / FY26.revenueCr * 100)}% of revenue, expensed; the trust bought ₹56.6 cr of shares in the market to fund grants`, 'Fine, but a real cost'],
      ['Capitalised software', `₹${n0(FY26.intangibleUnderDevCr)} cr of software bought for the mega deal (₹${n0(FY26.capitalCreditorsCr)} cr unpaid at Mar-26); amortised from Q1FY27 (D&A up to ₹${Q1.daCr} cr a quarter)`, 'Watch: puts some deal cost below EBITDA'],
      ['Goodwill', `₹${n0(FY26.goodwillCr)} cr, no impairment booked although TMT (₹121 cr allocated) shrinking 28% YoY`, 'Watch'],
      ['Tax', `Effective rate ${n1(FY26.taxCr / FY26.pbtCr * 100)}% in FY26, ${Q1.etrPct}% in Q1FY27; we use 25%`, 'Stable'],
    ].map(r => r.map(rup)), source: 'AR FY26 (other income, cash flow, goodwill, intangible, share-based payment notes); FY26 and Q1FY27 results and calls; Screener.in; GAM Research' } },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `RPG group companies own ${pr}% (Jun-2026), led by Swallow Associates LLP (26.72%), Summit Securities (11.04%) and Instant Holdings (8.46%) at Mar-2026; the stake is little changed (${shAt('Promoters', 'Dec 2023')}% in Dec-2023, diluted slightly by ESOP allotments). The free float (~${n1(100 - pr)}%) was worth ~₹${n0(ffVal)} cr at the ${X.ASOF_TXT} price. Foreign investors cut their holding from ${shAt('FIIs', 'Dec 2023')}% (Dec-2023) to ${shAt('FIIs', 'Jun 2026')}% (Jun-2026); domestic institutions rose from ${shAt('DIIs', 'Dec 2023')}% to a peak of ${shAt('DIIs', 'Mar 2026')}% (Mar-2026) and eased to ${shAt('DIIs', 'Jun 2026')}%. Individuals and others hold ~${n1(shAt('Public', 'Jun 2026'))}% (${n0(SH.rows['No. of Shareholders'] ? SH.rows['No. of Shareholders'][SH.periods.indexOf('Jun 2026')] : 219808)} shareholders).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding, Jun-2026 vs Dec-2023', head: ['Holder', 'Dec-2023', 'Mar-2026', 'Jun-2026'], rows: [['RPG group (promoter)', 'Promoters'], ['Foreign portfolio investors', 'FIIs'], ['Domestic institutions', 'DIIs'], ['Public and others', 'Public']].map(([n, k]) => [n, ...['Dec 2023', 'Mar 2026', 'Jun 2026'].map(p => `${Number(shAt(k, p)).toFixed(2)}%`)]), source: 'BSE shareholding pattern via Screener.in (Jun-2026 is the last pattern public by 30-Sep-2026)' } },
  { callout: '**Our read:** foreign investors left as growth stalled and IT de-rated; domestic funds took the shares. With FII ownership at ~11%, less foreign selling is left to come, and RPG\'s 49% gives a stable owner that has not sold.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an RPG-chaired board, small related-party flows and clean accounts; the CEO\'s term runs to Jan-2028',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(m => [m.name, m.role, rup(m.note || '')]), source: 'AR FY26 (board, KMP, remuneration); appointment announcement (Jan-2023)' } },
    { verdicts: [
      ['Board', 'Medium', C.board, 'Four outside non-executive directors with IT and finance depth; RPG sets direction.'],
      ['Related parties', 'Good', `Fees to RPG Enterprises ₹${RPG.brandFeeCr} cr and reimbursements ₹${RPG.reimbursementsCr} cr in FY26 (${n1((RPG.brandFeeCr + RPG.reimbursementsCr) / FY26.revenueCr * 100)}% of revenue); CSR ₹${RPG.csrToRpgFoundationCr} cr via RPG Foundation; directors' commission to H.V. Goenka ₹3.1 cr and Anant Goenka ₹2.4 cr.`, 'Small and disclosed; no group lending found.'],
      ['Audit and accounts', 'Good', 'S R B C & CO LLP (EY network); exceptional item, earn-out and other income clearly disclosed.', 'No red flags found.'],
      ['Management changes', 'Medium', 'CEO since Jan-2023 (term to 22-Jan-2028); CFO changed in 2024 (Sachin Zute to May-2024, Pulkit Bhandari from Aug-2024); new Hi-Tech & Manufacturing head from Jun-2026.', 'Stable top team; the CEO renewal is an FY28 event.'],
      ['Guidance', 'Medium', 'Margin guidance kept for three years; growth aims missed.', 'Trust the margin band, discount growth talk.'],
      ['Pay', 'Watch', 'CEO & MD pay 201.7x the mean employee (AR FY26); KMP short-term pay ₹24.8 cr.', 'High for a $640m company growing ~3%.'],
      ['Shareholder returns', 'Good', `Dividend ₹${X.HIST.dps.FY24} → ₹${X.HIST.dps.FY25} → ₹${X.HIST.dps.FY26} a share (FY24-26); no buybacks; RPG received ₹${n0(RPG.dividendsToPromotersCr)} cr of dividends in FY26.`, 'Most cash retained for an acquisition that has not come.'],
    ].map(r => r.map(rup)), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (incl. AGM notice); calls; GAM Research' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance, ...require('./ZENSARTECH.part3b') };
