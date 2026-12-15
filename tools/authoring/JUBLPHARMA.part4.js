// Jubilant Pharmova report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./JUBLPHARMA.val');
const { C, D, F, A, AS, n0, n1, SQ, Q1, FY26, YRS, OPS, b, byRep, byBase, NORM, icici, coEbitda } = X;
const { SHORT } = require('./JUBLPHARMA.part2');
const gp = (a, z) => `${z >= a ? '+' : '−'}${Math.abs(Math.round((z / a - 1) * 100))}%`;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), GD = C.guidance, OW = D.ownership;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue ${gp(q0.consRev, q1.consRev)}, EBITDA ${gp(q0.ebitdaCompany, q1.ebitdaCompany)}, profit ${gp(103, Q1.pat)}; Montreal and missing SPECT kits explain the miss`,
  blocks: [
    { p: `Jubilant reported Q1FY27 on 10-Aug-2026 (no earnings call; the company published FAQs). Revenue rose ${gp(q0.consRev, q1.consRev)} to ₹${n0(Q1.revenue)} cr, with every business except API growing. EBITDA (company basis, including ₹${Q1.otherIncome} cr of other income) fell ${gp(q0.ebitdaCompany, q1.ebitdaCompany).slice(1)} to ₹${Q1.ebitdaCompany} cr (${Q1.ebitdaMarginCompany}% margin; Screener and the press show ₹248 cr excluding other income): radiopharmaceuticals lost ~US$7 m of SPECT revenue, Montreal lost ~₹72 cr, Spokane had a maintenance shutdown, and allergy produced less. Higher depreciation (Line 3) and interest took profit to ₹${Q1.pat} cr from ₹103 cr. The stock fell from ~₹935 (31-Jul) to ₹866 (14-Aug), then recovered to ₹1,029 by 30-Sep.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue and EBITDA', unit: '₹ crore, company basis', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.consRev), fmt: 'num' }, { name: 'EBITDA', values: SQ.map(q => q.ebitdaCompany), fmt: 'num' }], labels: 'none', highlight: 'Q1FY27', source: 'Company decks' },
      { type: 'column', title: 'Quarterly EPS', unit: 'EPS (₹)', x: 'Q.labels', series: [{ name: 'EPS', ref: 'Q.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Q1FY27 by business (₹ crore)', head: ['', 'Revenue Q1FY26', 'Q1FY27', 'YoY', 'EBITDA Q1FY26', 'Q1FY27', 'Margin Q1FY27'], rows: [
      ...OPS.map(k => [SHORT[k], n0(q0[k + 'Rev']), n0(q1[k + 'Rev']), gp(q0[k + 'Rev'], q1[k + 'Rev']), n0(q0[k + 'Ebitda']), n0(q1[k + 'Ebitda']), `${n1(q1[k + 'Ebitda'] / q1[k + 'Rev'] * 100)}%`]),
      ['Novel drugs and corporate (net)', '', '', '', n0(q0.pndEbitda + q0.corpEbitda), n0(q1.pndEbitda + q1.corpEbitda), ''],
      { hl: true, cells: ['**Group (company basis)**', n0(q0.consRev), n0(q1.consRev), gp(q0.consRev, q1.consRev), n0(q0.ebitdaCompany), n0(q1.ebitdaCompany), `${n1(q1.ebitdaCompany / q1.consRev * 100)}%`] },
      { hl: true, cells: ['**Net profit**', '', '', '', '103', `${Q1.pat}`, gp(103, Q1.pat)] },
    ], source: 'Q1FY27 deck (10-Aug-2026) p5-11, p72; Q1FY26 deck. Segment EBITDA includes allocated other income' } },
    { exhibit: { type: 'table', title: 'What management guided (by 30-Sep-2026)', head: ['Topic', 'Guidance'], wide: [1], rows: [['FY27 group', GD.fy27], ['CDMO injectables', GD.cdmo], ['Radiopharma', GD.radiopharma], ['Other businesses', GD.other], ['Vision 2030', GD.vision2030]], source: `${GD.src} (published to ${GD.published})` } },
    { callout: `**Our read:** a weak quarter with known causes, and management's H2 recovery (17-18% margin) depends on SPECT kits coming back from Montreal on time. We are below guidance for FY27: our model EBITDA margin is {{F.ebitdaMargin.0|pct}} (Screener basis; ${n1(coEbitda[0] / F.sales[0] * 100)}% company basis), which implies an H2 margin of ~16%, not 17-18%.` },
  ],
};

