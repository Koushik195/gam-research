// CESC report, part 4: Q1FY27, earnings quality (regulatory income, one-offs, Screener's reclassifications), ownership,
// governance.
const X = require('./CESC.ctx');
const { C, D, Q, A, n0, n1, n2, pc1, ia, X: MX } = X;
const Q1 = C.q1fy27, SA1 = Q1.standalone, OH = D.ownership, CT = OH.categories, GV = D.governance;
const chg = (a, b) => pc1((a / b - 1) * 100);
const ql = Q.labels, qx = k => Q[k].map(v => Math.round(v));
const exAT = MX.S.schedules['profit-loss']['Net Profit']['Exceptional items AT'];
const fy5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ex = f => exAT[`Mar 20${f.slice(2)}`] || 0;
const disc = { FY25: -61.89, FY26: -576.45 }, TAXR = 0.2517;

const quarter = {
  id: 'quarter', nav: 'Latest quarter', kicker: 'Q1FY27', title: 'Q1FY27: units +5%, Kolkata losses lower, but regulatory income fell; profit to owners +4%',
  blocks: [
    { p: `Consolidated revenue ₹${n0(Q1.revenueOps)} cr (+5.4%), company EBITDA ₹${n0(Q1.ebitda)} cr (${chg(Q1.ebitda, Q1.ebitdaPrev)}), profit ₹${Q1.pat} cr (₹${Q1.patPrev} cr), ₹${Q1.patOwners} cr to owners. Regulatory income fell to ₹${Q1.regIncome} cr (₹${Q1.regIncomePrev} cr), standalone to ₹${SA1.reg} cr (₹${SA1.regPrev} cr): Kolkata's EBITDA fell to ₹${SA1.ebitda} cr (₹${SA1.ebitdaPrev} cr) even though units rose 5% to ${n0(SA1.mu)} MU and losses fell to ${SA1.loss}% (${SA1.lossPrev}%). Southern ran at 80.9% (29%) and Haldia at 98.4%. Subsidiaries (revenue / EBITDA / profit, ₹ cr): ${Q1.subs.map(s => `${s[0]} ${s[1]} / ${s[2]} / ${s[3]}`).join('; ')}. The board declared a ₹6 interim dividend. 435 MWp of solar came into service; the ReNew SPA (1,411 MWp, EV ₹4,859 cr) was announced with the results.` },
    { pair: [
      { type: 'column', title: 'Quarterly operating EBITDA: seasonal, Q1-Q2 the peak', unit: 'EBITDA before other and regulatory income (₹ crore)', x: ql, series: [{ name: 'EBITDA', values: qx('ebitda'), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Quarterly profit to owners: ₹265-440 cr', unit: 'Net profit, owners (₹ crore)', x: ql, series: [{ name: 'Profit', values: qx('pat'), fmt: 'num' }], labels: 'all', source: 'Screener.in (Profit for EPS)' },
    ] },
    { callout: '**Read-across:** the regulated businesses did what they always do (more units, lower losses, steady thermal), and profit still barely grew, because regulatory income is shrinking and interest is rising with the renewables debt. That is the pattern we model: FY27E profit slightly below FY26, then growth from FY28E as the renewables earn.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: regulatory income was 43% of FY26 pre-tax profit (more than all of it in FY24); no large one-offs',
  blocks: [
    { exhibit: { type: 'table', title: 'Profit to owners: reported and the items we tested (₹ crore)', head: ['', ...fy5], rows: [
      ['Reported profit to owners', ...fy5.map(f => n0(A.pat[ia(f)]))],
      ['Regulatory income in pre-tax profit', '–', '1,276', '1,757', '1,249', '903'],
      ['Screener "exceptional items" (after tax; mostly fund gains)', ...fy5.map(f => n0(ex(f)))],
      ['Net regulatory "discounting" charge (pre-tax)', '–', '–', '–', n0(disc.FY25), n0(disc.FY26)],
      { hl: true, cells: ['**EPS reported (₹)**', ...fy5.map(f => `**${n2(A.eps[ia(f)])}**`)] },
      ['EPS with the discounting charge added back (after tax, ₹)', '–', '–', '–', n2(A.eps[ia('FY25')] - disc.FY25 * (1 - TAXR) / X.shares), n2(A.eps[ia('FY26')] - disc.FY26 * (1 - TAXR) / X.shares)],
    ], source: 'AR FY24-FY26; Screener.in. Tax rate 25.17% for the add-back.' } },
    { p: `**Regulatory income is the big judgement.** It is the gap between the cost the regulator allows and what the tariff collected in the year, booked as income and as an asset to be recovered later. It made up ${n0(1757 / A.pbt[ia('FY24')] * 100)}% of pre-tax profit in FY24 and ${n0(903 / A.pbt[ia('FY26')] * 100)}% in FY26. It is real (recovered with carrying cost) but it is not cash, it depends on true-ups that arrive four years late, and the balance (₹8,666 cr at Mar-26) is larger than half of CESC's book. We forecast it falling (₹${X.OB.regulatory.map(n0).join(' / ')} cr; Kolkata's own share ₹${X.CLB.kolReg.map(n0).join(' / ')} cr) as surcharges collect more of the cost in the year it is incurred.` },
    { p: '**The FY26 "discounting" charge (₹576 cr) is not a one-off in our view.** It is the effect of measuring the regulatory assets at present value, which CESC now does every year (₹62 cr in FY25); the annual report does not explain the jump from ₹62 cr to ₹576 cr. The same note records WBERC\'s FY21 annual performance review, which "deviated from past practices" and which CESC has appealed, and a ₹752 cr cut to the deferral balance at 1-Apr-2024 for the new tax regime. We keep it in the P/E base and show the add-back as a sensitivity row. Screener\'s "exceptional items" (₹13-68 cr a year, mostly mutual-fund gains) are too small to matter.' },
    { p: '**Screener quirks we handle:** (1) its net profit is before minorities, so we patch profit and EPS to owners (FY26: ₹1,542 cr, ₹11.63; minorities ₹76 cr); (2) its other income includes regulatory income (FY26 ₹357 cr + ₹903 cr), which we keep but label; (3) it moves interest on consumers\' security deposits (₹172 cr in FY26) from operating costs to interest in annual figures only, which lifts annual EBITDA by that amount versus the quarters and the company. Tax and payout rows were one year out of step and are realigned. The FY24 tax charge (~14% of PBT) was unusually low; the AR does not explain it in a way we could reconcile.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `${OH.note} Pledged shares: ${OH.pledge.replace(/^Nil/, 'nil')}.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [
    ['Promoters (RP-Sanjiv Goenka group; Rainbow Investments 44.36%)', CT.promoters.toFixed(2) + '%'], ['Indian institutions (mutual funds, insurers)', CT.dii.toFixed(2) + '%'],
    ['Foreign portfolio investors', CT.fii.toFixed(2) + '%'], ['Public and others', CT.public.toFixed(2) + '%'], ['Shareholders (number)', n0(OH.shareholders)],
  ], source: 'BSE shareholding pattern (Jun-2026) via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a group-run utility with a clean record; watch the group money and the related parties',
  blocks: [
    { p: `${GV.board} ${GV.auditor} ${GV.dividend}` },
    { verdicts: [
      ['Board and control', 'Good', 'Goenka family chairs the board; five of ten directors independent; professional MDs for generation and distribution since May-2024', 'Stable control; no pledges'],
      ['Capital allocation', 'Mixed', 'Chandigarh bought at ~1.1x its fair-valued net assets; Malegaon still loss-making; Dhariwal took a decade to contract; renewables bought at ~9x EBITDA (ReNew)', 'The new plan is the largest in CESC\'s history and is debt-funded'],
      ['Related parties', 'Watch', GV.relatedParties, 'Group transactions are large relative to profit; we could not test every line'],
      ['Disclosure', 'Average', 'Subsidiary tables every quarter, but one accounting segment, no regulated-equity figure and no project-level renewables data', 'The street has to estimate the SOTP parts'],
      ['Shareholder returns', 'Good', 'Dividend ₹4.50 a share FY21-FY25, ₹6 in FY26 (~52% payout); share count unchanged since FY15 (no new equity)', 'Payout may be squeezed by the capex plan or an equity raise'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q1FY27 presentation; CARE; BSE filings' },
  ],
};

module.exports = { quarter, quality, ownership, governance };
