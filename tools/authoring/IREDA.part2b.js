// IREDA report, part 2b: industry (green financing, competition, the government financiers) and the tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./IREDA.ctx');
const { D, n0, n1, P, GOV, shortName, ASOF_TXT, ROOT, price, trailPb, trailPe, A, b } = X;
function fund(sym) { // FY26 fundamentals from Screener (as HDBFS.ctx.js peer())
  const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const pl = S.tables['profit-loss'], bs = S.tables['balance-sheet'], i = pl.periods.indexOf('Mar 2026'), j = bs.periods.indexOf('Mar 2026'), j0 = bs.periods.indexOf('Mar 2025');
  const nw = jj => (bs.rows['Equity Capital'][jj] || 0) + (bs.rows.Reserves[jj] || 0), ta = jj => bs.rows['Total Assets'][jj];
  const pat = pl.rows['Net Profit'][i], rev = pl.rows.Revenue[i], rev0 = pl.rows.Revenue[i - 1];
  return { sym, basis: S.basis, assets: ta(j), roe: pat / ((nw(j) + nw(j0)) / 2) * 100, roa: pat / ((ta(j) + ta(j0)) / 2) * 100, revG: (rev / rev0 - 1) * 100, lev: ta(j) / nw(j) };
}
const FG = [...GOV, 'IREDA'].map(fund);
const G = s => FG.find(x => x.sym === s);
const pbOf = s => (s === 'IREDA' ? trailPb : P[s].pb), peOf = s => (s === 'IREDA' ? trailPe : P[s].pe);

const industry = {
  id: 'industry', nav: 'Industry: green-power finance', kicker: 'Industry', title: 'Green-power finance: a big, policy-driven market where IREDA is the specialist but not the biggest lender',
  blocks: [
    { p: `India's renewable capacity (including large hydro) doubled from 134 GW in FY20 to 275 GW in FY26 and reached 289 GW by Jun-2026; solar alone went from 36 GW to 162 GW. The government's target is 500 GW of non-fossil capacity by 2030, mostly debt-funded across generation, storage, transmission and manufacturing. IREDA's ₹35,000 cr of FY26 disbursements is a small part of that: the state-owned power financiers PFC and REC (balance sheets 7-13x IREDA's, with large and growing renewable books), the big banks (which refinance operating projects at lower rates) and private infrastructure lenders all compete for the same projects.` },
    { p: 'Three things shape the economics. **Tariffs** are set in competitive auctions and have been low, so projects carry thin equity cushions and are sensitive to delays, curtailment and transmission bottlenecks. **Policy** creates new loan categories quickly: approved lists of module makers (ALMM) and production incentives brought a wave of solar-manufacturing plants, now heading for over-capacity; viability-gap funding and storage mandates are doing the same for battery storage and pumped hydro. **State utilities** remain the weakest link: many discoms pay late, which is why IREDA\'s loans to them are mostly backed by state support.' },
    { exhibit: { type: 'table', title: `Government-owned financiers at the ${ASOF_TXT} close`, head: ['Company', 'Total assets FY26 (₹ cr)', 'Assets ÷ equity (x)', 'P/B (x)', 'P/E (x)', 'ROE FY26', 'ROA FY26', 'Revenue growth FY26'], rows: FG.map(f => [f.sym === 'IREDA' ? '**IREDA**' : shortName(f.sym), n0(f.assets), n1(f.lev), n1(pbOf(f.sym)), n1(peOf(f.sym)), `${n1(f.roe)}%`, `${n1(f.roa)}%`, `${n1(f.revG)}%`]), source: `Screener.in (PFC, REC, HUDCO, IREDA consolidated; IRFC standalone), trailing multiples scaled to the NSE close on ${ASOF_TXT}; GAM Research. PFC consolidates REC.` } },
    { callout: `**So what:** IREDA earns a lower ROE than REC and HUDCO (${n1(G('IREDA').roe)}% in FY26 vs ${n1(G('RECLTD').roe)}% and ${n1(G('HUDCO').roe)}%; PFC's ${n1(G('PFC').roe)}% includes REC's minority shareholders' share) on a smaller, more concentrated book, yet trades at ${n1(trailPb)}x book against ${n1(P.PFC.pb)}x for PFC, ${n1(P.RECLTD.pb)}x for REC and ${n1(P.HUDCO.pb)}x for HUDCO. The market pays for growth (revenue +${n0(G('IREDA').revG)}% in FY26) and for being the pure-play green name. That premium is what has been shrinking since mid-2024, for all four government financiers as well as for IREDA.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach IREDA?', title: 'Tailwind test: the green build-out helps; competition, manufacturing over-capacity and rates do not',
  blocks: [
    { p: 'An industry trend only matters to a shareholder if the company turns it into profit. We score each one.' },
    { verdicts: [
      ['Renewable build-out to 500 GW by 2030', 'Yes', 'Loans +29% a year FY22-FY26; FY26 sanctions ₹51,883 cr, a record.', 'The pipeline is there; IREDA chose to slow in Q1FY27.'],
      ['Storage (batteries, pumped hydro) and hybrid power', 'Yes, early', 'Battery-storage loans ₹0 → ₹907 cr in a year; ₹2,064 cr sanctioned in FY26; hybrid loans +90% YoY.', 'New, higher-growth categories; little loss history.'],
      ['Solar-manufacturing boom (ALMM, incentives)', 'Partly, now a risk', 'Manufacturing loans ₹5,389 cr → ₹10,756 cr in a year (Jun-25 to Jun-26); FY26 sanctions ₹12,857 cr.', 'Management is tightening because of over-capacity; the next bad loans could come from here.'],
      ['The 2025 rate cuts', 'Yes, fading', 'Cost of borrowings 7.61% (FY25) → 7.05% (FY26), 7.12% in Q1FY27.', 'Mostly in the numbers; a hike was expected in late 2026.'],
      ['Government ownership', 'Yes', 'AAA ratings, 54EC tax-saving bond status (Jul-2025), multilateral lines (JICA, EIB), scheme mandates.', 'Cheap funding; in return dividends and appointments are set by the government.'],
      ['RBI risk-weight relief on infrastructure loans (Jan-2026)', 'Yes', 'CRAR +1.83pp to 20.59% at Mar-2026.', 'Delays the need for equity.'],
      ['Competition from PFC, REC and banks', 'No', 'Banks refinance operating projects at lower rates; PFC and REC have bigger renewable books.', 'Caps yields; IREDA wins on smaller, newer and riskier loans.'],
      ['Rooftop solar and retail lending (PM Surya Ghar)', 'Not yet', 'Retail subsidiary approved by DIPAM/MNRE (Oct-2024); RBI approval pending.', 'Option value only.'],
    ], head: ['Trend', 'Helps?', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Company presentations and annual reports; RBI; MNRE; GAM Research' },
  ],
};

module.exports = { industry, tailwind, FG };
