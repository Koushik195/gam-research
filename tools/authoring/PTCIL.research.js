// PTC Industries report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in PTCIL.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./PTCIL.ctx');
const { F, V, A, n0, n1, pc, price, mv, OWN, OWNB, MULT, ALT, altTp, epsSep, rating, medTp, latest, nBuy, b, fwdNow, sepNow, trailPe, epsCagr, EN, isec, QIP, aeroShare, k } = X;
const P2 = require('./PTCIL.part2'), P3 = require('./PTCIL.part3'), P4 = require('./PTCIL.part4'), P5 = require('./PTCIL.part5'), P6 = require('./PTCIL.part6');

const cover = {
  headline: 'A rare Indian titanium and superalloy platform, priced at ~125x earnings two years out: the plant is built, the orders are not yet serial',
  lead: `PTC Industries makes precision castings in Lucknow and, through its subsidiary Aerolloy, has built one of the few aerospace-grade titanium and superalloy melt-cast-forge complexes outside the US, Europe and Russia. Revenue nearly doubled to ₹603 cr in FY26 (₹247 cr of it from the UK machining firm Trac, bought in Dec-2024) and Aerolloy earned two-thirds of the ₹102 cr profit. Orders from Blue Origin, Honeywell, Safran, ISRO, BrahMos and (Aug-2026) Airbus are mostly development and qualification orders; serial volumes are a FY28-29 story. The street values PTC on **P/E (ICICI Securities 50x FY28E)**; the two current targets are ₹21,500 and ₹25,770. Our EPS is far below the street's (₹{{F.eps.1|num}} vs I-Sec's ₹430 for FY28E), but the stock has always traded at a far higher multiple than brokers apply: **${MULT.base}x Sep-28E EPS of ₹${n0(epsSep.base)}** (its own forward median since 2021, ${n1(OWN.med)}x, moved by the defence sector's ${pc(X.sector)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}; the DCF gives only ₹${n0(mv('dcf').value)}.`,
  arguments: [
    { h: 'The capability is real', p: `1,500 tpa of vacuum-arc titanium melting, superalloy vacuum-induction melting, plasma-arc melting and a 4,500/5,100 t forging press are running; a 5,000 tpa electron-beam furnace (EBCHR) was being commissioned at our as-of date, taking ingot capacity to ~6,500 tpa. Aerolloy's revenue tripled to ₹${n0(EN.aerolloy.revFy26)} cr in FY26 at a ~42% EBITDA margin; Q1FY27 total income was ₹74 cr (+466%).` },
    { h: 'Orders are qualification orders', p: 'Airbus (titanium castings, Aug-2026), Safran, Honeywell and Blue Origin are development and low-rate contracts; serial supply depends on qualification, which in aerospace takes years. No order-book value is disclosed and there are no earnings calls. ICICI Securities itself expects the execution phase from FY29.' },
    { h: 'Growth eats cash', p: `Working capital was ~112% of revenue in FY26 (inventory days ~1,000), operating cash flow −₹69 cr and free cash flow −₹386 cr. Funding growth with debt, our model's net debt rises to ~₹${n0(-F.treasury[2])} cr by FY29E; the ₹1,800 cr raise approved by the board in June (not launched by 30-Sep-2026) would add ~${n1(QIP.pctShares)}% to the share count. We forecast EPS of ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}} / ₹{{F.eps.2|num}} (FY27-29E), ~${Math.round(epsCagr)}% a year.` },
    { h: 'The price is the stock\'s own history', p: `At ₹${n0(price)} PTC trades at ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS. Its forward P/E has ranged from ${n1(OWN.min)}x to ${n1(OWN.max)}x since 2021 (median ${n1(OWN.med)}x; ${n1(OWNB.med)}x since Apr-2024). The house method lands near today's price; the post-2024 window would give ~₹${n0(altTp.postBreak)}, the street's 50x on our EPS only ~₹${n0(altTp.isec)}. The valuation is a bet on the earnings ramp, not on the multiple.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'num'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'EBCHR (5,000 tpa) commissioning and the first recycled-titanium ingots; rolling mills (FY27 priorities in the AR).',
    'Q2FY27 results (due by mid-November 2026): Aerolloy revenue and margin, working capital and debt.',
    'The ₹1,800 cr fund-raise approved on 29-Jun-2026 (size, price and timing; not in our model).',
    'Conversion of development orders (Airbus, Safran, Honeywell, Blue Origin, BrahMos, GTRE) into serial contracts with disclosed values.',
    'Defence titanium orders from Indian programmes (engines, missiles, armour) and any order-book disclosure.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: a step change in FY26, and we forecast more', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Aerolloy: from ₹56 cr to ₹175 cr in a year', unit: 'Revenue by entity, FY25 and FY26 (₹ crore)', x: ['PTC standalone', 'Aerolloy', 'Trac (UK)', 'Intra-group'], series: [{ name: 'FY25', values: [EN.standalone.revFy25, EN.aerolloy.revFy25, EN.trac.revFy25, EN.intraFy25], fmt: 'num' }, { name: 'FY26', values: [EN.standalone.revFy26, EN.aerolloy.revFy26, EN.trac.revFy26, EN.intraFy26], fmt: 'num' }], labels: 'all', source: 'AR FY26 / FY25 (MD&A, Form AOC-1); intra-group = consolidated less entities (GAM)' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly revenue doubled in a year', unit: 'Revenue (₹ crore)', x: 'Q.labels', from: 'Q1FY25', series: [{ name: 'Revenue', ref: 'Q.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'Quarterly margins swing between 9% and 32%', unit: 'EBITDA margin, excl. other income (%)', x: 'Q.labels', from: 'Q1FY25', series: [{ name: 'EBITDA margin', ref: 'Q.opm', fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: 'Free cash flow negative every year', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Free cash flow', ref: 'A.fcf', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'EPS: ₹68 in FY26; we forecast ~₹217 by FY29E', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since 2021, ${n1(OWNB.med)}x since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }], source: 'Screener.in prices (house sampling); actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jun-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `ICICI Securities PDF (2-Jun-2026); Goldman Sachs via HDFC Sky (1-Jun-2026); median ₹${n0(medTp)}, ${nBuy} of ${latest.length} Buy` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.aerolloy, P3.legacy, P3.moat, p.financials, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
