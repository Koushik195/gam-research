// Bikaji Foods report, part 3: categories and markets (where growth comes from), the cost structure, and the moat scorecard.
const X = require('./BIKAJI.ctx');
const { C, D, F, n0, n1, FY26, Q1, SA, sa } = X;
const MX = C.mixFY26, PR = C.profile, G = C.guidance;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const cg = (k, a = 'FY23', z = 'FY26', y = 3) => n1((Math.pow(sa(z)[k] / sa(a)[k], 1 / y) - 1) * 100) + '%';
const yo = k => n1((sa('FY26')[k] / sa('FY25')[k] - 1) * 100) + '%';
const GEO = { core: 'Core (Rajasthan, Assam, Bihar)', focus: 'Focus (UP, Punjab, Haryana, Delhi, Karnataka, Chhattisgarh)', other: 'Rest of India', exports: 'Exports' };

const categories = {
  id: 'categories', nav: 'Categories & markets', kicker: 'Where growth comes from', title: `Ethnic snacks still drive it (${cg('ethnic')} a year FY23-26); western snacks, focus states and the sweet shops are the faster engines`,
  blocks: [
    { exhibit: { type: 'table', title: 'Category sales (₹ crore) and growth', head: ['Category', ...SA.map(r => r.fy), 'CAGR FY23-26', 'FY26 y/y', 'Q1FY27 y/y'], rows: [
      ...['ethnic', 'sweets', 'western', 'papad'].map(k => [{ ethnic: 'Ethnic snacks', sweets: 'Packaged sweets', western: 'Western snacks', papad: 'Papad' }[k], ...SA.map(r => n0(r[k])), cg(k), yo(k), `${Q1.categories[k][2]}%`]),
      ['Volume (000 tonnes)', ...SA.map(r => n1(r.volumeKt)), cg('volumeKt'), yo('volumeKt'), `${Q1.volumeGrowthPct}%`],
      ['Revenue from operations (₹ cr)', ...SA.map(r => n0(r.revenue)), cg('revenue'), yo('revenue'), `${Q1.revenueGrowthPct}%`],
    ], source: 'Company presentations (categories and volume; FY25 restated in the Q4FY26 deck); Screener.in (revenue). Categories exclude retail, PLI and other operating income.' } },
    { exhibit: { type: 'table', title: 'Sales by market (₹ crore)', head: ['Market', 'FY25', 'FY26', 'FY26 y/y', 'Share FY26', 'Q1FY27', 'Q1FY27 y/y'], rows: Object.keys(GEO).map(k => [GEO[k], n1(MX.annual.FY25[k]), n1(MX.annual.FY26[k]), n1((MX.annual.FY26[k] / MX.annual.FY25[k] - 1) * 100) + '%', MX.geographyPct[k] + '%', n1(Q1.geography[k][1]), `${Q1.geography[k][2]}%`]), source: 'Q4FY26 and Q1FY27 presentations (FY25 regrouped by the company)' } },
    { p: rs(`**The engines.** (1) **Focus states:** the company has added clearing and forwarding agents at Ghaziabad, Raipur, Varanasi, Ahmedabad and Pune (AR FY26), and Uttar Pradesh grew ${Q1.upGrowthPct}% in Q1FY27; management budgets ${G.focus}. (2) **Western snacks:** +${Q1.categories.western[2]}% in Q1FY27, the fastest of the four categories. (3) **The Hazelnut Factory:** ${Q1.retail.stores} stores (${Q1.retail.storesLy} a year earlier), revenue ₹${n1(Q1.retail.revenue)} cr in Q1 (+${Q1.retail.growthPct}%); ${G.thf}. (4) **Exports:** ${G.exportsShare}. (5) **Direct reach:** ${n0(PR.directOutlets['Jun-26'])} directly served outlets (Jun-2026) from ${n0(PR.directOutlets['Jun-24'])} two years earlier, with a target of over 4.5 lakh in three years (AR FY26).`) },
    { callout: `**Our view:** the three home states grew ~9% in FY26 and ~11% in Q1FY27, roughly with the category and price rises. Everything above that comes from the focus states, western snacks, stores and exports, which together were ~${Math.round((MX.annual.FY26.focus + MX.annual.FY26.exports + sa('FY26').western + MX.retailRevenue.FY26) / sa('FY26').revenue * 100)}% of FY26 revenue (with some overlap between the market and category splits). Our 13-15% revenue growth for FY27-29E needs those engines to keep growing ~20% or more.` },
  ],
};