const yrs = [2022, 2023, 2024, 2025, 2026];
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: exceptional items every year, other income inside segment EBITDA, and ₹4,040 cr of work in progress',
  blocks: [
    { p: `Walker Chandiok & Co gave an unmodified opinion on FY26 with no emphasis of matter. Five things to know. (1) **Exceptional items every year** since FY22: Salisbury closure, Montreal suspension, inventory, litigation, debt-cost write-offs; and one large gain (SOFIE, FY25). We use EPS before them (company "normalised PAT") for history and valuation, but a business that has a "one-off" every year has a cost the normalised figure leaves out. (2) **Segment EBITDA includes other income** (₹67 cr in FY26: grants for Line 3, forex, interest); our model EBITDA excludes it, as Screener's does. (3) **Capitalised interest:** ₹33 cr in FY26 (₹13 cr in FY25); it will fall as projects finish, raising reported interest. (4) **Capital work in progress** ₹4,040 cr at Mar-26 (~40% of gross block): depreciation will rise as it is commissioned. (5) **Tax rate** ~35% in FY26 and Q1FY27: management says some expenses are not tax-shielded and expects ~33%, falling as profit rises.` },
    { exhibit: { type: 'table', title: 'EPS: reported vs before one-off items (₹)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Exceptional items, pre-tax (₹ cr; Screener)', ...yrs.map((y, i) => n0(A.exceptional[b - 4 + i]))],
      ['Reported EPS', ...yrs.map(y => n1(byRep[y]))],
      { hl: true, cells: ['**EPS before one-offs (normalised PAT ÷ 15.93 cr shares)**', ...yrs.map(y => `**${n1(byBase[y])}**`)] },
      ['Normalised PAT (₹ cr)', ...yrs.map(y => n0(NORM[y]))],
    ], source: 'Screener.in; company decks (normalised PAT); AR FY26 note 43' } },
    { exhibit: { type: 'table', title: 'Accounting checklist', head: ['Test', 'Result', 'Flag'], wide: [1], rows: [
      ['Audit opinion (Walker Chandiok & Co)', 'Unmodified, FY26; no qualification, reservation or emphasis of matter (AR Board\'s report)', 'GREEN'],
      ['Recurring "exceptional" items', 'Every year FY22-26; net −₹59 cr in FY26 (Montreal −₹54 cr, labour codes −₹13 cr, Salisbury sale +₹24 cr)', 'AMBER'],
      ['Other income in segment EBITDA', `₹${n0(FY26.otherIncome)} cr in FY26 incl. grant income; we strip it from EBITDA and the SOTP`, 'AMBER'],
      ['Capitalisation', `Interest capitalised ₹${FY26.capitalisedInterest} cr; CWIP ₹4,040 cr; capex creditors ₹${n0(FY26.capexCreditors)} cr`, 'AMBER'],
      ['Cash conversion', `CFO ₹${n0(A.cfo[b])} cr vs EBITDA ₹${n0(A.ebitda[b])} cr in FY26 (Screener)`, 'GREEN'],
      ['Segment disclosure', 'Seven businesses with revenue and EBITDA each quarter; Montreal only by difference', 'GREEN'],
    ], source: 'AR FY26 (auditor\'s report, notes 15.4, 40, 43); Q1FY27 deck p78' } },
    { callout: '**Overall: AMBER (as on the cover).** Nothing suggests the numbers are wrong, and disclosure by business is better than most Indian peers. But reported profit has needed adjusting in every one of the last five years, and the current-year result leans on capitalised costs that will reach the P&L as projects finish.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Bhartia family (Shyam S. Bhartia, Chairman; Hari S. Bhartia, Co-Chairman; and family entities) owned ${OW.screener.promoters}% at Jun-2026. ${OW.trend} Domestic institutions held ${OW.screener.diis}%, foreign investors ${OW.screener.fiis}% and ${n0(OW.screener.shareholders)} shareholders the rest.` },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a family-run group with a majority-independent board; two CFO changes in eight months and an FDA warning letter',
  blocks: [
    { exhibit: { type: 'table', title: 'Who runs Jubilant Pharmova', head: ['Name', 'Role', 'Note'], wide: [2], rows: [
      ['Shyam S. Bhartia', 'Chairman (non-executive)', 'Promoter; also on Jubilant group boards'],
      ['Hari S. Bhartia', 'Co-Chairman (non-executive)', 'Promoter; Jubilant Ingrevia board'],
      ['Priyavrat Bhartia', 'Managing Director', 'Promoter family; pay 24.99x the median employee (FY26)'],
      ['Arjun S. Bhartia', 'Joint Managing Director', 'Promoter family; pay 24.99x the median employee (FY26)'],
      ['Ashish Mukkirwar', 'Chief Financial Officer', 'From 23-May-2026, after Arun Kumar Sharma (Oct-2025 to May-2026); Group CFO Arvind Chokhany left 30-Sep-2025'],
      ['Naresh Kapoor', 'Company Secretary', ''],
    ], source: 'AR FY26 (Board\'s report, remuneration annexure; published 1-Aug-2026)' } },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Assessment', 'Score'], wide: [1], rows: [
      ['Board', '10 directors: 2 executive (MD, JMD), 6 independent (one woman), 2 non-executive promoters as Chairman and Co-Chairman', 'GREEN'],
      ['Pay', 'MD and JMD 24.99x the median employee (standalone; the median moved with the API transfer)', 'GREEN'],
      ['Promoter sales and pledges', 'Promoter-group entities sold ~3% in Jun-2025 bulk deals (disclosed; Outlook Business, 14-Jun-2025). We could not confirm pledge status from the filings we read', 'AMBER'],
      ['Finance leadership', 'Group CFO left Sep-2025; the next CFO left after eight months (May-2026)', 'AMBER'],
      ['Regulators', 'FDA OAI at Montreal (Oct-Nov 2025 inspection), then a warning letter (Q1FY27); Spokane audit in Q1FY27 without sterility observations (company)', 'RED'],
      ['Auditor and disclosure', 'Walker Chandiok, unmodified; seven-segment disclosure every quarter; FAQs instead of a Q1FY27 call', 'GREEN'],
      ['Related parties', 'Part of the Jubilant Bhartia group (shared promoters with Jubilant Ingrevia and others); we did not review group transactions in detail', 'AMBER'],
      ['Capital allocation', `₹${n0(A.capex.slice(b - 3, b + 1).reduce((t, x) => t + x, 0))} cr of capex in four years (FY23-26, Screener) with ROCE at 3-10%; one well-timed asset sale (SOFIE)`, 'AMBER'],
    ], source: 'AR FY26; Q1FY27 deck and FAQs; Outlook Business (14-Jun-2025)' } },
    { callout: '**Verdict: AMBER (as on the cover).** The board structure, auditor and disclosure are sound. Against them: the regulatory record at Montreal, two CFO departures in eight months, and a promoter-group sale in 2025 (disclosed, at ~₹1,013-1,060 a share). None of these is evidence of wrongdoing; together they mean investors should expect surprises.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}, below the street's pre-warning-letter numbers for FY27`,
  blocks: [
    { p: `We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr for FY27-29E (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}), EBITDA of ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr (margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, Screener basis), depreciation of ₹{{F.dep.0|num}} / {{F.dep.1|num}} / {{F.dep.2|num}} cr, interest of ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr and tax of ${AS.taxRate.join(' / ')}%. Profit is ₹{{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr. Of the ₹${n0(F.ebitda[2] - A.ebitda[b])} cr rise in EBITDA from FY26 to FY29E, CDMO injectables give ₹${n0(F.seg.cdmo.adjEbitda[2] - 314)} cr and radiopharmaceuticals ₹${n0(F.seg.rpharm.adjEbitda[2] - 480)} cr.` },
    { exhibit: { type: 'table', title: 'GAM vs the street', head: ['', 'GAM FY27E', 'GAM FY28E', 'GAM FY29E', `ICICI Direct FY27E / FY28E (${X.shortDate(icici.date)})`], wide: [0], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', `${n0(icici.sales.FY27E)} / ${n0(icici.sales.FY28E)}`],
      ['EBITDA (₹ cr)', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}', `${n0(icici.ebitda.FY27E)} / ${n0(icici.ebitda.FY28E)}`],
      ['EBITDA incl. other income (company basis)', n0(coEbitda[0]), n0(coEbitda[1]), n0(coEbitda[2]), ''],
      ['EPS (₹)', n1(F.eps[0]), n1(F.eps[1]), n1(F.eps[2]), `${n1(icici.eps.FY27E)} / ${n1(icici.eps.FY28E)}`],
    ], source: 'GAM; ICICI Direct Q3FY26 note (8-Feb-2026, before the Montreal warning letter and Q1FY27). Later notes (Nuvama, Systematix) cut estimates but their numbers are not in the public summaries; no consensus found' } },
    { exhibit: { type: 'table', title: 'Our main assumptions', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ...['rpharm', 'rphcy', 'allergy', 'cdmo', 'dds', 'api', 'gen'].map(k => { const s = AS.segments.find(x => x.key === k); return [`${SHORT[k]}: growth / margin`, ...s.growth.map((g, i) => `${n1(g)}% / ${n1(s.marginPct[i])}%`), 'See the business chapters']; }),
      ['Net corporate costs / novel drugs (₹ cr)', ...YRS.map((_, i) => `${n0(-F.seg.corp.adjEbitda[i])} / ${n0(-F.seg.pnd.adjEbitda[i])}`), 'FY26 ₹78 cr / ₹19 cr'],
      ['Capex (₹ cr)', ...AS.capex.map(n0), AS._capexWhy.split('.')[0] + '.'],
      ['Tax rate', ...AS.taxRate.map(v => v + '%'), '~33% guided, falling as profit rises'],
      ['Other income (₹ cr)', ...F.otherIncome.map(n0), 'Same as the other income inside segment EBITDA'],
      ['Dividend payout', ...AS.payout.map(v => v + '%'), `₹${FY26.dps} a share in FY26; held at ~₹5-6`],
    ], source: 'GAM Research (assumptions.json)' } },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
