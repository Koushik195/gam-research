// SJVN report, part 2c: growth pipeline and delivery record, operations (generation, availability, incentives,
// receivables, Buxar), and the group (subsidiaries, Nepal, the Himachal dispute, the SGEL IPO).
const X = require('./SJVN.ctx');
const { n0, n1, n2, PR, CAP, C, plant, RCV, INC, SUBS, Q1, GRP } = X;
const NJ = plant('Nathpa'), RP = plant('Rampur'), NM = plant('Naitwar'), BX = plant('Buxar'), SGP = plant('SGEL'), HP = C.hpDispute;
const hydro = PR.filter(p => p.approved && p.anticipated);

const growth = {
  id: 'growth', nav: 'Growth pipeline', kicker: 'Growth', title: `The pipeline: ${n0(CAP.ucMar26)} MW under construction at Mar-2026, most of it late and over budget; the 25 GW-by-2030 target is being rewritten`,
  blocks: [
    { p: `SJVN added ${n0(CAP.additionsFY26)} MW in FY26 (Buxar Unit-1, Bikaner, Dhubri), the most in its history, and guided ${n0(CAP.additionsFY27guided)} MW for FY27 (Buxar Unit-2, Dhaulasidh and ~1,555 MW of solar), ~${n0(CAP.additionsFY28guided)} MW in FY28 and ~${n0(CAP.additionsFY29_30guided)} MW in FY29-30. Buxar Unit-2 arrived on 12-Sep-2026, three and a half months after the "end-May" given on the Q4FY26 call. The hydro projects are the long-dated part: Arun-3 (900 MW, Nepal) by Dec-2028, Sunni Dam (382 MW) by Dec-2029 and Luhri-I (210 MW) by May-2030, with Lower Arun (669 MW) and Upper Karnali (900 MW, with GMR) behind them. Against the official target of 25,000 MW by 2030 and 50,000 MW by 2040, SJVN had ${n0(CAP.Sep26)} MW at 30-Sep-2026; management said in May-2026 that it is "reviewing" the target and a new business plan is due.` },
    { exhibit: { type: 'table', title: 'Projects under construction: approved vs anticipated cost and timing (₹ crore)', head: ['Project', 'MW', 'Approved cost (when)', 'Anticipated cost', 'Overrun', 'Spent to Mar-26', 'Commissioning: first plan → now'], rows: hydro.map(p => [p.name, n0(p.mw), `${n0(p.approved)} (${p.approvedOn})`, n0(p.anticipated), `${n1(p.anticipated / p.approved)}x`, n0(p.spent), `${p.orig} → ${p.cod}`]),
      source: 'FY26 investor presentation (anticipated cost, spend), AR FY26 (approvals, schedules), Q4FY26 call. "First plan" = approval date plus the approved construction period. Anticipated costs include interest during construction and price escalation.' } },
    { pair: [
      { type: 'column', title: 'Capacity added each year: guidance is usually met late', unit: 'MW added', x: ['FY23', 'FY24', 'FY25', 'FY26', 'FY27 guided', 'FY28 guided'], series: [{ name: 'MW', values: [CAP.Mar23 - CAP.Mar22, CAP.Mar24 - CAP.Mar23, CAP.Mar25 - CAP.Mar24, CAP.additionsFY26, CAP.additionsFY27guided, CAP.additionsFY28guided], fmt: 'num' }], labels: 'all', source: 'Company presentations, AR FY26, Q4FY26 call' },
      { type: 'hbar', title: 'Cost overruns: anticipated cost ÷ approved cost', unit: 'x approved cost', x: hydro.map(p => p.name), series: [{ name: 'Overrun', values: hydro.map(p => Math.round(p.anticipated / p.approved * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'FY26 investor presentation' },
    ] },
    { callout: '**Our build assumes slippage, because that is the record.** We take Dhaulasidh from Jul-2027 (guided Mar-2027), SJVN\'s 700 MW of GUVNL solar from Dec-2026 and 150 MW from Apr-2027, SGEL\'s new plants a quarter or two late, and Arun-3 earning only from FY30 (guided Dec-2028). We include nothing from Luhri-I or Sunni Dam before FY30. CERC may not allow all of the hydro overruns: Luhri-I and Dhaulasidh now cost ~2.6x their approvals, partly from a cofferdam breach and a tunnel cavity at Luhri in 2024.' },
  ],
};

const operations = {
  id: 'operations', nav: 'Operations', kicker: 'Operations', title: `Operations: the Sutlej plants are run well (availability ~97-99%, output above design energy for years); Buxar ran at ${n0(BX.paf26)}% availability in its first months`,
  blocks: [
    { exhibit: { type: 'table', title: 'Generation and availability', head: ['Plant', 'Design energy (MU)', 'FY25 (MU)', 'FY26 (MU)', 'FY26 vs design', 'Availability FY26', 'Norm'], rows: [
      ...[NJ, RP, NM].map(p => [p.name, n0(p.de), n0(p.gen25), n0(p.gen26), `${Math.round((p.gen26 / p.de - 1) * 100)}%`, p.paf26 ? `${n2(p.paf26)}%` : '–', p.napaf ? `${p.napaf}%` : 'merchant']),
      [BX.name, n0(BX.de) + ' (first year)', '–', n0(BX.gen26) + ' (from COD)', '–', `${n2(BX.paf26)}%`, '85%'],
      [SGP.name, n0(SGP.de), '689', n0(SGP.gen26), '–', '–', 'CUF 16-26%'],
    ], source: 'AR FY26 (generation, availability); FY26 investor presentation (Buxar, SGEL). Q1FY27: hydro output −41% YoY (NJHPS −40%, Rampur −41%), Buxar output +15% QoQ (broker reports, 3-Aug-2026).' } },
    { p: `**Hydro.** Nathpa Jhakri has produced above its ${n0(NJ.de)} MU design energy in most years (${n0(NJ.gen26)} MU in FY26) and its availability is far above the ${NJ.napaf}% norm (99.0% in FY26, 101.4% in FY25), which is where the incentives come from. FY27 is the test: Q1 output fell 41% on weak snow-melt in an El Nino year, and Q1 and Q2 normally carry most of the year's output. We assume FY27 hydro revenue ~8% below FY26's core and normal water from FY28. **Buxar** ran at ${n2(BX.paf26)}% availability from Nov-2025 to Mar-2026 and about 60% load; management says it makes a profit above ~70%. Coal comes from Central Coalfields under a linkage, but the rail corridor's land is stuck in court, so part moves by road and through a cargo terminal near Patna. **Solar** produced ${n0(SGP.gen26)} MU in FY26; Bikaner loses ~120 MW to curtailment until a reactor arrives (expected Oct-2026).` },
    { p: `**Collections.** Group receivables rose to ₹${n0(RCV.Mar26.consolidated)} cr at Mar-2026 (${RCV.debtorDays26} days of sales): standalone ₹${n0(RCV.Mar26.standalone)} cr, of which ₹${n0(RCV.Mar26.unbilled)} cr was unbilled true-ups (the order came in late March) and ₹${n0(RCV.Mar26.over45d)} cr overdue more than 45 days (₹${n0(RCV.Mar26.gohp)} cr from Himachal). Buxar had collected ₹${n0(SUBS.stpl.collected)} cr of its ₹${n0(SUBS.stpl.rev)} cr of FY26 billing by 12-May-2026: Bihar pays slowly while the tariff is provisional.` },
  ],
};

const group = {
  id: 'group', nav: 'The group', kicker: 'Group structure', title: 'The group: four wholly owned subsidiaries carry the growth, and the losses; the state that co-owns SJVN wants three projects back',
  blocks: [
    { exhibit: { type: 'table', title: 'Subsidiaries and joint ventures', head: ['Entity', 'SJVN stake', 'What it does'], wide: [2], rows: GRP.map(g => [g.entity, `${g.stake}%`, g.what]), source: 'AR FY26 (note 2.56); DIPAM listing list via press (Apr-2026); Q4FY26 call' } },
    { p: `**SJVN Green Energy** is where the renewable growth sits (and the losses: ₹${n0(-SUBS.sgel.loss)} cr in FY26 on ₹${n0(SUBS.sgel.rev)} cr of revenue, "majorly on account of impairment of operational projects"). An IPO was planned for FY25 and slipped; it is on the government's FY27 list "subject to market conditions", and the annual report names it as a funding option. No draft prospectus had been filed by 30-Sep-2026. On 1-Jun-2026, 850 MW of GUVNL projects were moved from SGEL to SJVN itself. **SJVN Thermal** (Buxar) lost ₹${n0(-SUBS.stpl.loss)} cr in its first months. **The Nepal companies** (Arun-3, Lower Arun) are funded with debt and SJVN equity and earn nothing until commissioning.` },
    { callout: `**The Himachal dispute.** Luhri-I, Sunni Dam and Dhaulasidh were allotted to SJVN by MoU, but the implementation agreement was never signed. The state wants to renegotiate (higher free power and royalty), served notice and on 22-Apr-2025 said it would consider taking the projects back. The HP High Court has barred any coercive action; the case was pending at 30-Sep-2026. ₹${n0(HP.booked)} cr is on the books (₹${n0(HP.ppe)} cr in fixed assets, ₹${n0(HP.cwip)} cr in work in progress), ~₹${n0(HP.booked / 392.98)} a share, and the auditors flag it. A takeover at book value would cost growth, not book; a takeover below book, or a long stalemate, would cost both.` },
  ],
};

module.exports = { growth, operations, group };
