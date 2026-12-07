// HAL report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./HAL.ctx');
const { C, D, A, F, n0, n1, pc, rup, sd, A26, A25, b } = X;
const IND = D.industry;

const business = {
  id: 'business', nav: 'What HAL does', kicker: 'The business', title: 'What HAL does: builds, overhauls and supports almost every military aircraft India flies',
  blocks: [
    { p: `Hindustan Aeronautics is a state-owned company under the Ministry of Defence. It designs and builds fighters (Tejas, licence-built Su-30MKI), helicopters (ALH Dhruv, LCH Prachand, LUH), trainers (HTT-40) and transport aircraft (Dornier 228), and makes or overhauls their engines (AL-31FP for Su-30, RD-33 for MiG-29, Shakti for helicopters, F404 integration for Tejas). About ${A26.rohSharePct}% of FY26 revenue (₹${n0(A26.roh)} cr) came from repair, overhaul and spares for the forces' existing fleets; ${A26.mfgSharePct}% (₹${n0(A26.mfg)} cr) from new aircraft and engines; the rest from design and development contracts, exports (₹${n0(A26.exports)} cr) and other work. The customer is almost entirely the Indian armed forces and Coast Guard. HAL also makes parts for civil engines (Safran LEAP rotating parts), space hardware for ISRO and, under licence, will build the SSLV small rocket.` },
    { exhibit: { type: 'table', title: 'HAL at a glance (FY26)', head: ['', ''], rows: [
      ['Revenue from operations', `₹${n0(A26.revenue)} cr (+${n1((A26.revenue / A25.revenue - 1) * 100)}%)`],
      ['Mix', `Repair & overhaul and spares ${A26.rohSharePct}%, manufacturing ${A26.mfgSharePct}%, other ${A26.otherSharePct}%`],
      ['Order book (31-Mar-2026)', `₹${n0(A26.orderBook)} cr (${n1(A26.orderBook / A26.revenue)}x revenue)`],
      ['EBITDA margin (excl. other income) / net profit', `${n1(A.ebitdaMargin[b])}% / ₹${n0(A.pat[b])} cr`],
      ['Cash and deposits / debt', `₹${n0(A.cash[b])} cr / nil`],
      ['R&D spend', '₹2,794 cr (8.4% of revenue); 15% of profit set aside to an R&D reserve'],
      ['People and plants', '24,000+ employees; divisions in Bengaluru, Nashik, Koraput, Hyderabad, Kanpur, Lucknow, Korwa, Barrackpore, Tumakuru'],
      ['Owner', 'Government of India 71.64%; Maharatna status'],
    ], source: 'AR FY26; Q4FY26 call (15-May-2026); Screener.in' } },
    { callout: '**How HAL makes money.** The forces sign a contract, pay advances and milestone payments while HAL builds, and HAL books revenue only when an aircraft or engine is delivered. Then, for decades, HAL overhauls what it delivered at cost plus a negotiated margin. The model is low-risk on price and high-risk on timing: profits depend less on winning bids than on getting jets out of the hangar.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A government aircraft maker listed in 2018: three government sell-downs, one share split, and an order book that tripled',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: C.timeline.map(t => [t.when, rup(t.event), rup(t.impact)]), source: 'AR FY26 (ten-year highlights and notes); Ministry of Defence / PIB releases; press reports as dated' } },
    { callout: '**What history says about the stock:** HAL has been a government-controlled supplier for decades and a listed company for eight years. The government has sold 28% since 2018 (IPO, 2020 OFS, 2023 OFS), each time at a discount to the market price. The big change since listing is not ownership but the order book: from ~₹82,000 cr to ₹2.55 lakh crore in three years.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: IND.title || 'Industry',
  blocks: [
    { p: rup(IND.p1 || '') },
    { exhibit: { type: 'table', title: 'The defence spending backdrop', head: ['Item', 'Value', 'Source'], wide: [0], rows: (IND.rows || []).map(r => [rup(r[0]), rup(r[1]), r[2]]), source: 'Union Budget documents, Ministry of Defence / PIB releases (dates as shown)' } },
    { p: rup(IND.p2 || '') },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the defence tailwind reach HAL? Yes for orders, partly for revenue, less for future programmes',
  blocks: [
    { verdicts: (IND.tailwind || []).map(t => [t[0], t[1], rup(t[2]), rup(t[3])]), head: ['Tailwind', 'Reaches HAL?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'GAM Research from the sources in this report' },
    { callout: '**Verdict:** the policy tailwind (higher capital budgets, buy-Indian rules, indigenisation lists) has already been converted into orders: the order book tripled. It has not yet been converted into revenue, because HAL\'s delivery rate is limited by engines, certification and its own capacity. And the next wave (AMCA, private MRO, transport aircraft) is being steered partly to private companies. The tailwind is real, but the stock has priced more of it than the P&L has delivered.' },
  ],
};

module.exports = { business, history, industry, tailwind };
