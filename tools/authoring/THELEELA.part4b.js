// Leela Palaces report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./THELEELA.ctx');
const { D, F, AS, n0, n1, YRS, FY26, BL, stream, ebitdaCagrFwd, epsCagrFwd, SEG, V, sh } = X;
const E = D.street.estimates[0], pcs = (a, b) => { const v = (a / b - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const G = AS.businessLines.hotel.growth, jv = AS.jointVentures;
const epsS = p => p / sh;

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EBITDA +${Math.round(ebitdaCagrFwd)}% a year to ₹${n0(F.ebitda[2])} cr in FY29E; the street expects 17-20%`,
  blocks: [
    { p: `Revenue grows ${F.salesGrowth.map(g => n1(g)).join('% / ')}% (FY27-29E): rooms +${G.room.join('% / +')}%, food and beverage +${G.fnb.join('% / +')}%, fees +${G.fees.join('% / +')}%. FY27E has ~11% same-hotel growth plus ~₹42 cr of rooms from Coorg; FY29E has the first part-years of Agra, Ayodhya, Ranthambore and Bandhavgarh. Operating margin goes from ${n1(FY26.ebitdaMarginPct)}% to ${F.ebitdaMargin.map(m => n1(m)).join('% / ')}%. Below EBITDA three things hold FY27E profit back: interest income on the IPO money is gone, the ventures lose ₹${jv.loss[0]} cr, and tax rises from 17.5% to ${AS.taxRate[0]}%. EPS is ₹${F.eps.map(e => e.toFixed(2)).join(' / ')} (FY26: ₹12.07). Capex is ₹${AS.capex.join(' / ')} cr plus ₹${jv.funding.join(' / ')} cr into the ventures; net debt incl. leases stays near ₹1,600-1,700 cr, about 1.5-1.9x EBITDA.` },
    { exhibit: { type: 'table', title: 'GAM forecasts vs the one broker whose full estimates we found (Elara, 16-Jan-2026, before Coorg)', head: ['', 'GAM FY27E', 'Elara FY27E', 'GAM vs Elara', 'GAM FY28E', 'Elara FY28E', 'GAM vs Elara'], rows: [
      ['Revenue (₹ cr)', n0(F.sales[0]), n0(E.FY27E.rev), pcs(F.sales[0], E.FY27E.rev), n0(F.sales[1]), n0(E.FY28E.rev), pcs(F.sales[1], E.FY28E.rev)],
      ['EBITDA (₹ cr)', n0(F.ebitda[0]), n0(E.FY27E.ebitda), pcs(F.ebitda[0], E.FY27E.ebitda), n0(F.ebitda[1]), n0(E.FY28E.ebitda), pcs(F.ebitda[1], E.FY28E.ebitda)],
      ['Net profit (₹ cr)', n0(F.pat[0]), n0(E.FY27E.pat), pcs(F.pat[0], E.FY27E.pat), n0(F.pat[1]), n0(E.FY28E.pat), pcs(F.pat[1], E.FY28E.pat)],
    ], source: 'Elara Securities, 16-Jan-2026; GAM Research. We found no dated consensus for EBITDA or EPS; one LSEG figure for FY27 revenue was ₹1,707 cr (27-Feb-2026)' } },
    { pair: [
      { type: 'column', title: 'EBITDA: above Elara for FY27E, below for FY28E', unit: '₹ crore', x: ['FY26', ...YRS], series: [{ name: 'GAM', values: [743, ...F.ebitda.map(Math.round)], fmt: 'num' }, { name: 'Elara (Jan-2026)', values: [null, E.FY27E.ebitda, E.FY28E.ebitda, null], fmt: 'num' }], labels: 'all', source: 'Elara 16-Jan-2026; GAM estimates' },
      { type: 'column', title: 'EPS stalls in FY27E, then grows', unit: 'EPS (₹, on 33.4 crore shares)', x: ['FY26', ...YRS], series: [{ name: 'EPS', values: [12.07, ...F.eps.map(e => Math.round(e * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Where we differ.** Jefferies expects EBITDA and profit to grow 19-20% a year to FY29, Kotak operating profit 17% a year over FY26-30; we have EBITDA +${Math.round(ebitdaCagrFwd)}% and EPS +${Math.round(epsCagrFwd)}% a year (FY26-29E). The gap is timing: most new hotels open in CY28 or later, openings have already slipped by a quarter or two, and Dubai loses money first. If Jefferies is right on growth, our 15.5x would give ₹${X.VAR3[0].tp}, still a ${X.VAR3[0].rating}: growth alone does not close the gap; it needs a higher multiple too.` },
  ],
};
module.exports = { forecasts };
