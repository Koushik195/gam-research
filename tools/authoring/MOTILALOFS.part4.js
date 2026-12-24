// MOFSL report, part 4: moat scorecard, Q1FY27 and guidance, earnings quality, ownership, governance.
// Every regulatory claim is in company.json regulatory with its source, date and wording; settled matters are written as alleged.
const X = require('./MOTILALOFS.ctx');
const { C, D, A, b, n0, n1, n2, Q1, SA, SG, BU } = X;
const SQ = SG.quarterly, Q = C.q1fy27, CA = C.capitalAllocation, O = D.ownership, R = C.regulatory, f = C.fy26;
if (R.length !== 3 || R.some(r => !r.src || !r.published || !r.wording)) throw new Error('regulatory claim without a source record');

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'A research-led brand with growing recurring income; in broking it is one of many',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Brand and research', '4', 'A research-led broker and fund house founded in 1987 (company history); #2 on the QIP and IPO league tables in Q1FY27'],
      ['Distribution reach', '4', `~${Q1.clientsMn} mn clients and ~${n0(Q1.employees)} employees (Q1FY27 deck); franchisee and branch presence covering 95% of pin codes (deck); distribution AUM ₹${n0(Q1.distributionAum)} cr`],
      ['Asset management', '3', `Net flow share ${Q1.flowShare}% vs AUM share ${Q1.aumShare}%, SIP share ${Q1.sipShare}%; but few funds have three-year records and performance is concentrated in a few styles`],
      ['Private wealth', '3', `₹2.4 lakh crore AUM, ${Q1.pwmRms} relationship managers; clients follow their managers, as at every wealth firm`],
      ['Broking pricing power', '2', `ADTO share ${Q1.adtoShare}% in a market where discount brokers set prices; WM PAT fell 7% in Q1FY27`],
      ['Returns on capital', '4', `10-year average ROE ${CA.avgRoe10y}% (company); FY26 ROE ${n1(A.roe[b])}% on Screener after treasury losses; segment ROEs vary from ~8% (housing finance) to well above 30% (asset management, our reading of allocated capital)`],
    ], source: 'Q1FY27 deck and call; Screener.in; GAM Research' } },
    { callout: `**Verdict: a narrow-to-medium moat that is widening as the mix shifts.** Asset and private wealth now give ~55% of operating PAT (42% in FY25, per the call); those businesses earn fees on assets that stay for years. The older broking franchise is a scale player without pricing power. Recurring (ARR) revenue is ${Q1.arrShare}% of net revenue (Q1FY27 deck).` },
  ],
};

