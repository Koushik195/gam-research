// Power Finance Corporation report, part 6: forecasts vs the street and the street's view with critiques.
// Valuation is in part6c; risks, glossary and statement notes in part6b.
const X = require('./PFC.ctx');
const { D, F, n0, n1, n2, pc, shortDate, ST, tps, streetStyle, SB, price } = X;
const E = D.street.estimates.idirect, P6b = require('./PFC.part6b'), P6c = require('./PFC.part6c');
const vs = (a, b) => pc((a / b - 1) * 100);

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: 'Our forecasts vs the street: below on growth and profit',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM vs ICICI Direct (standalone; the most detailed street estimates we found)', head: ['', 'FY27E GAM', 'FY27E street', 'Diff.', 'FY28E GAM', 'FY28E street', 'Diff.'], rows: [
      ['Loans (₹ cr)', n0(F.aum[0]), n0(E.advances[0]), vs(F.aum[0], E.advances[0]), n0(F.aum[1]), n0(E.advances[1]), vs(F.aum[1], E.advances[1])],
      ['Net interest income (₹ cr)', n0(F.nii[0]), n0(E.nii[0]), vs(F.nii[0], E.nii[0]), n0(F.nii[1]), n0(E.nii[1]), vs(F.nii[1], E.nii[1])],
      ['Provisions (₹ cr)', n0(F.provisions[0]), n0(E.provisions[0]), '', n0(F.provisions[1]), n0(E.provisions[1]), ''],
      ['Net profit (₹ cr)', n0(F.pat[0]), n0(E.pat[0]), vs(F.pat[0], E.pat[0]), n0(F.pat[1]), n0(E.pat[1]), vs(F.pat[1], E.pat[1])],
      ['EPS (₹)', n2(F.eps[0]), n2(E.eps[0]), vs(F.eps[0], E.eps[0]), n2(F.eps[1]), n2(E.eps[1]), vs(F.eps[1], E.eps[1])],
      ['Book value per share (₹)', n1(F.bvps[0]), n1(E.bvps[0]), vs(F.bvps[0], E.bvps[0]), n1(F.bvps[1]), n1(E.bvps[1]), vs(F.bvps[1], E.bvps[1])],
      ['ROE (%)', n1(F.roe[0]), n1(E.roe[0]), '', n1(F.roe[1]), n1(E.roe[1]), ''],
    ], source: 'GAM Research; ICICI Direct Q1FY27 update (10-Aug-2026)' } },
    { p: `We are ${n0(Math.abs((F.eps[0] / E.eps[0] - 1) * 100))}% below ICICI Direct on FY27E EPS and ${n0(Math.abs((F.eps[1] / E.eps[1] - 1) * 100))}% below on FY28E, mainly because we assume slower loan growth (${n0(F.aumGrowth[0])}% / ${n0(F.aumGrowth[1])}% vs ~9-10%) and keep ~₹1,000 cr a year of hedging (FX) costs. Others are closer to us: Motilal Oswal models ~7% loan growth and 2% profit growth a year for FY26-28E; Morgan Stanley cut its FY26-29E loan growth to ~6% and expects mid-teens core ROE. Book value, which drives our valuation, differs by only ${n0(Math.abs((F.bvps[1] / E.bvps[1] - 1) * 100))}% in FY28E.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'The street', title: 'The street is still mostly positive; Morgan Stanley broke ranks in August',
  blocks: [
    { p: `Of the brokers we could date before 30-Sep-2026, five rate PFC a buy or outperform and one (Morgan Stanley, since 20-Aug) equal-weight; targets run from ₹${n0(Math.min(...tps))} to ₹${n0(Math.max(...tps))} (S&P consensus in June: ₹${D.street.consensus.avgTp} from ${D.street.consensus.analysts} analysts). The bull case: ~0.8x book for a 16-18% ROE lender with a ~5% dividend yield and clean assets, with the merger as a re-rating trigger. The targets are high partly because of how they are built: applying ~1.0x to standalone book (which holds REC at its ₹14,500 cr cost) and then adding REC at market counts REC twice. On our numbers that style gives ~₹${n0(streetStyle)}, against our ₹${n0(SB.perShare)}.` },
    { exhibit: { type: 'table', title: 'Critiques of the bull case, and our view', head: ['Critique', 'Our view'], wide: [0, 1], rows: D.critiques.map((c, i) => [c, [
      'Valid: we assume 6-8% loan growth, not 10%.',
      'Valid: our FY27E profit falls 8%; write-backs are not in our forecasts.',
      'Valid and unresolved: we leave the merger out of the base case and flag the funding risk.',
      'Partly: LPS and RDSS have changed state utilities\' behaviour, but concentration is real; we keep credit cost positive.',
      'Valid: we apply a 20% holding discount to REC and show the merged value separately.',
    ][i] || '–']), source: 'GAM Research' } },
  ],
};

module.exports = { forecasts, street, valuation: P6c.valuation, ...P6b };
