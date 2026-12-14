// JWL report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts.
const X = require('./JWL.ctx');
const { C, D, F, A, n0, n1, n2, pc, rup, SQ, b, epsSep, ex26, BL } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q4 = SQ.find(q => q.q === 'Q4FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), Q1 = C.q1fy27, G = C.guidance, FY = C.fy26, GV = C.governance;
const mg = q => `${n1(q.ebitda / q.rev * 100)}%`, ch = (a, c) => pc((c / a - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: revenue up 46% on a very weak base, but the margin slipped below 10%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'On Q1FY26', 'On Q4FY26'], rows: [
      ['Revenue', n0(q0.rev), n0(q4.rev), n0(q1.rev), ch(q0.rev, q1.rev), ch(q4.rev, q1.rev)],
      ['EBITDA (Screener basis)', n0(q0.ebitda), n0(q4.ebitda), n0(q1.ebitda), ch(q0.ebitda, q1.ebitda), ch(q4.ebitda, q1.ebitda)],
      ['EBITDA margin', mg(q0), mg(q4), mg(q1), '', ''],
      { hl: true, cells: ['**Net profit (owners)**', `**${n1(q0.pat)}**`, `**${n1(q4.pat)}**`, `**${n1(q1.pat)}**`, `**${ch(q0.pat, q1.pat)}**`, `**${ch(q4.pat, q1.pat)}**`] },
      ['EPS (₹)', n2(q0.eps), n2(q4.eps), n2(q1.eps), '', ''],
      ['Wagons sold', n0(q0.wagons), n0(q4.wagons), n0(q1.wagons), ch(q0.wagons, q1.wagons), ch(q4.wagons, q1.wagons)],
      ['Wheelsets sold', n0(q0.wheelsets), n0(q4.wheelsets), n0(q1.wheelsets), ch(q0.wheelsets, q1.wheelsets), ch(q4.wheelsets, q1.wheelsets)],
      ['Order book', n0(q0.ob), n0(q4.ob), n0(q1.ob), ch(q0.ob, q1.ob), ch(q4.ob, q1.ob)],
    ], source: 'Screener.in (consolidated quarters); Q1FY27 presentation (14-Aug-2026)' } },
    { bullets: [
      `**Materials ate the growth.** Raw material was ${n1(Q1.rmPct)}% of revenue against ${n1(Q1.rmPctQ1fy26)}% a year earlier. Revenue rose ₹211 cr; EBITDA rose ₹5 cr.`,
      '**The parent did better than the group.** Standalone profit rose 16% to ₹38.0 cr; subsidiaries and joint ventures took ~₹12 cr off it.',
      '**Against the year we need:** Q1 delivered ~21% of our FY27E revenue and ~16% of our FY27E EPS, so the rest of the year must be clearly better. Management says improvement starts in Q2.',
    ] },
    { exhibit: { type: 'table', title: 'What management says, and what we model', head: ['Item', 'Guidance', 'Our model'], wide: [1, 2], rows: [
      ['Wagons', rup(G.wagons), `~5,800 wagons in FY27E (₹${n0(BL.FY27E.wag)} cr), ~7,200 in FY28E, ~8,300 in FY29E`],
      ['Revenue', rup(G.revenue), '₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr in FY27-29E'],
      ['Margin', rup(G.margins), '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}'],
      ['Wheelsets', rup(G.wheels), `₹${n0(BL.FY27E.whl)} cr of outside sales in FY27E`],
      ['Batteries, brakes', rup(G.newer), `₹${n0(BL.FY27E.nw)} cr in FY27E`],
      ['Railways tender', rup(G.tender), 'Assumed awarded around the turn of FY27 and FY28'],
    ], source: 'Calls of May-2025, Aug-2025, Feb-2026 and Jun-2026; press write-ups of the Aug-2026 call' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean opinions, weak cash, and losses tucked into subsidiaries',
  blocks: [
    { bullets: [
      `**Cash conversion is poor.** FY24-26 operating cash flow was ₹${n0(A.cfo[b - 2] + A.cfo[b - 1] + A.cfo[b])} cr against profit of ₹${n0(A.pat[b - 2] + A.pat[b - 1] + A.pat[b])} cr. Most of the gap sits in stock and receivables; some came back in FY25, then left again in FY26.`,
      `**Parent against group.** The parent earned ₹${n1(FY.standalone.pat)} cr in FY26, the group ₹${n0(FY.patOwners)} cr for its owners. JTRWF added ₹57 cr; JEM, Stone India and the joint ventures took away more.`,
      `**Tax is high** (${Math.round(FY.tax / FY.pbt * 100)}% in FY26) because losses at JEM and Stone India earn no tax credit.`,
      `**One-offs are small.** FY26 carries ₹${n1(-FY.exceptional)} cr of port rent at Stone India. EPS before it was ~₹${n1(ex26)}. Screener nets it against other income.`,
      '**Other income helps.** ₹45.7 cr in FY26, ~19% of pre-tax profit, more than half of it interest on deposits that will be spent on Odisha.',
      '**Money moved between purposes.** ₹43.6 cr of unspent QIP money is being re-labelled for general corporate purposes.',
      '**Audit.** Walker Chandiok & Co gave clean opinions. They noted that the accounting software did not keep an edit log at database level, and treated revenue recognition as the key audit matter.',
    ] },
    { callout: '**Accounting flag: AMBER.** Nothing in the accounts looks wrong, but profit has not turned into cash in three years, and the 2022 merger and later purchases make the history hard to compare.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Lohia family and Tatravagonka, a Slovak wagon maker, are both classed as promoters and hold ${OH.categoriesPct.promoter}% (Jun-2026). Foreign funds hold ${OH.categoriesPct.fii}% and domestic institutions ${OH.categoriesPct.dii}%: professional investors have mostly stayed out. The public holds ${OH.categoriesPct.public}% through ~3.8 lakh accounts, three times as many as in December 2023 (1.27 lakh).` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Promoter holdings (Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OH.promoters, source: rup(OH.src) } },
  { callout: `**Our read:** ${rup(OH.note)} That conversion was a vote of confidence from an industry buyer. Heavy retail ownership with few institutions tends to make the price swing more.` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an owner-run company with ambitious promises and a few open questions',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Role', 'Who'], wide: [1], rows: [['Managing Director', rup(GV.md)], ['Deputy MD', rup(GV.dmd)], ['CEO', rup(GV.ceo)], ['CFO', rup(GV.cfo)], ['Board', rup(GV.board)], ['Auditor', rup(GV.auditor)]], source: 'AR FY26; Q1FY27 presentation' } },
    { verdicts: [
      ['Delivery on guidance', 'Weak', 'FY26: ~10,000 wagons guided, 5,498 made. The FY28 revenue goal moved to 2030.', 'We discount every target.'],
      ['SEBI enquiry', 'Watch', 'SEBI wrote on 24-Feb-2026 in an investigation into trading by certain entities around the FY24 results (7-May-2024); the company replied on 26-Feb-2026.', 'No finding against the company disclosed.'],
      ['Related parties', 'Watch', 'FY26: ₹3.2 cr of consultancy to Karisma Goods, a promoter company, with ₹10.9 cr of advances outstanding; a ₹3.7 cr loan outstanding to Anish Consultants, also a promoter company.', 'Small, but avoidable.'],
      ['Finance team', 'Watch', 'The CFO left in July 2025; a new one joined in September 2025.', 'A change in the year the big project loans were arranged.'],
      ['Capital raising', 'Mixed', 'QIP at ₹655.50 in July 2024, a week after the peak weekly close of ₹730. Good for the company, costly for the buyers.', 'Another QIP approval was sought at the September 2026 AGM.'],
      ['Partners', 'Good', 'Tatravagonka, Lucchini RS, Dako-CZ and Kovis bring know-how and, in two cases, money.', 'Outside checks on the Odisha project.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; company calls; GAM Research' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, still below FY25\'s ₹9.0 three years on',
  blocks: [
    { p: 'We forecast revenue by business, an EBITDA margin before other income, depreciation on the asset base, interest on existing loans plus the Odisha loans once the plant starts, and tax. The share of profit that belongs to outside shareholders (25% of JTRWF, 25% of JEM) is taken out of other income, because the model has no separate line for it.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Depreciation', ref: 'fin.dep' }, { name: 'Other income (forecasts: after minorities)', ref: 'fin.otherIncome' }, { name: 'Interest', values: [...A.interest.slice(A.labels.indexOf('FY23')), ...F.interest] }, { name: 'Net profit (owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (forecasts: net of debt)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years; forecasts are net of borrowings (negative = net debt). FY27E free cash flow counts ₹516 cr of supplier advances paid before Mar-2026 as spent in the year.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; views standing on 30-Sep-2026)', head: ['Broker (date)', 'Sep-27E', 'FY28E', 'GAM vs broker'], rows: [
      ['**GAM Research**', n1((F.eps[0] + F.eps[1]) / 2), '{{F.eps.1|n1}}', ''],
      ['Jefferies (19-Aug-26), implied', '~5.9', '–', `Sep-27E ${pc(((F.eps[0] + F.eps[1]) / 2 / 5.9 - 1) * 100)}`],
      ['Antique (2-Jun-26), implied', '–', '~10.2', `FY28E ${pc((F.eps[1] / 10.15 - 1) * 100)}`],
    ], source: 'Business Today (2-Jun and 19-Aug-2026). Jefferies: ~₹253 ÷ 43x Sep-27E; Antique: ₹264 ÷ 26x FY28E. Antique\'s estimate predates Q1FY27.' } },
    { callout: `**Where we differ:** we are below both brokers. We give no credit for wagon volumes above the FY25 level, we let only part of the wheelset business recover in FY27, and we charge the full cost of the Odisha plant in its first year. Our Sep-28E EPS is ₹${n1(epsSep.base)}. Each extra 1,000 wagons a year (~₹375 cr) would add ~₹${n1(375 * 0.16 * 0.735 / X.shares)} to it at a 16% margin on the extra sales.` },
    { p: `**A modelling note.** The engine charges depreciation as money is spent. That makes FY28E depreciation ~₹30 cr too high and FY29E ~₹45 cr too low compared with the plant's real start date. On the average of the two years, which is what we value, the effect is ~₹0.2 of EPS in the stock's favour.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
