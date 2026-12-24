// Pfizer Ltd report, part 4: Q1FY27 & momentum, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./PFIZER.ctx');
const { C, D, F, AS, n0, n1, Q1, FY26, TR, BL, LBL, LINES, build, oiTreas, openCash, oi26, treas26, yieldOpen26, yieldAvg26, yieldAvg25, ttmOi, netCash26, idir, nb, isec, SQ, cb, growthExMp } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27');
const g = (a, c) => `${c >= a ? '+' : '−'}${Math.abs((c / a - 1) * 100).toFixed(1)}%`;
const bp = (a, c) => `${c >= a ? '+' : '−'}${Math.abs(Math.round((c - a) * 100))}bp`;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: revenue +8.3%, EBITDA +18%, margin 37.9% on lower staff costs; then Minipress XL went',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue from operations', n0(q0.revenue), n0(q1.revenue), g(q0.revenue, q1.revenue)],
      ['Gross margin', `${q0.grossMarginPct}%`, `${q1.grossMarginPct}%`, bp(q0.grossMarginPct, q1.grossMarginPct)],
      ['Employee cost (% of revenue)', `${q0.employeePct}%`, `${q1.employeePct}%`, '−14.3% in rupees'],
      ['Other expenses (% of revenue)', `${q0.otherExpPct}%`, `${q1.otherExpPct}%`, '−3.0% in rupees'],
      ['EBITDA (before other income)', n0(q0.ebitda), n0(q1.ebitda), g(q0.ebitda, q1.ebitda)],
      ['  margin', `${q0.ebitdaMarginPct}%`, `${q1.ebitdaMarginPct}%`, bp(q0.ebitdaMarginPct, q1.ebitdaMarginPct)],
      ['Other income', n0(q0.otherIncome), n0(q1.otherIncome), g(q0.otherIncome, q1.otherIncome)],
      ['Depreciation / finance cost', `${q0.dep} / ${q0.interest}`, `${q1.dep} / ${q1.interest}`, ''],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${g(q0.pat, q1.pat)}**`] },
      ['EPS (₹)', n1(q0.eps), n1(q1.eps), g(q0.eps, q1.eps)],
      ['Memo: Bloomberg consensus revenue / EBITDA / PAT', '', `${n0(Q1.consensus.revenue)} / ${n0(Q1.consensus.ebitda)} / ${n0(Q1.consensus.pat)}`, 'Revenue and EBITDA beat; PAT 1% short (lower other income)'],
    ], source: 'Screener.in quarterly results (filed 28-Jul-2026); Indian Pharma Post (28-Jul-2026); Nirmal Bang and ICICI Direct Q1FY27 notes' } },
    { bullets: [
      '**Growth from the newer products.** IQVIA: Eliquis +29%, Meronem +17%, Magnex +107%, Prevenar 20 ~₹39 cr; Becosules, Mucaine and Minipress XL declined and Prevenar 13 was flat (ICICI Direct).',
      '**Margin from costs, not gross margin.** Gross margin −173bp to 63.2% (Nirmal Bang: higher raw-material costs); employee costs −14.3% after the field-force separation for the Cipla brands; other expenses −3.0%.',
      '**Other income lower:** ₹45 cr against ₹67 cr in Q1FY26, as the ₹752 cr of FY25 dividends paid in Jul-2025 and lower deposit rates cut treasury income.',
      '**Since the quarter:** the ₹75 dividend (₹343 cr) was paid from 4-Aug-2026; on 7-Sep-2026 Pfizer stopped selling Minipress XL and agreed a US$13.9 mn payment from Pfizer Inc; the stock fell 6% on 8-Sep and closed at ₹3,875 on 30-Sep, 20% below its weekly close of ₹4,824 on 31-Jul.',
    ] },
    { callout: '**Why it matters:** Pfizer holds no earnings calls (the last transcript on file is from Aug-2020) and gives no guidance, so the market reads the company through quarterly numbers and stock-exchange filings. The three broker notes standing on 30-Sep-2026 were written in late July, before the Minipress XL news, and none had been revised by 30-Sep that we could find.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts and strong cash, but one-offs in four of the last five years and other income at 18% of profit',
  blocks: [
    { bullets: [
      `**One-offs are frequent.** Exceptional items moved EPS by more than 5% in FY23 (Upjohn gain, net ₹33 cr), FY25 (Thane, ₹172.8 cr) and FY26 (separation and labour codes, −₹49.2 cr); FY27 will carry the Minipress lump sum (~₹131 cr before tax). We value and forecast on EPS before exceptional items (FY26: ₹${n1(FY26.epsBeforeExceptional)} vs ₹${n1(FY26.epsReported)} reported).`,
      `**Other income is ${Math.round(oi26.total / FY26.pbtBeforeExceptional * 100)}% of profit before tax** (FY26: ₹${n0(oi26.total)} cr, of which ₹${n0(treas26)} cr interest on deposits and ₹10.5 cr interest on a tax refund, a one-off). It falls if rates fall or the payout rises.`,
      `**Cash conversion.** Operating cash flow was ₹${n0(FY26.cfo)} cr in FY26 (${Math.round(FY26.cfo / FY26.pat * 100)}% of profit), helped by a net tax refund of ₹${n1(-FY26.incomeTaxPaidNet)} cr; in FY25, with ₹156 cr of tax paid, it was ₹660 cr (86% of profit, 106% of profit before the Thane gain). Cash generated before tax was ₹953 cr (105% of EBITDA).`,
      '**Inventory write-downs:** ₹28.5 cr in FY26 (₹11.3 cr in FY25), inside materials cost; inventory is ~195 days of cost.',
      '**Goodwill:** ₹527 cr from the Wyeth amalgamation, not amortised; tested for impairment every year; no impairment so far.',
      '**Auditor:** B S R & Co. LLP, unmodified opinion; key audit matters: revenue cut-off and pending tax, pricing (DPCO) and regulatory litigation.',
    ] },
    { callout: '**Accounting flag: GREEN.** Conventional accounts: no debt, no capitalised development, exceptional items shown separately and explained. What needs reading is outside the operating line: the record of one-offs tied to the parent\'s portfolio moves, the treasury share of profit and the long-running pricing disputes.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Pfizer Inc owns ${OH.promoters.toFixed(2)}% through seven group companies: ${OH.promoterEntities}. The free float is ${n1(100 - OH.promoters)}% (~₹${n0(X.mcap * (100 - OH.promoters) / 100)} cr at the 30-Sep close). Indian institutions hold ${OH.diis}%, foreign portfolio investors ${OH.fiis}% and individuals and others ${OH.public}% (${n0(OH.shareholders)} shareholders, Jun-2026). There is no pledge.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns Pfizer Ltd (Jun-2026)', head: ['Holder', 'Stake', 'Comment'], wide: [2], rows: [
    { hl: true, cells: ['**Pfizer Inc group (seven companies)**', `**${OH.promoters.toFixed(2)}%**`, 'Unchanged for years; FY26 dividends received ₹483 cr'] },
    ['Domestic institutions (mutual funds, insurers)', `${OH.diis}%`, 'Up from 15.2% (Dec-2023)'],
    ['Foreign portfolio investors', `${OH.fiis}%`, 'Down from 3.0% (Dec-2023) and 2.8% (Mar-2026)'],
    ['Individuals and others', `${OH.public}%`, `${n0(OH.shareholders)} shareholders`],
  ], source: 'BSE shareholding pattern via Screener.in (Jun-2026); AR FY26 note 37' } },
  { callout: `**Liquidity: thin.** ${OH.liquidity}. A ₹100 cr position is about a week of normal volume. The parent could raise its stake to 75% without a delisting (minimum public shareholding), which is one reason the stock is often discussed as a delisting candidate; nothing of the kind has been announced, and we put no value on it.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a well-run subsidiary with an independent-majority board, but no calls and a parent that moves brands',
  blocks: [
    { p: 'Pfizer Ltd is run by Managing Director Meenakshi Nevatia, CFO and Executive Director Amit Agarwal and Executive Director (Plant Operations) P. Rengan. The board has seven members: the three executives, Chairman Pradip Shah (non-executive, non-independent since Nov-2024 after serving as an independent director) and three independent directors (Meena Ganesh, L. Krishnakumar, Sonia Singh). The MD earned ₹9.77 cr in FY26 (+3.0%), 73x the median employee; median pay rose 15.2%. The company has not held an earnings call since Aug-2020.' },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Evidence'], wide: [2], rows: [
      ['Control and board', 'AMBER', '63.92% parent control; 3 of 7 directors independent; chairman non-independent'],
      ['Related parties', 'AMBER', 'No royalty; ₹572 cr of purchases and ₹142 cr of service income with the group, at arm\'s length per the AR'],
      ['Portfolio moves by the parent', 'RED', 'Upjohn brands (FY23) and Minipress XL (Sep-2026) moved out for Pfizer Inc\'s global reasons; the trademark value went to the parent (Novartis paid Pfizer Inc ₹1,250 cr)'],
      ['Disclosure and communication', 'AMBER', 'No calls since Aug-2020; no unit or brand revenue; filings are timely'],
      ['Capital allocation and minorities', 'GREEN', 'No acquisitions; specials after asset sales; higher regular dividend from FY26'],
      ['Accounts and audit', 'GREEN', 'B S R & Co.; unmodified opinion; key audit matters: revenue cut-off, litigation'],
      ['Pay', 'AMBER', 'MD ₹9.77 cr, 73x the median employee'],
    ], source: 'AR FY26 (board, remuneration annexure, note 37, auditor\'s report); Medical Dialogues (8-Sep-2026); Screener.in concall list' } },
    { callout: '**Overall: AMBER.** The company is run competently and pays minorities their share of cash. But the shareholder owns a licence to sell what Pfizer Inc chooses to send, and the parent has twice taken established brands out of the listed company. Our wording is careful: these were the parent\'s global decisions, disclosed and lawful; we found no regulatory action or allegation by 30-Sep-2026.' },
  ],
};

