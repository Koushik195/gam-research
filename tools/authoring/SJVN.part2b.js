// SJVN report, part 2b: the industry and the power peers at the as-of close, and how SJVN earns (CERC cost-plus hydro and
// thermal tariffs, incentives, true-ups; competitively bid solar).
const X = require('./SJVN.ctx');
const { n0, n1, n2, P, SET, pbNow, shortName, INC, C, plant, SA } = X;
const NJ = plant('Nathpa'), RP = plant('Rampur'), BX = plant('Buxar');
const peers = ['SJVN', ...SET].map(s => ({ s, ...P[s], pb: pbNow[s].cur })).sort((a, b) => b.mcapCr - a.mcapCr);
const sj = peers.find(p => p.s === 'SJVN'), nh = peers.find(p => p.s === 'NHPC');

const industry = {
  id: 'industry', nav: 'Industry & peers', kicker: 'Industry', title: `Among India's listed power companies SJVN is small (₹${n0(sj.mcapCr)} cr), the least profitable (ROE ${n1(sj.roe)}%) and, on trailing earnings, one of the dearest (${n1(sj.pe)}x)`,
  blocks: [
    { p: 'India\'s power demand grows with the economy, and the government wants more firm, clean capacity: hydro, pumped storage and storage-backed solar. For central PSUs like SJVN and NHPC that means a long pipeline of state-backed projects, funded largely with debt, earning CERC\'s regulated returns once built. The catch is construction: Himalayan hydro takes 7-15 years, overruns are the norm, and states (here Himachal Pradesh) increasingly want a bigger share of the value through free power, royalties or ownership. Solar is the opposite: quick to build but bid down to ₹2.5-2.7 a unit, with curtailment where transmission lags.' },
    { exhibit: { type: 'table', title: 'The power peer set at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'P/E (trailing)', 'EV/EBITDA', 'P/B (exact book)', 'ROE', 'EBITDA margin', 'Revenue FY26 (₹ cr)'], rows: peers.map(p => {
      const c = [shortName(p.s), n0(p.mcapCr), `${n1(p.pe)}x`, `${n1(p.evEbitda)}x`, `${n2(p.pb)}x`, `${n1(p.roe)}%`, `${n1(p.ebitdaMargin)}%`, n0(p.revenue)];
      return p.s === 'SJVN' ? { hl: true, cells: c.map(x => `**${x}**`) } : c; }), source: 'Screener.in, NSE closes 30-Sep-2026 (tools/authoring/asof-peers.js); P/B on each company\'s latest published book (SJVN.mult.js). PLAYBOOK §7c power set.' } },
    { pair: [
      { type: 'hbar', title: 'ROE: SJVN lowest of the ten', unit: 'Return on equity, last full year (%)', x: peers.map(p => shortName(p.s)), series: [{ name: 'ROE', values: peers.map(p => Math.round(p.roe * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'SJVN', source: 'Screener.in; asof-peers' },
      { type: 'hbar', title: 'P/B: SJVN in the middle of the pack despite the lowest ROE', unit: 'Price ÷ latest book (x)', x: peers.map(p => shortName(p.s)), series: [{ name: 'P/B', values: peers.map(p => Math.round(p.pb * 100) / 100), fmt: 'n2' }], labels: 'all', highlight: 'SJVN', source: 'Screener.in; GAM Research' },
    ] },
    { callout: `**The comparison that matters is NHPC**, the other hydro PSU: ${n2(nh.pb)}x book on ${n1(nh.roe)}% ROE vs SJVN's ${n2(sj.pb)}x on ${n1(sj.roe)}%. NHPC is now earning on Subansiri and Parbati-II; SJVN's new capital is coal and low-tariff solar plus a hydro wave three to four years out. Both trade well above what their current returns would justify for a regulated utility; the market is paying for the pipeline.` },
  ],
};

const regulated = {
  id: 'regulated', nav: 'How it earns', kicker: 'Economics', title: 'How SJVN earns: CERC pays a fixed return on hydro and coal equity if the plant is available; solar earns whatever it was bid at',
  blocks: [
    { p: `**Hydro and coal (CERC, 2024-29 rules).** Each plant has an annual fixed charge: 15.5% after tax on the equity part (up to 30%) of approved cost, interest on the debt, depreciation, O&M and working capital. For hydro, half is a capacity charge earned on availability against a norm (NJHPS ${NJ.napaf}%, Rampur ${RP.napaf}%) and half an energy charge on units sold up to the design energy; units above design energy earn a lower "secondary energy" rate, and availability above the norm earns an incentive. In FY26 those incentives were ₹${n1(INC.FY26.total)} cr (secondary energy ₹${n1(INC.FY26.secondary)} cr, availability ₹${n1(INC.FY26.paf)} cr, deviation ₹${n1(INC.FY26.deviation)} cr) against ₹${n1(INC.FY25.total)} cr in FY25. Because the capacity charge depends on availability, not rainfall, a dry year hurts much less than output suggests: in Q1FY27 hydro output fell 41% and standalone revenue only 8%. For coal (Buxar), the fixed charge is earned on availability against an 85% norm and fuel is passed through in the energy charge.` },
    { p: `**True-ups and provisional billing.** Tariffs are set for five-year periods and trued up afterwards. SJVN booked ₹${n0(C.trueUps.FY26.energySales)} cr of earlier-year sales and ₹${n0(C.trueUps.FY26.beneficiaryInterest)} cr of interest from beneficiaries in FY26 when CERC trued up NJHPS and Rampur for 2019-24; NJHPS's 2024-29 order is still pending, so it bills at the Mar-2024 tariff. Buxar has no order either: Unit-1's petition asks for ₹${n2(BX.tariff)} a unit on a ₹${n0(BX.cost)} cr cost, and revenue is booked "based on CERC tariff regulations and management estimates". Both are sources of surprises in either direction; we forecast neither.` },
    { p: '**Solar.** SGEL and SJVN\'s own solar sell under 25-year agreements at fixed tariffs won in auctions: ₹2.57 (Bikaner, with viability-gap funding), ₹2.54-2.66 (GUVNL), up to ₹3.92 (Dhubri). There is no cost pass-through: delays cost liquidated damages (₹81 cr in FY26), curtailment costs output (~120 MW at Bikaner until a reactor is installed), and five plants were written down in FY26. Returns depend on build cost and output, not on a regulator.' },
    { exhibit: { type: 'table', title: 'What each business earns (our estimates)', head: ['Business', 'Tariff basis', 'Return on equity', 'Main risks'], wide: [3], rows: [
      ['Nathpa Jhakri, Rampur', 'CERC cost-plus, ₹2.54 / ₹4.70 a unit', '15.5% post-tax on regulated equity, plus incentives', 'Hydrology, the pending NJHPS order, the plant\'s age (2004)'],
      ['Buxar (coal)', 'CERC cost-plus; petition ₹6.16 a unit', '15.5% only at 85% availability (FY26: 40%)', 'Coal logistics (rail siding in court), cost disallowance, Bihar payments'],
      ['Solar (SGEL and SJVN)', 'Bid, ₹2.54-3.92 a unit, 25 years', 'Low; SGEL lost money in FY25-26', 'Curtailment, delays, module prices, impairment'],
      ['Arun-3 (Nepal)', 'Bilateral sales to DVC and UPPCL', 'Not yet earning', 'Geology, Nepal approvals, cost (1.7x)'],
    ], source: `CERC Tariff Regulations 2024; AR FY26; Q4FY26 call. Standalone FY26 revenue ₹${n0(SA.FY26.rev)} cr incl. the true-ups.` } },
  ],
};

module.exports = { industry, regulated };
