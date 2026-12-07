// Voltas report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./VOLTAS.ctx');
const { C, D, F, A, b, AJ, n0, n1, n2, pc, Q1, FY26, segM, ST } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const preJv = i => (F.ebitda[i] - AJ.jvShare[i]) / F.sales[i] * 100;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: room-AC volume +45%, profit +52%, margin still only 5.3% at the peak',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Change'], rows: [
      ['Revenue', n0(Q1.revenue), '3,939', pc((Q1.revenue / 3938.6 - 1) * 100)],
      ['EBITDA before JV share (margin)', `${n0(Q1.ebitdaPreJv)} (${n1(Q1.ebitdaMargin)}%)`, '178.5 (4.5%)', pc((Q1.ebitdaPreJv / 178.5 - 1) * 100)],
      ['UCP revenue / EBIT margin', `${n0(Q1.ucp.rev)} / ${n1(Q1.ucp.margin)}%`, '2,868 / 3.6%', `+${n1(Q1.ucp.growth)}%`],
      ['EMPS revenue / EBIT margin', `${n0(Q1.emps.rev)} / ${n1(Q1.emps.margin)}%`, '922 / 5.3%', `${n1(Q1.emps.growth)}%`],
      ['Engineering products revenue / margin', `${n0(Q1.eps_.rev)} / ${n1(Q1.eps_.margin)}%`, '135 / 29.6%', `+${n1(Q1.eps_.growth)}%`],
      ['Other income', n0(Q1.otherIncome), '82', pc((Q1.otherIncome / 82.1 - 1) * 100)],
      ['Share of JV losses (Voltbek)', n0(Q1.jvShare), '−26', ''],
      ['Net profit / EPS (₹)', `${n0(Q1.pat)} / ${n2(Q1.eps)}`, '141 / 4.24', '+52%'],
    ], source: 'Q1FY27 press release (14-Aug-2026); PL result note (17-Aug-2026, company data)' } },
    { exhibit: { type: 'table', title: 'What management said (to 30-Sep-2026)', head: ['Topic', 'Guidance or comment'], wide: [1], rows: C.guidance.map(g => [g.topic, rup(g.what)]), source: 'Q1FY27 call (14-Aug-2026); Nuvama analyst-meet note via Business Today (23-Sep-2026)' } },
    { callout: `**Our read:** a strong volume quarter with a weak margin. Revenue missed the street by 7-10% (PL, BOB Capital, UBS) and EBITDA by ~12%; profit was in line only because other income (₹${n0(Q1.otherIncome)} cr) and a lower tax rate helped. The share gain is real and the stock was priced for it; the margin path is what matters, and Q2 (the lean quarter, −3.8% UCP margin a year ago) is the next test.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts, but "exceptional" project losses and a JV inside EBITDA',
  blocks: [
    { exhibit: { type: 'table', title: 'What to adjust for', head: ['Item', 'Amount', 'How we treat it'], wide: [2], rows: [
      ['FY23 provision on two terminated overseas contracts', '₹243.8 cr, no tax credit', 'Exceptional (company label). Added back for the forward P/E history (FY23 EPS ₹11.45 instead of ₹4.08); forecasts carry no exceptional items. Note that FY24 then lost another ₹328 cr in the same segment as an operating item'],
      ['FY26 Labour Codes charge', '₹26.5 cr (₹18 cr after tax)', 'Exceptional; added back (FY26 EPS ₹11.91 instead of ₹11.36)'],
      ['Share of JV losses (Voltbek)', `₹${n0(-FY26.jvShare)} cr in FY26`, 'Screener deducts it inside expenses, so EBITDA here is after it; brokers show it below PBT. Our EBITDA margins are therefore ~0.6-0.9 points lower than brokers\''],
      ['Other income', `₹${n0(FY26.otherIncome)} cr in FY26, ${n0(FY26.otherIncome / (FY26.pbt + 130.57 + 26.49) * 100)}% of profit before JV share`, 'Mostly treasury: mutual-fund gains ₹92 cr, interest ₹86 cr; Screener also books exceptional items here'],
      ['Minorities', '₹6 cr (FY26)', 'Small; Screener net profit restated to the after-minorities figure (VOLTAS.patch.js)'],
    ], source: 'AR FY24 note 44; AR FY26 notes 38, 44, 49, 56; Screener.in' } },
    { callout: '**Accounting flag: GREEN.** The auditor\'s opinions are unmodified and the one-offs are labelled. The judgement for investors is not whether the numbers are honest but which ones repeat: the FY23 "exceptional" provision and the FY24 operating loss both came from the same kind of fixed-price overseas contract, and Voltbek\'s losses have recurred every year.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the Tata group held ${n1(OH.promoterPct)}%, Indian institutions ${n2(OH.diiPct)}% (mutual funds ${n2(OH.mfPct)}%), foreign institutions ${n2(OH.fiiPct)}% and the public ${n2(OH.publicPct)}%. ${rup(OH.named)}. Foreign funds have cut from ~22% (Mar-2025) to ~17% as the stock fell; Indian funds and insurers bought.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest shareholders (31-Mar-2026)', head: ['Holder', '% of shares'], rows: C.ownershipMar26.map(([h, p]) => [h, n2(p)]), source: 'AR FY26 (shareholders holding more than 1%)' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: Tata standards, a professional team, and capital that could work harder',
  blocks: [
    { p: `Chairman: ${C.management.chairman}. Managing Director: ${C.management.md}. CFO: ${C.management.cfo}. Company Secretary: ${C.management.cs}. Voltbek is run by ${C.management.voltbekCeo}. The board has a majority of independent and non-executive directors.` },
    { verdicts: [
      ['Audit and accounts', 'Strong', 'Unmodified opinions; one-offs labelled', 'No accounting red flags.'],
      ['Board and parent', 'Strong', 'Tata Sons 26.6%; Tata chairman; independent majority', 'Low governance risk.'],
      ['Capital allocation', 'Moderate', '₹2,762 cr of investments (incl. ₹728 cr listed shares) beside a 6% ROE; Voltbek funded for years', 'Safe, but lazy capital.'],
      ['Risk control in projects', 'Weak', 'FY23 provision ₹244 cr, FY24 segment loss ₹328 cr on Gulf contracts', 'Improved since; still a risk.'],
      ['Disclosure', 'Moderate', 'Segment results every quarter; market share and volumes discussed; no Voltbek quarterly P&L', 'Adequate.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY24 and FY26; company calls' },
  ],
};

const withEps = ST.filter(s => s.eps && s.revenue);
const col = s => `${s.broker} (${s.date.slice(8, 10)}/${s.date.slice(5, 7)})`;
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; 10-15% below the street',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (UCP +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}}; EMPS {{as.segments.1.growth.0|pct0}} / +{{as.segments.1.growth.1|pct0}} / +{{as.segments.1.growth.2|pct0}}). UCP margin {{as.segments.0.marginPct.0|pct}} / {{as.segments.0.marginPct.1|pct}} / {{as.segments.0.marginPct.2|pct}}; EMPS {{as.segments.1.marginPct.0|pct}} / {{as.segments.1.marginPct.1|pct}} / {{as.segments.1.marginPct.2|pct}}; engineering products {{as.segments.2.marginPct.0|pct}}. JV share −₹${n0(-AJ.jvShare[0])} / −₹${n0(-AJ.jvShare[1])} / −₹${n0(-AJ.jvShare[2])} cr. EBITDA after the JV share {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (before it ${n1(preJv(0))}% / ${n1(preJv(1))}% / ${n1(preJv(2))}%). Tax 25.5% of profit before the JV share. Profit before tax equals segment results plus unallocated net income less the JV loss and interest, as in the company's own reconciliation.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (after JV share)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash + investments (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', ...withEps.map(s => n0(s.revenue.FY27E))],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', ...withEps.map(s => n0(s.revenue.FY28E))],
      ['EBITDA margin before JV share FY27E', `${n1(preJv(0))}%`, ...withEps.map(s => n1(s.ebitdaPreJv.FY27E / s.revenue.FY27E * 100) + '%')],
      ['EBITDA margin before JV share FY28E', `${n1(preJv(1))}%`, ...withEps.map(s => n1(s.ebitdaPreJv.FY28E / s.revenue.FY28E * 100) + '%')],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n2(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n2(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'PL (17-Aug-2026), MOSL (14-Aug-2026) and BOB Capital Markets (17-Aug-2026) reports. Elara\'s Jun-28E EPS is ₹38 (target ÷ 37x). Others not published.' } },
    { callout: `**Why we are below the street.** Revenue is close to consensus. The gap is margin: we assume a UCP margin of ${n1(segM('ucp')[1])}% in FY28E and ${n1(segM('ucp')[2])}% in FY29E, reaching management's 7% aspiration only in the third year, while brokers' FY28E EBITDA margins (before the JV) of 7.3-7.5% need UCP close to its FY23-FY25 level of 8.3-8.5%. Management's own words, "share first", and a crowded market make us slower. Each point of UCP margin in FY28E is worth ~₹${n1(F.seg.ucp.revenue[1] * 0.01 * 0.745 / X.shares)} of EPS.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