const guidance = {
  id: 'q1', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: operating PAT +${Q.opPatGrowth}% to ₹${Q.opPat} cr; reported profit ₹${n0(Q.screenerPat)} cr on ₹${n0(Q.fvGains)} cr of fair-value gains; the stock fell ${Math.abs(Q.stockMove)}% intraday the next day`,
  blocks: [
    { p: `Results on 23-Jul-2026. Net revenue (deck basis, ex-treasury) rose ${Q.netRevenueGrowth}% to ₹${n0(Q.netRevenue)} cr; costs ₹${Q.costs} cr; operating PBT ₹${Q.opPbt} cr and operating PAT ₹${Q.opPat} cr (+${Q.opPatGrowth}%; Q4FY26 ₹${SQ.at(-2).opPat} cr). Treasury added ₹${Q.treasuryPatInclOci} cr incl. OCI (−₹1,054 cr in Q4FY26), so total PAT incl. OCI was ₹${n0(Q.totalPatInclOci)} cr. Screener's consolidated figures: revenue ₹${n0(Q.screenerRevenue)} cr, net profit ₹${n0(Q.screenerPat)} cr, EPS ₹${Q.eps} (₹${Q.epsPrev} a year earlier). IndiaInfoline (24-Jul-2026) reported treasury at ~${Q.treasuryShareOfRevenue}% of revenue, impairment provisions up more than four-fold, and the stock down ${Math.abs(Q.stockMove)}% intraday on weak core growth.` },
    { p: `**What management said (Q1FY27 call, 24-Jul-2026).** ${C.call.points.map(t => t.replace(/Rs(?=\d)/g, "₹")).join(" ")}` },
    { pair: [
      { type: 'column', title: 'Operating PAT by quarter: +14% YoY in Q1FY27', unit: '₹ crore (company deck, before inter-company adjustments)', x: SQ.map(q => q.q), series: [{ name: 'Operating PAT', values: SQ.map(q => q.opPat), fmt: 'num' }], labels: 'all', source: 'Company decks Q4FY25-Q1FY27' },
      { type: 'column', title: 'Total PAT incl. OCI: the treasury decides the sign', unit: '₹ crore (company deck)', x: SQ.filter(q => q.totalPat != null).map(q => q.q), series: [{ name: 'Total PAT', values: SQ.filter(q => q.totalPat != null).map(q => q.totalPat), fmt: 'num' }], labels: 'all', source: 'Company decks (Q2FY26 not collected)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: the operating profit is clean; the reported profit is a market forecast',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Two profits', `Company reports operating PAT (₹${n0(f.opPat)} cr in FY26) and treasury profit separately; Screener's net profit (₹${n0(A.pat[b])} cr) includes treasury marks through the P&L but not those in OCI. We forecast both and reconcile them (chapter "Two profits")`, 'AMBER'],
      ['Fair-value gains', `Treasury gains or losses swing quarterly profit by ±₹1,000 cr (Q4FY26 −₹1,054 cr, Q1FY27 +₹904 cr incl. OCI); FY26 reported EPS ₹${n2(A.eps[b])} vs ₹41.74 in FY25`, 'AMBER'],
      ['Sponsor investments', `Much of the ₹${n0(Q1.treasuryBook)} cr book sits in the group's own funds (sponsor commitments): it aligns interests with clients, and it also means group profit depends on its own funds' marks (our reading)`, 'AMBER'],
      ['Credit costs', 'IndiaInfoline (24-Jul-2026): impairment provisions rose more than four-fold in Q1FY27; management said housing-finance credit cost is seasonally higher in Q1 and 30+/90+ DPD rose marginally', 'AMBER'],
      ['Dilution', `${CA.noDilution} (company); ${CA.buybacks} buybacks; ESOPs are the only source of new shares (our reading of the share count, ~${n1(X.sh)} cr)`, 'GREEN'],
      ['Screener data', 'Screener\'s annual tax-rate and payout rows arrive one column out of line; we realign them. We use its "Profit for EPS" (after minorities; FY26 ₹1,869 cr vs ₹1,872 cr) so that profit ÷ EPS gives the share count behind EPS', 'GREEN'],
      ['Auditor and annual report', 'We did not read the FY26 annual report: auditor\'s opinion, related-party notes and contingent liabilities are a gap', 'n.a.'],
    ], source: 'Company decks; Q1FY27 call; IndiaInfoline 24-Jul-2026; Screener.in; GAM Research' } },
    { callout: `**EPS: one number per use.** We use Screener's consolidated EPS (reported, incl. treasury): FY26 ₹${n2(A.eps[b])}; trailing P/E ${n1(X.trailingPe)}x on TTM EPS of ₹${n2(X.ttmEps)} at the 30-Sep close. For valuation we use operating PAT: the price pays ${n1(X.peNow)}x next-year operating PAT ex-housing finance after taking out the treasury and housing finance (${n1(X.peSepNow)}x on Sep-28E; method in Valuation). Reported Sep-28E EPS (₹${n2(X.epsSep28)}) includes our 8% treasury return; core (operating) EPS is ₹${n2(X.coreEpsSep28)}.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Promoters (Motilal Oswal, Raamdeo Agrawal and their families and entities) held ${O.promoters}% at Jun-2026; FIIs ${O.fii}%, DIIs ${O.dii}%, the public ${O.public}% across ${n0(O.shareholders)} holders (${O.src}). ${O.trend} We have not seen a disclosure explaining the change in the promoter share; ESOP allotments add shares each year (our reading).` },
  { callout: '**Overhang: low.** A two-thirds promoter holding and a small free float (~33%) keep institutional ownership low (~14%), which limits index weight and liquidity. We found no block sale or pledge in what we read; the pledge position is a data gap.' },
  ...base.blocks,
] });

const govRows = R.map(r => [r.date.slice(0, 7), r.what, `"${r.wording}" (${r.status})`]);
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Founders in charge and no equity raised since the IPO; three SEBI broker matters in 2025, one of them settled without admission',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role'], wide: [1], rows: C.management.map(m => [m.name, m.role]), source: 'Company website and Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'SEBI matters in the last two years (as reported)', head: ['Date', 'Matter', 'What the order or report says'], wide: [2], rows: govRows, source: 'Business Standard 30-Jan-2025; Moneylife Jun-2025; Outlook Business 19-Sep-2025 and SEBI settlement order 17-Sep-2025' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Evidence'], wide: [2], rows: [
      ['Promoter alignment', 'GREEN', `Founders hold ${O.promoters}% and run the business; ${CA.noDilution.toLowerCase()}`],
      ['Capital allocation', 'GREEN', `${CA.buybacks} buybacks; dividend ${CA.dividendPolicy.toLowerCase()} (company); 10-year operating PAT CAGR ${CA.opPatCagr10y}%, EPS ${CA.epsCagr10y}%`],
      ['Regulatory record', 'AMBER', 'Two SEBI penalties (₹7 lakh, ₹3 lakh) for broker-process lapses and a ₹34.85 lakh settlement of an alleged front-running record-keeping matter, settled without admitting or denying the findings. Small in money; they concern client-facing controls'],
      ['Treasury and own funds', 'AMBER', 'The group invests its own capital in its own funds and uses the book as collateral: aligned, but it ties group profit to its funds\' marks (our reading)'],
      ['Board, pay and related parties', 'n.a.', 'Not assessed: FY26 annual report not read (data gap)'],
    ], source: 'Company decks; press reports and SEBI order cited above; GAM Research' } },
    { callout: '**Overall: AMBER.** Founder ownership and a record of funding growth without new equity are strengths. The SEBI matters are small in money but concern broking controls and record-keeping, which is the franchise\'s licence to operate; the front-running case is an allegation that was settled, not a finding. We have not reviewed the board, pay or related-party disclosures, which a reviewer should treat as an open item.' },
  ],
};

module.exports = { moat, guidance, quality, ownership, governance };
