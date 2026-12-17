// Blue Dart Express report, part 3: the network and its volumes, unit economics and the moat scorecard.
const X = require('./BLUEDART.ctx');
const { C, D, SQ, n0, n1, n2, sa, FY26, BS, OI26 } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const pct = (v, base = FY26.revenue) => n1(v / base * 100) + '%';
const QT = SQ.filter(q => q.tonnesK);
const rpk = q => q.revenue * 1e7 / (q.tonnesK * 1e6); // ₹ per kg

const network = {
  id: 'network', nav: 'Network & volumes', kicker: 'Where growth comes from', title: `Tonnage +7% a year, revenue per kg up again: Q1FY27 realisation ₹${n2(rpk(QT.at(-1)))} vs ₹${n2(rpk(QT[0]))} a year earlier`,
  blocks: [
    { exhibit: { type: 'table', title: 'Volumes, yield and margin by quarter', head: ['', ...QT.map(q => q.q)], rows: [
      ["Tonnage ('000 t)", ...QT.map(q => n1(q.tonnesK))],
      ['Shipments (mn)', ...QT.map(q => q.shipmentsMn ? n1(q.shipmentsMn) : 'n.d.')],
      ['Revenue (₹ crore)', ...QT.map(q => n0(q.revenue))],
      ['Revenue per kg (₹)', ...QT.map(q => n2(rpk(q)))],
      { hl: true, cells: ['EBITDA margin', ...QT.map(q => n1(q.marginPct) + '%')] },
    ], source: 'Screener.in consolidated quarterly results (Q1FY27 revenue and EBITDA from the Jul-2026 presentation); tonnage from the Q3FY26, Q4FY26 and Q1FY27 calls and MOSL (Q1FY26; Q2FY26 derived as FY26 less the other three quarters); revenue per kg is our arithmetic' } },
    { p: rs(`**What drove Q1FY27.** ${C.q1fy27.drivers} Tonnage grew 7% while shipments grew only 2%, so the average parcel got heavier: the mix is moving to ground B2B and e-commerce surface loads.`) },
    { exhibit: { type: 'table', title: 'Annual volumes and realisation', head: ['', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ["Tonnage ('000 t)", ...['FY23', 'FY24', 'FY25', 'FY26'].map(y => n1(sa(y).tonnesK))],
      ['Revenue (₹ crore)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(y => n0(sa(y).revenue))],
      ['Revenue per kg (₹)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(y => n1(sa(y).revPerKg))],
      ['EBITDA margin', ...['FY23', 'FY24', 'FY25', 'FY26'].map(y => n1(sa(y).marginPct) + '%')],
    ], source: 'AR FY25 and FY26 (tonnage FY25-26); Emkay 6-Aug-2026 Exhibit 3 (FY23-24, rounded); Screener.in consolidated; revenue per kg is our arithmetic' } },
    { callout: rs(`**So what:** from FY23 to FY26 tonnage grew ${n1((Math.pow(sa('FY26').tonnesK / sa('FY23').tonnesK, 1 / 3) - 1) * 100)}% a year but revenue per kg fell from ₹${n1(sa('FY23').revPerKg)} to ₹${n1(sa('FY26').revPerKg)}: growth came in lower-yield ground loads. FY27 is the first year in which price (January GPI, lane corrections, fuel surcharges) is lifting yield again. Our forecast assumes yield growth slows to 2% a year from FY28E as the fuel effect fades and the mix keeps shifting.`) },
  ],
};

const fr = FY26.freight, parts = [['Domestic network costs', FY26.domesticNetworkCosts], ['Aircraft fuel', FY26.aircraftFuel], ['Commercial airlift (belly space)', FY26.commercialAirlift], ['International servicing (DHL Express India)', FY26.internationalServicing]];
const economics = {
  id: 'economics', nav: 'Unit economics', kicker: 'Cost structure', title: `How Blue Dart makes a ${n1(sa('FY26').marginPct)}% EBITDA margin: network costs are 58% of revenue and largely fixed`,
  blocks: [
    { exhibit: { type: 'table', title: 'FY26 cost structure (₹ crore; % of revenue)', head: ['Line', 'FY26', '% of revenue', 'Note'], wide: [3], rows: [
      ['Revenue from operations', n0(FY26.revenue), '100%', `+${n1((FY26.revenue / FY26.fy25.revenue - 1) * 100)}% on FY25`],
      ['Freight, handling and servicing', n0(fr), pct(fr), 'The network: trucks, hubs, linehaul, flights'],
      ...parts.map(([k, v]) => [`  of which ${k}`, n0(v), pct(v), k.startsWith('Aircraft') ? `₹${n0(FY26.aircraftFuelFY25)} cr in FY25` : '']),
      ['Employee costs', n0(FY26.employee), pct(FY26.employee), `₹${n0(FY26.fy25.employee)} cr in FY25`],
      ['Other expenses', n0(FY26.otherExpenses), pct(FY26.otherExpenses), `incl. short-term leases ₹${n0(FY26.shortTermLeaseExpense)} cr`],
      { hl: true, cells: ['**EBITDA (after Ind AS 116)**', `**${n0(FY26.ebitda)}**`, `**${pct(FY26.ebitda)}**`, 'Long-term lease rents are below this line'] },
      ['Depreciation', n0(FY26.dep), pct(FY26.dep), `of which right-of-use assets ₹${n0(FY26.rouDepreciation)} cr`],
      ['Finance cost', n0(FY26.financeCost), pct(FY26.financeCost), `lease interest ₹${n0(FY26.leaseInterest)} cr; DHL loan ₹${n0(FY26.loanInterest)} cr`],
      ['Other income', n0(OI26.total), pct(OI26.total), `mutual-fund gains ₹${n0(OI26.mfGains)} cr`],
      ['Exceptional item', '−' + n0(FY26.exceptional), pct(FY26.exceptional), 'Labour Codes retiral cost (one-off)'],
      ['Tax', n0(FY26.tax), pct(FY26.tax), `includes a ₹${n0(FY26.taxPriorYearCredit)} cr prior-year credit`],
      { hl: true, cells: ['**Net profit**', `**${n0(FY26.pat)}**`, `**${pct(FY26.pat)}**`, `EPS ₹${n2(FY26.eps)}; ₹${n2(X.epsAdj[2026])} before the exceptional`] },
    ], source: 'AR FY26 consolidated statement of profit and loss and notes 28-33 (the four "of which" lines are from the freight note; the rest of the line is other freight, handling and servicing costs)' } },
    { p: rs(`**The lease bill below EBITDA.** Ind AS 116 moves long-term rents for hubs and one aircraft out of operating costs. In cash terms Blue Dart paid ₹${n0(X.leaseCash('FY26'))} cr of lease principal and interest in FY26 (₹${n0(X.leaseCash('FY25'))} cr in FY25), equal to ${pct(X.leaseCash('FY26'))} of revenue. On a pre-Ind AS 116 basis the FY26 EBITDA margin would be roughly ${n1((FY26.ebitda - X.leaseCash('FY26')) / FY26.revenue * 100)}% (our arithmetic, using lease cash as a proxy for rent). This is why we treat lease liabilities (₹${n0(BS.leaseTotal)} cr at Mar-2026) as debt in the EV.`) },
    { callout: `**So what:** with network and staff costs ~75% of revenue and mostly committed in advance (aircraft schedules, hub leases, crews), each point of revenue growth above cost inflation drops through to EBITDA. That is why quarterly margins swung between ${n1(Math.min(...SQ.map(q => q.marginPct)))}% and ${n1(Math.max(...SQ.map(q => q.marginPct)))}% over the last nine quarters on modest changes in volume and price.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: the only express freighter network in India; weaker in ground and e-commerce',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, rs(r.evidence), `**${r.verdict}**`]), source: 'AR FY26; Q1FY27, Q4FY26 and Q3FY26 calls; Jul-2026 investor presentation; GAM Research' } },
    { h: 'What the bears say' },
    { bullets: D.critiques.map(rs) },
    { callout: '**Verdict:** a real moat in time-definite air express (aircraft, slots, brand, DHL) that rivals cannot copy quickly, attached to a ground and e-commerce business where Blue Dart is one of several large networks and prices are set by competition. The moat protects the margin floor; it does not guarantee growth.' },
  ],
};

module.exports = { network, economics, moat };