const pct = v => n1(v / FY26.revenue * 100) + '%';
const cogs = FY26.materials + FY26.purchases + FY26.inventoryChange;
const restOther = FY26.otherExp - FY26.advertising - FY26.salesPromotion - FY26.freight - FY26.power;
const costs = {
  id: 'costs', nav: 'Cost structure', kicker: 'Cost structure', title: `How Bikaji makes a ${n1(FY26.ebitdaMarginPct)}% EBITDA margin: two-thirds of revenue is raw material, and 1.7 points is PLI`,
  blocks: [
    { p: `Bikaji's main inputs are edible oil, chana and moth dal, potatoes (for chips), other farm produce and packaging (AR FY26; Q1FY27 call). They are bought in the open market, so gross margin moves with commodity prices: ${C.history5y.grossMarginPct.map((v, i) => `${v}% in ${C.history5y.fy[i]}`).join(', ')} (company figures). The company raises prices or cuts pack weights (grammage) when costs rise; Q1FY27 saw two price rises in ~90 days (~4.5% in all, MOSL). Q1FY27 gross margin was ${Q1.grossMarginPct}% (${Q1.grossMarginExPliPct}% excluding PLI).` },
    { exhibit: { type: 'table', title: 'FY26 cost structure (₹ crore; % of revenue)', head: ['Line', 'FY26', '% of revenue', 'Note'], wide: [3], rows: [
      ['Revenue from operations', n1(FY26.revenue), '100%', `Incl. PLI ₹${n1(FY26.pli)} cr and other grants`],
      ['Materials and bought-in goods', n1(cogs), pct(cogs), `Gross margin ${FY26.grossMarginPct}%`],
      ['Employee cost', n1(FY26.employee), pct(FY26.employee), 'Plants, sales force, head office'],
      ['Freight', n1(FY26.freight), pct(FY26.freight), 'Distribution to depots and distributors'],
      ['Advertising and sales promotion', n1(FY26.advertising + FY26.salesPromotion), pct(FY26.advertising + FY26.salesPromotion), `Advertising ₹${n1(FY26.advertising)} cr; promotion ₹${n1(FY26.salesPromotion)} cr`],
      ['Power and fuel', n1(FY26.power), pct(FY26.power), 'Coal and gas'],
      ['Other expenses (rest)', n1(restOther), pct(restOther), `Job work ₹${n1(FY26.jobWork)} cr, legal and professional ₹${n1(FY26.legal)} cr, rent, repairs and other`],
      { hl: true, cells: ['**EBITDA (incl. PLI)**', `**${n1(FY26.ebitda)}**`, `**${pct(FY26.ebitda)}**`, `Excluding PLI ${n1((FY26.ebitda - FY26.pli) / FY26.revenue * 100)}%`] },
      ['Depreciation', n1(FY26.dep), pct(FY26.dep), 'Plants and the store leases'],
      ['Finance cost', n1(FY26.finance), pct(FY26.finance), `Borrowings ₹${n1(C.financeFY26.borrowings)} cr; leases ₹${n1(C.financeFY26.leases)} cr`],
      ['Other income', n1(FY26.otherIncome), pct(FY26.otherIncome), `Deposit interest ₹${n1(C.otherIncomeFY26.depositInterest)} cr; grants, FX and write-backs`],
      ['Exceptional item', n1(FY26.exceptional), pct(FY26.exceptional), 'Fire at a partner plant (Dadiji Snacks)'],
      { hl: true, cells: ['**Profit before tax**', `**${n1(FY26.pbt)}**`, `**${pct(FY26.pbt)}**`, `Tax ₹${n1(FY26.tax)} cr; group profit ₹${n1(FY26.patGroup)} cr; owners ₹${n1(FY26.patOwners)} cr`] },
    ], source: 'AR FY26 consolidated statement of profit and loss and notes 27-35' } },
    { callout: `**So what:** with ~65% of revenue in raw materials, a 5% rise in input costs not passed on costs ~3 points of margin, more than the whole PLI. That is why the margin has ranged from ~9% to ~17% in five years and why we keep FY28E below FY27E. Operating leverage is real but modest: employee and other expenses are ~21% of revenue, some of it variable (freight), and A&P is ~2.5% of sales.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: a strong regional brand and cost position; national reach and pricing power still being built',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(r => [r.source, rs(r.evidence), `**${r.verdict}**`]), source: 'AR FY26; company presentations and calls; MOSL (6-Aug-2026); GAM Research' } },
    { callout: '**Verdict: moderate and regional.** In Rajasthan, Assam and Bihar, Bikaji has the brand, the distribution and the cost base to hold share. Outside them it is a challenger, buying growth with trade spend and new depots, and it cannot fully protect its margin when commodities rise. The moat widens if the focus states keep growing at ~20% without a fall in margin.' },
  ],
};

module.exports = { categories, costs, moat };
