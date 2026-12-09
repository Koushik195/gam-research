// COFORGE report, part 3b: forecasts (drivers, P&L summary, other-income build, vs the street, engine notes).
const X = require('./COFORGE.ctx2');
const { F, AS, ASJ, UB, usd, usdGrowth, OI_BUILD, eps, ebitM, n0, n1, rup, avgEps, CONS, ST, EPS26ADJ, roeAdj, NW_ADD } = X;
const Y = F.years, br = n => ST.find(s => s.broker === n);
const ic = br('ICICI Direct'), bob = br('BOBCAPS'), hd = br('HDFC Securities (retail)');
const fcfAdj = F.fcf[0] + 780;

const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(eps[0])} / ${n1(eps[1])} / ${n1(eps[2])} for FY27-29E, close to the street on revenue, a little above it on margins`,
  blocks: [
    { exhibit: { type: 'table', title: 'Revenue build (US$ m)', head: ['', 'FY26', ...Y], rows: [
      ['Organic revenue', n0(UB.baseUsdM), ...usd.map(u => n0(u.org))], ['organic growth', '–', ...UB.organicGrowthPct.map(g => `+${g}%`)],
      ['Encora (from 1-May-2026)', '–', ...usd.map(u => n0(u.enc))], { hl: true, cells: ['**Total US$ revenue**', `**${n0(UB.baseUsdM)}**`, ...usd.map(u => `**${n0(u.tot)}**`)] },
      ['US$ growth', '+29.2%', ...usdGrowth.map(g => `+${n1(g)}%`)], ['INR / USD', UB.inrPerUsdFy26, ...UB.inrPerUsd], ['Revenue (₹ crore)', '16,403', ...usd.map(u => n0(u.inr))],
    ], source: `GAM estimates. ${rup(UB._why)}` } },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA margin (after FX)', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'EBIT margin (after FX)', ref: 'fin.ebitMargin', fmt: 'pct' },
      { name: 'Other income (actuals after exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit (attributable)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹; FY26 pro forma 44.25 cr shares)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Free cash flow (FY27E before the Encora working-capital add-back)', ref: 'fin.fcf' }, { name: 'Cash, gross (actuals) / net cash after the Encora loan (forecasts)', ref: 'fin.treasury' },
    ], source: `Company, GAM Research estimates. FY26 EPS is pro forma on 44.25 cr shares (reported Rs46.44; Rs${n1(EPS26ADJ)} before one-offs on ~33.6 cr shares), so FY27E EPS growth is overstated against reported. Forecast net worth and ROE in the model exclude the Rs${n0(NW_ADD)} cr Encora share issue (see notes).`.replace(/Rs/g, '₹') } },
    { exhibit: { type: 'table', title: 'Key drivers and why', head: ['Driver', ...Y, 'Why'], wide: [4], rows: [
      ['EBITDA margin, Screener basis', ...AS.ebitdaMargin.map(m => `${m}%`), rup(ASJ._marginWhy)],
      ['Depreciation and amortisation (₹ cr)', ...F.dep.map(n0), rup(ASJ._depWhy)],
      ['Finance costs (₹ cr)', ...AS.interest.map(n0), rup(ASJ._interestWhy)],
      ['Tax incl. minorities', ...AS.taxRate.map(t => `${t}%`), rup(ASJ._taxWhy)],
      ['Payout', ...AS.payout.map(p => `${p}%`), rup(ASJ._payoutWhy)],
    ], source: 'GAM Research (assumptions.json)' } },
    { exhibit: { type: 'table', title: 'Other income, built from parts (₹ crore; FX sits in operating profit on the Screener basis)', head: ['Part', ...Y, 'Source'], wide: [4], rows: [
      ['UK mortgage-software business income', ...OI_BUILD.map(o => o.mortgage), 'FY26 ₹18.3 cr (AR note 18), ~+5% a year'],
      ['Discounting income on long-term customer contracts', ...OI_BUILD.map(o => o.discounting), 'FY26 ₹34.6 cr (₹15.3 cr in FY25) rising with large deferred-payment deals'],
      ['Interest and fair-value gains on cash', ...OI_BUILD.map(o => o.interest), 'FY26 ₹17.6 cr; Q1FY27 total finance income ₹24.6 cr with Encora\'s cash; cash ~₹1,500-2,500 cr'],
      { hl: true, cells: ['**Total = model**', ...OI_BUILD.map(o => `**${o.total}**`), 'Checked against the model in COFORGE.ctx.js'] },
    ], source: 'AR FY26 note 18; Q1FY27 fact sheet; GAM estimates' } },
    { exhibit: { type: 'table', title: 'Our numbers vs the street', head: ['', 'GAM', 'ICICI Direct (28-Jul)', 'BOBCAPS (29-Jul)', 'HDFC Sec (19-Aug)', 'Consensus (Bloomberg, Jul)'], rows: [
      ['US$ revenue FY27E (m)', n0(usd[0].tot), n0(ic.usdM.FY27E), n0(bob.usdM.FY27E), '–', '–'],
      ['US$ revenue FY28E (m)', n0(usd[1].tot), n0(ic.usdM.FY28E), n0(bob.usdM.FY28E), '–', '–'],
      ['EBIT margin FY28E (company basis)', `${n1(ebitM[1])}%`, `${ic.ebitPct.FY28E}%`, `${bob.ebitPct.FY28E}%`, '–', '–'],
      { hl: true, cells: ['**EPS FY27E (₹)**', `**${n1(eps[0])}**`, ic.eps.FY27E, bob.eps.FY27E, hd.eps.FY27E, CONS.epsFY27E] },
      { hl: true, cells: ['**EPS FY28E (₹)**', `**${n1(eps[1])}**`, ic.eps.FY28E, bob.eps.FY28E, hd.eps.FY28E, CONS.epsFY28E] },
      ['EPS FY29E (₹)', n1(eps[2]), '–', bob.eps.FY29E, '–', '–'],
    ], source: 'Broker PDFs (ICICI Direct, BOBCAPS, HDFC Securities); consensus as quoted by BOBCAPS' } },
    { callout: `Our FY27E EPS (₹${n1(eps[0])}) is ${n1(Math.abs((eps[0] / avgEps('FY27E') - 1) * 100))}% ${eps[0] < avgEps('FY27E') ? 'below' : 'above'} the average of the three brokers with published EPS and ${n1((eps[0] / CONS.epsFY27E - 1) * 100)}% above Bloomberg consensus; FY28E (₹${n1(eps[1])}) is ${n1((eps[1] / CONS.epsFY28E - 1) * 100)}% above consensus. Revenue is in line with ICICI Direct and BOBCAPS; the gap is EBIT margin (no hedge losses after Q3FY27, Encora synergies) partly offset by higher interest (₹${AS.interest[0]} cr in FY27E). Our target therefore does not rest on below-street earnings: it rests on the multiple.` },
    { callout: `**Engine notes (read with the model):** (1) Encora closed after the FY26 balance sheet, so its debt (−₹4,840 cr net of cash acquired), the acquired working capital the engine would otherwise charge to FY27 cash flow (+₹780 cr) and earlier earn-outs (−₹250 cr) enter as a −₹4,310 cr opening treasury adjustment; working capital is fixed at 14.65% of revenue. Engine FY27E FCF (₹${n0(F.fcf[0])} cr) is ₹${n0(fcfAdj)} cr after the add-back, ${Math.round(fcfAdj / F.pat[0] * 100)}% of profit. (2) The engine cannot add the ₹${n0(NW_ADD)} cr share issue to net worth, so its forecast ROE (${F.roe.map(r => n1(r)).join(' / ')}%) is overstated; with the issue added, ROE is ~${roeAdj.map(r => n1(r)).join(' / ')}%. (3) Encora amortisation runs through a higher depreciation rate on gross block (12.0% vs 8.5% in FY26). (4) Minorities sit in the tax rate.` },
  ],
};

module.exports = { forecasts };
