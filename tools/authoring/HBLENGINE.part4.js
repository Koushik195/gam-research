// HBL Engineering report, part 4: Q1FY27 & outlook, earnings quality, ownership, governance, forecasts.
const X = require('./HBLENGINE.ctx');
const { C, D, F, A, n0, n1, pc, rup, SQ, b, BL, YRS, blSum, lineShare, Q1, FY26 } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27'), g = (a, c) => pc((a / c - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Momentum', title: 'Q1FY27: revenue +6%, profit −24%; the electronics margin fell to 31%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 vs Q1FY26 (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.rev), n0(q1.rev), g(q1.rev, q0.rev)],
      ['  Industrial batteries', n0(q0.batteries), n0(q1.batteries), g(q1.batteries, q0.batteries)],
      ['  Defence & aviation batteries', n0(q0.defence), n0(q1.defence), g(q1.defence, q0.defence)],
      ['  Electronics', n0(q0.electronics), n0(q1.electronics), g(q1.electronics, q0.electronics)],
      ['EBITDA (Screener)', n0(q0.ebitda), n0(q1.ebitda), g(q1.ebitda, q0.ebitda)],
      ['EBITDA margin', `${q0.opm}%`, `${q1.opm}%`, `${q1.opm - q0.opm}pp`],
      ['Electronics segment margin', `${n1(q0.resElectronics / q0.electronics * 100)}%`, `${n1(q1.resElectronics / q1.electronics * 100)}%`, ''],
      ['Industrial batteries segment margin', `${n1(q0.resBatteries / q0.batteries * 100)}%`, `${n1(q1.resBatteries / q1.batteries * 100)}%`, ''],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${g(q1.pat, q0.pat)}**`] },
    ], source: 'Q1FY27 results (8-Aug-2026); Screener.in' } },
    { p: `Q1FY27 showed the post-peak shape. Electronics revenue rose 26% but its margin fell to ${n1(q1.resElectronics / q1.electronics * 100)}% from ${n1(q0.resElectronics / q0.electronics * 100)}%, as the competitively bid 2026 orders replaced the 2024 CLW order. Defence batteries halved. Industrial batteries grew 7% with a steady ~23% margin. Other income was ₹${n1(Q1.otherIncome)} cr and associates lost ₹1.8 cr. EPS was ₹${n1(Q1.eps)}, against ₹${n1(FY26.eps)} for FY26 as a whole. HBL does not hold earnings calls or give formal guidance; its outlook comes from the annual report and occasional exchange updates.` },
    { exhibit: { type: 'table', title: 'What management has said about FY27 and beyond (to 30-Sep-2026)', head: ['Topic', 'Statement', 'Our model'], wide: [1, 2], rows: [
      ['Kavach FY27', '"At least" ₹1,900 cr (15-Jan-2026); ~50% of FY27 sales with some growth over FY26 (AR FY26)', `Electronics ₹${n0(BL.FY27E.electronics)} cr (${Math.round(lineShare('FY27E', 'electronics'))}% of revenue)`],
      ['Kavach FY28-29', 'Good in FY28; competition increases, sales and PBT could decline from FY29 (AR FY26)', `₹${n0(BL.FY28E.electronics)} cr, then ₹${n0(BL.FY29E.electronics)} cr`],
      ['Group FY30', '"More than ₹5,000 cr" of sales from current businesses ("not a prediction")', `Bull case; base FY29E ₹${n0(blSum('FY29E'))} cr`],
      ['Fuzes', 'Army approvals for grenade and 155mm fuzes expected during 2027', `₹40 cr FY28E, ₹90 cr FY29E`],
      ['E-trucks', 'Homologation by Mar-2027; pilot sales from Jul-2027', 'Small revenue from FY28E'],
      ['Surplus cash', 'R&D, dividends, PE funds, start-ups, secondary-market investments', 'Payout 12%; cash earns 5.5%'],
    ], source: 'Exchange update (15-Jan-2026); AR FY26 MD&A and Chairman\'s message' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash backs the profit, but one order, warranties and a big CMD commission need watching',
  blocks: [
    { bullets: [
      `**Cash conversion is good.** Operating cash was ${Math.round(A.cfoToPat[b])}% of net profit in FY26 (₹${n0(A.cfo[b])} cr vs ₹${n0(A.pat[b])} cr), ${Math.round(A.cfoToPat[b - 1])}% in FY25 and ${Math.round(A.cfoToPat[b - 2])}% in FY24, even as receivables rose ₹285 cr with Kavach billing.`,
      '**Concentration.** About half of FY26 revenue and most of its profit came from Kavach, and much of that from one order. Quarterly profit swung from ₹45 cr (Q4FY25) to ₹387 cr (Q2FY26) and back to ₹64 cr (Q4FY26). Reported FY26 earnings are a poor guide to the run-rate.',
      `**Provisions.** FY26 carried a ₹93 cr Kavach warranty provision (defect-liability period) and other provisions of ₹148 cr in the cash flow. If warranty costs run below the provision, later years benefit; if above, they suffer. The auditor flagged revenue recognition on Kavach projects as a key audit matter.`,
      `**One-offs are modest.** Exceptional items: −₹31 cr in FY26 (obsolete torpedo-battery work-in-progress, assets written off), −₹28 cr in FY24, small elsewhere. Screener folds them and associates' share into other income; our forecasts carry none.`,
      `**The CMD's commission is large.** Dr A J Prasad received ₹56.02 cr of commission on profits in FY26 (₹18.95 cr in FY25), about 5% of standalone PBT, on top of ₹1.17 cr of salary. It is approved by shareholders, but it is a real cost to minorities and rises with profit.`,
    ] },
    { callout: '**Accounting flag: AMBER.** The accounts are clean (unmodified audit, debt-free, cash follows profit), but earnings depend on a few railway contracts with warranty tails, the auditor is a small regional firm (LNR Associates), and the company gives no earnings calls, segment guidance or order-book updates.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Promoters own ${OH.promoters}% (Jun-2026), unchanged for three years: the Aluru Family Private Trust holds 51.30% and family members and directors the rest. Foreign investors held ${OH.fiis}% and domestic institutions ${OH.diis}% at Jun-2026; individuals and others ${n1(OH.public)}%, across ~${n1(OH.shareholders / 1e5)} lakh shareholders. Institutional ownership is unusually low for a ₹20,000-crore company, consistent with the absence of broker coverage.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Named holders (Mar-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [['Aluru Family Private Trust (trustee Kavita Prasad Aluru)', '51.30%'], ['Kavita Prasad Aluru', '3.53%'], ['Dr A J Prasad', '0.97%'], ['Deeksha Mikkilineni', '0.75%'], ['MSS Srinath', '0.71%'], ['Foreign portfolio investors (Jun-2026, all)', `${OH.fiis}%`], ['Domestic institutions (Jun-2026, all)', `${OH.diis}%`]], source: 'AR FY26 (note 21.3, corporate governance report); Screener.in (Jun-2026 pattern). Named institutional holders for Jun-2026 not available.' } },
  { callout: '**Our read:** a founder-family company with a clear controlling holder and little free-float institutional ownership. That keeps the stock retail-driven (it fell 14% intraday on the Jan-2026 tender news) and makes succession the central governance question.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: an engineer-founder\'s company with real strengths, a big pay cheque and an open succession question',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: [
      ['Dr A J Prasad (80)', 'Founder, Chairman and Managing Director', 'IIT Kharagpur, MIT, Columbia PhD; former ASCI faculty; writes the annual report himself'],
      ['Kavita Prasad Aluru', 'Executive Director from 1-Jul-2026 (subject to AGM approval)', 'Promoter, trustee of the family trust; exports, finance, governance; Executive Director until Aug-2023'],
      ['MSS Srinath', 'Whole-time Director', 'Retires by rotation, reappointment at the 2026 AGM'],
      ['MVV Vidyasagar', 'President, Electronics', 'Runs the Kavach business'],
      ['Sairam Edara', 'CFO (since Mar-2023)', 'Formerly group CFO at Archean'],
    ], source: 'AR FY26 (Directors\' report, AGM notice)' } },
    { verdicts: [
      ['Strategy and capital discipline', 'Strong', 'Forty years of in-house R&D into niches; avoids capital-intensive bets (no Li-ion cell gigafactory); debt-free.', 'Returns are high when the niches pay off.'],
      ['Disclosure', 'Weak', 'No earnings calls or presentations; order book not reported; outlook given in a candid but informal Chairman\'s letter.', 'Investors fly with few instruments.'],
      ['Pay', 'Weak', 'CMD commission ₹56 cr in FY26 (~5% of PBT).', 'A material, profit-linked cost.'],
      ['Succession', 'Moderate', 'Founder is 80; plan is to run nine business units as decentralised entities; daughter returns as Executive Director.', 'Key-person risk.'],
      ['Use of surplus cash', 'Moderate', 'Board plans PE-fund, start-up and secondary-market investments alongside dividends.', 'Risk of capital going outside the core business.'],
      ['Candour', 'Strong', 'Tells shareholders when it loses (Jan-2026 tender update) and that Kavach will decline from FY29.', 'Credible, if unconventional.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; exchange disclosures; GAM Research' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue up in FY27E, then easing; EPS ~${Math.round(-X.epsCagr)}% a year lower to FY29E`,
  blocks: [
    { p: 'We forecast revenue by reported segment, then a company-level EBITDA margin built from segment margins (Kavach falling, batteries steady, corporate and e-drive costs), depreciation on the gross block, a 5.5% yield on net cash plus ₹20 cr of other items, tax at 25.5% and a 12% payout. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet, which recalculates this report\'s target price. No broker publishes estimates, so there is no consensus to compare against.' },
    { exhibit: { type: 'table', title: 'Revenue build by segment (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...[['batteries', 'Industrial batteries'], ['defence', 'Defence & aviation batteries (incl. fuzes from FY28E)'], ['electronics', 'Electronics (Kavach, TMS)'], ['others', 'Unallocated less inter-segment (incl. e-drive)']].map(([k, nm]) => [nm, n0(BL.FY26[k]), ...YRS.map(y => n0(BL[y][k]))]),
      { hl: true, cells: ['**Total revenue**', `**${n0(blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['Electronics share', `${Math.round(lineShare('FY26', 'electronics'))}%`, ...YRS.map(y => `${Math.round(lineShare(y, 'electronics'))}%`)],
    ], source: 'AR FY26 (FY26 segments); GAM Research estimates' } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash & investments (forecasts: net of borrowings)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Cash is gross in actual years (incl. associates); forecasts are net of borrowings.' } },
    { callout: `**Where we could be wrong.** FY27E EPS of ₹{{F.eps.0|n1}} (${pc(F.epsGrowth[0])}) assumes Kavach revenue rises ~32% but at ~33% segment margins rather than FY26's ~52%. If HBL executes the 2026 orders at FY26 margins, FY27E EPS would be ~₹35-38; if Q1FY27's run-rate persisted all year, nearer ₹16. The bigger question is FY28-29E, where we follow management's own warning that Kavach declines.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
