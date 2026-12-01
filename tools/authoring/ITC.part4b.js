// ITC report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./ITC.ctx');
const { F, AS, SEG, YRS, n0, n1, n2, pc, withEps, vsStreet, epsCons, ann } = X;
const sa = k => AS.segments.find(s => s.key === k);
const row = (label, arr, f = n0) => [label, ...arr.map(f)];

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS {{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}}, in line with the street for FY27-28E; we are below the most bullish (ICICI Direct)`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts by segment (consolidated, ₹ crore)', head: ['', 'FY26', ...YRS], rows: [
      row('Cigarettes: net revenue', [ann('FY26').cigNet, ...SEG.cig.revenue]),
      row('Cigarettes: EBIT', [ann('FY26').cigEbit, ...SEG.cig.adjEbitda]),
      row('FMCG-Others: revenue', [ann('FY26').fmcgRev, ...SEG.fmcg.revenue]),
      row('FMCG-Others: EBIT', [ann('FY26').fmcgEbit, ...SEG.fmcg.adjEbitda]),
      row('Agri: revenue (incl. inter-segment)', [ann('FY26').agriRev, ...SEG.agri.revenue]),
      row('Agri: EBIT', [ann('FY26').agriEbit, ...SEG.agri.adjEbitda]),
      row('Paper: revenue (FY27E+ incl. Century Pulp)', [ann('FY26').paperRev, ...SEG.paper.revenue]),
      row('Paper: EBIT', [ann('FY26').paperEbit, ...SEG.paper.adjEbitda]),
      row('Others: revenue / EBIT', [`${n0(ann('FY26').othRev)} / ${n0(ann('FY26').othEbit)}`, ...YRS.map((_, i) => `${n0(SEG.oth.revenue[i])} / ${n0(SEG.oth.adjEbitda[i])}`)], x => x),
      row('Corporate costs (net)', [1471, ...AS.corporateCosts]),
      { hl: true, cells: ['**Revenue (net of excise)**', '**{{A.sales.11|num}}**', '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      { hl: true, cells: ['**EBITDA**', '**{{A.ebitda.11|num}}**', '**{{F.ebitda.0|num}}**', '**{{F.ebitda.1|num}}**', '**{{F.ebitda.2|num}}**'] },
      ['Other income (FY26: excl. exceptional items)', '2,803', '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      { hl: true, cells: ['**EPS (₹; FY26 before exceptional items)**', `**${n2(X.epsBei26)}**`, '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
      ['DPS (₹)', '14.50', '{{F.dps.0|n2}}', '{{F.dps.1|n2}}', '{{F.dps.2|n2}}'],
    ], source: 'AR FY26; GAM estimates (assumptions.json, each driver with its reason)' } },
    { exhibit: { type: 'table', title: 'EPS vs the street (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Date', 'FY27E EPS (₹)', 'GAM vs', 'FY28E EPS (₹)', 'GAM vs', 'Basis'], rows: [
      ...withEps.map(s => [s.broker, X.shortDate(s.date), n1(s.eps.FY27E), pc((F.eps[0] / s.eps.FY27E - 1) * 100), n1(s.eps.FY28E), pc((F.eps[1] / s.eps.FY28E - 1) * 100), /PL|ICICI Direct/.test(s.broker) ? 'Standalone' : 'Consolidated']),
      { hl: true, cells: ['**Median of these brokers**', '', `**${n1(epsCons('FY27E'))}**`, `**${pc((F.eps[0] / epsCons('FY27E') - 1) * 100)}**`, `**${n1(epsCons('FY28E'))}**`, `**${pc((F.eps[1] / epsCons('FY28E') - 1) * 100)}**`, ''] },
      { hl: true, cells: ['**GAM Research**', '30-Sep-26', '**{{F.eps.0|n2}}**', '', '**{{F.eps.1|n2}}**', '', 'Consolidated, attributable'] },
    ], source: 'Broker notes (31-Jul to 4-Aug-2026): ICICI Direct, JM Financial, Emkay, MOSL, PL; GAM' } },
    { p: `**Where we differ.** (1) *Cigarettes FY27E:* our EBIT of ₹${n0(SEG.cig.adjEbitda[0])} cr (−${Math.round((1 - SEG.cig.adjEbitda[0] / ann('FY26').cigEbit) * 100)}%) is close to JM's and MOSL's paths (FY27E EBITDA −13-14%) and well below ICICI Direct's, which assumes volumes turn positive by Q4FY27 on a higher base. (2) *FY28E recovery:* we assume pre-hike EBIT per stick on ~4% fewer sticks; the street's FY28E EPS (median ₹${n1(epsCons('FY28E'))}) embeds the same idea. (3) *Paper:* we include Century Pulp from August (+${sa('paper').growth[0]}% paper revenue in FY27E); the post-Q1 notes we read do not show whether they include it. (4) *Other income:* ours falls to ~₹2,430 cr in FY27E because the ₹10,024 cr final dividend (July) and ₹3,498 cr for Century Pulp (August) cut the treasury; Q1's ₹742 cr is not a run-rate.` },
    { callout: `**Earnings path in one line:** EPS falls ~${Math.round((1 - F.eps[0] / X.epsBei26) * 100)}% in FY27E, rises ~${Math.round(F.epsGrowth[1])}% in FY28E and ~${Math.round(F.epsGrowth[2])}% in FY29E: FY29E EPS is only ~${Math.round((F.eps[2] / X.epsBei26 - 1) * 100)}% above FY26. ROE stays ~{{F.roe.1|pct}} because ITC pays out ~90%.` },
  ],
};

module.exports = { forecasts };
