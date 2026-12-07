// Bharat Electronics report, part 2: business, history, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./BEL.ctx');
const { C, D, A, ROOT, n0, n1, pc, rup, SA, b, BL, lineShare } = X;
const P = C.profile, MIX = P.revenueMixFy26, OB = C.orderBook.history;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['BEL', 'HAL', 'BDL', 'MAZDOCK', 'GRSE', 'SOLARINDS', 'MIDHANI', 'DATAPATTNS'];

const business = {
  id: 'business', nav: 'What BEL does', kicker: 'The business', title: 'The electronics inside India\'s missiles, radars, ships and tanks',
  blocks: [
    { p: `Bharat Electronics, set up in ${P.founded} and 51% owned by the government through the Ministry of Defence, designs and builds defence electronics: surveillance and fire-control **radars**, the electronics and ground systems of **missile and air-defence** systems (Akash, LRSAM for the Navy, QRSAM next), **electronic warfare** and avionics (EW suites for helicopters, LRUs for the Tejas fighter), **communication** and network-centric systems (software-defined radios, satellite links, data links), naval **sonars** and combat-management systems, **tank** electronics and fire control, **electro-optics** and night vision, and **electronic fuzes** for artillery shells. It is usually the system integrator: it takes a design (often from DRDO, the state defence research agency), makes or buys the modules, integrates and tests them, and supports them in service. Outside defence it makes India's electronic voting machines and VVPATs, homeland-security and smart-city systems, rail and metro signalling, air-traffic and airport systems, space electronics and medical equipment.` },
    { exhibit: { type: 'table', title: 'Where the revenue comes from, FY26 (standalone turnover)', head: ['Customer group', '₹ crore', 'Share', 'What it is'], wide: [3], rows: [
      ['**Defence (India)**', `**${n0(MIX.defence)}**`, `**${n1(MIX.pct.defence)}%**`, 'Army, Navy, Air Force (roughly a third each by order book), DRDO, other PSUs (HAL, BDL, shipyards)'],
      ['Non-defence (India)', n0(MIX.nonDefence), `${n1(MIX.pct.nonDefence)}%`, 'EVMs/VVPATs, homeland security, smart cities, rail and metro, civil aviation, space, medical'],
      ['Exports', n0(MIX.exports), `${n1(MIX.pct.exports)}%`, `US$${n0(C.fy26.exportSalesUsdMn)} mn (+34%): radars, radios, TR modules, EW, build-to-print modules for global OEMs`],
      ['Others', n0(MIX.others), `${n1(MIX.pct.others)}%`, 'Services and other'],
      { hl: true, cells: ['**Total turnover**', `**${n0(MIX.total)}**`, '**100%**', `Consolidated revenue from operations: ₹${n0(A.sales[b])} cr (adds other operating revenue and subsidiaries)`] },
    ], source: 'AR FY26 (MD&A: defence 88.13%, non-defence 6.20%, exports 4.99%, others 0.68%)' } },
    { pair: [
      { type: 'hbar', title: 'Defence is 88% of turnover; exports only 5%', unit: 'FY26 turnover by customer group (₹ crore)', x: ['Defence', 'Non-defence', 'Exports', 'Others'], series: [{ name: 'Turnover', values: [MIX.defence, MIX.nonDefence, MIX.exports, MIX.others], fmt: 'num' }], labels: 'all', highlight: 'Defence', source: 'AR FY26' },
      { type: 'column', title: 'Order book: ₹72,000-76,000 cr for three years, ~2.6x revenue', unit: "Order book (₹ '000 crore)", x: OB.map(o => o[0].replace('1-', '')), series: [{ name: 'Order book', values: OB.map(o => Math.round(o[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26 five-year chart; Q1FY27 call (1-Jul-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Units', rup(P.units)],
      ['People', `${n0(P.employees)} employees at Mar-2026 (8,844 a year earlier), of whom 5,793 engineers and scientists`],
      ['R&D', `₹${n0(C.fy26.rAndD)} cr in FY26 (${C.fy26.rAndDPctTurnover}% of turnover); ~₹2,200 cr planned for FY27; 78-80% of turnover from indigenous products and technologies (CMD)`],
      ['Subsidiaries and associates', C.jvs.map(j => `${j.name} ${j.stake}%`).join('; ')],
      ['Largest programmes in the book (1-Jul-2026)', rup(C.orderBook.top)],
    ], source: 'AR FY26; Q1FY27 call (27-Jul-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a valve and radio factory (1954) to India\'s defence-electronics integrator',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1954', 'Set up in Bengaluru by the Government of India to make defence electronics', 'Nine units today; the government still owns 51.14%'],
      ['FY20-23', 'Indigenisation push and "positive indigenisation lists" for defence imports; BEL scales radars, EW and missile electronics', 'Material cost from 55-58% of revenue to 51-52%; EBITDA margin from ~22% to 29% by FY25'],
      ['FY23', 'Bonus issue: two new shares for every one held', 'Shares from 244 cr to 731 cr (face value ₹1); per-share history restated'],
      ['FY24', 'Order book peaks at ₹75,934 cr (1-Apr-2024); the stock re-rates from ~19x to ~35x forward earnings', 'The start of the "defence theme" valuation'],
      ['FY25-26', 'Revenue +17% and +16%; record export orders (US$346 mn in FY26); BEL IAI AeroSystems JV with Israel Aerospace Industries made operational', `EPS ₹${n1(A.eps[b - 1])} and ₹${n1(A.eps[b])}; order book ₹71,650 cr and ₹73,882 cr`],
      ['Nov-2025', 'New labour codes notified: gratuity ceiling raised', '₹102 cr one-time charge in FY26 employee cost'],
      ['FY27 (to Sep-2026)', 'QRSAM (~₹30,000 cr) at the CCS-approval stage; Netra Mk2 AEW&C integration lost to Adani; AMCA bid with L&T (RFP response due 27-Aug-2026)', 'Order inflow guidance of ₹55,000 cr+ depends on QRSAM'],
    ], source: 'AR FY26; Screener.in (equity capital); Q4FY26 and Q1FY27 calls' } },
    { callout: '**Corporate actions and per-share data:** one bonus issue (2:1, FY23) since FY15; no split, buyback or equity raise since. Screener restates per-share history for the bonus, so all EPS and P/E figures in this report are on today\'s 731 cr shares. The government\'s stake was 51.14% in every quarter from Jun-2025 to Jun-2026 and we found no BEL offer for sale reported in 2026 (that year\'s PSU OFS was BHEL). It could sell, but at 51.14% only ~1% can go before it loses majority control.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian defence electronics: a growing budget, more indigenous buying, and more competitors',
  blocks: [
    { p: rup(D.industry.budgetText || 'India\'s defence budget funds BEL\'s orders: the capital-acquisition budget (modernisation) buys new systems, and since 2020 a rising share must be spent on Indian suppliers. BEL\'s order inflow has been lumpy: ₹30,045 cr in FY26, with ₹55,000 cr+ guided for FY27 if QRSAM is signed.') },
    { p: 'Electronics are a growing share of every platform: management puts them at 25-30% of a submarine\'s value, and radars, EW, communication and fire-control content rises with each upgrade. The structural tension is competition. BEL was for decades the default electronics house; private groups (L&T, Tata Advanced Systems, Adani Defence, Data Patterns, Astra Microwave and many start-ups) now bid for subsystems and, increasingly, for whole-system integration. BEL lost the Netra Mk2 AEW&C integration to Adani in 2025-26 and pairs with L&T on the AMCA fighter bid. In counter-drone systems the CMD says the market is big enough for all: BEL focuses on large hard-kill (laser and microwave) systems.' },
    { exhibit: { type: 'table', title: 'Forces acting on BEL\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for BEL'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter: BEL +25%, mid-pack among defence names', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Bharat Electronics', source: 'Screener.in quarterly results' },
      { type: 'hbar', title: 'FY26 EBITDA margin: BEL at the top of the large PSUs', unit: 'EBITDA margin, FY26 (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'Bharat Electronics', source: 'Screener.in (FY26 annual)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: BEL captures the defence tailwind fully; exports and non-defence only partly',
  blocks: [
    { verdicts: [
      ['Defence capital spending and indigenisation', 'Yes', `FY26 orders ₹${n0(C.fy26.ordersWon)} cr; order book ₹${n0(C.orderBook.history.at(-1)[1])} cr (2.6x revenue); 78-80% of turnover indigenous.`, 'BEL is the largest single beneficiary of electronics indigenisation.'],
      ['Air-defence build-up', 'Yes, from FY28', 'QRSAM (~₹30,000 cr) awaiting CCS; Akash, LRSAM, MRSAM support in the book; Kusha later.', 'Drives the order book; revenue only ~2 years after signing.'],
      ['Naval shipbuilding', 'Partly', 'LRSAM, sonars, combat systems today; P-75I/NGC electronics possible in FY27; P-17B and NGD after FY28-29.', 'Long-dated.'],
      ['Exports', 'Partly', `US$${n0(C.fy26.exportSalesUsdMn)} mn in FY26 (~5% of turnover); export book US$${C.fy26.exportOrderBookUsdMn} mn.`, 'Growing fast from a small base; not yet a driver.'],
      ['Non-defence (rail, metro, aviation, space)', 'Not yet', `Non-defence orders ₹${n0(C.fy26.ordersNonDefence)} cr in FY26; ${n1(MIX.pct.nonDefence)}% of turnover.`, 'The 15-20% target is years away.'],
      ['Private-sector opening', 'Against BEL', 'Netra Mk2 lost to Adani; private firms enter missiles and counter-drone.', 'Share of new system-integration contracts will fall.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'AR FY26; BEL calls (May and Jul-2026); GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
