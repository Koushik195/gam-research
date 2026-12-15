// NTPC Green report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./NTPCGREEN.ctx');
const { C, D, F, AS, n0, n1, n2, Q1, QS, bld, ebSep, EPSADJ } = X;
const O = C.ops.q1fy27, OH = D.ownership, CT = OH.categories, DG = D.governance, BD = C.board, Q1P = QS.find(q => q.q === 'Q1FY26'), Q4 = QS.find(q => q.q === 'Q4FY26');
const yoy = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;
const HD = D.street.brokers.find(b => /HDFC/.test(b.broker)), hdE = [6342, 10687, 14735], hdP = [1216, 2912, 3865], ntpcP = [850, 1250, 1700];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: 'Q1FY27: revenue +63% and EBITDA +64% as March\'s 2.8 GW started earning; profit +38% as interest and depreciation caught up',
  blocks: [
    { p: `In the Jun-2026 quarter (results 22-Jul-2026) the group generated ${n0(Q1.groupMu)} MU (+65%) from ${n0(Q1.groupMw)} MW. Revenue was ₹${n0(Q1.sales)} cr (+63%) and operating EBITDA ₹${n0(Q1.ebitdaScr)} cr (+64%, an ${Math.round(Q1.ebitdaScr / Q1.sales * 100)}% margin): the first quarter with Khavda-I and -II, Bhadla-II and the rest of FY26's last-week capacity running. Below EBITDA the build-out showed: finance cost ₹${n0(O.finance)} cr (+67%) and depreciation ₹${n0(O.dep)} cr (+54%). Other income fell to ₹${n1(O.otherIncome)} cr (Q1FY26 included ₹${n1(O.ipoInterestPrior)} cr of interest on IPO money) while the JV share rose to ₹${n1(O.jvShare)} cr (₹${n1(O.jvSharePrior)} cr). Profit was ₹${n0(O.pat)} cr (+38%), EPS ₹0.36. Only 595 MW was added in the quarter (195 MW consolidated, 350 MW at Ayana); debt reached ₹${n0(O.debt)} cr (debt to equity ${C.debt['Jun-26'].debtEquity}x).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Group capacity incl. JVs (MW)', 'n.d.', n0(Q4.groupMw), n0(Q1.groupMw), '–'], ['Group generation (MU)', n0(Q1P.groupMu), '–', n0(Q1.groupMu), yoy(Q1.groupMu, Q1P.groupMu)],
      ['Revenue', n0(Q1P.sales), n0(Q4.sales), n0(Q1.sales), yoy(Q1.sales, Q1P.sales)], ['Operating EBITDA (Screener)', n0(Q1P.ebitdaScr), n0(Q4.ebitdaScr), n0(Q1.ebitdaScr), yoy(Q1.ebitdaScr, Q1P.ebitdaScr)],
      ['Other income incl. JV share (Screener)', '89', '48', '44', '−51%'], ['Finance cost / depreciation', '193 / 223', '257 / 318', '322 / 343', '+67% / +54%'],
      ['Profit before tax', '277', '247', '368', '+33%'], { hl: true, cells: ['**Profit to owners**', `**${Q1P.pat}**`, `**${Q4.pat}**`, `**${Q1.pat}**`, `**${yoy(O.pat, O.patPrior)}**`] },
      ['Memo: "basal" EBITDA incl. proportionate JVs (company)', '–', '–', n0(Q1.basalEbitdaInclJv), '–'],
    ], source: 'Q1FY27 results (22-Jul-2026); Screener.in quarterly results; Energetica India 25-Jul-2026' } },
    { exhibit: { type: 'table', title: 'What management said by 30-Sep-2026', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['FY27 additions', '7-8 GW for the group (~1.9 GW via JVs); CMD: "7 GW with storage is better than 8 GW without" (Analysts\' Meet, 27-Jul-2026)'],
      ['Transmission', 'Firm connectivity for 57% of FY27 capacity plus 38% on temporary GNA; 88% firm for FY28, 84% for FY29'],
      ['Contracts', 'PPAs signed for 79% / 71% / 66% of FY27 / FY28 / FY29 planned capacity; bids only above threshold returns; pipeline trimmed 32 → 30 GW'],
      ['Capex and funding', '₹35,800 / 46,000 / 48,000 cr for FY27-29 at 80:20; up to ₹5,000 cr of FY27 bonds approved'],
      ['Portfolio', `30,413 MW at Jun-26: ${n0(Q1.groupMw)} operating, 16,318 contracted and awarded, 3,424 pipeline`],
      ['Storage and new lines', '~1 GW co-located BESS under tender, ~4 GW planned; a new SPV for captive (C&I) projects approved with Q1 results'],
    ], source: 'NTPC Q4FY26 call (23-May-2026); NTPC Analysts\' Meet (27-Jul-2026); NGEL Q1FY27 results' } },
    { callout: `**What we take from it:** Q1 is the best solar quarter (FY26's Q2-Q3 revenue ran at 88-96% of Q1), so we do not annualise it. Our FY27E EBITDA of ₹${n0(F.ebitda[0])} cr needs ~₹${n0((F.ebitda[0] - Q1.ebitdaScr) / 3)} cr a quarter for Q2-Q4, below Q1's ₹${n0(Q1.ebitdaScr)} cr; profit of ₹${n0(F.pat[0])} cr needs only ₹${n0((F.pat[0] - Q1.pat) / 3)} cr a quarter because interest keeps rising as projects reach COD. The 595 MW added in Q1 against a 7-8 GW year is the number to watch.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but IPO interest, capitalised interest and deferred tax all flatter today\'s profit',
  blocks: [
    { p: 'FY26 accounts carry an unmodified audit opinion. Six things to know before using reported profit: (1) **IPO interest**: ₹165 cr in FY25 and ₹89 cr in FY26 came from deposits of unspent IPO money (₹61 cr in Q1FY26 alone); it is gone; (2) **capitalised interest**: 48% of FY26 interest (₹826 cr of ₹1,713 cr) went into project cost, not the P&L; it reaches the P&L as depreciation over 25 years and as interest once the plants run; (3) **tax** is all deferred (no current tax in FY26) because tax depreciation is accelerated; book tax was 23.6% of PBT; (4) **one-off revenue items**: FY26 revenue was cut by ₹44 cr for tariff reductions, ₹30 cr of it for earlier years, and included ₹10 cr of change-in-law compensation (CERC annuities, recurring); (5) **liquidated damages** of ₹31 cr from contractors sat in other income; (6) **JV share** (₹20 cr in FY26, ₹29 cr in Q1FY27) comes mostly from Ayana, whose FY26 accounts were unaudited when NGEL closed its books. Minorities are tiny (₹2 cr) and we patch profit to the owners\' basis; EPS is on the 842.63 cr shares in issue since the IPO.' },
    { exhibit: { type: 'table', title: 'From reported to "before one-offs" (₹ crore)', head: ['', 'FY25', 'FY26', 'Note'], wide: [3], rows: [
      ['Net profit to owners (reported)', '475', '523', 'Screener "Profit for EPS" (NTPCGREEN.patch.js)'],
      ['Less: interest on IPO money, after 25% tax', '−124', '−67', 'AR FY26 note 31 (₹165 cr / ₹89 cr pre-tax)'],
      ['Less: liquidated damages, after tax', 'n.d.', '−23', 'AR FY26 note 31 (₹31 cr pre-tax)'],
      ['Add: tariff cut for earlier years, after tax', '–', '+22', 'AR FY26 (₹29.7 cr of the ₹44.1 cr cut relates to FY25 and before)'],
      { hl: true, cells: ['**Profit before material one-offs**', '**~351**', `**${n0(EPSADJ.pat26)}**`, `**EPS ₹${n2(EPSADJ.eps26)} (FY26) vs ₹0.62 reported**`] },
      ['Memo: operating EBITDA before the earlier-year tariff cut', '1,920', n0(EPSADJ.eb26), 'Used for the base EV/EBITDA median (immaterial: +1.2%)'],
    ], source: 'AR FY26 notes 30-31; Screener.in; GAM. Our forecasts carry no one-offs.' } },
    { callout: `**Our approach:** forecasts carry no IPO interest and no one-off revenue items; other income is built from its parts (deposits, contractor-advance interest, surcharges and a third of FY26's LDs, plus the JV share). The base valuation medians use earnings before the one-offs (FY26 EBITDA ₹${n0(EPSADJ.eb26)} cr, EPS ₹${n2(EPSADJ.eps26)}); reported figures are sensitivity rows and leave the medians ${EPSADJ.same ? 'unchanged' : 'almost unchanged'}. The judgement to watch is capitalised interest: if commissioning slips, interest stays in CWIP longer and FY27-28 profit looks better than the cash.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.trend} ${OH.mpsNote}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['NTPC Ltd (promoter, 750 cr shares)', CT.promoters.toFixed(2) + '%'], ['Foreign portfolio investors', CT.fii.toFixed(2) + '%'], ['Indian institutions (mutual funds, insurers)', CT.dii.toFixed(2) + '%'],
    ['Public and others', CT.public.toFixed(2) + '%'], ['Shareholders (number)', n0(OH.shareholders)],
  ], source: 'BSE shareholding pattern (Jun-2026), Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a PSU run from NTPC; clean books, thin disclosure and a parent that is also partner, contractor and buyer',
  blocks: [
    { p: `Chairman and Managing Director ${BD.cmd}; CEO ${BD.ceo}; CFO ${BD.cfo}; ${BD.director} sits on the board; company secretary ${BD.cs}. ${DG.board} ${DG.audit} ${DG.relatedParties} ${DG.capitalAllocation}` },
    { verdicts: [
      ['Accounts', 'Good', 'Unmodified audit (FY26); 100% collections; CRISIL AAA reaffirmed 2-Jun-2026', 'No red flags in the numbers'],
      ['Execution', 'Weak so far', 'FY26 guidance 6 → 5 → 4.2 GW delivered; Q1FY27 595 MW', 'Management guidance needs a haircut'],
      ['Related parties', 'Watch', 'NTPC is promoter, EPC/consultancy counterparty and intermediary buyer; ₹9.98 cr of the 2022 asset transfer still payable', 'Terms look arm\'s-length (CPSE rules) but cannot be tested from outside'],
      ['Disclosure', 'Thin', 'No project tariffs, counterparty split or consolidated generation; no stand-alone results call (NGEL is covered in NTPC\'s calls)', 'Analysts must estimate realisation'],
      ['Minority shareholders', 'Watch', 'NTPC 89.01%; public float 11%; no dividend; equity needs ahead (NTPC infusion, QIP or OFS)', 'Dilution and overhang risk'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; CRISIL; NTPC calls; GAM Research' },
  ],
};

const OB = AS.oiBuild.rows;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr; EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} in FY27-29E, well below the street`,
  blocks: [
    { p: `One capacity build (average MW × MU per MW × ₹/kWh): see the growth chapter. Capex ₹${F.capex.map(n0).join(' / ')} cr; depreciation at 3.0% of gross block (₹${F.dep.map(n0).join(' / ')} cr); finance cost expensed ₹${F.interest.map(n0).join(' / ')} cr (~6.9% on average debt less 35-42% capitalised); tax 22% (25.17% on profit before the JV share); no dividend and no new equity. Net debt including capital creditors reaches ~₹${n0(Math.round(-F.treasury[2] / 1000) * 1000)} cr by FY29E.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY24', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Screener.in (FY24-FY26, reported); GAM estimates (FY27-29E, no one-offs)' } },
    { exhibit: { type: 'table', title: 'Other income, built from its parts (₹ crore)', head: ['Item', 'FY26A', ...F.years, 'Basis'], wide: [4], rows: [
      ['Interest on unspent IPO money (one-off)', n1(AS.oiBuild.fy26Ipo), '0', '0', '0', 'Proceeds fully used by Sep-2025'],
      ...OB.map(([name, v, why], i) => [name, n1(AS.oiBuild.fy26[i]), ...v.map(n0), why]),
      { hl: true, cells: ['**Other income (Screener basis)**', '**221**', ...F.otherIncome.map(v => `**${n0(v)}**`), AS.oiBuild.check] },
    ], source: 'AR FY26 note 31 (before ₹24.5 cr moved to CWIP, as Screener shows it); Q1FY27 results; GAM' } },
    { exhibit: { type: 'table', title: 'GAM vs the street and NTPC\'s report (₹ crore)', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      { hl: true, cells: ['**GAM EBITDA**', ...F.ebitda.map(v => `**${n0(v)}**`)] }, [`${HD.broker} EBITDA (${HD.date.slice(8)}-May-2026)`, ...hdE.map(n0)], ['GAM vs HDFC', ...F.ebitda.map((v, i) => `${Math.round((v / hdE[i] - 1) * 100)}%`)],
      { hl: true, cells: ['**GAM net profit**', ...F.pat.map(v => `**${n0(v)}**`)] }, [`${HD.broker} adjusted PAT`, ...hdP.map(n0)], ['NTPC report: NGEL PAT assumption', ...ntpcP.map(n0)],
      ['GAM consolidated capacity, year end (MW)', ...bld.map(r => n0(r.end))],
    ], source: 'HDFC Securities Q4FY26 update (25-May-2026; initiation 17-Mar-2026); GAM NTPC initiation (NGEL assumption, 30-Sep-2026 basis); ICICI Securities (Oct-2025): run-rate EBITDA ₹3,700 cr on 7.6 GW, "locked-in" ₹12,800 cr' } },
    { callout: `**Where we differ, and why:** we are ~40% below HDFC on EBITDA because we take ~4-5.5 GW a year of consolidated additions, not ~8 GW, and we start from Q1FY27's run-rate (₹${n0(Q1.ebitdaScr)} cr a quarter); HDFC's FY27E (₹6,342 cr) would need ~₹1,780 cr a quarter for the rest of the year. Our profit is also below the ₹850 / 1,250 / 1,700 cr our NTPC report assumed for NGEL: that was a top-down path inside NTPC's consolidated model (where NGEL is valued at market less 20%, so it does not drive NTPC's target); the bottom-up build here expenses more interest as each project reaches COD. At NTPC's 89% share the gap is ₹${n0((ntpcP[0] - F.pat[0]) * 0.89)}-${n0((ntpcP[2] - F.pat[2]) * 0.89)} cr a year, under 2% of NTPC's profit.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
