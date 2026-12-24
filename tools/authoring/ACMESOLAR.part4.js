// ACME Solar report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./ACMESOLAR.ctx');
const { C, D, F, A, AS, n0, n1, n2, Q1, QS, bld, EPSADJ, QIPNET, SHARES_PREQIP } = X;
const OH = D.ownership, J = OH['Jun-26'], MR = OH['Mar-26'], DG = D.governance, ST = C.structure, Q1P = QS.find(q => q.q === 'Q1FY26'), Q4 = QS.find(q => q.q === 'Q4FY26');
const pcS = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v * 100))}%`;
const yoy = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;
const nw26 = A.netWorth[A.labels.indexOf('FY26')], nwAdj = [nw26, ...F.netWorth].map(v => v + QIPNET);
const roeAdj = F.pat.map((p, i) => p / ((nwAdj[i] + nwAdj[i + 1]) / 2) * 100);
const BR = n => D.street.brokers.find(b => b.broker.startsWith(n));
const SE = { mosl: { e: [3280, 6550], p: [870, 1710] }, hdfc: { e: [3117, 6174], p: [707, 1755] }, icici: { e: [2949, 5290], p: [538, 800] } };

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: 'Q1FY27: revenue +68%, profit +80%; batteries made ₹226 cr of revenue in their first full quarter',
  blocks: [
    { p: `In the Jun-2026 quarter (results 29-Jul-2026) ACME generated ${n0(Q1.mu)} MU (+23%) at a record ${Q1.cuf}% CUF from ${n0(Q1.mw)} MW; no new generation capacity was added. Revenue from operations was ₹${n0(Q1.sales)} cr (+68%), of which BESS ₹${Q1.bessRev} cr; operating EBITDA ₹${n0(Q1.ebitdaScr)} cr (+60%; margin ${n1(Q1.ebitdaScr / Q1.sales * 100)}%, lower because charging power for the batteries is an operating cost). Finance cost rose to ₹344 cr and depreciation to ₹155 cr as batteries were commissioned; profit was ₹235 cr (+80%), cash profit ₹390 cr.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Generation (MU)', n0(Q1P.mu), n0(Q4.mu), n0(Q1.mu), yoy(Q1.mu, Q1P.mu)], ['CUF (%)', n1(Q1P.cuf), n1(Q4.cuf), n1(Q1.cuf), '+2.4 pts'],
      ['Revenue from operations', n0(Q1P.sales), n0(Q4.sales), n0(Q1.sales), yoy(Q1.sales, Q1P.sales)], ['of which BESS', '0', 'small, n.d.', n0(Q1.bessRev), '–'],
      ['Operating EBITDA (Screener)', n0(Q1P.ebitdaScr), n0(Q4.ebitdaScr), n0(Q1.ebitdaScr), yoy(Q1.ebitdaScr, Q1P.ebitdaScr)],
      ['Other income (Screener)', '57', '171', '96', '+68%'], ['Finance cost / depreciation', '233 / 108', '337 / 123', '344 / 155', '+48% / +44%'],
      ['Profit before tax', '174', '190', '331', '+90%'], { hl: true, cells: ['**Profit to owners**', '**131**', '**139**', '**235**', '**+80%**'] },
    ], source: 'Q1FY27 presentation and results (29-Jul-2026); Screener.in quarterly results (Profit for EPS basis). Q4FY26 other income included ₹64 cr of hedging gains.' } },
    { exhibit: { type: 'table', title: 'What management said by 30-Sep-2026', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['FY27 additions', '1.5 GW targeted (May-2026), subject to timely transmission connectivity; Q1 call: Sigma 300 MW from Aug-26 (Neemuch), Urja One 190 MW from Sep/Oct-26, Platinum 150 MW Feb/Mar-27; SJVN 570 MW GNA Jun-27, NTPC 300 MW GNA Sep-27'],
      ['Batteries', '~10 GWh by Mar-27 (10,959 MWh plan); ~15 GWh ordered; ~600 MWh still open (uncontracted) in July, to be zero by year-end; batteries built early for FDRE sell short-term first, so at least 10-12 GWh will be in the short-term market each year for five years'],
      ['BESS revenue', '₹1,400 cr+ locked in for FY27 at ₹8-10/kWh for 70-80% of the volume; asked whether this could reach ₹2,000-2,500 cr from FY28, management would only confirm it on delivery'],
      ['Capex and funding', 'FY27 capex ₹15,000-20,000 cr; ₹6,000 cr+ of debt tied up for 700 MW FDRE (REC, PFC); QIP to prepone capex; net debt/run-rate EBITDA on operating plants to stay below ~5.5x'],
      ['Portfolio and bids', '8,070 MW + ~24 GWh; 10 GW + 25 GWh targeted by 2030; FDRE-IX LoA 300 MW at ₹6/kWh (25-Aug-2026)'],
    ], source: 'Q4FY26 call (8-May-2026); Q1FY27 presentation and call (29/30-Jul-2026); company announcements (Aug-2026)' } },
    { callout: `**What we take from it:** Q1 is the strongest solar quarter and the first with batteries at scale, so we do not annualise it. Our FY27E EBITDA of ₹${n0(F.ebitda[0])} cr needs ~₹${n0((F.ebitda[0] - Q1.ebitdaScr) / 3)} cr a quarter for Q2-Q4 (Q1 ₹${n0(Q1.ebitdaScr)} cr): ~₹${n0((bld[0].bEb - Q1.bessEbitda) / 3)} cr from batteries as they grow from 3.1 to ~11 GWh, and the rest from contracted plants plus 640 MW of FDRE from August.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audits, but a quarter of FY26 profit came from hedging gains and catch-up surcharges',
  blocks: [
    { p: 'Joint auditors (Walker Chandiok, A Prasad & Associates) gave unmodified opinions for FY25 and FY26. Things to know before using reported profit: (1) **derivative gains**: ₹130 cr of FY26 other income (₹64 cr in Q4) came from hedges and fair-value moves, not operations; (2) **late-payment surcharge**: ₹42 cr in FY26 as AP and Telangana cleared arrears (₹0.5 cr in FY25); (3) **deferred revenue**: ₹71 cr a year of government grants released into other income, non-cash, with ₹2,075 cr still on the balance sheet; (4) **exceptional items**: a ₹744 cr gain on selling 369 MW made FY24 profit ₹698 cr (₹64 cr adjusted); FY25 −₹21 cr and FY26 +₹2.7 cr (prepayment costs vs contingent consideration from old disposals); (5) **capitalised interest**: interest on plants under construction is added to CWIP (₹4,358 cr at Mar-26), not expensed; (6) **BESS** revenue is booked gross with charging power in operating cost, so margin falls as batteries grow while EBITDA rises. Tax is mostly current (₹168.5 cr of ₹178.9 cr in FY26).' },
    { exhibit: { type: 'table', title: 'From reported to "before one-offs" (₹ crore)', head: ['', 'FY25', 'FY26', 'Note'], wide: [3], rows: [
      ['Net profit to owners (reported)', '252', '499', 'Screener "Profit for EPS" (ACMESOLAR.patch.js)'],
      ['Less: gain on derivatives, after 26% tax', '–', `−${n0(X.ONEOFF.deriv * (1 - X.ONEOFF.t))}`, 'AR FY26 note 34 (₹130.25 cr pre-tax)'],
      ['Less: late-payment surcharge catch-up, after tax', '–', `−${n0(X.ONEOFF.lps * (1 - X.ONEOFF.t))}`, '₹42.07 cr less ~₹10 cr recurring'],
      ['Less / add: exceptional items (net)', '+17', '−3', 'AR FY26 note 39'],
      { hl: true, cells: ['**Profit before material one-offs**', '**~268**', `**${n0(EPSADJ.pat26)}**`, `**EPS ₹${n2(EPSADJ.eps26)} on ${n2(SHARES_PREQIP)} cr shares (reported ₹8.24)**`] },
      ['Memo: operating EBITDA (Screener)', '1,237', '1,785', 'No one-offs inside operating EBITDA; used as is for the EV/EBITDA median'],
    ], source: 'AR FY26 notes 34 and 39; Screener.in; GAM. Our forecasts carry no one-offs and no derivative gains.' } },
    { callout: '**Our approach:** forecasts carry no hedging gains, no catch-up surcharges and no exceptional items; other income is built from deposits, DSRA and NCD interest, the grant release and small recurring items. The P/E median uses FY26 profit before one-offs; the reported-basis median (house sampling) is a sensitivity row.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Manoj Kumar Upadhyay controls ACME through ACME Cleantech Solutions (holding company) and MKU Holdings (ultimate holding company). The promoter sold ₹505 cr of shares in the IPO and did not take part in the June-2026 QIP, so its stake fell from 83.29% to ${J.promoter.toFixed(2)}% while Indian institutions went from ${MR.dii.toFixed(2)}% to ${J.dii.toFixed(2)}%. ${OH.pledge} ${OH.freeFloat}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['ACME Cleantech Solutions (promoter, 50.47 cr shares)', J.promoter.toFixed(2) + '%'], ['Foreign portfolio investors', J.fii.toFixed(2) + '%'], ['Indian institutions (mutual funds, insurers)', J.dii.toFixed(2) + '%'],
    ['Public and others', (J.public + J.others).toFixed(2) + '%'], ['Shareholders (number)', n0(J.holders)],
  ], source: `BSE shareholding pattern (Jun-2026), Screener.in; AR FY26 (Mar-26 top holders: ${OH.top.split(': ')[1].split('. The')[0]})` } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder-run developer with good disclosure; watch the in-house EPC and the CFO seat',
  blocks: [
    { p: `${ST.promoter}. Management: ${ST.kmp}. Auditors: ${ST.auditors}. ${ST.spvs} Strengths: ${DG.positives.join('; ')}. To watch: ${DG.watch.join('; ')}.` },
    { verdicts: [
      ['Accounts', 'Good', 'Unmodified joint audit FY25-26; one-offs disclosed in notes; AA− ratings', 'No red flags, but read other income closely'],
      ['Execution', 'Good', 'FY25 and FY26 capacity delivered; BESS ahead of plan', 'Guidance has been credible; transmission is the risk'],
      ['Related parties', 'Watch', 'Group entities in EPC and O&M; capital creditors include related parties (note 29/41)', 'Capex cost per MW cannot be fully tested from outside'],
      ['Disclosure', 'Good', 'Project-wise PPA tables, BESS metrics, net debt split by operating vs CWIP each quarter', 'Better than most peers'],
      ['Minority shareholders', 'Watch', 'Promoter 71.4%, no pledge; QIP at ₹279.50 in Jun-2026; more equity likely if growth continues', 'Dilution risk; small dividend'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY25, AR FY26; quarterly presentations; GAM Research' },
  ],
};

const OB = AS.oiBuild.rows;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr; EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} in FY27-29E: above the street in FY27, below it in FY28`,
  blocks: [
    { p: `One capacity build (contracted MW × MU per MW × ₹/kWh, plus BESS sales): see the growth chapter. Capex ₹${F.capex.map(n0).join(' / ')} cr; depreciation at 3.0% of gross block (₹${F.dep.map(n0).join(' / ')} cr); finance cost expensed ₹${F.interest.map(n0).join(' / ')} cr (${AS._interestWhy.split('. ')[0].replace('Finance cost expensed: ', '')}); tax 26%; a ₹0.20 dividend a year. EPS is on 70.69 cr shares. The engine's book value leaves out the June QIP (₹${n0(QIPNET)} cr); including it, ROE is ${roeAdj.map(v => n1(v) + '%').join(' / ')}.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY24', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Screener.in (FY24-FY26, reported; FY24 includes the ₹744 cr asset-sale gain; FY26 EPS pro forma on 70.69 cr shares); GAM estimates (FY27-29E, no one-offs)' } },
    { exhibit: { type: 'table', title: 'Other income, built from its parts (₹ crore)', head: ['Item', 'FY26A', ...F.years, 'Basis'], wide: [4], rows: [
      ['Gain on derivative instruments (one-off)', n1(AS.oiBuild.fy26Derivative), '0', '0', '0', 'Hedging and fair-value gains; not forecast'],
      ...OB.map(([name, v, why], i) => [name, n1(AS.oiBuild.fy26[i]), ...v.map(n0), why]),
      { hl: true, cells: ['**Other income**', '**482**', ...F.otherIncome.map(v => `**${n0(v)}**`), AS.oiBuild.check] },
    ], source: 'AR FY26 note 34; Q1FY27 presentation; GAM. Screener FY26 ₹482 cr vs company ₹483.7 cr.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore)', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      { hl: true, cells: ['**GAM EBITDA**', ...F.ebitda.map(v => `**${n0(v)}**`)] },
      [`Motilal Oswal (${BR('Motilal').date.slice(8)}-Jul-2026)`, ...SE.mosl.e.map(n0), 'n.d.'], [`HDFC Securities (${BR('HDFC').date.slice(8)}-May-2026)`, ...SE.hdfc.e.map(n0), 'n.d.'], ['ICICI Securities (1-Feb-2026)', ...SE.icici.e.map(n0), 'n.d.'],
      { hl: true, cells: ['**GAM net profit**', ...F.pat.map(v => `**${n0(v)}**`)] },
      ['Motilal Oswal adj. PAT', ...SE.mosl.p.map(n0), 'n.d.'], ['HDFC Securities APAT', ...SE.hdfc.p.map(n0), 'n.d.'], ['ICICI Securities PAT', ...SE.icici.p.map(n0), 'n.d.'],
      ['GAM operating capacity, year end (MW)', ...bld.map(r => n0(r.endMw))],
    ], source: 'Broker notes as cited in the Street chapter (DSIJ summary for MOSL; HDFC Securities PDF; ICICI Securities PDF). HSBC and Nuvama estimates not public.' } },
    { callout: `**Where we differ, and why:** FY27E EBITDA is ~${Math.round((F.ebitda[0] / SE.mosl.e[0] - 1) * 100)}% above Motilal Oswal because we take management's ₹1,400 cr+ of locked BESS revenue (₹${n0(bld[0].bRev)} cr in total) at face value. FY28E is ${Math.round((1 - F.ebitda[1] / SE.mosl.e[1]) * 100)}% below MOSL and ${Math.round((1 - F.ebitda[1] / SE.hdfc.e[1]) * 100)}% below HDFC because we assume transmission keeps slipping (1,800 MW a year, not all ~3,900 MW of PPA-signed capacity by FY28) and BESS spreads narrow. The gaps widen at the profit line (FY27E ${pcS(F.pat[0] / SE.mosl.p[0] - 1)} and FY28E ${pcS(F.pat[1] / SE.mosl.p[1] - 1)} vs MOSL): every rupee of EBITDA we add or remove falls almost straight to profit, because depreciation and interest are set by capex and debt, not by revenue.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts, roeAdj };
