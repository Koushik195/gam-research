// HUDCO report, part 3: franchise (sanctions, disbursements, book mix) and spread / NIM. Asset quality in part3b.
const X = require('./HUDCO.ctx');
const { C, SG, F, fin, fi, n0, n1, Q1, G } = X;
const kp = fy => C.annualKpis.find(k => k.fy === fy);
const Y6 = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const conv = Y6.map(y => Math.round(kp(y).disbursements / kp(y).sanctions * 100));
const SR = [['FY23', 9.01, 7.25, 1.76, 3.19, 9.06, 6.68, 2.38, 4.17], ['FY24', 9.04, 7.25, 1.79, 3.18, 9.09, 6.75, 2.34, 4.04], ['FY25', 9.50, 7.44, 2.06, 3.22, 9.65, 7.15, 2.49, 3.86],
  ['FY26', 9.13, 7.17, 1.96, 2.91, 9.18, 6.93, 2.25, 3.31], ['Q1FY26', 9.08, 7.07, 2.01, 2.94, 9.11, 6.76, 2.35, 3.40], ['Q1FY27', 8.78, 6.95, 1.83, 2.72, 8.77, 6.71, 2.06, 3.03]];

const franchise = {
  id: 'franchise', nav: 'Franchise: sanctions to book', kicker: 'Franchise', title: 'From sanction to loan book: big sanctions, slow drawdowns, and a ₹2.5 lakh crore queue',
  blocks: [
    { p: `HUDCO's growth starts with sanctions, the loans its board approves for a state project. Money is then released in tranches as the project is built, often over three to five years. So sanctions run far ahead of disbursements: in FY26 HUDCO sanctioned ₹1,64,758 cr but disbursed ₹51,194 cr, ${conv[5]}% of the year's sanctions (${conv[2]}% in FY23). Management put the undrawn queue at ~₹2.5 lakh cr in July 2026, 1.4x the loan book. Repayments are lumpy (FY27: ~₹20,000 cr). Net growth in the book = disbursements − repayments: Q1FY27 disbursed ₹16,377 cr and the book grew ₹12,399 cr.` },
    { pair: [
      { type: 'line', title: 'Disbursements are a third of sanctions, or less', unit: 'Disbursements ÷ sanctions in the same year (%)', x: Y6, series: [{ name: 'Disbursed ÷ sanctioned', values: conv, fmt: 'pct0' }], labels: 'all', min: 0, max: 100, source: 'Q4FY24 and Q1FY27 presentations; GAM Research' },
      { type: 'stacked', title: 'FY26 disbursements: 90% urban infrastructure', unit: 'Disbursements by segment (₹ \'000 crore)', x: SG.disbursementsByType.labels, series: [{ name: 'Urban infrastructure', values: SG.disbursementsByType.urbanInfra.map(v => +(v / 1000).toFixed(1)), fmt: 'num' }, { name: 'Housing', values: SG.disbursementsByType.housing.map(v => +(v / 1000).toFixed(1)), fmt: 'num' }], minLabel: 2, source: 'Q4FY24 presentation; AR FY2025-26 (FY25 split not collected)' },
    ] },
    { exhibit: { type: 'table', title: 'What HUDCO financed in FY26 and Q1FY27', head: ['Project / segment', 'Sanctioned (₹ cr)', 'Released (₹ cr)', 'What it is'], wide: [3], rows: [
      ...SG.majorProjects.slice(0, 10).map(p => [p[0], n0(p[1]), p[2] != null ? n0(p[2]) : 'n.d.', { 'Bengaluru twin tunnel': 'Urban road tunnel (BSMIL)', 'BDA Peripheral Ring Road': 'Bengaluru Development Authority ring road; land-heavy, slow drawdown', 'MSRDC Virar-Alibaug corridor': 'Maharashtra multimodal corridor', 'APCRDA Amaravati': 'Andhra Pradesh capital-city works', 'Rajasthan DISCOMs (PM Surya Ghar)': 'Rooftop-solar scheme via state power distribution', 'AP industrial parks': 'State industrial infrastructure', 'Telangana housing': 'State housing programme', 'RWSSC Rajasthan water': 'Rajasthan water supply', 'MIDC': 'Maharashtra industrial development', 'HMWSSB Hyderabad water': 'Hyderabad water and sewerage board' }[p[0]] || '']),
      ['Q1FY27: water and sanitation (green)', n0(SG.greenSanctionsQ1fy27.waterSanitation), '–', 'Half of Q1\'s sanctions'],
    ], source: 'AR FY2025-26 directors\' report; Q1FY27 presentation. n.d. = not disclosed' } },
    { callout: `**So what:** the pipeline is real but slow and concentrated. The 20 largest borrowers were 74% of loans at Mar-26 (78% a year earlier), and big sanctions like the ₹27,000 cr Bengaluru ring road had drawn only ₹50 cr. Drawdowns depend on land acquisition, tendering and state budgets ("it's not an easy process", CMD, Q1 call), which is why we take 95% of the ₹65,000 cr FY27 disbursement plan and why growth could disappoint even with sanctions at records. Our loan book: ₹{{F.aum.0|num}} cr in FY27E (+{{F.aumGrowth.0|pct0}}), ₹{{F.aum.2|num}} cr in FY29E.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread and NIM: growth is compressing the margin; management says ~2% spread returns, we model a little less',
  blocks: [
    { p: `HUDCO reports two sets of margins: including and excluding the ₹20,000 cr GoI-serviced loan (EBR), which earns ~8.8% and costs ~8.5% and so dilutes every ratio. On both, the margin peaked in FY25 and has fallen since: spread excluding EBR 2.49% → 2.06%, NIM 3.86% → 3.03% (Q1FY27). Two forces. First, pricing: rates on new state loans fell with the RBI's 2025 cuts and with competition, so the yield excluding EBR fell 88bp (FY25 to Q1FY27) while the cost of funds fell 44bp. Second, leverage: as borrowings rise faster than equity, more of each loan is funded by debt, so NIM falls even at a constant spread. The CMD expects "around 2%" spread and ~3% NIM by the year-end as recent loans "start capitalising" from Q3.` },
    { exhibit: { type: 'table', title: 'Company-reported margins (%), including and excluding the EBR loan', head: ['Period', 'Yield', 'Cost of funds', 'Spread', 'NIM', 'Yield ex-EBR', 'CoF ex-EBR', 'Spread ex-EBR', 'NIM ex-EBR'], rows: SR.map(r => [r[0], ...r.slice(1).map(v => v.toFixed(2))]), source: 'Q4FY23, Q4FY24, Q1FY27 presentations. Yield includes interest on NPA settlements; NIM on interest-earning assets.' } },
    { pair: [
      { type: 'line', title: 'Our basis: yield and cost of funds', unit: 'Interest income ÷ average loan book; interest ÷ average borrowings (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }], labels: 'ends', min: 6, max: 10, source: 'Company, Screener.in; GAM estimates' },
      { type: 'line', title: 'Spread holds ~1.9-2.0%; NIM keeps falling with leverage', unit: '%', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Spread', ref: 'fin.spread', fmt: 'pct' }, { name: 'NIM (NII ÷ avg loans)', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 1, max: 3.4, source: 'Company, Screener.in; GAM estimates' },
    ] },
    { callout: `**Our forecast:** yield {{F.yieldOnAum.0|pct}} in FY27E (Q1 annualised 8.89% on our basis) falling to {{F.yieldOnAum.2|pct}}; cost of funds {{F.costOfFunds.0|pct}} → {{F.costOfFunds.2|pct}} (cheaper foreign money; the 8.4-8.6% EBR bonds redeem in FY29). Spread {{F.spread.0|n2}}% / {{F.spread.1|n2}}% / {{F.spread.2|n2}}% (FY27-29E), close to management's ~2%; NIM {{F.nim.0|pct}} in FY27E and {{F.nim.1|pct}} in FY28E because leverage rises. Every 10bp on the cost of funds is worth ~₹${n0(F.avgBorrowings[1] * 0.001 * 0.794)} cr of FY28E profit (~${n1(F.avgBorrowings[1] * 0.001 * 0.794 / F.pat[1] * 100)}%).` },
  ],
};

module.exports = { franchise, spread, ...require('./HUDCO.part3b') };
