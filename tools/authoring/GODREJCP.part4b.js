// GCPL report, part 4b: management & governance, our forecasts vs the street (with the other-income build).
const X = require('./GODREJCP.ctx');
const { C, F, AS, n0, n1, SEGS, SNAME, oiGross, oiNet, openNet, oi26, treas26, yield26, avgEarn26, EARN, RECUR, ttmOi, netCash26, TR, CONS, mosl, hsie, jm, YRS, FC } = X;
const MG = C.management;

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a family-controlled company with clean disclosure, but an abrupt CEO exit, an interim CFO and an India CEO still to be found',
  blocks: [
    { p: `GCPL is chaired by Nisaba Godrej (Executive Chairperson; she also ran the company as MD before Sudhir Sitapati's appointment in Oct-2021). The board had ten members at Mar-26: the Executive Chairperson, the MD & CEO, three non-executive promoter directors (Nadir Godrej, Tanya Dubash, Pirojsha Godrej) and five independent directors. On 10-Aug-2026 Sitapati resigned with immediate effect, days after the board had approved his reappointment for five years from 18-Oct-2026; on 11-Aug the board appointed Aasif Malbari (Global CFO since 2023 and President of the Africa business) as MD & CEO and Vishal Kedia (Global Head, Strategy & IR) as interim CFO, and said it would return to a Global CEO plus India CEO structure. ${MG.exCeo}. GCPL publishes quarterly decks, call transcripts and a reconciliation to profit without exceptional and one-off items; it changed its revenue presentation promptly after the ICAI opinion. The consolidated related-party note shows transactions with Godrej group companies (purchases, premises at Godrej One, deposits, dividends) but no royalty or brand fee to promoter entities.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Score', 'Evidence'], wide: [2], rows: [
      ['Control and board', 'AMBER', 'Family 53.1%; Executive Chairperson and three non-executive directors from the family; independents are half the board'],
      ['Management stability', 'RED', 'CEO exit with immediate effect days after reappointment; interim CFO; India CEO and Global CFO to be hired; three heads in ~six years (Nisaba Godrej as MD, Sitapati, Malbari)'],
      ['Strategy and execution record', 'AMBER', 'FY22-26 sales/EBITDA/adjusted PAT CAGR 5%/6%/3% (MOSL); Africa fixed under Malbari; HI share loss reversed only in Q1FY27; distributor inventory now being corrected'],
      ['Disclosure and communication', 'GREEN', 'Quarterly UVG, constant-currency growth, regional margins, profit reconciliation; transcripts; restated history after the revenue change'],
      ['Capital allocation', 'AMBER', 'Raymond (₹2,825 cr) and Muuchstac deals; Africa write-off of ₹1,391 cr; dividends above free cash flow moved GCPL to net debt'],
      ['Related parties', 'GREEN', 'No brand royalty to the group; group transactions are operational and small'],
      ['Accounts and audit', 'AMBER', 'B S R & Co. LLP, accounts approved 6-May-2026; recurring exceptional items and tax noise (see earnings quality)'],
      ['Pay', 'AMBER', 'FY26 CEO pay ₹31.5 cr (₹20.0 cr stock-related), 447x the median employee, in a year when profit before one-offs grew 6-9% (company / JM basis)'],
    ], source: 'AR FY26 (Board\'s report, remuneration annexure, CG report, note 41); Aug-11-2026 call; MOSL (11-Aug-2026)' } },
    { callout: '**Overall: AMBER, with a red flag on stability.** The family has been a patient, transparent owner and the new CEO knows the company. But a chief executive leaving with immediate effect, days after reappointment, with the chair calling for "good to great" and new India and finance heads still to come, means strategy and execution will be in flux for at least two to three quarters. We would want to see the India CEO appointment and two clean quarters before giving credit.' },
  ],
};

const SF = [['HDFC Securities (3-Sep-26)', hsie], ['Motilal Oswal (11-Aug-26, derived)', mosl], ['JM Financial (3-Jul-26, pre-results)', jm]];
const eps = (s, y) => (s?.eps?.[y] != null ? n1(s.eps[y]) : '–');
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}, ${Math.abs(Math.round((F.eps[0] / CONS.FY27E - 1) * 100))}% / ${Math.abs(Math.round((F.eps[1] / CONS.FY28E - 1) * 100))}% / ${Math.abs(Math.round((F.eps[2] / CONS.FY29E - 1) * 100))}% below consensus: similar revenue, lower margins`,
  blocks: [
    { p: `We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr for FY27-29E (+{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}), EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}. EPS growth on FY26's ₹20.47 before exceptional items is ${n1((F.eps[0] / 20.47 - 1) * 100)}% / {{F.epsGrowth.1|pct}} / {{F.epsGrowth.2|pct}} (on reported FY26 EPS of ₹18.19 the FY27 figure is +${n1((F.eps[0] / 18.19 - 1) * 100)}%). Our revenue is close to consensus (₹${n0(CONS.revenue.FY27E)} / ${n0(CONS.revenue.FY28E)} / ${n0(CONS.revenue.FY29E)} cr); our EBITDA is ${Math.abs(Math.round((F.ebitda[0] / CONS.ebitda.FY27E - 1) * 100))}-${Math.abs(Math.round((F.ebitda[2] / CONS.ebitda.FY29E - 1) * 100))}% lower because we assume the new CEO's media step-up is permanent and India margins stay below the 24-26% "normative" range; HDFC Securities models 20.3% / 21.7% / 22.6%.` },
    { exhibit: { type: 'table', title: 'GAM vs the street (EPS, ₹; estimates standing on 30-Sep-2026)', head: ['', 'FY27E', 'FY28E', 'FY29E'], rows: [
      { hl: true, cells: ['**GAM**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**'] },
      ['Bloomberg consensus (via HSIE, 3-Sep-2026)', n1(CONS.FY27E), n1(CONS.FY28E), n1(CONS.FY29E)],
      ...SF.map(([nm, s]) => [nm, eps(s, 'FY27E'), eps(s, 'FY28E'), eps(s, 'FY29E')]),
    ], source: 'Broker notes as cited in deep.json (MOSL EPS = its adjusted PAT ÷ 102.3 cr shares); GAM' } },
    { exhibit: { type: 'column', title: 'FY28E EPS: GAM below the street', unit: 'FY28E EPS (₹)', x: ['GAM', 'Consensus', ...SF.filter(([, s]) => s?.eps?.FY28E).map(([nm]) => nm.split(' (')[0])], series: [{ name: 'FY28E EPS', values: [Math.round(F.eps[1] * 10) / 10, CONS.FY28E, ...SF.filter(([, s]) => s?.eps?.FY28E).map(([, s]) => s.eps.FY28E)], fmt: 'n1' }], labels: 'all', highlight: 'GAM', source: 'Broker notes; GAM' } },
    { exhibit: { type: 'table', title: 'Our main assumptions and why', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ...SEGS.map(s => [`${SNAME[s.key]} growth / segment margin`, ...s.growth.map((g2, i) => `${g2}% / ${s.marginPct[i]}%`), s._why.split('. ')[0] + '.']),
      ['Revenue growth (sum of segments)', '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}', 'Checked in GODREJCP.ctx.js'],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', 'H1FY27 cost shock; destocking and media step-up'],
      ['Capex (₹ cr)', ...AS.capex.map(n0), 'FY25-26 ₹606 / 555 cr; R&D (G-Lab) in FY27'],
      ['Finance cost (₹ cr)', ...AS.interest.map(n0), 'Q1FY27 ₹86 cr; CP reprices lower, net debt drifts up'],
      ['Tax rate', ...AS.taxRate.map(t => t + '%'), 'Q1FY27 25%; underlying FY26 ~25%'],
      ['Payout', ...AS.payout.map(t => t + '%'), '₹5 a quarter (₹20 a year) so far'],
    ], source: 'GAM Research (assumptions.json)' } },
    { exhibit: { type: 'table', title: 'Other income: built from its parts (₹ crore)', head: ['', 'FY26 actual', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Earning treasury (cash, deposits, funds, bonds, NBFC paper)', `${n0(avgEarn26)} (average)`, n0(EARN), n0(EARN), n0(EARN), `Held at the Mar-26 level (₹${n0(TR.mar26.earning)} cr; ₹${n0(TR.mar25.earning)} cr at Mar-25)`],
      ['Treasury yield', `${n1(yield26)}%`, ...AS.treasuryYield.map(x => x.toFixed(2) + '%'), 'Repo 5.25% (held 5-Aug-2026) vs 6.5% in early 2025'],
      ['Treasury income (interest + investment gains)', n0(treas26), ...oiGross.map(n0), 'Yield × earning treasury'],
      ['Rental and miscellaneous income', n0(oi26.rental + oi26.misc), ...YRS.map(() => n0(RECUR)), 'FY26 rental ₹12.2 cr + misc ₹4.1 cr'],
      ['Yield on net cash (engine term)', '–', ...oiNet.map(n0), `Zero while GCPL has net debt (opening ₹${n0(-netCash26)} cr; FY29E ~₹${n0(-openNet[2])} cr)`],
      ['Memo: asset-sale gains and exceptional items (not forecast)', `${n0(oi26.ppeGain)} / (233)`, '0', '0', '0', 'Profit on PPE sales; restructuring, litigation, labour codes'],
      { hl: true, cells: ['**Total other income (model)**', `**${n0(oi26.total)}**`, ...F.otherIncome.map(v => `**${n0(v)}**`), `Twelve months to Jun-26: ₹${n0(ttmOi)} cr; Q1FY27 ₹52 cr`] },
      ['Memo: finance cost', n0(FC.total), ...AS.interest.map(n0), `Borrowings ₹${n0(FC.borrowings)} cr, bill discounting ₹${n0(FC.billDiscounting)} cr, leases ₹${n0(FC.leases)} cr in FY26: net treasury cost ~₹100 cr a year`],
    ], source: 'AR FY26 notes 7, 13, 15, 23, 29, 33; Screener.in quarterly schedules; RBI (5-Aug-2026); GAM (checked in GODREJCP.ctx.js)' } },
  ],
};

module.exports = { governance, forecasts };
