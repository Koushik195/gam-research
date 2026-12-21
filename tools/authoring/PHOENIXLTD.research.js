// Phoenix Mills report, part B: cover, story in charts, merger of part2-6. Shared inputs in PHOENIXLTD.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens that follow assumptions.json. As of 30-Sep-2026.
const X = require('./PHOENIXLTD.ctx2');
const { C, F, V, SC, n0, n1, pc1, A26, A25, Q1, Q1p, price, OWN, MULT, sectorMv, CORE, SET, evStat, shortName, evRows, rating, ST, medTp, NAV, PB, fwdEv, rental, SA, ASOF_TXT, mi, CPP } = X;
const P2 = require('./PHOENIXLTD.part2'), P3 = require('./PHOENIXLTD.part3'), P4 = require('./PHOENIXLTD.part4'), P5 = require('./PHOENIXLTD.part5'), P6 = require('./PHOENIXLTD.part6');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y}`; };
const seg = k => F.seg[k].adjEbitda.map(Math.round), malls = C.malls.rows, short = s => s.replace(/^Phoenix /, '').replace(/ \(.*$/, '');
const kpiY = ['FY20', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], kp = k => kpiY.map(y => SA.find(a => a.fy === y)[k]);

const cover = {
  headline: 'India\'s best mall business, priced as if nothing can go wrong: rents are compounding, but ₹4,193 cr is still owed to a partner and the share trades far above its own history after a year in which property stocks de-rated',
  lead: `Phoenix owns 12 large malls in eight cities (11 million sq ft), 4.8 million sq ft of offices and two hotels. Retailers in its malls sold ₹${n0(A26.consumption)} cr of goods in FY26 and Phoenix collected ₹${n0(A26.retailRental)} cr of rent, both more than double the pre-Covid level. EBITDA was ₹${n0(A26.consEbitda)} cr and we expect ₹${n0(F.ebitda[2])} cr by FY29E. Brokers value Phoenix as a sum of the parts on capitalisation rates and most add a premium for future projects (median target ₹${n0(medTp)}). A broker's net asset value cannot be rebuilt for past dates, so we use the multiple that one broker (Emkay) also quotes: **EV/EBITDA**. Counting partners' equity and the unpaid CPP price as debt at every date, Phoenix has traded at a median **${n1(OWN.med)} times** next-year EBITDA since April 2021; the four property stocks with usable EBITDA sit a median ${Math.abs(Math.round(sectorMv))}% below their own five-year medians. That gives **${MULT.base}x Sep-28E EBITDA** and a value of **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Three cross-checks agree: our net asset value at brokers' cap rates is ₹${n0(NAV.perShare)}, P/B gives ₹${n0(PB.value)} and the DCF ₹${n0(X.dcfM.value)}. No sensitivity row changes the rating; without any sector move the value is ₹${n0(X.SENS.find(r => /No sector/.test(r.name)).tp)}.`,
  arguments: [
    { h: 'A business that is hard to copy', p: `Each mall dominates its catchment and is ${Math.min(...malls.map(r => r.leasedPct))}-${Math.max(...malls.map(r => r.leasedPct))}% leased. Rent is a minimum plus a share of the retailer's sales, so Phoenix shares in consumption growth: Q1FY27 retailer sales rose ${Q1.consumption && Math.round((Q1.consumption / Q1p.consumption - 1) * 100)}% and rent ${Math.round((Q1.retailRental / Q1p.retailRental - 1) * 100)}%. 72% of mall area renews by FY30.` },
    { h: 'Growth is real, and already counted', p: `We forecast EBITDA growth of ${Math.round((Math.pow(F.ebitda[2] / A26.consEbitda, 1 / 3) - 1) * 100)}% a year to FY29E as Kolkata, Surat, the Palladium expansion and three new office buildings fill. At ₹${n0(price)} the market pays ${n1(fwdEv.fy28)} times FY28E EBITDA, with the debt-like claims counted, against a median of ${n1(OWN.med)} times since 2021.` },
    { h: 'The partner buyout is debt in all but name', p: `₹${n0(CPP.unpaid)} cr is owed to CPP Investments over FY27-FY29 and is not on the balance sheet. With it, and partners' equity of ₹${n0(X.NCI)} cr, the claims ahead of shareholders are about ₹${n0(X.netDebt26 + X.NCI + X.cppNet)} cr, not the ₹3,160 cr of net debt the company reports.` },
    { h: 'What the price needs', p: `ICICI Direct's own net asset value is ₹1,287 a share; its ₹2,200 target adds a 70% premium for projects not yet built. Our NAV on the same kind of cap rates is ₹${n0(NAV.perShare)}. The price is ${Math.round(X.navPremNow)}% above that. A fine company can be a poor purchase at such a price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit to owners (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Governance', v: 'GREEN' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'GREEN' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'RED' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): does rent keep growing in the mid-teens once the jewellery and electronics surge fades? September is usually the weakest month.',
    'Second CPP tranche (₹1,370 cr), planned for FY27: how it is paid (dividend, buyback or capital reduction by the mall company) and what it does to net debt.',
    'Offices: rent-paying space is guided to rise from 42% to 72% of the 4.76 million sq ft by March 2027.',
    'Kolkata and Surat malls: opening dates (now the second half of FY28; both have slipped once).',
    'Launch of the next flats (Bengaluru towers 8-9; One Belvedere, Kolkata) around end-2026.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Retailers in Phoenix malls sell 2.4 times what they did before Covid', unit: 'Retailer sales in the malls, "consumption" (₹ crore)', x: kpiY, series: [{ name: 'Consumption', values: kp('consumption'), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q4FY22 to Q4FY26). FY21 not found' },
      { type: 'column', title: 'Rent has followed', unit: 'Retail rental income (₹ crore)', x: [...kpiY, ...F.years], series: [{ name: 'Rental income', values: [...kp('retailRental'), ...rental.map(r => Math.round(r.total))], fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Twelve malls; the Mumbai flagship earns a fifth of the rent', unit: 'Rental income by mall, FY26 (₹ crore)', x: malls.map(r => short(r.name)), series: [{ name: 'Rent', values: malls.map(r => r.rentFY26), fmt: 'num' }], labels: 'all', highlight: short(malls[0].name), source: 'Q4FY26 presentation' },
      { type: 'stacked', title: 'Malls earn about three-quarters of EBITDA', unit: 'EBITDA by business (₹ crore); malls after corporate costs', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Malls and other annuity', values: [A25.retailEbitda, A26.retailEbitda, ...seg('retail')], fmt: 'num' }, { name: 'Offices', values: [A25.officeEbitda, A26.officeEbitda, ...seg('office')], fmt: 'num' }, { name: 'Hotels', values: [A25.hotelEbitda, A26.hotelEbitda, ...seg('hotel')], fmt: 'num' }, { name: 'Flats and others', values: [A25.resiEbitda, A26.resiEbitda, ...seg('resi')], fmt: 'num' }], source: 'Company presentations; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Partners still take a fifth of the profit', unit: 'Profit after tax (₹ crore): shareholders and partners', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'To shareholders', values: [1099, 984, 1224, ...F.pat.map(Math.round)], fmt: 'num' }, { name: 'To partners', values: [234, 323, 333, ...mi.map(r => Math.round(r.total))], fmt: 'num' }], labels: 'none', source: 'Screener.in; AR FY26; GAM estimates (our path for CPP\'s falling stake)' },
      { type: 'column', title: 'The CPP buyout: ₹4,193 cr still to pay', unit: '₹ crore; year of payment', x: ['FY26 (paid)', 'FY27', 'FY28', 'FY29'], series: [{ name: 'Tranche', values: C.ismdpl.tranches.map(t => t[1]), fmt: 'num' }], labels: 'all', source: 'Buyout presentation (24-Jul-2025); AR FY26 note 58' },
    ] },
    { pair: [
      { type: 'line', title: `EV/EBITDA: median ${n1(OWN.med)}x since April 2021, ${n1(X.evNow.m)}x now`, unit: 'Enterprise value incl. partners\' equity and the CPP price ÷ next full-year EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median: ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our target: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} against the street and our cases', unit: `₹ per share; price ₹${n0(price)}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM bull', 'GAM (base)', 'GAM bear'], series: [{ name: 'Value', values: [...ST.map(s => s.tp), SC.bull.tp, V.tp, SC.bear.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'Broker notes, press and Trendlyne (May-Sep 2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover, shortDate,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.malls, P3.offices, P3.flats, P3.pipeline, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
