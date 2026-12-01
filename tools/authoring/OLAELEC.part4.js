// Ola Electric report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./OLAELEC.ctx');
const { C, D, F, A, n0, n1, rup, b, shortDate, ST } = X;
const Q = C.q1fy27, FY = C.fy26, RP = FY.relatedParty, G = D.governance;
const yoy = (a, p) => X.pc1((a / p - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: deliveries doubled from a trough, costs down, but revenue still −45% on a year ago',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY', 'QoQ'], rows: [
      ['Deliveries', n0(Q.deliveriesPrior), n0(Q.deliveriesQoQ), n0(Q.deliveries), yoy(Q.deliveries, Q.deliveriesPrior), yoy(Q.deliveries, Q.deliveriesQoQ)],
      ['Revenue from operations', n0(Q.revenuePrior), n0(Q.revenueQoQ), n0(Q.revenue), yoy(Q.revenue, Q.revenuePrior), yoy(Q.revenue, Q.revenueQoQ)],
      ['Gross margin (company)', `${Q.gmPctPrior}%`, `${Q.gmPctQoQ}%`, `${Q.gmPct}%`, '+4.7pp', '−8.0pp'],
      ['Opex incl. lease rent (company)', '512', n0(Q.opexQoQ), `${Q.opex} (incl. ~${Q.pliPenaltyReversal} one-off credit)`, '−35%', '−22%'],
      ['EBITDA before other income (Screener)', n0(Q.ebitdaScreenerPrior), '−281', n0(Q.ebitdaScreener), `margin ${n1(Q.ebitdaScreenerPrior / Q.revenuePrior * 100)}% → ${n1(Q.ebitdaScreener / Q.revenue * 100)}%`, '–'],
      ['Adjusted operating EBITDA (after lease rent)', n0(Q.adjOpEbitdaPrior), n0(Q.adjOpEbitdaQoQ), n0(Q.adjOpEbitda), '–', '–'],
      ['Other income / depreciation / interest', `${Q.otherIncomePrior} / ${Q.depPrior} / ${Q.interestPrior}`, '39 / 177 / 77', `${Q.otherIncome} / ${Q.dep} / ${Q.interest}`, '–', '–'],
      { hl: true, cells: ['**Net loss / EPS (₹)**', `**${Q.patPrior} / ${Q.epsPrior}**`, '**−500 / −1.11**', `**${Q.pat} / ${Q.eps}**`, '**loss −21%**', '**loss −33%**'] },
      ['Cash from operations / free cash flow', '−143 / −282', '91 / −131', `${Q.cfo} / ${Q.fcf}`, '–', '–'],
    ], source: 'Q1FY27 and Q4FY26 shareholders\' letters (7-Aug-2026, 20-May-2026); Screener.in' } },
    { bullets: Q.callPoints.map(rup) },
    { exhibit: { type: 'table', title: 'What management said, and what happened (Feb-2026 to Aug-2026)', head: ['When', 'Topic', 'What was said', 'Outcome by 30-Sep-2026'], wide: [2, 3], rows: C.guidance.map(g => [shortDate(g.date), g.item, rup(g.said), rup(g.outcome || '–')]), source: 'Ola shareholders\' letters and calls (13-Feb, 20-May and 7-Aug-2026); Vahan via Autocar Pro' } },
    { callout: '**Why it matters:** management\'s record on its own targets is poor. The breakeven volume was raised from 15,000 to 20,000-25,000 a month within three months, the 6 GWh cell line slipped six months, the 15-20% share target became ~8%, and Q1\'s cost improvement leaned on a one-off credit the auditor qualified. The one target met (40-45k orders in Q1) was set off a very low base. We therefore forecast from the run-rate, not from guidance.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: qualified internal controls, a qualified quarter, and incentives that flatter margins',
  blocks: [
    { bullets: [
      `**Internal controls qualified (FY26).** ${rup(FY.auditor)}`,
      '**Suspected frauds.** The secretarial audit of the main subsidiary records two suspected frauds by employees above ₹1 cr each, reported to the government on 9-Jul-2025 and 4-Jun-2026 (amounts not disclosed).',
      `**Q1FY27 review qualified.** The ~₹55-57 cr reversal of the ACC-PLI penalty provision (taken in earlier quarters) was credited to Q1 costs; the auditor's limited review was qualified on it. Without it Q1 opex was ~₹380 cr and EBITDA ~−₹220 cr.`,
      `**Incentives in revenue.** PLI-Auto incentives are booked as operating revenue (₹${FY.pliAutoRevenue} cr in FY26, ₹${FY.pliAutoRevenuePrior} cr in FY25) while the Techno-Commercial Audit of some products is still in progress; Tamil Nadu capital and revenue assistance (₹${FY.tnIncentiveIncome} cr in FY26) depends on investment conditions to Sep-2027. Q4FY26's 38.5% gross margin was 33.5% without PLI.`,
      `**Capitalised development and depreciation.** ₹${FY.capexDev} cr of development spend was capitalised in FY26 (₹571 cr intangibles under development at Mar-2026); from Q1FY27 some asset lives were lengthened to "industry norms", lowering depreciation by ₹10-20 cr a quarter.`,
      `**Related-party flows.** ${rup(G.relatedParty)}`,
      `**Share-based pay** ₹${FY.esopCost} cr in FY26, in employee costs.`,
    ] },
    { callout: '**Accounting flag: AMBER.** The financial statements carry an unmodified opinion, but internal controls over inventory were qualified, a quarter was qualified, and incentives and policy changes move the reported margins. We use Screener\'s EBITDA (before other income) and strip the one-off credit when we judge the run-rate.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `At 30-Jun-2026 the promoter group held ${CT.promoters}%: Bhavish Aggarwal ${OH.named[0][1]}%, ANI Technologies (Ola cabs) ${OH.named[1][1]}% and Indus Trust ${OH.named[2][1]}%. SoftBank's fund held ${OH.named[3][1]}%. Indian institutions rose to ${CT.dii}% (mutual funds ${CT.mutualFunds}%, Motilal Oswal ${OH.named[4][1]}%) after buying the QIP; foreign portfolio investors held ${CT.fii}%. Retail investors with up to ₹2 lakh each held ${OH.retailPct}%, spread across ${n0(OH.shareholders)} shareholders. ${rup(OH.afterJun)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p + '%']), ['Mutual funds (all)', CT.mutualFunds + '%'], ['Foreign portfolio investors (all)', CT.fii + '%'], ['Retail (up to ₹2 lakh)', OH.retailPct + '%']], source: 'BSE shareholding pattern (Jun-2026) via Trendlyne and Screener.in' } },
  { callout: '**Our read:** the founder kept his stake through the QIP and says he will take up the rights issue, which aligns him with minorities on dilution. The overhangs are SoftBank (12%, a seller in 2025-26), a very large retail base that has lost half its money since the IPO, and the founder\'s need for liquidity for his other ventures (the Dec-2025 sale repaid a loan linked to Krutrim).' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: founder-run, regulator-watched and entangled with the founder\'s other companies',
  blocks: [
    { p: rup(G.board) },
    { verdicts: [
      ['Audit and controls', 'Weak', rup(G.auditor), 'A quantified red flag, not a rumour.'],
      ['Regulators', 'Weak', rup(G.regulatory), 'Several open matters; outcomes could bring penalties or restrictions.'],
      ['Disclosure', 'Weak', 'SEBI warning (Jan-2025) and show-cause (Apr-2026) on announcements; the Feb-2025 sales claim counted bookings; guidance changed twice in 2026.', 'Treat company announcements with care; use Vahan and filings.'],
      ['Related parties', 'Watch', rup(G.relatedParty), 'Small in money, but the founder sits on both sides.'],
      ['Management depth', 'Weak', 'CFO replaced (Jan-2026), COO and cell-business head left; founder is Chairman and MD with no separate CEO.', 'Key-person risk on Bhavish Aggarwal.'],
      ['Use of IPO money', 'Watch', rup(G.ipoReallocation), 'Shareholders approved it, but the plan changed within two years.'],
      ['Legal', 'Watch', rup(G.fir), 'Reputational rather than financial so far.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; exchange filings; Inc42, Business Today, Storyboard18, Rushlane (2025-26)' },
  ],
};

const EM = ST.find(s => s.broker.startsWith('Emkay'));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: revenue back to ₹${n0(Math.round(F.sales[2] / 100) * 100)} cr by FY29E, losses narrowing but not gone`,
  blocks: [
    { p: 'We forecast deliveries × revenue per delivery (vehicles, service and storage built separately), an EBITDA margin (before other income) of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, capex of ₹350 / 200 / 220 cr with depreciation at 11.5% of gross block, other income of ₹100 / 60 / 50 cr on the shrinking cash pile, interest of ₹270-280 cr, no tax and no dividends. Every assumption, with our reasoning, is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Deliveries', ref: 'kpi.units' }, { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Net debt (−) forecast / gross cash (actual)', ref: 'fin.treasury' },
    ], source: 'Company, GAM Research estimates. Actual-year row is gross cash and investments; forecast years are net of borrowings (engine convention).' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'Emkay FY27E', 'GAM FY28E', 'Emkay FY28E'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', '2,270', '{{F.sales.1|num}}', '2,680'],
      ['EBITDA (₹ cr)', '{{F.ebitda.0|num}}', '−600', '{{F.ebitda.1|num}}', '−530'],
      ['Net debt at year-end (₹ cr)', '{{F.treasury.0|num}}', '−2,150', '–', '–'],
      ['Bloomberg consensus target (10-Aug-2026)', '–', '₹31.25 (6 Sell, 2 Hold)', '–', '–'],
    ], source: `Emkay (${shortDate(EM.date)}; report PDF via Business Standard); Bloomberg via Business Today (10-Aug-2026). Other brokers' estimates not available to us (gaps).` } },
    { callout: 'Our FY27E is close to Emkay\'s; for FY28E we are more optimistic on revenue (dealers, Roadster, service and some storage sales) and on EBITDA (opex held near ₹300 cr a quarter). Emkay\'s FY27E net debt (₹2,150 cr) is higher than ours ({{F.treasury.0|num}} cr); both show Ola needing more capital. Even with our more generous FY28E, our target is near the price only because of the multiple, which comes from the stock\'s own history.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
