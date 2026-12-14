// Chalet report, part 5: street view and valuation (SOTP primary; hotel multiple derivation). Cross-checks and risks in part5b.
const X = require('./CHALET.ctx');
const { C, D, F, V, n0, n1, pc, pc1, ASOF_TXT, WIN, ITC_WIN, price, sh, mv, P, VP, part, hm, crem, CRE, H28, R28, CO28, HC28, nd28, HEV, HEV22, HEVy, evNow, hotBy, rentBy,
  PR, MED, drEv, CORE, sectorDrEv, evAfter, evBull, evBear, shortName, ST, medAll, streetX, impliedHotelX, shortDate, SENS, S, coreCagrFwd, coreCagrHist, rating, streetCre } = X;
const win = S('window');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: six Buys and one Add, median target ₹${n0(medAll)}, all the visible ones on a sum of the parts`,
  blocks: [
    { p: `${D.street.note} The median of the seven targets is **₹${n0(medAll)}**, ${Math.round((medAll / price - 1) * 100)}% above the ${ASOF_TXT} close of ₹${n0(price)}. We use the same method and end lower for three reasons we can name: we charge about ₹${n0(CO28)} cr a year of corporate costs (₹${n0(-part(/corporate/).perShare)} a share), we add nothing for flats whose cash is largely in the bank, and our FY28E EBITDA is a little lower. Our hotel multiple is in the brokers' 18-20x range.` },
    { exhibit: { type: 'table', title: `Street views standing on ${ASOF_TXT}`, head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Detail', 'On'], wide: [5], rows: ST.map(s => [s.broker, shortDate(s.date), s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–']), source: 'PL Capital, ICICI Direct, Choice notes; DSIJ summary (Anand Rathi); Business Today (IDBI Capital); Trendlyne (ICICI Securities, Axis Direct). ' + D.street.left } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r.replace(/\bRs(?=\d)/g, '₹')]), source: 'Company filings and calls, ICRA, broker notes to 30-Sep-2026; GAM Research' } },
  ],
};

