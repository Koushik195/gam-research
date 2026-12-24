// Delhivery report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in DELHIVERY.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026 (Q1FY27 basis).
const X = require('./DELHIVERY.ctx');
const { F, V, SA, SQ, n0, n1, price, mv, EVS, EV12, secEv, evMULT, ALT, ebSep, rating, medTp, medPost, Q1, FY26, BS, sa, sq, mo, em, pl, jm, ic, ko, tpEv, dcfTaxed } = X;
const P2 = require('./DELHIVERY.part2'), P3 = require('./DELHIVERY.part3'), P4 = require('./DELHIVERY.part4'), P5 = require('./DELHIVERY.part5'), P6 = require('./DELHIVERY.part6');
const g = (a, c) => Math.round((a / c - 1) * 100);

const cover = {
  headline: 'The parcel network that outlasted its rival: volumes +55% after Ecom Express, margins still to prove; the house rule says BUY',
  lead: `Delhivery is India's largest third-party express parcel and part-truckload (PTL) network. It listed in May-2022 at ₹${X.ipo} after years of losses, turned EBITDA-positive in FY24 and made its first full-year profit in FY25. In FY26 it bought Ecom Express (₹1,370 cr; control from 18-Jul-2025), the main loss-making rival, and revenue grew ${g(sa('FY26').revenue, sa('FY25').revenue)}% to ₹${n0(sa('FY26').revenue)} cr with an EBITDA margin of ${n1(sa('FY26').marginPct)}%. Q1FY27 showed both sides: express parcels +${g(Q1.expressShipmentsMn, Q1.expressShipmentsQ1FY26Mn)}% and PTL tonnage +${g(Q1.ptlTonnesK, Q1.ptlTonnesQ1FY26K)}%, but EBITDA fell to ${n1(sq('Q1FY27').marginPct)}% of revenue (from 7.5% in Q4FY26) on fuel, wages and integration costs. We forecast revenue of ₹${n0(F.sales[0])} / ${n0(F.sales[1])} / ${n0(F.sales[2])} cr and EBITDA of ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr for FY27-29E. Most brokers use a DCF (MOSL, Emkay, ICICI Securities); PL and JM use EV/EBITDA. The house rule (own one-year-forward EV/EBITDA median since Apr-2025, ${n1(EVS.med)}x, moved ${Math.abs(secEv).toFixed(1)}% lower with the logistics peers) gives **${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr plus ₹${n0(-X.ndSep)} cr of net cash = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, below the street median of ₹${n0(medTp)}. The flag: our DCF gives only ₹${n0(mv('dcf').value)} (₹${n0(dcfTaxed)} with tax), so the target needs margins to rise well above FY26's. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Scale nobody else can match', p: `${n0(sa('FY26').expressShipmentsMn)} mn express parcels and ${n0(sa('FY26').ptlTonnesK / 1000 * 10) / 10} mn tonnes of PTL freight in FY26 through one network of gateways, sort centres and last-mile points. With Ecom Express absorbed, the bigger threat is marketplaces doing their own logistics (Valmo, Ekart, Amazon).` },
    { h: 'Margins have room, but Q1 was a step back', p: `Express earned a 15.6% service EBITDA margin and PTL 11.2% in Q1FY27; management guides express to 16-18% in H2 and PTL to exit FY27 at 15-15.5%. Overheads (9.4% of revenue), rent, ESOP charges and new businesses take most of that away. We model a reported EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, against ${n1(sa('FY26').marginPct)}% in FY26.` },
    { h: 'A large cash pile', p: `Cash, investments and deposits were ₹${n0(BS.companyCash)} cr at Mar-26 against lease liabilities of ₹${n0(BS.leaseTotal)} cr and almost no borrowings. Interest on that cash (₹${n0(FY26.otherIncomeAR)} cr of other income in FY26) was bigger than the pre-tax profit. ₹955 cr of unused tax losses and depreciation mean little or no tax for several years.` },
    { h: 'Valuation: the multiple has fallen; the rule gives 23x', p: `At ₹${n0(price)} the stock trades at ${n1(X.evSepNow)}x Sep-28E EV/EBITDA (leases as debt), against a ${n1(EVS.med)}x median since Apr-2025. The logistics peers trade ${Math.abs(secEv).toFixed(0)}% below their medians over the same window; Delhivery ${Math.abs(X.ownEvW).toFixed(0)}%. The last 12 months give ${ALT.ev12}x (~₹${n0(tpEv(ALT.ev12))}); P/E (over 100x FY27E) is not meaningful yet.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether fuel and wage increases are passed on and the express service margin recovers towards 16-18%.',
    'The Oct-Dec festive peak (Q3FY27): parcel volumes and peak-season costs.',
    'End of Ecom Express integration costs (₹17 cr in Q1FY27; ~₹300 cr cash in total per management) and the fall in ESOP charges from FY28.',
    'Sales by SoftBank (8.15% at Mar-26) and other pre-IPO investors.',
    'Insourcing by marketplaces (Meesho\'s Valmo, Flipkart\'s Ekart, Amazon) and pricing in express parcels.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const r1 = v => Math.round(v * 10) / 10;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ${n1(X.CAGR.DELHIVERY)}% a year FY23-26 (Ecom Express from Jul-2025); ~${Math.round((Math.pow(F.sales[2] / sa('FY26').revenue, 1 / 3) - 1) * 100)}% a year on our numbers`, unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => sa(y).revenue), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA: from −₹475 cr (FY22) to ₹640 cr (FY26)', unit: 'EBITDA (₹ crore, after Ind AS 116 and ESOP charge)', x: [...FYS, ...F.years], series: [{ name: 'EBITDA', values: [...FYS.map(y => sa(y).ebitda), ...F.ebitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `EBITDA margin by quarter: 7.5% in Q3-Q4FY26, ${n1(sq('Q1FY27').marginPct)}% in Q1FY27`, unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.marginPct), fmt: 'pct' }], labels: 'all', min: 0, max: 10, source: 'Screener.in (consolidated quarterly results)' },
      { type: 'column', title: `Revenue by quarter: +${g(Q1.revenue, Q1.revenueQ1FY26)}% in Q1FY27 with Ecom Express`, unit: 'Revenue (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.revenue), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated quarterly results)' },
    ] },
    { pair: [
      { type: 'column', title: 'Express parcels: 752 mn (FY25) → 1,054 mn (FY26); Q1FY27 +55%', unit: 'Express parcels (million)', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Parcels', values: [sa('FY25').expressShipmentsMn, sa('FY26').expressShipmentsMn, Q1.expressShipmentsQ1FY26Mn, Q1.expressShipmentsMn], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'column', title: 'EPS: positive since FY25, almost all from interest on cash', unit: 'EPS (₹)', x: [...FYS, ...F.years], series: [{ name: 'EPS', values: [...FYS.map(y => sa(y).eps), ...F.eps.map(r1)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates (no tax charge assumed)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(X.evNow)}x FY28E now vs ${n1(EVS.med)}x median since Apr-2025`, unit: 'EV (leases as debt) ÷ next full-year EBITDA (x)', x: X.fwdEvAll.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEvAll.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EBITDA FY25-26, GAM estimates FY27-28E; net cash at the prior year-end' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the DCF', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['JM (19-Jun-26)', 'ICICI Sec (18-May-26)', 'MOSL (9-Aug-26)', 'Kotak PCG (26-Aug-26)', 'Emkay (9-Aug-26)', 'PL (10-Aug-26)', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [jm.tp, ic.tp, mo.tp, ko.tp, em.tp, pl.tp, Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes as dated; median ₹${n0(medTp)} (₹${n0(medPost)} for the four after Q1FY27); GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.economics, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
