// CCL Products report, part 4b: management & governance scorecard; our forecasts vs the street.
const X = require('./CCL.ctx2');
const { n0, n1, C, D, F, AS, SEGF, YRS, epsRep, idbi, keynote, epsCagrFwd, ebCagrFwd, netCash26, A, b, INT, VB } = X;
const GV = C.governance, PC = GV.payFy26Consolidated, PS = GV.payFy26Standalone;
const famPay = PC.rajendraPrasad + PC.srishant + PC.mohanKrishna, famPct = famPay / C.pl.fy26.pat * 100;
const IE = idbi.est, KE = keynote.est, CON = D.street.brokers.find(s => s.broker === 'IDBI Capital').consensusEps;
const gap = (a, c) => `${a >= c ? '+' : '−'}${Math.abs(Math.round((a / c - 1) * 100))}%`;

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: `Management & governance: AMBER. A founder family that built a global franchise without diluting shareholders, with professional CEO and CFO; but family pay is high (₹${n1(famPay)} cr, ${Math.round(famPct)}% of profit) and disclosure is thin`,
  blocks: [
    { p: `The Challa family controls and runs CCL. Challa Rajendra Prasad is Executive Chairman, Challa Srishant is Managing Director, B. Mohan Krishna (promoter group) is Executive Director, and Challa Shantha Prasad, the largest shareholder, is a non-executive director. Day-to-day leadership has been professionalised: Praveen Jaipuriar is CEO and leads the calls, and Chaithanya Agasthyaraju, CFO since early 2025, drove the FY26 working-capital and deleveraging programme. Five of the ten directors are independent, including K.V. Chowdary (also on the boards of Reliance, Divi's and Tata Motors). The record is good: capacity doubled, no equity raised, every subsidiary 100% owned, no pledges, AA ratings, a steady dividend. Two things we would change. Pay: the three family executives received ₹${n1(famPay)} cr from the group in FY26 (Srishant ₹${n1(PC.srishant)} cr and Mohan Krishna ₹${n1(PC.mohanKrishna)} cr, of which only ₹${n1(PS.srishant)} cr and ₹${n1(PS.mohanKrishna)} cr from the listed parent, the rest from subsidiaries), ${n1(famPct)}% of consolidated profit; standalone raises were ${Math.round(PS.raiseSrishant)}% and ${Math.round(PS.raiseMohanKrishna)}% against ${PS.medianEmployeeRaise}% for the median employee. Disclosure: no volumes, no capacity by plant or format, no investor presentation since April 2024.` },
    { verdicts: [
      ['Controlling shareholder', 'GREEN', 'Challa family 46.1%, unpledged, steady for years'],
      ['Family in management', 'AMBER', 'Chairman, MD and an ED from the promoter group; professional CEO and CFO run operations and finance'],
      ['Executive pay', 'RED', `Family executives ₹${n1(famPay)} cr in FY26 (${n1(famPct)}% of profit), mostly paid through subsidiaries; raises of ~40% in FY26`],
      ['Related-party dealings', 'GREEN', 'Small: rent to family members ~₹2.4 cr, consultancy ₹0.24 cr, minor trade with two related companies'],
      ['Board', 'AMBER', 'Five independent directors of ten, including a widely used independent; chaired by the executive promoter'],
      ['Audit and disclosure', 'AMBER', `${GV.auditor.split(';')[0]} (unmodified); quarterly calls but no volume, capacity-by-plant or segment disclosure`],
      ['Capital allocation', 'GREEN', 'Capex delivered capacity on time; deleveraged in FY26; Percol for ~£0.55 mn; no dilution'],
      ['Shareholder returns', 'AMBER', '₹5.75 a share for FY26 (~20% payout); ROE ~18%'],
    ], head: ['Area', 'Score', 'Evidence'], title: 'Governance scorecard', source: 'AR FY26 (note 2.31, Annexure VIII, corporate governance report); BSE shareholding (Jun-2026); ICRA (30-Jul-2026)' },
    { callout: '**Our read:** a capable owner-operator that has added professional management and financial discipline. The family is paid like a large-cap promoter for running a mid-cap, and the market has to take volumes and utilisation on trust from calls. Neither is a red flag on the accounts; both are reasons for a discount, not a premium.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts vs the street: EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}; FY28E is ${gap(F.eps[1], CON.FY28E)} vs consensus (₹${CON.FY28E}) and ${gap(F.eps[1], IE.FY28E.eps)} vs IDBI Capital. We do not disagree with the street on earnings; we disagree on the multiple`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26 (actual)', 'FY27E', 'FY28E', 'FY29E', 'Driver'], wide: [5], rows: [
      ['Revenue', '{{A.sales.11|num}}', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', `B2B volume +${VB.volumeGrowth.join(' / +')}%, realisation ${VB.realisationChange.join(' / ')}%`],
      ['  B2B instant coffee', n0(X.fy26.b2bRev), ...SEGF.b2b.revenue.map(n0), `+${AS.segments[0].growth.join(' / +')}%`],
      ['  B2C (Continental)', n0(X.fy26.b2cRev), ...SEGF.b2c.revenue.map(n0), `+${AS.segments[1].growth.join(' / +')}%`],
      ['EBITDA (before other income)', '{{A.ebitda.11|num}}', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}', `EBITDA per kilo ${VB.ebitdaPerKgChange.map(v => `+${v}%`).join(' / ')}; B2C ${AS.segments[1].marginPct.join(' / ')}%`],
      ['EBITDA margin', '{{A.ebitdaMargin.11|pct}}', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', ''],
      ['Depreciation', '{{A.dep.11|num}}', '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}', `Capex ₹${AS.capex.join(' / ')} cr; ${AS.depRateOnGrossBlock}% of gross block`],
      ['Finance cost', '{{A.interest.11|num}}', '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}', `On the debt path: borrowings incl. leases ₹${INT.map(r => n0(r.debt)).join(' / ')} cr at year-end`],
      ['Other income', '{{A.otherIncome.11|num}}', '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}', 'Interest on cash, miscellaneous'],
      ['Net profit', '{{A.pat.11|num}}', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}', `Tax ${AS.taxRate[0]}%`],
      { hl: true, cells: ['**EPS (₹)**', '**29.07**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**', `~${n1(epsCagrFwd)}% a year FY26-29E; EBITDA ~${n1(ebCagrFwd)}% a year`] },
      ['Dividend per share (₹)', '5.75', '{{F.dps.0|n1}}', '{{F.dps.1|n1}}', '{{F.dps.2|n1}}', `Payout ${AS.payout[0]}%`],
      ['Net debt incl. leases (shown negative)', n0(netCash26), '{{F.treasury.0|num}}', '{{F.treasury.1|num}}', '{{F.treasury.2|num}}', 'Working capital ~32% of revenue'],
      ['ROE', '{{A.roe.11|pct}}', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}', ''],
    ], source: 'GAM Research; AR FY26' } },
    { exhibit: { type: 'table', title: 'Against the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'IDBI Capital (28-Jul-2026)', 'Gap', 'Keynote (14-May-2026)', 'Gap'], wide: [], rows: [
      ['FY27E revenue (₹ cr)', '{{F.sales.0|num}}', n0(IE.FY27E.revenue), gap(F.sales[0], IE.FY27E.revenue), n0(KE.FY27E.revenue), gap(F.sales[0], KE.FY27E.revenue)],
      ['FY27E EBITDA (₹ cr)', '{{F.ebitda.0|num}}', n0(IE.FY27E.ebitda), gap(F.ebitda[0], IE.FY27E.ebitda), n0(KE.FY27E.ebitda), gap(F.ebitda[0], KE.FY27E.ebitda)],
      ['FY27E net profit (₹ cr)', '{{F.pat.0|num}}', n0(IE.FY27E.pat), gap(F.pat[0], IE.FY27E.pat), n0(KE.FY27E.pat), gap(F.pat[0], KE.FY27E.pat)],
      ['FY27E EPS (₹)', '{{F.eps.0|n1}}', n1(IE.FY27E.eps), gap(F.eps[0], IE.FY27E.eps), `consensus ${CON.FY27E}`, gap(F.eps[0], CON.FY27E)],
      ['FY28E revenue (₹ cr)', '{{F.sales.1|num}}', n0(IE.FY28E.revenue), gap(F.sales[1], IE.FY28E.revenue), 'n.d.', '–'],
      ['FY28E EBITDA (₹ cr)', '{{F.ebitda.1|num}}', n0(IE.FY28E.ebitda), gap(F.ebitda[1], IE.FY28E.ebitda), 'n.d.', '–'],
      { hl: true, cells: ['**FY28E EPS (₹)**', '**{{F.eps.1|n1}}**', `**${n1(IE.FY28E.eps)}**`, `**${gap(F.eps[1], IE.FY28E.eps)}**`, `**consensus ${CON.FY28E}**`, `**${gap(F.eps[1], CON.FY28E)}**`] },
    ], source: 'IDBI Capital Q1FY27 review (28-Jul-2026; consensus line from the same note); Keynote Capitals Q4FY26 update (14-May-2026); n.d. = not disclosed' } },
    { callout: `**Where we differ.** Very little on operations: our FY27E revenue sits between IDBI and Keynote and our EBITDA is within 1% of both. Our profit is a little higher because we build interest on a debt path that falls with free cash flow (₹{{F.interest.1|num}} cr in FY28E) and hold tax at 14%. The risk to everyone's numbers is the same: whether ~₹140 a kilo holds as freeze-dried mix stops rising, lower-margin contracts return and the rupee's help fades.` },
  ],
};

module.exports = { governance, forecasts };
