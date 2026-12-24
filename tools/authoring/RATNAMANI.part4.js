// Ratnamani report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./RATNAMANI.ctx');
const { C, D, F, A, b, Q1, n0, n1, n2, pc, epsCagr, ST, nci } = X;
const G = C.guidance, OH = D.ownership, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue −16%, standalone −30%; the spool JV made more profit than the parent',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Comment'], wide: [3], rows: [
      ['Revenue (consolidated)', n0(Q1.revenue), n0(Q1.revenuePrev), '−16%; Q4FY26 ₹1,085 cr'],
      ['  of which standalone', n0(Q1.standalone.revenue), n0(Q1.standalone.revenuePrev), '−30%: lower volumes, Middle East delays, weak water projects'],
      ['  Ravi Technoforge / RFSS', `${n0(Q1.rtl.revenue)} / ${n0(Q1.rfss.revenue)}`, `${n0(Q1.rtl.revenuePrev)} / ${n0(Q1.rfss.revenuePrev)}`, '+26% / ~9.5x'],
      ['Operating EBITDA (Screener, excl. other income)', '162', '188', '16.7% margin (16.3%); company EBITDA incl. other income ₹180 cr (18.5%)'],
      ['Other income / depreciation / interest', `${n1(Q1.otherIncome)} / ${n1(Q1.dep)} / ${n1(Q1.interest)}`, '30.3 / 31.7 / 11.0', 'Lower treasury income; new capacity depreciating'],
      ['Profit after tax / to owners', `${n0(Q1.pat)} / ${n0(Q1.patOwners)}`, '127 / 132', `Minorities ₹${n1(Q1.nci)} cr (mostly RFSS); EPS ₹${n2(Q1.eps)} (−38%)`],
      ['Order book (standalone)', '2,000+', '~2,000', 'Unchanged for a year'],
    ], source: 'Q1FY27 presentation (7-Aug-2026); MNCL Q1FY27 update (10-Aug-2026) for minorities and profit to owners; Screener.in' } },
    { exhibit: { type: 'table', title: 'What management has said (18-May to 24-Aug-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['Standalone FY27', rup(G.standaloneFy27), 'Q1 ₹741 cr; we forecast ~₹3,700 cr, flat on FY26'],
      ['Margins', rup(G.margin), 'On the company\'s definition (incl. other income); we model group operating margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}'],
      ['Ravi Technoforge', rup(G.rtl), 'RTL revenue ₹420 / 490 / 560 cr'],
      ['Spools (RFSS)', rup(G.rfss), 'Before the ~₹2,700 cr order of 24-Aug; we model ₹600 / 1,000 / 1,150 cr'],
      ['Capex', rup(G.capex), 'Capex {{as.capex.0|num}} / {{as.capex.1|num}} / {{as.capex.2|num}} cr'],
      ['Cash and dividend', `${rup(G.cash)}; ${rup(G.dividend)}`, 'Payout 18% assumed'],
    ], source: 'Q4FY26 call (18-May-2026); Annual Report FY26; HDFC Sky (24-Aug-2026). No Q1FY27 call was held.' } },
    { callout: '**So what:** FY27 will be a weak year for the parent. Management\'s ₹4,800-5,000 cr budget looks out of reach after Q1 and was not repeated in the Q1 presentation. The positive surprise is the spool order, which lands mostly in FY28-29 and is half-owned.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: GREEN. Clean accounts and few one-offs; watch minorities and working capital',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', 'Operating cash flow ₹310 cr (FY23), ₹511 cr (FY24), ₹536 cr (FY25), ₹936 cr (FY26) against operating EBITDA ₹776-897 cr; FY26 was helped by lower inventory and receivables as revenue fell; FY22 was −₹283 cr as inventory doubled', 'Green'],
      ['One-off items', 'Exceptional items small: ₹10.4 cr labour-code charge in FY26 (pre-tax), +₹2 cr in FY24-25', 'Green'],
      ['Minorities', `Material and rising: ₹52 cr (FY26), ₹24.9 cr in Q1FY27 (23% of PAT). Screener\'s Net Profit is before them; we use profit to owners (RATNAMANI.patch.js) and forecast ₹${n0(nci[0])} / ₹${n0(nci[1])} / ₹${n0(nci[2])} cr`, 'Amber'],
      ['Other income and forex', 'Other income ₹122 cr in FY26 incl. ~₹45 cr forex gain (management); the company\'s "EBITDA" includes other income', 'Amber'],
      ['Working capital', 'Inventory 174 days, receivables 82 days (FY26); cash cycle ~210 days, normal for project pipe makers but heavy', 'Amber'],
      ['Tax rate', 'Effective 24.3% (FY26), 22.1% (Q1FY27)', 'Green'],
      ['Auditor and contingencies', 'Kantilal Patel & Co., unmodified opinions; tax disputes ₹45 cr; export obligations ₹637 cr under advance authorisation and EPCG', 'Green'],
    ], source: 'Annual Report FY26 (notes 28, 43; Board\'s report); Q4FY26 and Q1FY27 presentations; Screener.in' } },
    { callout: '**Accounting flag: GREEN.** Profit is mostly operating and converts to cash over the cycle; one-offs are small. Two things need care: the company\'s own EBITDA includes other income, and a growing share of group profit belongs to minority partners.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoters (the Sanghvi family) held ${n2(OH.categories.promoters)}%, foreign institutions ${n2(OH.categories.fii)}%, domestic institutions ${n2(OH.categories.dii)}% and the public ${n2(OH.categories.public)}%, across ${n0(OH.shareholders)} holders. Named holders at Mar-2026 (annual report; the Jun-2026 list was not available to us): ${OH.named.map(r => `${rup(r[0])} ${r[1]}%`).join('; ')}. ${rup(OH.history)} The family trust holds 52.16% after an inter-se promoter transfer that SEBI exempted from the takeover code on 21-Oct-2024; the total promoter stake did not change.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Mar-2024', 'Mar-2025', 'Sep-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '59.77', '59.77', '59.77', '59.77', '59.77'], ['Foreign institutions', '12.86', '11.63', '11.15', '10.60', '10.72'], ['Domestic institutions', '16.14', '18.80', '18.79', '19.45', '19.13'], ['Public and others', '11.22', '9.81', '10.28', '10.17', '10.39'],
  ], source: 'BSE shareholding pattern via Screener.in (public incl. government holdings)' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Conservative, debt-free family management, but heavy family control and high promoter pay',
  blocks: [
    { p: `Chairman and MD: ${rup(C.management.chairman)}. Joint MD: ${rup(C.management.jointMd)}. CEO: ${rup(C.management.ceo)}. Whole-time directors: ${rup(C.management.wtd)}. CFO: ${C.management.cfo}. Auditor: ${C.management.auditor}.` },
    { verdicts: [
      ['Balance sheet discipline', 'Good', 'Parent debt-free through two expansion waves; net treasury ~₹590 cr (Mar-2026)', 'Downside is cushioned.'],
      ['Capital allocation', 'Moderate', 'Adjacent bets (bearing rings, spools, Saudi) with partners; RFSS already profitable; ROCE fell from 28% to 18% as the parent slowed', 'Sensible, but minorities dilute the payoff.'],
      ['Guidance', 'Poor', 'FY27 standalone budget ₹4,800-5,000 cr (May-2026) vs a ₹741 cr Q1; RTL guidance cut to 10-15%; Saudi plant pushed out', 'Treat budgets as aspirations.'],
      ['Family control and pay', 'Poor', 'Five family members on the board; CMD pay 584x the median employee, Joint MD 405x, a WTD 344x (FY26)', 'High for a ~₹4,500 cr revenue company, though pay fell with profit.'],
      ['Disclosure', 'Moderate', 'No product split or volumes; calls only twice a year (no Q1 call)', 'Hard to track stainless vs carbon steel.'],
      ['Shareholder returns', 'Moderate', 'Dividend cut to ₹10 (from ₹14) "for conservation of resources"; no buybacks', 'Cash is kept for capex and bids.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY26 (board, remuneration annexure); Q4FY26 call; Q1FY27 presentation' },
  ],
};

const col = s => `${s.broker.split(' (')[0]} (${s.date.slice(8, 10)}-${s.date.slice(5, 7)})`;
const withEps = ST.filter(s => s.eps);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}: a weak FY27, then recovery led by spools',
  blocks: [
    { p: `Revenue {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}; operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (6.5% on net treasury plus ₹35 cr); interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax plus minorities {{as.taxRate.0|pct}} / {{as.taxRate.1|pct}} / {{as.taxRate.2|pct}} of PBT. EPS falls to ₹{{F.eps.0|n2}} in FY27E and grows ~${Math.round(epsCagr)}% a year from FY26's ₹${n2(A.eps[b])} to FY29E: FY29E is only ~5% above FY24's ₹88.9.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit (to owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. The engine holds working capital at FY26\'s ~36% of revenue, so growth absorbs cash (net treasury dips in FY28E).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates we could verify, standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n1(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n1(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'MNCL Q1FY27 update (10-Aug-2026; revenue ₹5,146 / 6,052 cr, EBITDA ₹858 / 1,011 cr for FY27-28E); Sharekhan Q3FY26 review (23-Feb-2026, before the Q4FY26 and Q1FY27 misses).' } },
    { callout: '**Where we differ.** We are close to MNCL on FY28E EPS but get there differently: lower revenue (no parent recovery to management\'s budget in FY27) and more spool profit after the ₹2,700 cr order (which MNCL\'s 10-Aug note predates). Sharekhan\'s February numbers (₹119.9 for FY28E) are stale: they assumed FY26 EPS of ₹90.8 against an actual ₹68.9.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