const SF = [['ICICI Direct (29-Jul-26)', idir], ['Nirmal Bang (28-Jul-26)', nb], ['ICICI Securities (28-Jul-26)', isec]];
const est = (s, k2, f) => (s?.[k2] ? ['FY27E', 'FY28E'].map(y => (s[k2][y] != null ? f(s[k2][y]) : '–')).join(' / ') : '–');
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}; FY28E ${Math.abs(Math.round((F.eps[1] / idir.eps.FY28E - 1) * 100))}% below ICICI Direct because Minipress XL is gone`,
  blocks: [
    { p: `We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr for FY27-29E (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; ${growthExMp.map(n1).join('% / ')}% without Minipress XL), EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} (+{{F.epsGrowth.0|pct}} / +{{F.epsGrowth.1|pct}} / +{{F.epsGrowth.2|pct}} on reported FY26 EPS of ₹157.9; ${n1(X.epsCagrFwd)}% a year on EPS before one-offs of ₹165.9). All three broker notes predate the Minipress XL exit. Against ICICI Direct we are ~${Math.abs(Math.round((F.sales[1] / idir.sales.FY28E - 1) * 100))}% lower on FY28E revenue and ${Math.abs(Math.round((F.eps[1] / idir.eps.FY28E - 1) * 100))}% lower on EPS; against Nirmal Bang we are close (FY28E EPS ₹${n1(nb.eps.FY28E)}). We found no consensus figure published by 30-Sep-2026.` },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026; FY27E / FY28E)', head: ['', 'GAM', ...SF.map(s => s[0])], wide: [0], rows: [
      ['Revenue (₹ cr)', `${n0(F.sales[0])} / ${n0(F.sales[1])}`, ...SF.map(([, s]) => est(s, 'sales', n0))],
      ['EBITDA (₹ cr)', `${n0(F.ebitda[0])} / ${n0(F.ebitda[1])}`, ...SF.map(([, s]) => est(s, 'ebitda', n0))],
      ['EPS (₹)', `${n1(F.eps[0])} / ${n1(F.eps[1])}`, ...SF.map(([, s]) => est(s, 'eps', n1))],
    ], source: 'GAM; ICICI Direct (29-Jul-2026); Nirmal Bang (28-Jul-2026); ICICI Securities (10-Jul-2026 annual-report note via DSIJ; 28-Jul note not readable)' } },
    { exhibit: { type: 'table', title: 'Revenue build by line (₹ crore)', head: ['Line', 'FY26', ...YRSL(), 'Why'], wide: [5], rows: [
      ...LINES.map(k => [LBL[k], n0(BL.base[k]), ...build[k].map(n0), k === 'products' ? `+${BL.growth.products.join('% / +')}%: IQVIA +12.9% (MAT Jun-26), Q1FY27 revenue +8.3%` : k === 'minipress' ? 'Our estimate of FY26; 159 days in FY27E, nil after' : 'Group service income held flat (−7% in FY26)']),
      { hl: true, cells: ['**Revenue (model)**', `**${n0(FY26.revenue)}**`, ...F.sales.map(v => `**${n0(v)}**`), 'Checked against the model in PFIZER.ctx.js'] },
    ], source: 'AR FY26 note 22; IQVIA via ICICI Direct; GAM (assumptions.json)' } },
    { exhibit: { type: 'table', title: 'Our main assumptions and why', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', 'Q1FY27 37.9%; Minipress exit and launch spending; brokers 35.8-36.6%'],
      ['Capex incl. leases (₹ cr)', ...AS.capex.map(n0), 'Cash capex ₹25-28 cr plus leases'],
      ['Tax rate', ...AS.taxRate.map(t => t + '%'), 'FY26 26.0%, Q1FY27 26.1%'],
      ['Payout', ...AS.payout.map(t => t + '%'), 'FY26 ₹75 = 45% of EPS before one-offs; no specials assumed'],
    ], source: 'GAM Research (assumptions.json)' } },
    { exhibit: { type: 'table', title: 'Other income: built from its parts (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Opening cash (FY26: Mar-25 cash and bank; forecasts: net cash)', n0(cb.FY25), ...openCash.map(n0), 'FY27E: Mar-26 cash and bank ₹3,111 cr less ₹22 cr earmarked and ₹70 cr of leases and borrowings; then the model\'s year-end net cash'],
      ['Yield on opening balance', `${yieldOpen26.toFixed(2)}%`, ...AS.treasuryYield.map(x => x.toFixed(2) + '%'), `Average-balance yield ${yieldAvg25.toFixed(1)}% (FY25), ${yieldAvg26.toFixed(1)}% (FY26); deposit rates lower; FY27E opening still holds the ₹343 cr dividend paid in Aug-2026`],
      ['Interest on deposits and other balances', n0(treas26), ...oiTreas.map(n0), 'Yield × opening balance'],
      ['Other recurring income', '11.7', ...AS.otherIncome.map(n0), 'Insurance claims and others; FY26 excludes ₹10.5 cr of tax-refund interest'],
      { hl: true, cells: ['**Total other income (model)**', `**${n0(oi26.total)}**`, ...F.otherIncome.map(v => `**${n0(v)}**`), `Twelve months to Jun-26: ₹${n0(ttmOi)} cr; Q1FY27 ₹45 cr`] },
    ], source: 'AR FY26 notes 11 and 23; Screener.in quarterly schedules; GAM (checked in PFIZER.ctx.js)' } },
  ],
};
function YRSL() { return X.YRS; }

module.exports = { guidance, quality, ownership, governance, forecasts };
