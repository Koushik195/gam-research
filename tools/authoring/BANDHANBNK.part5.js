// Bandhan Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./BANDHANBNK.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, CONS, tpHi, tpLo, tpMed, Q1 } = X;
const OW = D.ownership, GV = C.governance;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the promoter, Bandhan Financial Holdings Ltd (a non-operating financial holding company), held ${OW.promoter}%; foreign investors ${OW.fii}%, domestic institutions ${OW.dii}% and the public ${OW.public}%. Two shifts stand out. Foreign investors have halved their stake since Dec-2023 (34.75%), while domestic institutions have nearly doubled theirs (14.79%). And the promoter's stake, steady at 39.98% to Mar-2025 and 40.92% in Jun-2025, fell to 37.54% by Jun-2026 with the share count unchanged. We have not seen a disclosure explaining the fall, so we do not describe it as a sale; on 28-Apr-2026 the MD & CEO called media reports of activity at the promoter level "all rumors".` },
    ...base.blocks,
    { callout: '**Gap:** named holders above 1% other than the promoter were not captured from the Jun-2026 pattern.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a new outside CEO, a government-audited guarantee claim and an unexplained fall in the promoter stake',
  blocks: [
    { p: `Founder Chandra Shekhar Ghosh stepped down as MD & CEO in July 2024. After an interim spell under Ratan Kumar Kesh, the RBI approved Partha Pratim Sengupta (formerly deputy MD at SBI and MD & CEO of Indian Overseas Bank) for three years from his taking charge, by a letter dated 8-Oct-2024; he took charge on 1-Nov-2024 (Deccan Herald, Business Standard). The team includes Rajinder Kumar Babbar (ED & Chief Business Officer), Ratan Kumar Kesh (ED & COO) and Rajeev Mantri (CFO). On the Q4FY26 call (28-Apr-2026) a senior EEB executive, Vishal Wadhwa, said of his resignation that it was "a personal career advancement, nothing beyond".` },
    { verdicts: [
      ['Promoter', 'Moderate', GV.promoter, 'A holding-company promoter with no operating business; the stake fall is unexplained in our sources.'],
      ['Management and succession', 'Moderate', 'Founder exit (Jul-2024) handled with an interim CEO and an RBI-approved outsider within four months; ROA guidance cut within a year of being set.', 'Credible banker at the top; guidance credibility dented by the Jul-2026 cut.'],
      ['Regulatory and scheme matters', 'Moderate', GV.cgfmuAudit + ' The bank described it as "not a regulatory audit but an examination of the CGFMU claim made by the bank" (Business Today, 10-Jan-2024).', 'Resolved; it showed reliance on a government guarantee.'],
      ['Disclosure', 'Strong', 'NPA movement, EEB stress pool, vintage curves, collection efficiency by state, borrower leverage, other-income break-up every quarter.', 'Among the best micro-loan disclosure in Indian banking.'],
      ['Capital allocation', 'Moderate', 'No equity raised since the 2018 IPO; ₹1.50 dividend held through the FY26 trough; Gruh merger (2019) diversified the book.', 'Conservative; mix shift into low-margin wholesale is the open question.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Q4FY26 and Q1FY27 calls; Screener.in shareholding; Business Today (10-Jan-2024); Business Standard (10-Oct-2024, 1-Nov-2024); Deccan Herald (10-Oct-2024)' },
    { callout: '**Our view (Governance AMBER):** no finding of wrongdoing in our sources, and disclosure is good. We mark it amber for three reasons: the CEO and senior micro-loan team have changed in the last two years, the promoter holding company\'s stake fell 3.4 points in a year without an explanation we could find, and the bank leaned on a government guarantee whose claims were audited. The auditors\' reports and any RBI supervisory actions are not in our sources (gap).' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS roughly doubles from FY26 to FY28E, in line with the street',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (standalone)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ average advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' }, { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. The engine\'s cost-to-income leaves other income out of income, so we do not show it here; reported-basis cost-to-income is in the ROA tree chapter.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Street', 'Source of street figure'], wide: [3], rows: [
      ['FY27E EPS (₹)', '{{F.eps.0|n2}}', n2(CONS.jmEps.FY27E), 'JM Financial (22-Jul-2026)'],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', n2(CONS.jmEps.FY28E), 'JM Financial (22-Jul-2026)'],
      ['FY27E / FY28E book per share (₹)', '{{F.bvps.0|n1}} / {{F.bvps.1|n1}}', `${n1(CONS.jmBv.FY27E)} / ${n1(CONS.jmBv.FY28E)}`, 'JM Financial'],
      ['ROA FY27E / FY28E (%)', '{{F.roa.0|pct}} / {{F.roa.1|pct}}', '1.0-1.2 / 1.3-1.4', 'Motilal Oswal 1.0 / 1.4; Nuvama 1.2 / 1.4 (1.6 FY29E); JM 1.1 / 1.3'],
      ['Advances growth FY27E / FY28E', '{{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}}', '14.9% / 15.0%', 'JM Financial'],
    ], source: 'Broker notes and press reports of them, 22/23-Jul-2026. No consensus dated on or before 30-Sep-2026 was available to us (gap).' } },
    { callout: '**Where we differ:** hardly at all on earnings: our EPS and book are within 2% of JM Financial\'s and our ROA path matches Motilal Oswal\'s and Nuvama\'s. The difference with the street is entirely the multiple (next chapters).' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: split after the guidance cut, targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `After Q1FY27 the street split. Downgrades: Motilal Oswal to Neutral (₹225), Nuvama to Hold (₹230 from ₹250). Sells: Macquarie Underperform ₹130, Anand Rathi ₹146, Ambit ₹150. Neutral: JPMorgan ₹175, Nomura ₹190, UBS ₹200, ICICI Securities Hold ₹200. Buys: JM Financial Add ₹220 (1.2x FY28E book), CLSA ₹235, Axis Securities ₹235, Jefferies ₹240 (~1.2x adjusted book), Ashika ₹260. The median of these ${ST.length} targets is ₹${n0(tpMed)}, ${pc((tpMed / price - 1) * 100)} above the 30-Sep close of ₹${n1(price)}. The stock had fallen ~17% intraday on 22-Jul-2026, from ₹208.83 to a low of ₹169.56 (Outlook Business).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Cheap at ~1x book with the micro-loan cycle turning', 'Jefferies, CLSA, Axis, JM', 'Agree it is cheap against its own history; less so against a 9-13% ROE.'],
      ['ROA recovery pushed out by funding costs and opex', 'Motilal Oswal, Nuvama, JM, ICICI Securities', 'Agree; built into our forecasts (ROA ~1.1% FY27E, ~1.3% FY28E).'],
      ['Uncertain recovery path; another stress round possible', 'Macquarie, Anand Rathi, Ambit', 'A real risk: two rounds in five years; our bear case.'],
      ['Mix shift to secured loans caps margins', 'Nuvama', 'Agree: the main reason ROE stays below the pre-Covid 20%+.'],
    ], source: 'Business Today (22/23-Jul-2026), Outlook Business (22-Jul-2026), Trendlyne (ICICI Securities, 22-Jul-2026), JM Financial (22-Jul-2026); GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
