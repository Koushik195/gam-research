// Crompton Greaves Consumer Electricals report, part 4: Q1FY27 and the Investor Day, earnings quality, ownership, governance,
// our forecasts vs the street.
const X = require('./CROMPTON.ctx');
const { C, D, F, AS, n0, n1, n2, pc, Q1, OI, FY26, SQ, EPS_ADJ26, EPS_REP26, ttmOINormal, ST, segM } = X;
const OH = D.ownership, G = C.guidance, MG = C.management;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +12%, profit +15%; the Investor Day set an 11-12% margin goal for FY29',
  blocks: [
    { p: `Consolidated revenue rose ${n1(Q1.revenueYoY)}% to ₹${n0(Q1.revenue)} cr: ECD +${n1(Q1.ecdYoY)}%, Lighting +${n1(Q1.litYoY)}%, Butterfly +${n1(Q1.bflyYoY)}%. Material margin fell to ${n1(Q1.materialMargin)}% from ${n1(Q1.materialMarginLastYear)}% as commodity costs rose faster than prices, but A&P fell to ₹${n0(Q1.ap)} cr from ₹${n0(Q1.apLastYear)} cr, so EBITDA rose 14% to ₹${n0(Q1.ebitda)} cr (${n1(Q1.ebitdaMargin)}%). Profit rose 15% to ₹${n0(Q1.pat)} cr (EPS ₹${n2(Q1.eps)}). Management said it lost ~₹${n0(Q1.lostSales)} cr of primary sales because its lean inventory could not cover the supply shock, that July was "back to normal" and Q2 had "started very well". Two weeks later, at its first Investor Day (20-Aug-2026), it set FY29 and FY31 goals.` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 6-Aug-2026; Investor Day, 20-Aug-2026)', head: ['Topic', 'Statement'], wide: [1], rows: [
      ['Guidance', G.style], ['FY29 / FY31 goals', G.investorDay], ['Capex', G.capex], ['Advertising', G.ap], ['Pricing', G.pricing], ['Solar', G.solar],
    ], source: 'Q1FY27 presentation and call transcript (BSE, 6 and 13-Aug-2026); Investor Day presentation (BSE, 20-Aug-2026); Q4FY26 call' } },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹158 cr (Q2FY26) to ₹271 cr (Q4FY26); ₹224 cr in Q1FY27', unit: 'EBITDA (₹ crore, consolidated)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'EBITDA margin: 8.2% in Q2FY26, 11.9% in Q4FY26, 10.0% in Q1FY27', unit: 'EBITDA margin (%, consolidated)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { callout: `**Our read of the goals:** a 13-14% revenue CAGR to FY29 would need roughly double the 7% a year ECD managed over FY23-FY26 (Butterfly shrank and Lighting was flat), with new businesses at 14-15% of revenue. We model {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} growth and an EBITDA margin of {{F.ebitdaMargin.2|pct}} in FY29E: the bottom of the margin goal and below the revenue goal.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts; FY26 needs one big adjustment',
  blocks: [
    { exhibit: { type: 'table', title: 'From reported to underlying FY26 profit (owners)', head: ['Item', '₹ crore', 'EPS (₹)', 'Where'], rows: [
      ['Reported net loss to shareholders', n0(FY26.patOwners), n2(EPS_REP26), 'Consolidated P&L (AR FY26)'],
      ['Add back: Butterfly goodwill and intangibles impairment (no tax effect)', '+716', '+11.12', 'Q4FY26; AR note 28 (₹683 cr created no deferred tax)'],
      ['Add back: Vadodara restructuring and labour codes', '+40', '+0.63', 'Q2FY26 ₹20.4 cr, Q3FY26 ₹20.0 cr; AR note 28'],
      ['Less: tax saved on the deductible ₹73 cr', '−18', '−0.29', 'AR tax reconciliation (25.17%)'],
      { hl: true, cells: ['**Profit before exceptional items**', `**${n0(FY26.patOwnersBeforeExceptional)}**`, `**${n2(EPS_ADJ26)}**`, 'GAM; PL Capital shows ₹8.0 (keeps reported tax)'] },
    ], source: 'AR FY26 board\'s report and notes 19, 28, 35; PL Capital (7-Aug-2026)' } },
    { p: `Other income was ₹${n0(OI.total)} cr in FY26 (interest ₹${n0(OI.interest)} cr, fair-value gains on debt funds ₹${n0(OI.fvGain)} cr) and ₹${n0(OI.fy25Total)} cr in FY25: steady, ~8% of pre-tax profit. Screener nets the exceptional items into other income, which is why its FY26 line reads −₹691 cr; before them the four quarters to Jun-2026 show ₹${n0(ttmOINormal)} cr. Cash conversion is strong: operating cash flow exceeded EBITDA (before tax) in FY24-FY26 on Screener's measure, helped by rising payables (122 days in FY26). Judgement areas: the remaining ₹779 cr of goodwill (ECD and Lighting, with headroom per the AR), the Butterfly value (now at its recoverable amount with no headroom), revenue recognition on solar rooftops (on installation) and government receivables.` },
    { callout: '**Accounting flag: GREEN.** No qualification; the impairment was taken, not deferred. The adjustments are visible and add back to a clean EPS of ₹7.70. Watch receivables (up 55% in FY26) as the solar business grows.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `Crompton has had no promoter since FY23, when the private-equity owners finished selling. At Jun-2026 Indian institutions held ${n2(OH.dii)}% (mutual funds ${n2(OH.mutualFunds)}%, PL Capital), foreign institutions ${n2(OH.fii)}% and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(2)} lakh holders. ${OH.trend.split('; shareholders')[0].replace(/^No promoter since FY23. /, '')}. The largest named holders at Mar-2026 (AR FY26; Jun-2026 names not retrieved): ${OH.named.slice(0, 8).map(([nm, v]) => `${nm} ${n2(v)}%`).join(', ')}.` },
  { exhibit: { type: 'table', title: 'Holders above 1% (Mar-2026, PAN-consolidated)', head: ['Holder', '% of shares'], rows: OH.named.map(([nm, v]) => [nm, n2(v) + '%']), source: 'AR FY26 corporate-governance report' } },
  ...base.blocks,
  { callout: '**What it means:** a widely held, institution-owned company: no promoter to block a deal or extract value, but also no anchor owner; the top three domestic fund houses hold ~28%, so fund flows drive the stock.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: professional management and an independent board; one costly acquisition',
  blocks: [
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', `${MG.md}; ${MG.cfo}. Senior hires in Q1FY27 from Whirlpool (supply chain) and a returning head of Home Electricals (call)`, 'Good'],
      ['Board', `${MG.chair}; ${MG.viceChair}; ${MG.board}`, 'Good'],
      ['Capital allocation', 'Asset-light core, net cash, ~35% payout; but ~₹1,914 cr for Butterfly earned ~3% pre-tax and ₹716 cr was impaired; the merger plan was rejected by Butterfly\'s minorities', 'Mixed'],
      ['Pay', `${MG.payRatio}; long-term incentives for 130+ leaders on a three-year staggered payout (Investor Day)`, 'Amber'],
      ['Disclosure', 'Three segments only; sub-segment figures (fans, pumps, solar, wires) withheld; quarterly presentations and transcripts; first Investor Day in Aug-2026 with FY29 / FY31 goals', 'Fair'],
      ['Minority shareholders of Butterfly', 'A listed 75% subsidiary that buys from and sells to the parent (mixer grinders for Crompton); related-party sales disclosed', 'Watch'],
    ], source: 'AR FY26; Q1FY27 call; Investor Day; Business Today (1-Nov-2023)' } },
  ],
};

