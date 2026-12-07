// Clean Science report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./CLEAN.ctx');
const { C, D, F, A, b, Q1, FY26, G, n0, n1, n2, pc, ttmOI, withEps, epsCagr } = X;
const OI = C.otherIncomeFy26, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: record revenue (+10%) on HALS; legacy sales −6%; EBITDA −4%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'YoY', 'Comment'], wide: [3], rows: [
      ['Revenue (consolidated)', n0(Q1.revenue), `+${Q1.revenueYoY}%`, 'Highest ever; +8% QoQ'],
      ['Legacy (standalone)', n0(Q1.standaloneRevenue), `${Q1.standaloneYoY}%`, 'Volumes lost to a two-week input shortage and scarce ships; prices up in all segments'],
      ['Clean Fino-Chem (outside sales)', n0(Q1.cfclRevenue), '+165%', `HALS ~${n0(Q1.halsVolumeT)} t at ~₹${Q1.halsRealisationRsKg}/kg; ~50% exported; EBITDA ~₹${Q1.cfclEbitda} cr`],
      ['EBITDA', n0(Q1.ebitda), '−4%', `Margin ${n1(Q1.ebitdaMargin)}% (company basis) vs ${n1(Q1.ebitdaMarginLastYear)}%; raw materials ${n1(Q1.rmPctCons)}% of sales vs 35.0%`],
      ['Other income', n0(Q1.otherIncome), '+69%', 'Unusually high (₹3-13 cr a quarter in FY26); composition not disclosed'],
      ['Net profit', n0(Q1.pat), `+${Q1.patYoY}%`, `EPS ₹${n2(Q1.eps)}; without the extra other income profit would have fallen`],
    ], source: 'Q1FY27 deck (1-Aug-2026) and call (1-Aug-2026, transcript filed 6-Aug-2026); Screener.in' } },
    { p: `**FY26 in one paragraph.** ${rup(FY26.why)} Consolidated revenue was flat at ₹${n0(FY26.revenueCons)} cr and EBITDA fell 8% to ₹${n0(FY26.ebitdaCons)} cr; profit fell 13% to ₹${n0(FY26.patCons)} cr. ${rup(FY26.bonusWhy)}` },
    { exhibit: { type: 'table', title: 'What management has said', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['FY27 overall', rup(G.fy27), 'No numeric guide; we build from the parts'],
      ['HALS', rup(G.hals), 'We model CFCL outside revenue of ₹{{as.segments.1.base|num}} cr growing +{{as.segments.1.growth.0|pct0}} in FY27E'],
      ['Kemin', rup(G.kemin), 'Inside our legacy growth of +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}}'],
      ['Geneus (NOR HALS)', rup(G.geneus), '~₹25 cr in FY28E, ~₹45 cr in FY29E'],
      ['HQ/catechol (PC-1)', rup(G.pc1), 'Mostly captive at first; ~₹25 / 50 / 75 cr of outside sales'],
      ['Performance Chemicals-2', rup(G.pc2), 'Revenue from FY28E only'],
      ['Margins', rup(G.margins), 'We assume a slow legacy erosion and CFCL rising to 25%'],
      ['Capex', rup(G.capex), 'We model ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr'],
    ], source: 'Q4FY26 call (14-May-2026) and Q1FY27 call (1-Aug-2026)' } },
    { callout: '**So what:** Q1 confirmed the shape of the story: the old business is fighting for volume and passing on cost increases only partly, while HALS is now big enough (22% of sales) to move group numbers. The quarter also showed how exposed a Kurkumbh-only producer is to a single supplier outage and to shipping.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Clean accounts and real cash; watch inventory and other income',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', `${C.governance.auditor} (since Sep-2024, replacing B S R & Co.); unmodified opinion on FY26; no restatements to date`, 'Green'],
      ['Cash conversion', 'Cash from operations ₹1,131 cr over FY22-FY26 against net profit of ₹1,261 cr (90%); FY26 ₹275 cr vs ₹230 cr profit', 'Green'],
      ['Other income', `₹${n1(OI.total)} cr in FY26 (₹${n1(OI.fy25Total)} cr in FY25): gains on liquid and debt funds ₹${n1(OI.gainOnSaleFunds + OI.fairValueGain)} cr, interest ₹${n1(OI.interestFvtpl + OI.interestAmortised)} cr, exchange gains ₹${n1(OI.fxGain)} cr. Year to Jun-2026 ₹${n0(ttmOI)} cr, of which ₹22 cr in Q1FY27 alone. We forecast ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr`, 'Amber'],
      ['One-offs', `About ₹${FY26.bonusReversal} cr of directors' bonus written back in Q4FY26 (employee cost 1.5% of sales vs ~6% normally): flatters FY26 EBITDA by ~3%. Not an exceptional item, so reported EPS is kept in the history (<5% of PBT)`, 'Amber'],
      ['Working capital', 'Inventory 157 days and receivables 79 days (Screener, FY26); inventory rises when imports of phenol and acetone are stocked against supply risks', 'Amber'],
      ['Subsidiary', 'CFCL is 100% owned; its accounts are consolidated; it enjoys a concessional tax rate and state incentives (PSI)', 'Green'],
      ['Contingent liabilities', `₹${n1(C.balanceMar26.contingentStandalone)} cr (income tax and customs, standalone); capital commitments ₹${n1(C.balanceMar26.capitalCommitments)} cr`, 'Green'],
    ], source: 'AR FY26 (consolidated note 25, standalone note 34); Q4FY26 call; Screener.in' } },
    { callout: '**Accounting flag: GREEN.** Profit converts into cash and there are no material contingent claims. The two habits to watch are other income (₹22 cr in Q1FY27 is unusually large and unexplained) and inventory, which is high for a business with mostly contracted customers.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The promoter group (the Boob, Sikchi and related families, partly through family business trusts since June 2026) holds ${n2(OH.promoter)}%. At Jun-2026 foreign funds held ${n2(OH.fii)}%, Indian institutions ${n2(OH.dii)}% and the public ${n2(OH.public)}%, across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders. ${OH.trend} Named buyers in the August 2025 block deal included SBI Mutual Fund, Nippon India Mutual Fund, Norges Bank, Bajaj Allianz Life and VQ FasterCap; we could not find a dated list of named holders at Jun-2026.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Jun-2025', 'Sep-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '74.96', '50.96', '51.29', '51.29'], ['Foreign institutions', '6.21', '11.14', '13.38', '13.37'], ['Domestic institutions', '5.92', '18.97', '17.14', '16.23'], ['Public and others', '12.91', '18.91', '18.17', '19.11'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
  { callout: '**So what:** the promoters sold at ~₹1,080, 36% above the 30-Sep-2026 price, and are locked up until August 2028. Institutions now own 30% and have been net sellers since Dec-2025 (DIIs 19.8% to 16.2%), which is part of why the stock kept falling after the sale.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder-run and transparent on numbers, but generous pay and a big stake sale',
  blocks: [
    { p: `Management: ${C.management.map(m => `${m[0]} (${rup(m[1])})`).join('; ')}. Independent directors: ${C.governance.independent}. Auditor: ${C.governance.auditor}.` },
    { verdicts: [
      ['Audit and accounts', 'Strong', 'Big Four auditor; unmodified opinions; no restatements', 'No accounting red flags.'],
      ['Board', 'Moderate', 'Non-executive chairman (Pradeep Rathi) and an independent majority; but three promoters are executives and a fourth whole-time director joined in Aug-2026', 'Founder-run in practice.'],
      ['Pay', 'Weak', 'Executive promoters get salary plus a 4% of PBT bonus; FY26 pay of the MD was ₹6.25 cr (263x the median employee) even after most of the bonus was forgone; shareholders approved pay above 5% of net profit in 2025', 'High for a ₹957 cr-revenue company; the FY26 cut is a good sign.'],
      ['Promoter selling', 'Moderate', 'IPO entirely secondary (2021); ~3.5% sold in 2023; 24% sold in Aug-2025 at ~₹1,080 with a three-year lock-up', 'The founders have taken ~₹4,800 cr off the table; the lock-up limits further supply.'],
      ['Disclosure', 'Weak', 'Product mix, geography and volumes withdrawn in FY26 as "sensitive"; only the three-family split and HALS share remain', 'Harder to track MEHQ pricing, the key risk.'],
      ['Candour', 'Moderate', 'Open about Chinese pricing and the lost 4-MAP account; no FY27 numbers given; sharp with an analyst on utilisation', 'Credible on facts, guarded on outlook.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; NSE filings; Business Today (21-Aug-2025)' },
  ],
};

const col = s => `${s.broker} (${s.date.slice(8, 10)}/${s.date.slice(5, 7)})`;
const loE = Math.min(...withEps.map(s => s.eps.FY28E)), hiE = Math.max(...withEps.map(s => s.eps.FY28E));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; in line with the street',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr (Q1FY27 ran at ₹21 cr a quarter); tax {{as.taxRate.0|pct0}}. EPS grows ~${Math.round(epsCagr)}% a year over FY26-29E from a weak base; FY27E EPS ({{F.eps.0|n2}}) is still below FY23's ₹${n2(A.eps[b - 3])}.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash and investments (gross to FY26; net of leases in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['Revenue FY27E (₹ cr)', '{{F.sales.0|num}}', ...withEps.map(s => n0(s.revenue.FY27E))],
      ['Revenue FY28E (₹ cr)', '{{F.sales.1|num}}', ...withEps.map(s => n0(s.revenue.FY28E))],
      ['EBITDA margin FY27E', '{{F.ebitdaMargin.0|pct}}', ...withEps.map(s => n1(s.margin.FY27E) + '%')],
      ['EBITDA margin FY28E', '{{F.ebitdaMargin.1|pct}}', ...withEps.map(s => n1(s.margin.FY28E) + '%')],
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n2(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n2(s.eps.FY28E))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'IDBI Capital (19-Aug-2026), Motilal Oswal (2-Aug-2026; EPS from its 17-Aug-2026 valuation table), HDFC Securities (3-Aug-2026), PL Capital (1-Aug-2026). Revenue and EBITDA converted from ₹ mn; margins on revenue.' } },
    { callout: `**Where we stand.** Brokers' FY28E EPS runs from ₹${n1(loE)} to ₹${n1(hiE)} (consensus ~₹31, IDBI); ours is ₹${n2(F.eps[1])}. Our revenue is close to the street; our margin is in the middle. The disagreement with the street is not about earnings: it is about the multiple. A one-point change in FY28E EBITDA margin moves EPS by ~₹${n1(F.sales[1] * 0.01 * 0.755 / F.shares)}.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
