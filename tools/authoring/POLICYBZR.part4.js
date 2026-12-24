// PB Fintech report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./POLICYBZR.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, FY26, Q1, BS, G, sa, sq, hd, hs, mo, be } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q4 = sq('Q4FY26'), q1y = sq('Q1FY26'), q1 = sq('Q1FY27');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%, profit +${Math.round((Q1.pat / Q1.patQ1FY26 - 1) * 100)}%. Seven weeks later the regulator changed the outlook`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue', n0(q1y.revenue), n0(q4.revenue), n0(q1.revenue), yoy(q1.revenue, q1y.revenue)],
      ['EBITDA (Screener, after ESOP charge)', n0(q1y.ebitda), n0(q4.ebitda), n0(q1.ebitda), yoy(q1.ebitda, q1y.ebitda)],
      ['EBITDA margin', n1(q1y.marginPct) + '%', n1(q4.marginPct) + '%', n1(q1.marginPct) + '%', `+${Math.round((q1.marginPct - q1y.marginPct) * 100)} bp`],
      ['Adjusted EBITDA (company)', n0(q1y.adjEbitda), '–', n0(q1.adjEbitda), yoy(q1.adjEbitda, q1y.adjEbitda)],
      ['Other income', n0(q1y.otherIncome), n0(q4.otherIncome), n0(q1.otherIncome), yoy(q1.otherIncome, q1y.otherIncome)],
      { hl: true, cells: ['**Net profit**', `**${n0(q1y.pat)}**`, `**${n0(q4.pat)}**`, `**${n0(q1.pat)}**`, `**${yoy(q1.pat, q1y.pat)}**`] },
      ['Total insurance premium', '–', '–', n0(Q1.premium), `+${Q1.premiumGrowth}%`],
      ['Renewal revenue, last 12 months', '–', '–', n0(Q1.renewalLtm), `+${Q1.renewalLtmGrowth}%`],
    ], source: 'Screener.in consolidated quarterly results; Q1FY27 call (5-Aug-2026); Upstox 6-Aug-2026 for adjusted EBITDA. The Q1FY27 shareholder letter was not accessible (gap).' } },
    { bullets: [
      rs(`**FY27 profit:** ${G.fy27Pat}`),
      rs(`**Growth and margin (Q1 call):** ${G.growth}`),
      rs(`**After the draft (24-Sep call):** ${G.regulatoryCall}`),
      rs(`**PB Health:** ${G.pbHealth}`),
    ] },
    { callout: `**Why it matters:** before 23-Sep the debate was whether PB could reach ₹1,000 cr of profit in FY27 and grow 30% after that. Now FY27 looks safe (the draft would apply from 1-Apr-2027) but FY28 depends on the final rules. We model FY27E PAT of {{F.pat.0|num}} cr (just below the ₹1,000 cr goal) and FY28E {{F.pat.1|num}} cr.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit, but profit leans on interest income, a large ESOP add-back and slow cash collection',
  blocks: [
    { bullets: [
      `**Interest income is half of pre-tax profit.** FY26 other income ₹${n0(FY26.otherIncomeAR)} cr (AR) against profit before tax of ₹${n0(A.pbt[b])} cr. On the Q1 call the CEO said PB makes "1-2% of their premium as profits, and that too with interest income", and less than 1% without it in the seasonally weak first quarter.`,
      `**"Adjusted" EBITDA adds back a real cost.** The ESOP charge was ₹${n0(FY26.esop)} cr in FY26 (₹${n0(C.fy26.esopFY25)} cr in FY25), ~${n1(FY26.esop / FY26.revenue * 100)}% of revenue. We use reported numbers that include it.`,
      `**Cash lags profit.** Operating cash flow was ₹${n0(A.cfo[b])} cr in FY26 against ₹${n0(A.pat[b])} cr of profit; trade receivables were ₹${n0(BS.receivables)} cr at Mar-26 (₹1,115 cr a year earlier, AR), as commission due from insurers grew faster than revenue.`,
      `**Low tax.** The effective rate was ~5% in FY26 and ~9% in Q1FY27 because the group has ₹1,098 cr of accumulated business losses (₹1,668 cr a year earlier) under the Income Tax Act (AR FY26). We assume ${AS.taxRate.join('% / ')}% for FY27-29E.`,
      `**PB Healthcare moved to an associate** in Apr-2025, so its losses now sit in one line below operating profit.`,
    ] },
    { callout: `**Accounting flag: AMBER** (matches the cover). Unmodified audit opinion from ${C.management.auditor.split(' (')[0]} for FY26. AMBER because the operating profit after stock pay is still small, half of pre-tax profit is interest, and receivables have grown faster than revenue.` },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: rs(`PB Fintech has no promoter. Domestic institutions own ${OH.categories.dii}%, foreign investors ${OH.categories.fii}% and the public ${OH.categories.public}% (Jun-2026). ${OH.trend}`) },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest named holders (31-Mar-2026) and categories (Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...Object.entries(OH.named).map(([k, v]) => [k + ' (Mar-26)', v.toFixed(2) + '%']), ['Foreign portfolio investors (all, Jun-26)', OH.categories.fii + '%'], ['Domestic institutions (all, Jun-26)', OH.categories.dii + '%'], ['Public and others (Jun-26)', OH.categories.public + '%']], source: 'AR FY26 top-ten shareholders at 31-Mar-2026; Screener.in / BSE shareholding pattern Jun-2026. Named holdings at Jun-2026 not found (gap).' } },
  { callout: '**Our read:** the register has moved from foreign to domestic hands over two years. We have no disclosure of who bought or sold around the 24-Sep fall; the Sep-2026 shareholding pattern was not out by our as-of date.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Founder-run with no controlling holder and clean audits, but a regulatory penalty and very large stock-based pay',
  blocks: [
    { p: rs(`${C.management.chair}. ${C.management.vice}. ${C.management.jointCeo}. ${C.management.paisa}. CFO: ${C.management.cfo}. Auditor: ${C.management.auditor}.`) },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Verdict', 'Evidence', 'So what'], wide: [2], rows: [
      ['Audit and accounts', 'Strong', `${C.management.auditor.split(' (')[0]}, unmodified opinion FY26`, 'Low accounting risk'],
      ['Ownership and control', 'Strong', rs(C.governance[1].item), 'No related-party group to favour'],
      ['Regulatory compliance', 'Moderate', rs(`${C.governance[0].item} In the words of the annual report: "${C.governance[0].wording}"`), 'Small penalty, but the regulator is also the price-setter'],
      ['Management pay and dilution', 'Weak', rs(`${C.management.pay}. ${C.governance[2].item}`), 'Stock pay is a real cost to shareholders'],
      ['Related parties', 'Good', rs(C.governance[3].item), 'Small; disclosed'],
      ['Disclosure', 'Good', 'Business-line revenue and contribution, renewal revenue, premium and disbursals; analyst days; prompt call on the draft paper', 'Better than most listed peers'],
    ], source: 'AR FY26 (secretarial audit report, related-party note, notes 17 and 38); Q1FY27 and 24-Sep-2026 calls' } },
    { callout: '**Governance flag: AMBER** (matches the cover). Nothing suggests misreporting. AMBER because of the IRDAI penalty in the core broking business, at a time when the same regulator is rewriting its economics, and because founder pay (mostly share-based) is large relative to profit.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; FY28E close to HSBC\'s cut, well below the pre-draft street',
  blocks: [
    { p: `Revenue comes from the business-line build (core online ${AS.build.growth.core.map(v => (v >= 0 ? '+' : '−') + Math.abs(v)).join('% / ')}%, PB Partners ${AS.build.growth.pbp.map(v => (v >= 0 ? '+' : '−') + Math.abs(v)).join('% / ')}%): {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (FY26 ${n1(sa('FY26').marginPct)}%). Treasury yield ${AS.treasuryYield.join('% / ')}%; tax ${AS.taxRate.join('% / ')}%; no dividend. PAT ₹{{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Cash from operations', ref: 'fin.cfo' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the brokers (EPS ₹)', head: ['', 'GAM', 'HDFC Securities (5-Aug, pre-draft)', 'What the post-draft notes say'], rows: [
      ['FY27E EPS', '{{F.eps.0|n1}}', n1(hd.eps.FY27E), 'No change: the draft would apply from Apr-2027'],
      ['FY28E EPS', '{{F.eps.1|n1}}', n1(hd.eps.FY28E), `HSBC: FY28 EPS cut 56%; MOSL: −46% with no offsets, ~−30% with cost cuts; Bernstein: FY28 profit −9% y/y`],
      ['FY27E revenue (₹ cr)', '{{F.sales.0|num}}', n0(hd.revenue.FY27E), '–'],
    ], source: 'HDFC Securities 6-Aug-2026 results note; CNBC-TV18 25-Sep-2026 (HSBC, MOSL); NewsKarnataka 30-Sep-2026 (Bernstein). No dated consensus on or before 30-Sep-2026 was found.' } },
    { callout: `Our FY28E EPS (₹{{F.eps.1|n1}}) is ${Math.round((1 - F.eps[1] / hd.eps.FY28E) * 100)}% below HDFC Securities' pre-draft ₹${n1(hd.eps.FY28E)}, close to HSBC's 56% cut and harsher than MOSL's mitigated case. Bernstein's case is milder on FY28 profit (−9% y/y) because it expects heavier cost cuts. The FY29E rebound assumes growth resumes on the lower base.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
