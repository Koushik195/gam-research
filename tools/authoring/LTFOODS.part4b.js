// LT Foods report, part 4b: management & governance scorecard; our forecasts vs the street.
const X = require('./LTFOODS.ctx2');
const { n0, n1, n2, C, D, F, AS, SEGF, YRS, epsRep, mosl, geo, epsCagrFwd, ebCagrFwd, netCash26, A, b, INT } = X;
const G = C.governance, R = G.remunerationFy26;
const dirPay = R.vijay + R.ashwani + R.surinder + R.ashok, relPay = R.abhinav + R.aditya + R.anmol + R.gursajan + R.ritesh, famPay = dirPay + relPay;
const GE = geo.est, gap = (a, c) => `${a >= c ? '+' : '−'}${Math.abs(Math.round((a / c - 1) * 100))}%`;
const ms = { rev28: A.sales[b] * 1.14 ** 2, eb28: A.ebitda[b] * 1.22 ** 2, pat28: A.pat[b] * 1.31 ** 2, eps28: mosl.tp / 17 }; // Motilal Oswal FY26-28 CAGRs (14% / 22% / 31%) on FY26 actuals; EPS from ₹520 / 17x

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: AMBER. An experienced family team, clean audits and good disclosure; but the family is the management, related-party dealings are many, and the payout is low',
  blocks: [
    { p: `LT Foods is a family company in the full sense. Four Arora brothers sit on the board as executives: Vijay Kumar Arora (Chairman and MD), Ashwani Kumar Arora (MD and CEO, who runs the company day to day), Surinder Kumar Arora (MD) and Ashok Kumar Arora (Whole-time Director). The next generation runs the regions: Abhinav Arora (President, Americas), Gursajan Arora (CEO, Middle East) and Ritesh Arora (CEO, India and Far East), with Aditya and Anmol Arora also employed. The CFO (Sachin Gupta) and the company secretary and chief corporate development officer (Monika Chawla Jaggia) are professionals. The four directors were paid ₹${n1(dirPay)} cr and five relatives ₹${n1(relPay)} cr in FY26: ₹${n1(famPay)} cr in all, ${n1(famPay / C.pl.fy26.pat * 100)}% of profit. SALIC has a nominee director (Alrumaih Sulaiman Abdulrahman S), and Abhiram Seth is the lead independent director. The family has delivered: revenue up 2.4x and EPS 2.1x in five years, a rating upgrade to AA, every minority bought out and no pledging. What we would like to see is fewer related-party dealings and a higher payout.` },
    { verdicts: [
      ['Controlling shareholder', 'GREEN', 'Arora family 51.01%, unpledged; held steady for years; SALIC 9.22% as a long-term strategic partner'],
      ['Family in management', 'AMBER', `Four brothers on the board as executives and five relatives in senior roles; family pay ₹${n1(famPay)} cr (${n1(famPay / C.pl.fy26.pat * 100)}% of FY26 profit)`],
      ['Related-party dealings', 'AMBER', `Purchases from promoter-linked suppliers in FY26: Super Texfab ₹${G.relatedPurchasesFy26.superTexfab} cr, UIPL Innovations ₹${G.relatedPurchasesFy26.uiplInnovations} cr, Sara Flexi Pack ₹${G.relatedPurchasesFy26.saraFlexiPack} cr; rent paid to family members; 30-40% stakes in promoter-group Raghuvesh warehousing, agri and infrastructure companies`],
      ['Personal guarantees', 'AMBER', 'Four Arora directors guarantee group borrowings (except vehicle loans): common in family firms, but a link between family and company finances'],
      ['Board', 'GREEN', 'Lead independent director (Abhiram Seth) and four other independent directors; SALIC nominee; four executive family directors'],
      ['Audit and disclosure', 'GREEN', 'MSKA & Associates, unmodified (emphasis of matter on the insurance claim); quarterly segment margins, geography mix, inventory tonnes and prices on calls'],
      ['Capital allocation', 'GREEN', 'Small, related acquisitions (Golden Star for US$23 mn in total); minorities bought out; capex modest; CRISIL AA/Stable'],
      ['Shareholder returns', 'AMBER', '₹3 a share for FY26, 17% payout; ROE ~15-17%'],
    ], head: ['Area', 'Score', 'Evidence'], title: 'Governance scorecard', source: 'AR FY26 (note 51 related parties, corporate information, auditor\'s report); BSE shareholding (Jun-2026); CRISIL (25-Feb-2026)' },
    { callout: '**Our read:** a competent founder family that has professionalised the finance function and the reporting. The risks are the usual ones of family control (succession across many relatives, related-party suppliers, pay) rather than anything we found in the accounts.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts vs the street: EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}}; FY28E is ${gap(F.eps[1], GE.FY28E.eps).replace('−', '')} below Geojit and ~${Math.round((1 - F.eps[1] / ms.eps28) * 100)}% below what Motilal Oswal's target implies`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26 (actual)', 'FY27E', 'FY28E', 'FY29E', 'Driver'], wide: [5], rows: [
      ['Revenue', '{{A.sales.11|num}}', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}', 'Basmati prices up in FY27E; then the guided 10-12%'],
      ['  Basmati & specialty rice', n0(X.fy26.bsrRev), n0(SEGF.bsr.revenue[0]), n0(SEGF.bsr.revenue[1]), n0(SEGF.bsr.revenue[2]), `+${AS.segments[0].growth.join(' / +')}%`],
      ['  Organic foods & ingredients', n0(X.fy26.ofiRev), n0(SEGF.ofi.revenue[0]), n0(SEGF.ofi.revenue[1]), n0(SEGF.ofi.revenue[2]), `${AS.segments[1].growth.join(' / +')}%`],
      ['  RTH & RTC', n0(X.fy26.rthRev), n0(SEGF.rth.revenue[0]), n0(SEGF.rth.revenue[1]), n0(SEGF.rth.revenue[2]), `+${AS.segments[2].growth.join(' / +')}%`],
      ['EBITDA (before other income)', '{{A.ebitda.11|num}}', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}', `Basmati ${AS.segments[0].marginPct.join(' / ')}%, organic ${AS.segments[1].marginPct.join(' / ')}%, RTH ${AS.segments[2].marginPct.join(' / ')}% (company basis), less ~₹${AS.unallocated[0]} cr of other income inside them`],
      ['EBITDA margin', '{{A.ebitdaMargin.11|pct}}', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}', ''],
      ['Depreciation', '{{A.dep.11|num}}', '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}', `Capex ₹${AS.capex.join(' / ')} cr; ${AS.depRateOnGrossBlock}% of gross block incl. leased assets`],
      ['Finance cost', '{{A.interest.11|num}}', '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}', `On the debt path: borrowings excl. leases ₹${INT.map(r => n0(r.wcDebt)).join(' / ')} cr at year-end`],
      ['Other income', '{{A.otherIncome.11|num}}', '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}', 'Court-deposit interest, other interest, rent, FX, equity-accounted share'],
      ['Net profit', '{{A.pat.11|num}}', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}', `Tax ${AS.taxRate[0]}%`],
      { hl: true, cells: ['**EPS (₹)**', '**18.01**', '**{{F.eps.0|n1}}**', '**{{F.eps.1|n1}}**', '**{{F.eps.2|n1}}**', `~${n1(epsCagrFwd)}% a year FY26-29E; EBITDA ~${n1(ebCagrFwd)}% a year`] },
      ['Dividend per share (₹)', '3.00', '{{F.dps.0|n1}}', '{{F.dps.1|n1}}', '{{F.dps.2|n1}}', `Payout ${AS.payout[0]}%`],
      ['Net debt incl. leases (shown negative)', n0(netCash26), '{{F.treasury.0|num}}', '{{F.treasury.1|num}}', '{{F.treasury.2|num}}', 'Working capital ~35% of revenue'],
      ['ROE', '{{A.roe.11|pct}}', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}', ''],
    ], source: 'GAM Research; AR FY26' } },
    { exhibit: { type: 'table', title: 'Against the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM', 'Geojit (19-Aug-2026)', 'Gap', 'Motilal Oswal (1-Aug-2026, implied)', 'Gap'], wide: [], rows: [
      ['FY27E revenue (₹ cr)', '{{F.sales.0|num}}', n0(GE.FY27E.revenue), gap(F.sales[0], GE.FY27E.revenue), 'n.d.', '–'],
      ['FY27E EBITDA (₹ cr)', '{{F.ebitda.0|num}}', n0(GE.FY27E.ebitda), gap(F.ebitda[0], GE.FY27E.ebitda), 'n.d.', '–'],
      ['FY27E EPS (₹)', '{{F.eps.0|n1}}', n1(GE.FY27E.eps), gap(F.eps[0], GE.FY27E.eps), 'n.d.', '–'],
      ['FY28E revenue (₹ cr)', '{{F.sales.1|num}}', n0(GE.FY28E.revenue), gap(F.sales[1], GE.FY28E.revenue), `~${n0(ms.rev28)}`, gap(F.sales[1], ms.rev28)],
      ['FY28E EBITDA (₹ cr)', '{{F.ebitda.1|num}}', n0(GE.FY28E.ebitda), gap(F.ebitda[1], GE.FY28E.ebitda), `~${n0(ms.eb28)}`, gap(F.ebitda[1], ms.eb28)],
      ['FY28E net profit (₹ cr)', '{{F.pat.1|num}}', n0(GE.FY28E.pat), gap(F.pat[1], GE.FY28E.pat), `~${n0(ms.pat28)}`, gap(F.pat[1], ms.pat28)],
      { hl: true, cells: ['**FY28E EPS (₹)**', '**{{F.eps.1|n1}}**', `**${n1(GE.FY28E.eps)}**`, `**${gap(F.eps[1], GE.FY28E.eps)}**`, `**~${n1(ms.eps28)}**`, `**${gap(F.eps[1], ms.eps28)}**`] },
    ], source: 'Geojit company update (19-Aug-2026); Motilal Oswal via DSIJ (1-Aug-2026): FY26-28 revenue / EBITDA / adjusted PAT CAGR of 14% / 22% / 31% applied to FY26 actuals, EPS = ₹520 target ÷ 17x; n.d. = not disclosed in the summaries we could read' } },
    { callout: `**Where we differ.** Our revenue is close to the street; our profit is not. Three lines explain most of the FY28E gap with Geojit: other income (₹{{F.otherIncome.1|num}} cr vs Geojit's ₹116 cr: we strip out Golden Star fees and one-offs), finance cost (₹{{F.interest.1|num}} cr vs ₹117 cr: Geojit has borrowings falling from ₹1,610 cr to ₹910 cr, which its own cash flow does not fund; we build interest on the debt path including supplier funding) and EBITDA margin ({{F.ebitdaMargin.1|pct}} vs 11.8%). The street's ~30% EPS growth a year for FY26-28 needs all three to go right at once.` },
  ],
};

module.exports = { governance, forecasts, ms };
