// Syrma SGS report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./SYRMA.ctx');
const { C, D, SA, SQ, QL, n0, n1 } = X;
const B = C.business, ST = C.structure, rup = s => String(s).replace(/Rs ?/g, '₹');
const f26 = SA.find(r => r.fy === 'FY26'), f25 = SA.find(r => r.fy === 'FY25'), f24 = SA.find(r => r.fy === 'FY24');
const sh = (v, t) => `${n1(v / t * 100)}%`;
const VN = { auto: 'Automotive', consumer: 'Consumer', healthcare: 'Healthcare', industrial: 'Industrial (incl. Elcome)', itRail: 'IT & railways' };
const VK = Object.keys(VN);
const COL = { auto: '#1f5fa8', consumer: '#cf8f1f', healthcare: '#2a9d6f', industrial: '#7a4fb3', itRail: '#b4232a' };
const cagr = k => (Math.pow(f26[k] / f24[k], 1 / 2) - 1) * 100;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A diversified contract electronics maker: five end-markets, a quarter exported, 17% own designs',
  blocks: [
    { p: `Syrma SGS assembles printed-circuit boards (PCBA) and complete electronic products for other companies, and increasingly designs them too. ${rup(B.what)} ${rup(B.fy26Mix)}` },
    { exhibit: { type: 'table', title: 'Where the revenue comes from (FY26)', head: ['Vertical', 'Revenue (₹ cr)', 'Share', 'FY24-26 CAGR', 'What and for whom'], wide: [4], rows: [
      ...VK.map(k => [VN[k], n0(f26[k]), sh(f26[k], f26.total), `${Math.round(cagr(k))}%`, rup(B.verticals[k])]),
      { hl: true, cells: ['**Total**', `**${n0(f26.total)}**`, '100%', `${Math.round(cagr('total'))}%`, 'Exports ~25%; ODM ~17%'] },
    ], source: 'Q4FY25 and Q4FY26 presentations (industry segment pages); AR FY26; Q4FY26 and Q1FY27 calls' } },
    { pair: [
      { type: 'hbar', title: 'No end-market above 30% of revenue', unit: '% of FY26 revenue', x: VK.map(k => VN[k]), series: [{ name: 'Share', values: VK.map(k => Math.round(f26[k] / f26.total * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 presentation' },
      { type: 'stacked', title: 'Consumer fell from 40% (FY24) to 30% (FY26) of revenue by design', unit: 'Revenue (₹ crore)', x: SA.map(a => a.fy), series: VK.map(k => ({ name: VN[k], values: SA.map(a => a[k]), fmt: 'num', color: COL[k] })), minLabel: 300, source: 'Company presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Group structure (Jun-2026)', head: ['Entity', 'Syrma\'s share', 'What it does'], wide: [2], rows: ST.subsidiaries.map(r => [rup(r[0]), `${r[1]}%`, rup(r[2])]), source: 'AR FY26 board\'s report, BRSR subsidiary list and note 54; Q1FY27 call (Kaga JV). Five partly owned units: minorities took ₹28 cr (8%) of FY26 profit.' } },
    { callout: '**How it makes money:** an EMS company buys components (about three-quarters of revenue) and earns a conversion and engineering margin on top. Mix decides the margin: consumer boards earn the least, ODM, MedTech, defence and export programmes the most. Component inflation is passed through, but without a mark-up, so it lifts revenue and dilutes the margin percentage (the MD\'s own example on the Q1FY27 call). Working capital is heavy: Syrma carries inventory and receivables worth roughly 60-70 days of sales.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'A 2021 merger, a 2022 IPO, a 2025 QIP and four deals in two years',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ...C.capitalHistory.map(r => [r.date.length === 10 ? `${+r.date.slice(8)}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+r.date.slice(5, 7) - 1]}-${r.date.slice(0, 4)}` : r.date, r.event, r.impact]),
      ['1-Sep-2025 / 14-Apr-2026', 'Joint venture with Elemaster S.p.A. (Italy) for high-reliability PCBA and box build; Syrma 60%', 'Railway, industrial and medical programmes; small so far'],
      ['1-Nov-2025', 'SGS Tekniks Manufacturing and SGS Infosystems merged into the listed company (NCLT)', 'Simpler structure; no change to consolidated numbers'],
      ['FY26', 'ECMS approvals for bare PCB (phase 1) and copper-clad laminate, HDI and flex PCB (phase 2); state package from Andhra Pradesh', 'Capex ~₹1,600 cr over 3-5 years, close to half supported by subsidies'],
      ['Q1FY27', 'Syrma Kaga Electronics JV (Syrma 60%) to make all of Kaga\'s Indian EMS needs', 'Rs300-500 cr revenue potential in 3-5 years (management)'],
    ].map(r => r.map(rup)), source: `${C.capitalSrc}` } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian EMS: a ~USD 40-45 bn market growing 25% a year, with policy money behind components',
  blocks: [
    { p: `${rup(D.industry.production)} ${rup(D.industry.ems)} ${rup(D.industry.policy)}` },
    { p: `**Who else does this.** ${rup(D.industry.competition)} Syrma is more diversified than Dixon (mobiles) or PG Electroplast and Amber (air-conditioners), and closest in mix to Kaynes (industrial, auto, aerospace). The MD says Syrma competes with "Tier 2 level global EMS companies" and ranks ~65th globally by his reading; competitive intensity "would increase" (Q4FY26 call).` },
    { callout: '**So what:** the market is growing fast and policy is pushing value addition down into components (PCBs, laminates, semiconductors). That helps a company like Syrma, which is building a PCB plant. But EMS is a scale game with thin margins; the winners need global clients, design capability and cheap capital. A rising tide is not a moat.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Syrma? Revenue yes; profit yes since FY25, after a two-year detour',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['China+1: global clients move supply to India', 'Yes', 'Yes', 'Exports ~₹1,200 cr in FY26 (+41%), ₹387 cr in Q1FY27 (+61%); FY27 target ₹1,500-1,600 cr; exports carry "superior margin" (MD)'],
      ['EV and vehicle electronics', 'Yes', 'Yes', 'Automotive +39% in FY26, +78% in Q1FY27; charging infrastructure; global auto client from FY28'],
      ['Defence and maritime localisation', 'Yes (since Dec-2025)', 'Yes', 'Elcome: ₹326 cr revenue, ₹44 cr PAT (full FY26); high margin, long working capital'],
      ['PLI (telecom, IT hardware 2.0)', 'Yes', 'Partly', 'Gross ~₹80 cr in FY26, ~₹38 cr net after sharing with customers'],
      ['Component localisation (ECMS)', 'From FY28', 'Later', 'PCB plant from Apr-2027: sub-10% margin in year one, 15-18% at full ramp'],
      ['Consumer electronics demand', 'Yes', 'Little', 'Consumer +8% in FY26; deliberately capped at ~30% of revenue because it is low-margin'],
    ], source: 'Q4FY26 and Q1FY27 calls and presentations; AR FY26 notes 52 and 54' } },
    { pair: [
      { type: 'column', title: 'Revenue by quarter: ₹833 cr (Q2FY25) to ₹1,589 cr (Q1FY27)', unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.total), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'stacked', title: 'Every vertical grew; consumer swings the most', unit: '₹ crore', x: QL, series: VK.map(k => ({ name: VN[k], values: SQ.map(q => q[k]), fmt: 'num', color: COL[k] })), minLabel: 200, source: 'Company presentations' },
    ] },
    { callout: `**Verdict:** the tailwind reaches both revenue and profit, now. Q1FY27 revenue was ₹${n0(SQ.at(-1).total)} cr against ₹${n0(SQ[0].total)} cr two years earlier, and the operating margin rose from ~4% in Q1FY25 to 10.2%. The FY23-FY24 detour (consumer volume at 6% margins, negative cash flow) is the reminder that growth alone did not deliver profit; the mix did.` },
  ],
};

module.exports = { business, history, industry, tailwind };
