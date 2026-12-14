// KPITTECH report, part 2: what KPIT does, why the stock fell ~59% in nine months (the centre of the report), and the
// industry and ER&D peers. Segments, deals, people/AI and margins in part2b (re-exported).
const X = require('./KPITTECH.ctx');
const { n0, n1, pc1, rup, D, C, Q1, FY26, FY25, PG, P, ERD, shortName, price, eps, mcap, SQ, raw } = { ...X, raw: s => JSON.parse(X.fs.readFileSync(X.path.join(X.ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')) };
const S = raw('KPITTECH'), PX0 = S.charts.price.Price.filter(([d]) => d <= X.ASOF), PX = PX0.at(-1)[0] < X.ASOF ? [...PX0, [X.ASOF, X.price]] : PX0, pxAt = d => PX.filter(x => x[0] <= d).at(-1)[1];
const Q = S.tables.quarters, qEps = Q.rows['EPS in Rs'], ttm = last => { const i = Q.periods.indexOf(last); return qEps.slice(i - 3, i + 1).reduce((s, v) => s + v, 0); };
const P0 = pxAt('2025-12-26'), E0 = ttm('Sep 2025'), E1 = ttm('Jun 2026'), PE0 = P0 / E0, PE1 = price / E1;
const fall = (price / P0 - 1) * 100, lnT = Math.log(price / P0), shareMult = Math.log(PE1 / PE0) / lnT * 100;
const ev = D.stockEvents, PEAK = ev[0];

const business = {
  id: 'business', nav: 'What KPIT does', kicker: 'Business', title: `What KPIT does: software inside cars and trucks for carmakers, truck makers and their suppliers; US$${n0(FY26.usdM)} m of revenue in FY26, half of it from Europe and two clients a third of it`,
  blocks: [
    { p: rup(`KPIT Technologies writes and tests the software that runs inside vehicles for carmakers, truck and off-highway makers and their suppliers. ${C.profile.history} It reports three practices: ${C.profile.practices} By vehicle, passenger cars were ${n1(Q1.pvUsdM / Q1.usdM * 100)}% of Q1FY27 revenue and commercial vehicles (trucks, buses, tractors, construction machines) ${n1(Q1.cvUsdM / Q1.usdM * 100)}%. By region: Europe ${n1(Q1.europeUsdM / Q1.usdM * 100)}%, US ${n1(Q1.usUsdM / Q1.usdM * 100)}%, Japan-Korea-China ${n1(Q1.jkcUsdM / Q1.usdM * 100)}%, rest of Asia, India, Middle East and Africa ${n1(Q1.simaUsdM / Q1.usdM * 100)}%. ${C.profile.people} Two clients each paid more than 10% of FY26 revenue (together ₹${n0(FY26.twoClientsCr)} cr, ${FY26.twoClientsPct}%); KPIT does not name them, but press reports put BMW at ~12% (JPMorgan, 1-Jul-2026) and Honda is the large Japanese engagement management discusses on its calls.`) },
    { pair: [
      { type: 'hbar', title: 'Practices, Q1FY27 (US$ m)', unit: 'US$ m', x: ['Feature Development & Integration', 'Cloud-Based Connected Services', 'Architecture & Middleware Consulting'], series: [{ name: 'Q1FY27', values: [Q1.fdiUsdM, Q1.ccsUsdM, Q1.amcUsdM], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 investor update' },
      { type: 'hbar', title: 'Regions, Q1FY27 (US$ m)', unit: 'US$ m', x: ['Europe', 'US', 'Japan, Korea, China', 'SE Asia, India, Middle East, Africa'], series: [{ name: 'Q1FY27', values: [Q1.europeUsdM, Q1.usUsdM, Q1.jkcUsdM, Q1.simaUsdM], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 investor update' },
    ] },
    { exhibit: { type: 'table', title: 'KPIT in numbers', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Revenue (₹ cr)', n0(FY25.revenueCr), n0(FY26.revenueCr), n0(Q1.revenueCr)], ['Revenue (US$ m)', n0(FY25.usdM), n1(FY26.usdM), n1(Q1.usdM)],
      ['Constant-currency growth', `+${FY25.ccGrowthPct}%`, `~+${FY26.ccGrowthPct}%`, `${pc1(Q1.ccYoYPct)} YoY, ${pc1(Q1.ccQoQPct)} QoQ`],
      ['EBITDA margin (company)', `${FY25.ebitdaCoPct}%`, `${FY26.ebitdaCoPct}%`, `${Q1.ebitdaCoPct}%`], ['Net profit (₹ cr)', n0(FY25.patCr), n0(FY26.patCr), n1(Q1.patAttribCr)],
      ['Employees', '12,873', n0(FY26.headcount), n0(Q1.headcount)], ['Deals signed (TCV, US$ m)', '925', n0(FY26.tcvUsdM), n0(Q1.tcvUsdM)],
    ], source: 'Company results and investor updates; AR FY26; MOSL (TCV history)' } },
  ],
};

const history = {
  id: 'history', nav: 'Why the stock fell', kicker: 'The fall', title: `Why the stock fell ${n0(Math.abs(fall))}% in nine months: a growth stall, the AI sell-off, then Europe and Japan cut programmes; two-thirds of the fall is the multiple`,
  blocks: [
    { p: `KPIT closed 2025 at ₹${n0(P0)} (26-Dec-2025) and 30-Sep-2026 at ₹${n0(price)}: ${pc1(fall)}, and ~${n0((1 - price / PEAK.px) * 100)}% below its Jul-2024 high of ₹${n0(PEAK.px)}. There was no single event; there were five, in order. **(1) Growth had already stalled.** FY25 grew 18.7% in constant currency; FY26 grew ~3%, with organic revenue roughly flat once Caresoft (₹237 cr) is taken out, and management stopped giving guidance in Apr-2025. **(2) Q3FY26 (29-Jan-2026) missed:** +1.5% QoQ CC against ~2.8% expected, PAT −28.6% YoY with the Labour Codes charge, and a large Japanese programme (Honda) shrinking. **(3) The AI sell-off (Feb-2026):** after Anthropic launched new Claude tools, Indian IT fell hard (Nifty IT −6% on 4-Feb, its worst day since Mar-2020); KPIT lost 22% in February and hit ₹625 on 17-Mar. **(4) Programme cuts (Apr-Jun 2026):** Honda cancelled all new EV platform programmes in April; on 7-May KPIT said its two largest SDV programmes would end in FY27; on 17-Jun BMW (~12% of KPIT's revenue, per JPMorgan) cut its 2026 margin outlook. **(5) The profit warning (1-Jul-2026):** Q1 revenue would fall on "sudden actions by some European OEMs" and margins would fall more; the stock fell 17% intraday and three brokers downgraded. Q1 (29-Jul) brought brief relief (+10% intraday), then eight straight weeks of decline to ₹${n0(price)} with no new company news, as the Sensex itself fell (−3.5% in three weeks to 29-Sep, −10% in a year).` },
    { exhibit: { type: 'line', title: `Share price: ₹${n0(PEAK.px)} (Jul-2024 high) → ₹${n0(P0)} (Dec-2025) → ₹${n0(price)} (30-Sep-2026)`, unit: '₹ per share, weekly close', x: PX.filter(([d]) => d >= '2024-01-01').map(x => x[0]), series: [{ name: 'KPIT', values: PX.filter(([d]) => d >= '2024-01-01').map(x => x[1]), fmt: 'num', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in weekly prices; NSE close 30-Sep-2026' } },
    { exhibit: { type: 'table', title: 'The fall, dated and sourced', head: ['Date', 'Price (₹)', 'What happened', 'Source'], wide: [2], rows: ev.map(e => [X.shortDate(e.date), n0(e.px), e.event, e.src]).map(r => r.map(rup)), source: 'Company filings and calls; Business Today, Business Standard, Euronews, MarketsMojo; Screener.in prices. Prices are weekly closes or the reported intraday level on the day.' } },
    { exhibit: { type: 'table', title: 'Earnings or multiple? Decomposing the fall from 26-Dec-2025 to 30-Sep-2026', head: ['', '26-Dec-2025', '30-Sep-2026', 'Change'], rows: [
      ['Share price (₹)', n0(P0), n1(price), pc1(fall)],
      ['Trailing four-quarter EPS (₹, reported)', `${n1(E0)} (Q3FY25-Q2FY26)`, `${n1(E1)} (Q2FY26-Q1FY27)`, pc1((E1 / E0 - 1) * 100)],
      ['Trailing P/E (x)', n1(PE0), n1(PE1), pc1((PE1 / PE0 - 1) * 100)],
      { hl: true, cells: ['**Share of the fall (log terms)**', '', '', `**multiple ${n0(shareMult)}%, earnings ${n0(100 - shareMult)}%**`] },
    ], source: 'Screener.in quarterly EPS and weekly prices; GAM Research' } },
    { callout: `**Our read:** about ${n0(shareMult)}% of the fall is the market paying less for each rupee of earnings; only ~${n0(100 - shareMult)}% is lower earnings so far. The market has moved KPIT from a growth stock (40-65x forward in FY24-26) to an ordinary ER&D firm (~20x). Whether that is right depends on whether the programme cuts are a cycle or a structural shift in how OEMs buy software. Management says cycle ("short-term phenomenon", 1-Jul); its own comment that European pressure is "structural" (29-Jul, per MOSL) says otherwise. We think it is both: the cuts are cyclical, the price pressure is not.` },
  ],
};

const peerRow = s => { const p = P[s], g = PG[s]; return [shortName(s), n0(p.mcapCr), n0(g.salesFy26), pc1(g.fy26), pc1(g.q1yoy), `${g.opm}%`, n1(p.pe), n1(p.evEbitda), `${p.roe}%`]; };
const industry = {
  id: 'industry', nav: 'Industry & ER&D peers', kicker: 'Industry', title: 'Industry: car R&D budgets are being cut in Europe and Japan while software content keeps rising; KPIT is the most auto-exposed of the listed ER&D firms',
  blocks: [
    { p: 'Outsourced engineering for carmakers grew fast in FY22-FY25 as every OEM raced to build electric and software-defined vehicles. That race has slowed. European OEMs face Chinese rivals that build cheaper cars faster, US tariffs, and higher input costs from the war in West Asia; BMW cut its 2026 automotive margin outlook to 1-3% (17-Jun-2026). Japanese OEMs lost share in the US and China; Honda cancelled its new EV platform programmes in Apr-2026. OEMs are cancelling or delaying new vehicle architectures (the big SDV programmes KPIT built its growth on) and asking suppliers for 30-40% lower costs. At the same time software content per vehicle keeps rising, trucks and off-highway machines are electrifying, and Chinese and Korean OEMs are new buyers. For KPIT the mix of these forces turned FY27 into a year without growth.' },
    { exhibit: { type: 'table', title: `Listed ER&D peers at the ${X.ASOF_TXT} close`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'FY26 growth', 'Q1FY27 YoY', 'Q1FY27 OPM', 'P/E (trailing)', 'EV/EBITDA', 'ROE'], rows: ERD.map(s => (s === 'KPITTECH' ? { hl: true, cells: peerRow(s).map(c => `**${c}**`) } : peerRow(s))), source: 'asof-peers (Screener.in, NSE close 30-Sep-2026); Screener.in quarterly and annual results (OPM on Screener basis). Revenue growth in rupees.' } },
    { callout: `**Where KPIT stands:** it grew fastest of the five in FY22-25 and had the highest multiple; in FY26-27 it is the one most hit by European and Japanese passenger-car cuts (~97% auto, 78% passenger cars). LTTS and Tata Elxsi are more diversified; Tata Technologies depends on Tata Motors/JLR. At ${n1(P.KPITTECH.pe)}x trailing earnings KPIT is now the cheapest of the five on P/E.` },
  ],
};

module.exports = { business, history, industry, ...require('./KPITTECH.part2b') };