const withEps = ST.filter(s => s.current && s.eps);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; a little below the street',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; segment EBIT margins ECD ${segM('ecd').map(n1).join(' / ')}%, Lighting ${segM('lit').map(n1).join(' / ')}%, Butterfly ${segM('bfly').map(n1).join(' / ')}%; corporate cost ₹${AS.corpCash.join(' / ')} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr; tax and minorities {{as.taxRate.0|pct}}. Against FY26 before exceptional items (₹${n2(EPS_ADJ26)}) EPS rises ${pc((F.eps[0] / EPS_ADJ26 - 1) * 100)} in FY27E, then ${pc((F.eps[1] / F.eps[0] - 1) * 100)} and ${pc((F.eps[2] / F.eps[1] - 1) * 100)}.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (FY26 net of exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit (owners; FY26 reported)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹; FY26 reported)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; cash + investments net of leases in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(s => s.broker), 'Implied by targets'], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', ...withEps.map(s => n0(s.revenue.FY27E)), '–'],
      ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', ...withEps.map(s => n1(s.margin.FY28E) + '%'), 'Motilal Oswal ~11%'],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n2(s.eps.FY27E)), '–'],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n2(s.eps.FY28E)), 'Motilal Oswal ~₹11.3 (₹340 ÷ 30x)'],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`), `**${Math.abs(F.eps[1] / (340 / 30) - 1) < 0.005 ? "In line with" : pc((F.eps[1] / (340 / 30) - 1) * 100) + " vs"} MOSL**`] },
    ], source: 'PL Capital Q1FY27 note (7-Aug-2026, report read); Motilal Oswal (InvestmentGuru summary, 7-Aug-2026). Elara\'s 32x Jun-28E for ₹410 implies Jun-28E EPS of ~₹12.8.' } },
    { callout: '**Where we differ:** our revenue is close to the street for FY27E (rooftop execution, price rises), but we have slower growth after that (11% a year for ECD vs management\'s 13-14% group goal) and a slightly lower FY28E margin. We also take minorities and a full 25% tax rate. The gap is ~3% of FY28E EPS: small next to the valuation question.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
