// Shyam Metalics and Energy report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./SHYAMMETL.ctx');
const { C, D, F, n0, n1, ebSep, MULT, A, b, vaShare } = X;
const Q = C.q1fy27, OI = C.otherIncome.FY26, G = D.governance, GU = C.guidance;

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: EBITDA +32% to ₹${n0(Q.opEbitda)} cr, the best quarter since FY22, on price as much as volume`,
  blocks: [
    { p: `Revenue was ₹${n0(Q.revenue)} cr (+23% YoY, +4% QoQ), operating EBITDA ₹${n0(Q.opEbitda)} cr (+32% YoY) at a ${Q.opMargin}% margin, and net profit ₹${n0(Q.pat)} cr (+21%; EPS ₹${Q.eps}). Volume rose 14% to 13.83 lakh tonnes. The rest came from price and mix: specialty-alloy realisations +22% YoY, aluminium +32% (LME), stainless +27%, CR +21%, carbon steel +2%. Depreciation rose 30% to ₹${n0(Q.dep)} cr and interest doubled to ₹${n0(Q.finance)} cr as new plants were capitalised and short-term borrowing rose. Capex was ₹${Q.capexQ1} cr; an interim dividend of ₹${Q.interimDividend} was declared.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Revenue', n0(Q.q1fy26.revenue), n0(Q.q4fy26.revenue), n0(Q.revenue)],
      ['Operating EBITDA', n0(Q.q1fy26.opEbitda), n0(Q.q4fy26.opEbitda), n0(Q.opEbitda)],
      ['Operating EBITDA margin', '13.1%', '13.9%', `${Q.opMargin}%`],
      ['Other income', '53.6', '29.2', String(Q.otherIncome)],
      ['Depreciation', '204.5', '248.5', String(Q.dep)],
      ['Finance cost', '39.8', '51.3', String(Q.finance)],
      ['Net profit', n0(Q.q1fy26.pat), n0(Q.q4fy26.pat), n0(Q.pat)],
      ['Sales volume (lakh tonnes)', '12.12', '–', '13.83'],
    ], source: 'Q1FY27 investor presentation (20-Jul-2026) pp.38, 45' } },
    { exhibit: { type: 'table', title: 'What management said on 21-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Q1 call', Q.call], ['FY27 guidance', GU.fy27], ['Vision 2031', GU.fy31], ['Capex', GU.capex],
    ], source: 'Q1FY27 earnings call transcript (filed 24-Jul-2026); Q4FY26 call (12-May-2026); presentations' } },
    { callout: `**What we assume for the rest of FY27:** Q2-Q4 operating EBITDA of ~₹${n0(F.ebitda[0] - Q.opEbitda)} cr (~₹${n0((F.ebitda[0] - Q.opEbitda) / 3)} cr a quarter) against ₹1,753 cr in the same quarters of FY26: a softer Q2 (monsoon, lower rebar prices, inventory gains fading, as brokers expect), then new sponge-iron, CRM and aluminium volume in H2. FY27E EBITDA ₹${n0(F.ebitda[0])} cr (+${n0((F.ebitda[0] / A.ebitda[b] - 1) * 100)}%), in line with management's "20-30%". Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean numbers, but the headline EBITDA includes other income and suppliers fund the working capital',
  blocks: [
    { p: `MSKA & Associates gave an unmodified opinion on the FY26 accounts, with an emphasis of matter on the ED attachment (see governance). Four things to adjust for. (1) **Headline EBITDA includes other income**: the company's FY26 "EBITDA" of ₹2,537 cr adds ₹${n0(OI.total)} cr of other income to operating EBITDA of ₹${n0(A.ebitda[b])} cr; we value the latter. (2) **Other income is partly market gains**: of ₹${n0(OI.total)} cr, interest was ₹${n0(OI.interest)} cr, fair-value gains on investments ₹${n0(OI.fairValueGain)} cr and write-backs and insurance claims ₹${n0(OI.writeBacks + OI.insurance)} cr. (3) **Working capital is supplier-funded**: payables of ~130 days against inventory of 123 days; if suppliers shorten terms, cash flow suffers (management says the terms are normal). (4) **Bills discounted** with banks (₹323 cr at Mar-26) and **minorities** (Ramsarup's partners carry losses for now, so profit to owners is slightly above reported profit) are small but worth knowing.` },
    { exhibit: { type: 'table', title: 'From the company\'s numbers to ours (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Company EBITDA (incl. other income)', '2,537', 'Q4FY26 presentation'],
      ['Less: other income', `−${n0(OI.total)}`, 'AR FY26 note 28'],
      { hl: true, cells: ['**Operating EBITDA (our basis, = Screener)**', `**${n0(A.ebitda[b])}**`, 'Sum of the six product lines'] },
      ['Net profit (before minorities) / to owners', '1,060 / 1,070', 'Minorities carried a ₹10 cr loss'],
      ['EPS (₹)', '38.34', '27.91 cr shares'],
      ['Cash from operations / capex (Screener)', `${n0(A.cfo[b])} / ${n0(A.capex[b])}`, 'Free cash flow negative for the fourth year'],
    ], source: 'AR FY26 consolidated accounts and notes; Screener.in; GAM' } },
    { callout: '**Our approach:** we value operating EBITDA, count cash and investments at book in net cash (including ₹303 cr of promoter-company shares and ₹152 cr of attached investments; the company\'s narrower figure is a sensitivity row), deduct minorities at book and carry no one-offs. A patch puts Screener\'s net profit on the after-minorities basis; the Excel model reads the raw row (₹10 cr different in FY26, nothing in the forecasts).' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The Agarwal family's promoter group owns ${CT.promoters}% (Jun-2026), unchanged since the Jan-2024 QIP took it down from 81.62% to meet minimum public shareholding. Indian institutions own ${CT.dii}% (up from 9.17% in Mar-2026), foreign investors ${CT.fii}% and the public ${CT.public}% (~${n0(CT.shareholders)} holders). The free float is ~25%. ${OH.pledge}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '% (Mar-26)']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Public and others (Jun-26)', (CT.public + CT.others).toFixed(2) + '%']], source: `${OH.src}. ${OH.namedNote}` } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: strong operators, but an ED attachment, large loans to promoter companies and cross-holdings',
  blocks: [
    { p: `${G.board}` },
    { verdicts: [
      ['Execution and capital discipline', 'Good', 'Profitable every year; ₹9,205 cr of capex since listing with net cash intact; projects broadly on the stated dates; CRISIL upgraded to AA+.', 'Earns the benefit of the doubt on building plants.'],
      ['Enforcement Directorate attachment', 'Red flag', G.ed, 'Small in money (₹152 cr), but it touches raw-material sourcing; an adverse finding would matter more than the sum.'],
      ['Loans to promoter-group companies', 'Weak', G.promoterLoans, 'Shareholders\' cash has been lent, even if briefly, to the promoters\' holding companies.'],
      ['Shares of promoter companies in treasury', 'Weak', G.crossHolding, 'Circular ownership; we keep these at book in net cash but flag them.'],
      ['Internal audit', 'Watch', G.internalAudit, 'A process gap the auditor chose to report.'],
      ['Disclosure', 'Good', 'Quarterly EBITDA per tonne and realisations by line; detailed capex tables with spend to date; FY31 roadmap.', 'Better than most mid-cap metals peers.'],
      ['Capital raising', 'Watch', G.fundraise, 'Dilution risk if the capex runs ahead of cash flow.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (note 51, audit report, CARO annexure, corporate-governance report, investments note); Q1FY27 presentation and call' },
  ],
};

const JM = D.street.consensus;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA +${n0((F.ebitda[0] / A.ebitda[b] - 1) * 100)}% in FY27E, then +11-15% a year; EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}`,
  blocks: [
    { p: `We forecast six product lines on revenue growth and EBITDA margin from the FY26 base the company published, then add depreciation (7.25% of gross block: ₹${F.dep.map(n0).join(' / ')} cr), other income (₹175 / 140 / 120 cr as cash goes into capex), finance cost (₹310 / 350 / 380 cr), tax at 26% and a 12% payout. Capex is ₹2,900 / 3,000 / 2,200 cr, per guidance. Value-added lines rise to ${n1(vaShare(2))}% of EBITDA by FY29E. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'JM Financial (17-Jun-2026)'], rows: [
      ['FY27E EBITDA (₹ cr)', n0(F.ebitda[0]), '3,219'], ['FY28E EBITDA (₹ cr)', n0(F.ebitda[1]), '3,895'],
      ['FY27E EPS (₹)', n1(F.eps[0]), '60.3'], ['FY28E EPS (₹)', n1(F.eps[1]), '74.8'],
      ['Multiple on FY28E / Sep-28E EBITDA', `${MULT.base}x`, '7.5x FY28E + 30% of CWIP'],
    ], source: `JM Financial note (17-Jun-2026, before Q1FY27); ${JM} GAM Research` } },
    { callout: `**Where we differ:** on earnings beyond FY27, not on FY27. Our FY28E EBITDA is ~15% below JM Financial's pre-Q1 estimate and our EPS lower still, because we charge depreciation on the full capex programme and more interest as net cash turns to net debt. Our FY26-29E EBITDA growth (${n0((Math.pow(F.ebitda[2] / A.ebitda[b], 1 / 3) - 1) * 100)}% a year) is close to Jefferies' 17%. On multiples we are close to the brokers that disclose theirs (6.5-7.5x); Jefferies' ~10x is the outlier.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
