// Godawari Power & Ispat report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./GPIL.ctx');
const { C, D, F, SG, n0, n1, ebSep, MULT, ST, A26, A, b } = X;
const Q = C.q1fy27, CALL = Q.call, FY = C.fy26, SH = C.shares;
const sq = q => SG.quarterly.find(r => r.q === q);
const H = ST[0];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: revenue +32%, EBITDA +3%, margin ${n1(Q.ebitdaMargin)}%; then a pellet line shut in July`,
  blocks: [
    { p: `Revenue was ₹${n0(Q.revenue)} cr (+32% YoY, +9% QoQ) on pellet sales of 633 kt (+36%) at ₹10,340/t (+5%). EBITDA was ₹${n0(Q.ebitda)} cr (+3% YoY, −24% QoQ), a ${n1(Q.ebitdaMargin)}% margin, because raw-material cost rose 46% YoY: ore output fell to 538 kt, so ore was bought in the market (75% of the cost increase), and imported coal rose to ~₹13,000/t (25%). Net profit ₹${n0(Q.pat)} cr (+3%). Standalone EBITDA was ₹${n0(Q.standalone.ebitda)} cr on ₹${n0(Q.standalone.revenue)} cr. Management expects margins to recover from Q4FY27 when the mine-site beneficiation plant runs.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Revenue', n0(Q.q1fy26.revenue), n0(Q.q4fy26.revenue), n0(Q.revenue)],
      ['EBITDA (Screener basis)', n0(sq('Q1FY26').ebitdaScreener), n0(sq('Q4FY26').ebitdaScreener), n0(sq('Q1FY27').ebitdaScreener)],
      ['EBITDA margin', `${sq('Q1FY26').opm}%`, `${sq('Q4FY26').opm}%`, `${sq('Q1FY27').opm}%`],
      ['Net profit', n0(Q.q1fy26.pat), n0(Q.q4fy26.pat), n0(Q.pat)],
      ['Iron ore mined (kt)', '642', '673', '538'],
      ['Pellets produced / sold (kt)', '674 / 467', '911 / 699', '904 / 633'],
      ['Pellet price (₹/t)', '9,828', '9,830', '10,340'],
    ], source: 'Q1FY27 presentation (8-Aug-2026) p.10-14; Screener.in' } },
    { exhibit: { type: 'table', title: 'What management said on 10-Aug-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Mining', CALL.mining], ['Pellets and gas', CALL.pellets], ['Costs and sensitivities', CALL.cost], ['Projects', CALL.projects], ['Capex and funding', CALL.capexFunding], ['Jammu Pigments', CALL.jpl],
    ], source: 'Q1FY27 earnings call transcript (filed 13-Aug-2026)' } },
    { callout: `**What we assume for the rest of FY27:** Q2-Q4 EBITDA of ~₹${n0(F.ebitda[0] - sq('Q1FY27').ebitdaScreener)} cr against ₹${n0(sq('Q2FY26').ebitdaScreener + sq('Q3FY26').ebitdaScreener + sq('Q4FY26').ebitdaScreener)} cr in the same quarters of FY26: a weak Q2 (one pellet line shut, ~500 kt of pellets, coal still dear), a better Q3 (all lines running, 25-30% bought ore) and Q4 near FY26's best once the beneficiation plant runs. FY27E EBITDA ₹${n0(F.ebitda[0])} cr (${n1(F.ebitdaMargin[0])}%). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit and real cash; watch the share count and the one-offs around associates',
  blocks: [
    { p: `Singhi & Co give an unmodified opinion on the FY26 accounts. Operating cash flow was ₹${n0(A.cfo[b])} cr in FY26 (${n0(A.ebitda[b])} cr of EBITDA): cash conversion is high and receivables tiny (9 days). Four things to read correctly. (1) **EBITDA basis:** the company's FY26 EBITDA (₹${n0(FY.ebitda)} cr) and Screener's operating profit (₹${n0(A26.ebitdaScreener)} cr) classify a few items differently; we use Screener's, before other income. (2) **Other income** (₹${n0(FY.otherIncome)} cr, company) was interest: ₹${n0(FY.otherIncomeSplit.bankInterest)} cr on deposits and ₹${n0(FY.otherIncomeSplit.otherInterest)} cr on other loans and advances; it shrinks as cash goes into capex. (3) **One-offs around associates:** the standalone FY26 profit (₹919 cr) included a ₹91 cr dividend and a ₹73 cr gain from Ardent Steel, eliminated on consolidation; the consolidated exceptional item (−₹18 cr) nets a ₹17 cr gain against a ₹36-37 cr write-off of Godawari Energy's pre-operative costs. (4) **Shares:** ${n1(SH.issuedJun26)} cr shares are issued, but ${n1(SH.treasuryTrust)} cr sit in an employee trust and ${n1(SH.heldByHFAL + SH.heldByAFAL)} cr with two subsidiaries; the company's basic EPS uses ~${n1(SH.consolidatedBasicWeightedFY26)} cr. Screener (and we) use the issued count, so our EPS is ~9% lower than the company's (₹11.93 vs ₹13.05 basic for FY26).` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Revenue (company / Screener)', `${n0(FY.revenue)} / ${n0(A26.consRev)}`, 'Other operating income classified differently'],
      ['EBITDA (company / Screener)', `${n0(FY.ebitda)} / ${n0(A26.ebitdaScreener)}`, 'We value Screener\'s'],
      ['Other income (company)', n0(FY.otherIncome), 'AR FY26 note 26: interest ₹92 cr'],
      ['Share of associates and JVs', n0(FY.assoc), 'Jammu Pigments (49%), Ardent Steel until sold'],
      ['Exceptional items', n0(FY.exceptional), 'Ardent gain less Godawari Energy write-off'],
      { hl: true, cells: ['**Net profit (owners)**', `**${n0(FY.pat)}**`, 'Minorities ~₹1 cr'] },
      ['EPS: Screener (issued shares) / company basic / company diluted (₹)', '11.93 / 13.05 / 12.58', '67.2 / 61.4 / 63.7 cr shares'],
    ], source: 'Q1FY27 presentation p.14; AR FY26 consolidated notes 26 and 33; Screener.in; GAM' } },
    { callout: '**Our approach:** we value operating EBITDA before other income, count cash and investments at book in net cash, deduct minorities at book (₹41 cr), carry no exceptional items in forecasts, and divide by the issued share count, consistently with the share-price history we derive the multiple from. On the company\'s 61.5 cr economic shares our value would be higher (see the valuation chapter); the 1.9 cr outstanding warrants at ₹245 would add ~2.8% more shares and ~₹350 cr of cash.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Agrawal family's promoter group owns ${CT.promoters}% (Jun-2026), almost unchanged for two years. That figure includes 8.3% held by two GPIL subsidiaries (Hira Ferro Alloys, Alok Ferro Alloys) and the GPIL Beneficiaries Trust. Foreign investors hold ${CT.fii}%, Indian institutions ${CT.dii}% (up from 2.1% at end-2023) and the public ${CT.public}% (~${n0(CT.shareholders)} holders). Institutions own under 10%, and only two brokers have a dated target.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '% (Mar-26)']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Public and others (Jun-26)', CT.public + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a family that repaired the balance sheet and returned cash; capital allocation outside the core is the question',
  blocks: [
    { p: `${D.governance.board} ${D.governance.capital}` },
    { verdicts: [
      ['Execution in the core', 'Good', 'Pellet plant to 4.7 MTPA (₹600 cr), Ari Dongri consent to 6 MTPA, 190 MW solar, debt repaid FY21-22.', 'Earns credit; approvals, not execution, delayed the mine.'],
      ['Capital allocation outside the core', 'Weak', 'Jammu Pigments bought (Dec-2024) and partly sold back (Q1FY27); Ardent exited; steel plant approved at ₹7,000 cr (May-2026) and shelved (Aug-2026); CRM moved state.', 'Strategy changes often; we value the new businesses only at our own, lower numbers.'],
      ['Shareholder returns', 'Good', 'Two buybacks (₹677 cr incl. tax) and ₹1 a share dividend.', 'Cash was returned when there was no use for it.'],
      ['Treasury shares and warrants', 'Watch', `${D.governance.treasury.split('. ')[0]}. 2.04 cr warrants at ₹245 went to promoter-group and other investors in Nov-2025.`, 'Promoter control is ~55% economically, 63% on paper.'],
      ['Loans to third parties', 'Watch', '₹206 cr outstanding to parties outside the group at Mar-26 (₹171 cr given in FY26), counterparties not named.', 'Small (~1.5% of market value) but unexplained.'],
      ['Audit and disclosure', 'Good', 'Unmodified audit (Singhi & Co); quarterly volumes, realisations and project spend by project.', 'Better disclosure than most mid-cap peers; no product-level margins.'],
      ['Pay', 'Moderate', D.governance.pay, 'High ratio for a mid-cap; not out of line with family-run peers.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY25 and FY26; Q4FY26 and Q1FY27 calls and presentations' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: `We forecast three lines: the existing business as reported (revenue growth and EBITDA margin), BESS and the CRM (revenue from volume × price, margins from guidance, both cut). They add to operating EBITDA. Capex ₹2,300 / 800 / 600 cr in FY27-29E (the project table plus maintenance; no steel plant). Depreciation 3.6% of gross block (BESS and CRM sit in work-in-progress until FY28). Other income ₹120 / 70 / 80 cr; finance cost ₹80 / 100 / 110 cr; tax 26%; payout 8%. Shares 67.2 cr (issued); the 1.9 cr warrants at ₹245 are not added.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'Line build (₹ crore)', head: ['', 'FY26', ...F.years], rows: [
      ['Core: revenue', n0(A26.consRev), ...F.seg.core.revenue.map(n0)], ['Core: EBITDA', n0(A26.ebitdaScreener), ...F.seg.core.adjEbitda.map(n0)],
      ['BESS: revenue', '–', ...F.seg.bess.revenue.map(n0)], ['BESS: EBITDA', '–', ...F.seg.bess.adjEbitda.map(n0)],
      ['CRM: revenue', '–', ...F.seg.crm.revenue.map(n0)], ['CRM: EBITDA', '–', ...F.seg.crm.adjEbitda.map(n0)],
      { hl: true, cells: ['**EBITDA, Screener basis**', `**${n0(A.ebitda[b])}**`, ...F.ebitda.map(v => `**${n0(v)}**`)] },
    ], source: 'Screener.in; GAM Research estimates. BESS and CRM carry a notional ₹1 cr in FY27E (the engine needs a non-zero base).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'MNCL (11-Aug-2026)'], rows: [
      ['FY27E revenue (₹ cr)', n0(F.sales[0]), n0(H.sales.FY27E)],
      ['FY28E revenue (₹ cr)', n0(F.sales[1]), n0(H.sales.FY28E)],
      ['FY27E EBITDA (₹ cr)', n0(F.ebitda[0]), n0(H.ebitda.FY27E)],
      ['FY28E EBITDA (₹ cr)', n0(F.ebitda[1]), n0(H.ebitda.FY28E)],
      ['FY29E EBITDA (₹ cr)', n0(F.ebitda[2]), n0(H.ebitda.FY29E)],
      ['FY28E EPS (₹)', n1(F.eps[1]), `${n1(H.eps.FY28E)} (on 61.5 cr shares)`],
      ['Multiple', `${MULT.base}x Sep-28E`, '8x Jun-28E'],
    ], source: 'MNCL Q1FY27 company update (broker\'s PDF); GAM Research. YES Securities\' Dec-2025 estimates were not available.' } },
    { callout: `**Where we differ:** on FY27 margin (we have ${n1(F.ebitdaMargin[0])}% after Q1's 19%; MNCL 25%) and on the size of the new businesses (our FY28E revenue ₹${n0(F.sales[1])} cr vs MNCL's ₹${n0(H.sales.FY28E)} cr). Our Sep-28E EBITDA is ₹${n0(ebSep)} cr against MNCL's Jun-28E ₹2,556 cr.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
