// Aegis Logistics report, part 4: Q1FY27 and momentum, earnings quality, ownership, governance, forecasts.
const X = require('./AEGISLOG.ctx');
const { C, D, F, A, AS, GB, n0, n1, pc, pc1, b, price, MI, patPreMi, gasBld } = X;
const Q = C.q1fy27;
const yoy = (a, p) => pc1((a / p - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: profit +269%, driven by the LPG distribution windfall',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue (₹ cr)', n0(Q.revenuePrev), n0(Q.revenue), yoy(Q.revenue, Q.revenuePrev)],
      ['Liquid revenue / EBITDA (₹ cr)', `${Q.liqRevPrev} / ${Q.liqEbitdaPrev}`, `${Q.liqRev} / ${Q.liqEbitda}`, `${yoy(Q.liqRev, Q.liqRevPrev)} / ${yoy(Q.liqEbitda, Q.liqEbitdaPrev)}`],
      ['Gas EBITDA (₹ cr)', n0(Q.gasEbitdaPrev), n0(Q.gasEbitda), yoy(Q.gasEbitda, Q.gasEbitdaPrev)],
      ['LPG throughput / distribution / sourcing (000 t)', `${n0(Q.logisticsPrev)} / ${Q.distributionPrev} / ${Q.sourcingPrev}`, `${n0(Q.logistics)} / ${Q.distribution} / ${Q.sourcing}`, `${yoy(Q.logistics, Q.logisticsPrev)} / ${yoy(Q.distribution, Q.distributionPrev)} / ${yoy(Q.sourcing, Q.sourcingPrev)}`],
      ['Normalised EBITDA (₹ cr)', n0(Q.normEbitdaPrev), n0(Q.normEbitda), yoy(Q.normEbitda, Q.normEbitdaPrev)],
      ['EBITDA, Screener basis (₹ cr)', n0(Q.screenerEbitdaPrev), n0(Q.screenerEbitda), yoy(Q.screenerEbitda, Q.screenerEbitdaPrev)],
      ['Profit after tax, before minorities (₹ cr)', n0(Q.patPrev), n0(Q.pat), yoy(Q.pat, Q.patPrev)],
      { hl: true, cells: ['**Profit after minorities (₹ cr)**', `**${Q.patAttribPrev}**`, `**${Q.patAttrib}**`, `**${yoy(Q.patAttrib, Q.patAttribPrev)}**`] },
      ['EPS (₹)', n1(Q.epsPrev), n1(Q.eps), yoy(Q.eps, Q.epsPrev)],
    ], source: 'Q1FY27 presentation p.6-9 (14-Aug-2026); Screener.in' } },
    { bullets: [
      '**One quarter earned 54% of FY26\'s EPS.** Gas EBITDA ₹591 cr (+296%) on distribution of 277k t (+91%) at ~₹17,300 a tonne on management\'s method.',
      '**The terminals were flat.** Throughput 1,124k t (−3%) as Hormuz disruption cut cargoes; sourcing +1%.',
      '**Liquids grew 24-28%** on new Mangalore tanks; Mumbai ~95% utilised.',
      '**Below the line:** depreciation ₹53 cr (+29%) on the new terminals; finance, hedging and forex items ₹55 cr; tax 24%; minorities ₹60 cr.',
    ] },
    { exhibit: { type: 'table', title: 'What management has said (Jun-Aug 2026)', head: ['When', 'Topic', 'What was said'], wide: [2], rows: C.guidance, source: 'Q4FY26 call (9-Jun-2026) and Q1FY27 call (14-Aug-2026) transcripts' } },
    { callout: `**Why it matters:** the "₹7,000 plus" FY27 margin management guided is consistent with Q1 at ~₹17,300/t and the rest of the year back near ₹4,000/t. Our FY27E (₹${n0(GB.distMargin[0])}/t) is more generous than that; FY28E (₹${n0(GB.distMargin[1])}/t) is less. Q2FY27 results (due by mid-November 2026) will show how fast the war premium fades.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts, but a windfall, rising minorities and intra-group transfers',
  blocks: [
    { bullets: [
      `**Cash conversion was strong in FY26:** cash from operations ₹${n0(A.cfo[b])} cr, ${Math.round(A.cfoToPat[b])}% of attributable profit, helped by payables (40 days) and lower receivables; FY25 was 84%.`,
      '**A war windfall is not a one-off item, but it is not recurring either.** Nothing is booked as exceptional; the jump is in operating margin. Our valuation history uses reported EPS (house rule) and shows an ex-windfall sensitivity.',
      `**Minorities are large and growing:** ₹208 cr in FY26 (19% of profit after tax), ₹${MI[0]} cr in FY27E. Aegis's own EPS grows slower than consolidated profit because new terminals sit in AVTL (44.71%) and ATPL (38.45%).`,
      '**Intra-group transfers:** in FY26 the Pipavav LPG business (standalone gain ₹114.4 cr, eliminated in the consolidated accounts), 96% of Aegis Terminal Pipavav (at par) and 75% of Hindustan Aegis LPG (₹1,031.77 cr) moved from wholly owned companies into AVTL. Each transfer shifts a share of future profit to AVTL\'s other shareholders; the prices were set inside the group.',
      `**Other income is real interest:** ₹326 cr in FY26 (interest income ₹252 cr on ~₹4,600-5,900 cr of cash and deposits). We build ₹${AS.otherIncome.join(' / ₹')} cr as AVTL spends its IPO cash.`,
      '**Normalised vs reported EBITDA:** the company\'s "normalised EBITDA" excludes forex and hedging costs (₹1,599 cr FY26 vs ₹1,452 cr on Screener\'s basis). We model on Screener\'s basis.',
    ] },
    { callout: '**Accounting flag: AMBER.** Unqualified audits (CNK & Associates; Deloitte for Aegis Gas). The flags are the size of the war windfall, related-party restructurings that move assets into a less-owned subsidiary, and the gap between normalised and reported EBITDA.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Chandaria family holds ${OH.categories.promoters}% through Huron Holdings (${OH.named[0][1]}%) and Trans Asia Petroleum (${OH.named[1][1]}%) (AR FY26; total unchanged at Jun-2026). Foreign portfolio investors own ${OH.categories.fii}% (16.9% a year earlier), Indian institutions only ${OH.categories.dii}% (6.4% a year earlier), and ${n0(77194)} shareholders the rest. No pledges are disclosed.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest holders', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p + '%']), ['Foreign portfolio investors (Jun-2026)', OH.categories.fii + '%'], ['Domestic institutions (Jun-2026)', OH.categories.dii + '%'], ['Public and others (Jun-2026)', OH.categories.public + '%']], source: OH.src } },
  { callout: '**Our read:** Indian mutual funds and insurers have been selling (DIIs 6.4% → 3.6% in a year) while foreign funds bought. A 42% free float and steady promoters are fine; the falling domestic institutional holding is a sign that local investors do not like the price.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an owner-run company with a good record, and complex group structuring',
  blocks: [
    { p: `Management (Sep-2026): ${C.management.map(m => `${m.name}, ${m.role}`).join('; ')}. Board of seven, chaired by an independent director (Raj Kishore Singh). Auditor: ${C.auditor} Ratings: ${C.ratings}` },
    { verdicts: [
      ['Capital allocation', 'Moderate', 'EPS CAGR ~32% over five years; dividends 34-44% of profit; ROCE down from 20% to 13% during the build-out', 'Growth has been earned, but returns are falling.'],
      ['Group structure', 'Watch', 'Terminals in a 44.71%-owned listed subsidiary; FY26 transfers of ATPL (at par), the Pipavav LPG business and HALPG into AVTL', 'Value moves between listed entities; minority investors in Aegis bear the dilution.'],
      ['Disclosure', 'Moderate', 'Volumes by business each quarter; no margin per tonne or terminal-level data ("we don\'t give splits")', 'Investors must back out the distribution margin.'],
      ['Guidance', 'Optimistic', '"25%+ EPS CAGR"; "₹7,000 plus" margins; US$5 bn capex', 'Management has beaten its guidance recently, helped by the war.'],
      ['M&A', 'Watch', 'Press-reported Tristar talks (~US$1.5 bn) in Aug-2026', 'Could change the risk profile and funding needs.'],
      ['Promoter alignment', 'Good', '58.1% held, no pledges; modest pay increases (CEO +3%, CFO +2% in FY26)', 'Owners\' interests line up with shareholders\'.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; press as cited' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}: FY28E falls as the war margin fades',
  blocks: [
    { p: `Two segments: liquids (revenue +18% / +18% / +16%, 74% margin) and gas (EBITDA from the build: throughput ${GB.logistics.map(n0).join(' / ')}k t × ₹1,000, distribution ${GB.distribution.map(n0).join(' / ')}k t × ₹${GB.distMargin.map(n0).join(' / ₹')} a tonne, plus ammonia). Less ₹60 cr a year of unallocated items. Capex ₹${AS.capex.map(n0).join(' / ')} cr; depreciation 2.8% of gross block; other income ₹${AS.otherIncome.join(' / ')} cr; interest ₹${AS.interest.join(' / ')} cr. Tax at 23.5% plus minorities of ₹${MI.join(' / ')} cr (the engine carries both in one line). Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit (after minorities)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'FY26A', 'GAM FY27E', 'MOSL FY27E', 'GAM FY28E', 'MOSL FY28E'], rows: [
      ['Revenue (₹ cr)', '8,333', '{{F.sales.0|num}}', '9,880', '{{F.sales.1|num}}', '12,870'],
      ['EBITDA (₹ cr)', '1,452', '{{F.ebitda.0|num}}', '1,840', '{{F.ebitda.1|num}}', '1,870'],
      ['Profit after minorities (₹ cr)', '898', '{{F.pat.0|num}}', '1,190', '{{F.pat.1|num}}', '1,250'],
      { hl: true, cells: ['**EPS (₹)**', '**25.6**', '**{{F.eps.0|n1}}**', '**33.9**', '**{{F.eps.1|n1}}**', '**35.6**'] },
      ['Distribution margin (₹/t)', `~${n0(X.yr('FY26').distMargin)}`, n0(GB.distMargin[0]), '6,000', n0(GB.distMargin[1]), '5,000'],
    ], source: 'MOSL 1QFY27 result update (15-Aug-2026); GAM Research. JPMorgan and JM Financial estimates are not public.' } },
    { callout: `We match MOSL in FY27E but are ${Math.round((1 - F.eps[1] / 35.6) * 100)}% below in FY28E, with similar EBITDA: our minorities (₹${MI[1]} cr) and depreciation on the new terminals are higher, and other income falls as cash is spent. EPS dips ${pc(F.epsGrowth[1])} in FY28E and recovers ${pc(F.epsGrowth[2])} in FY29E; at ₹${n0(price)} the stock trades at ~${Math.round(price / F.eps[1])}x FY28E and ~${Math.round(price / F.eps[2])}x FY29E EPS.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
