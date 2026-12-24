// Brookfield India REIT report, part B-2: the story in charts, what it owns, history.
const X = require('./BIRET.ctx');
const { C, SG, V, SC, R, n0, n1, n2, price, mult, sep28, pnav, pnavMed, navVal, DDM, stMed, qlab } = X;
const P = C.portfolio, Q1 = C.q1fy27;
const fwd = R.own.series.filter((_, i, a) => i % 5 === 0 || i === a.length - 1);

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: `BIRET has traded at a median ${n1(R.own.median)}x forward DPU since 2021; it is at ${n1(R.own.current)}x now`, unit: 'Price ÷ next full-year DPU (x)', x: fwd.map(x => x[0]), series: [{ name: 'Forward P/DPU', values: fwd.map(x => Math.round(x[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: Math.round(R.own.median * 10) / 10, text: `Median ${n1(R.own.median)}x` }, { v: mult.base, text: `Target ${mult.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (BSE close for 30-Sep-2026); company DPU; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our target against the price and the street', unit: '₹ per unit', x: ['GAM bear', 'P/NAV cross-check', 'Share price', 'DDM cross-check', 'GAM base', 'GAM bull', 'Street median (2 brokers)'], series: [{ name: '₹/unit', values: [SC.bear.tp, Math.round(navVal), price, Math.round(DDM.value), V.tp, SC.bull.tp, stMed], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; BOBCAPS (12-Aug-2026), Jefferies (13-Aug-2026, via StockAnalysis)' },
    ] },
    { pair: [
      { type: 'column', title: 'Occupancy has climbed eleven points in two years', unit: 'Committed occupancy (%, March)', x: SG.annual.map(a => a.fy), series: [{ name: 'Occupancy', values: SG.annual.map(a => a.occupancy), fmt: 'pct' }], labels: 'all', min: 70, source: 'Company data via BOBCAPS (12-Aug-2026, Fig 6); Q4FY26 presentation' },
      { type: 'column', title: 'DPU: down to ₹17.75 in FY24, back to ₹21.40, ₹{{F.dps.1|n2}} in FY28E', unit: 'DPU (₹)', x: 'fin.labels', series: [{ name: 'DPU', ref: 'fin.dps', fmt: 'n2' }], labels: 'all', source: 'Company distribution history; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Listed REITs: trailing distribution yield on 30-Sep-2026', unit: 'Last four quarters\' DPU ÷ price (%)', x: [...R.peers.map(p => p.sym), 'BIRET'], series: [{ name: 'Yield', values: [...R.peers.map(p => p.currentYield), R.self.currentYield], fmt: 'pct' }], labels: 'all', highlight: 'BIRET', source: 'BSE closes 30-Sep-2026; REITs\' distribution histories; GAM Research' },
      { type: 'line', title: `Price to NAV: ${n2(pnavMed)}x median since 2021 (${n0(pnavMed * 100)}% of NAV), below 1x most of the time`, unit: 'Price as % of the latest published NAV per unit', x: pnav.filter((_, i) => i % 3 === 0).map(x => x[0]), series: [{ name: 'P/NAV', values: pnav.filter((_, i) => i % 3 === 0).map(x => Math.round(x[1] * 100)), fmt: 'num', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: 100, text: 'NAV (1.0x)' }], source: 'Screener.in prices; company NAV (half-yearly, counted 45 days after each date; Mar-23 not found)' },
    ] },
    { pair: [
      { type: 'column', title: 'Lease expiries are spread out: 8% of rent in the rest of FY27, 11% in FY28', unit: '% of gross rentals expiring', x: ['9M FY27E', 'FY28E', 'FY29E', 'FY30E'], series: [{ name: 'Expiring', values: [8, 11, 6, 8], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation page 16 (cumulative 8%, 19%, 25%, 33%). FY28E includes Airtel Center (80% already renewed for 9 years)' },
      { type: 'column', title: 'In-place rent per sq ft keeps rising, helped by Mumbai and Bengaluru', unit: 'Average in-place rent (₹ per sq ft per month)', x: [...SG.annual.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Rent', values: [...SG.annual.map(a => a.rentPsf), 104], fmt: 'num' }], labels: 'all', source: 'Company data via BOBCAPS (Fig 6); Q1FY27 presentation page 3' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'What it owns: 12 office campuses and towers in five gateway cities, run by Brookfield',
  blocks: [
    { p: `Brookfield India Real Estate Trust (BIRET) is a real estate investment trust: a listed vehicle that owns rent-earning buildings and must pass at least 90% of its distributable cash to unitholders. It owns ${C.profile.operatingMsf} million sq ft of operating offices (${C.profile.totalAreaMsf} million including ${C.profile.futureMsf} million of future development), ${C.profile.committedOccupancy}% let, at an average in-place rent of ₹${C.profile.inPlaceRentPsfPm} per sq ft per month and a weighted average lease expiry (WALE) of ${C.profile.waleYrs} years. ${C.profile.sponsor}` },
    { exhibit: { type: 'table', title: 'The portfolio at 30-Jun-2026', head: ['Asset', 'BIRET\'s interest', 'Operating area (mn sq ft)', 'Committed occupancy', 'WALE (years)', 'In-place rent (₹/sq ft/month)'], wide: [0], rows: [
      ...P.map(([a, e, ar, o, w, r]) => [a, `${e}%`, n1(ar), `${o}%`, n1(w), n0(r)]),
      { hl: true, cells: ['**Total (100% of each asset)**', '', '**31.9**', '**93%**', '**6.7**', '**104**'] },
    ], source: 'Q1FY27 presentation page 14. NCP = North Commercial Portfolio (50%; equity-accounted). Excludes Ecoworld Campus 3 (0.7 mn sq ft, under value-add)' } },
    { p: `**Who rents it.** Technology services (19% of rentals), BFSI (22%), consulting, telecom and global capability centres (GCCs). The ten largest tenants account for 30% of leased area and 31% of rent; Tata Consultancy Services and Accenture are the largest (5-6% each), followed by Capgemini, Cognizant, Bharti Airtel and Morgan Stanley. GCCs took 39% of the ${Q1.grossLeasingMsf} million sq ft leased in Q1FY27, against about 50% in FY26. 19.9 million sq ft (61%) sits in special economic zones (SEZs), whose processing areas let at lower rents (₹80 against ₹135 for non-SEZ space); 3.9 million sq ft has been converted, or applied to be converted, to non-processing use.` },
    { callout: '**Three things make BIRET different from the other office REITs.** (1) Its sponsor, Brookfield, still owns about 19% and keeps feeding it assets (Ecoworld in 2025; Waterstones and Bluegrass are shown as the pipeline). (2) It co-owns much of its portfolio with GIC and now 360 ONE, so a fifth of profit belongs to partners. (3) It is more Delhi-NCR and Kolkata than Bengaluru: Noida, Gurugram and Kolkata campuses earn ₹50-94 a sq ft, against ₹105-234 in Bengaluru, Mumbai and New Delhi.' },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: five years, five acquisitions, three times the area',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['FY21', 'Lists on NSE and BSE', 'Operating area 10.3 mn sq ft; gross asset value (GAV) ₹115 bn'],
      ['FY22', 'Buys Candor TechSpace N2, Noida', 'Area 14.1 mn sq ft; GAV ₹160 bn'],
      ['FY24', 'Buys 50% of Candor TechSpace G1 and Downtown Powai (IT/Commercial) with GIC', 'Area 20.9 mn sq ft; GAV ₹292 bn; units issued, DPU falls to ₹17.75'],
      ['FY25', 'Buys 50% of the North Commercial Portfolio from the Bharti group (Worldmark New Delhi and Gurugram, Airtel Center, Pavilion Mall)', 'Area 24.5 mn sq ft; GAV ₹380 bn; equity-accounted'],
      ['Dec-2025', 'Buys Ecoworld, Bengaluru (7.7 mn sq ft) from the Brookfield sponsor group; issues ₹2,000 cr of 7.06% NCDs (22-Dec-2025)', 'Area 32.5 mn sq ft; GAV ₹565 bn; LTV 34% at Mar-26'],
      ['22-Apr-2026', 'QIP: 80.5 mn units at ₹323 (2.1% below the ₹329.94 floor), ₹2,600 cr', 'Units 749.4 mn to 829.9 mn; LTV to 25.9% by June'],
      ['Q1FY27', '360 ONE invests ₹1,125 cr in the Ecoworld SPV (20-Apr-2026)', 'BIRET keeps 87% and control; the money pays Ecoworld Tranche II; 360 ONE may exit from 2028, possibly for BIRET units'],
      ['10-Aug-2026', 'Binding agreement for three floors of Godrej BKC, Mumbai (50:50 with Nuvama\'s NCW fund), ₹1,700 cr for 100%; new CEO Shashank Jain', 'Needs unitholder approval; not in our numbers'],
    ], source: 'Q4FY26 presentation pages 4, 10-11, 36; Q1FY27 results notes 3, 12, 16; Q1FY27 presentation page 9; call of 11-Aug-2026' } },
    { callout: '**Why the history matters for valuation.** Each acquisition was paid for partly with new units, so DPU per unit fell for three years even as the portfolio grew. Our own-history multiple uses the price paid for each year\'s actual DPU, dilution included.' },
  ],
};
module.exports = { narrative, business, history };