const partRows = P.map((p, i) => [`**${p.name}**`, VP[i].adj ? '–' : `{{dcf.sotp.parts.${i}.metric|num}}`, VP[i].multiple ? `${n1(p.mult)}x` : '–', `{{dcf.sotp.parts.${i}.value|num}}`, `{{dcf.sotp.parts.${i}.perShare|num}}`, VP[i].metricLabel]);
const WF = P.map(p => Math.round(p.perShare)); WF.push(WF.reduce((t, v) => t + v, 0));
const drTxt = s => `${shortName(s)} ${pc1(drEv[s])}`;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: hotels at ${hm.base}x and offices at ${CRE}x give {{dcf.tp|inr}}; the price is close to fair, and the answer depends on when you start the history`,
  blocks: [
    { h: 'How the street values Chalet' },
    { p: 'Every broker whose workings we could read adds up the parts: hotels on EV/EBITDA (enterprise value ÷ operating profit before depreciation), offices on a capitalisation rate, flats at net asset value, less net debt. We do the same on Sep-28E (½ FY28E + ½ FY29E), the year the market will look at in September 2027. No hotel multiple touches flat profits.' },
    { h: 'Our sum of the parts' },
    { p: `**Hotels:** ₹${n0(H28)} cr of EBITDA at ${hm.base}x. **Corporate costs:** ₹${n0(CO28)} cr at the same multiple, because the history behind the multiple is measured after them. **Offices:** ₹${n0(R28)} cr at ${CRE}x, the median of four broker yardsticks (10.0x, 11.8x, 12.5x, 14.0x; median ${n1(streetCre)}x), equal to a cap rate of 8.3%. **Flats:** the FY27E profit in our model is mostly cash the company collected before March 2026, so we take off advances less inventory. **Net debt:** our September 2028 figure, which carries the cost of hotels that are not open by then.` },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Sep-28E metric (₹ cr)', 'Multiple', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [5], rows: [...partRows,
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', '**{{dcf.sotp.equity|num}}**', '**{{dcf.tp|num}}**', 'vs price ₹{{P.last|num}}: {{dcf.upside|chg}}'] }], source: 'GAM Research' } },
    { pair: [
      { type: 'waterfall', title: 'Hotels make the value; offices cover the debt twice', unit: '₹ per share (base case)', x: ['Hotels', 'Corporate costs', 'Offices', 'Flat advances', 'Net debt', 'Value'], series: [{ name: '₹/share', values: WF }], fmt: 'num', totalFmt: 'num', source: 'GAM Research' },
      { type: 'hbar', title: 'Target and cross-checks against the price', unit: '₹ per share (base case)', x: ['Sum of the parts (target)', 'P/E cross-check', 'DCF cross-check', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medAll, price], fmt: 'inr' }], labels: 'all', highlight: 'Sum of the parts (target)', source: 'GAM Research; broker notes (May-Sep 2026)' },
    ] },
    { h: 'How we derive the hotel multiple' },
    { bullets: [
      `**Step 1, the hotels' own history.** For each weekly close we take market value (with the shares then in issue) plus net debt, subtract the offices at ${CRE}x next-year EBITDA, and divide by next year's hotel EBITDA after corporate costs. Flat profits are never in the sum.`,
      `**Step 2, the window.** Chalet lost money in FY21 and FY22, so our turnaround rule applies: the history starts on 1 April after the first full recovery year (FY23), that is 1-Apr-2023. No year inside the window is a trough. Median: **${n1(HEV.med)}x** (middle half of readings ${n1(HEV.p25)}-${n1(HEV.p75)}x).`,
      `**Step 3, the sector.** Peers are IHCL, EIH, Lemon Tree and ITC Hotels, the set used in our published hotel reports, without Chalet itself. Their trailing EV/EBITDA on ${ASOF_TXT} against their medians over the same window: ${CORE.map(drTxt).join(', ')} (ITC Hotels since ${shortDate(ITC_WIN)}, after its listing months). Median **${pc1(sectorDrEv)}**.`,
      `**Step 4, the result.** ${n1(HEV.med)}x × ${(1 + sectorDrEv / 100).toFixed(3)} = ${n1(evAfter)}x, rounded to the nearest half: **${hm.base}x**. Bull and bear use the 75th and 25th percentiles in the same way (${hm.bull}x and ${hm.bear}x).`] },
    { callout: `**The choice that decides the rating.** Our published IHCL, EIH and Lemon Tree reports start the history a year earlier, on 1-Apr-2022. On that window Chalet's median is ${n1(HEV22.med)}x, the sector move ${pc1(X.mv22)}, the multiple ${win.h}x and the target **₹${n0(win.tp)} (${pc1(win.up)}): a ${win.rating}, not a ${rating}.** We keep to the rule as written because FY22 was still a loss year and FY23 was the first full year of recovery, but the reader should know that the rating rests on it.` },
    { exhibit: { type: 'table', title: 'Testing the multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['Own history by year', ['2023', '2024', '2025', '2026'].map(y => `${y}: ${n1(HEVy(y).med)}x`).join('; ') + `. On ${ASOF_TXT}: ${n1(evNow.hotel)}x FY28E`, 'Investors paid most in 2024-25, when rates were rising fastest'],
      ['Growth', `Core EBITDA grew ${Math.round(coreCagrHist)}% a year in FY23-26; we forecast ${Math.round(coreCagrFwd)}% for FY26-29E`, 'Slower than the history behind the median: no premium'],
      ['Peers (trailing)', CORE.map(s => `${shortName(s)} ${n1(PR[s].evEbitda)}x`).join(', '), 'An owner that pays others to run its hotels belongs below IHCL'],
      ['Street', `18-20x FY28E hotel EBITDA; the median target needs ~${n1(streetX(medAll))}x on our numbers after corporate costs`, `${hm.base}x is inside the range, on a later year`],
      ['Market', `At ₹${n0(price)} the market pays ~${n1(impliedHotelX)}x Sep-28E`, 'About one turn below ours'],
    ], source: `Screener.in prices, balance sheets and multiples to ${ASOF_TXT}; GAM Research` } },
    { exhibit: { type: 'table', title: 'What changes the target, and does it change the rating?', head: ['Variant', 'Hotel (or core) multiple', 'Target (₹)', 'vs price', 'Rating'], rows: [
      { hl: true, cells: [`**Base: since ${shortDate(WIN)}, four peers**`, `**${hm.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', `**${rating}**`] },
      ...SENS.map(s => [s.name.replace(/\bRs(?=\d)/g, '₹'), `${s.h}x`, n0(s.tp), pc1(s.up), s.rating === rating ? s.rating : `**${s.rating}**`])],
      source: 'GAM Research. Each row is recomputed in full; multiples are rounded to the nearest half-turn. "Unopened projects at cost" assumes ~₹1,200 cr tied up at Sep-28E, our estimate' } },
    { pair: [
      { type: 'line', title: `Hotel EV/EBITDA: median ${n1(HEV.med)}x since April 2023, target ${hm.base}x`, unit: 'Hotel EV ÷ next full-year hotel EBITDA after corporate costs (x)', x: X.fwdEvChart.map(x => x[0]), series: [{ name: 'Hotel EV/EBITDA', values: X.fwdEvChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median: ${n1(HEV.med)}x` }, { v: hm.base, text: `Target: ${hm.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates for FY27-28E. Readings before April 2023 are shown but not used' },
      { type: 'hbar', title: 'Peers: trailing EV/EBITDA now and their medians', unit: `EV/EBITDA (x), ${ASOF_TXT} vs median since Apr-2023 (ITC Hotels since Apr-2025)`, x: CORE.map(shortName), series: [{ name: ASOF_TXT, values: CORE.map(s => Math.round(PR[s].evEbitda * 10) / 10), fmt: 'x' }, { name: 'Median', values: CORE.map(s => Math.round(MED[s].ev * 10) / 10), fmt: 'x' }], labels: 'all', source: 'Screener.in' },
    ] },
    ...require('./CHALET.part5b').blocks,
  ],
};
module.exports = { street, valuation, risks: require('./CHALET.part5b').risks };
