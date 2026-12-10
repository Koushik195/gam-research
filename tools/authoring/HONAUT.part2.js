// Honeywell Automation India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./HONAUT.ctx');
const { C, D, A, n0, n1, b } = X;
const F26 = C.fy26, sh = v => Math.round(v / F26.revenue * 100);
const HSRC = C.src;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `Honeywell's system integrator in India: domestic projects, products and services ${sh(F26.domestic)}%, exports to Honeywell ${sh(F26.exports)}%`,
  blocks: [
    { p: `HAIL reports one segment, Automation & Control Systems, run as five businesses (AR FY26 MD&A): **Process Solutions** (distributed control, safety and tank-gauging systems for refineries, chemicals, metals, power, pharma, with lifecycle services); **Building Solutions** (integrated building systems for airports, metros, hospitals, data centres, plus airfield ground lighting and visual docking); **Building Management Systems** (controllers, field devices and software sold through channels); **Sensing Solutions** (sensors and switches for transport, medical and defence); and **Exports** (engineering services, contract manufacturing and global projects for Honeywell affiliates). It makes products at Fulgaon, Pune and has ${n0(C.profile.employees)} employees. It has no subsidiaries, JVs or associates.` },
    { exhibit: { type: 'table', title: 'Revenue mix, FY26 (₹ crore)', head: ['Cut', 'FY26', 'Share', 'FY25', 'Growth'], rows: [
      ['India', n0(F26.domestic), sh(F26.domestic) + '%', n0(F26.domFY25), `+${n1((F26.domestic / F26.domFY25 - 1) * 100)}%`],
      ['Exports (mainly Honeywell affiliates)', n0(F26.exports), sh(F26.exports) + '%', n0(F26.expFY25), `+${n1((F26.exports / F26.expFY25 - 1) * 100)}%`],
      ['Manufactured products and jobs', n0(F26.manufactured), sh(F26.manufactured) + '%', '2,360', '+13.6%'],
      ['Traded products', n0(F26.traded), sh(F26.traded) + '%', '608', '+6.1%'],
      ['Services', n0(F26.services), sh(F26.services) + '%', '1,214', '+11.4%'],
      ['Recognised over time (projects, services)', n0(F26.overTime), sh(F26.overTime) + '%', '3,288', '+14.9%'],
      ['Sales to Honeywell group companies', n0(C.relatedParty.salesToGroup), sh(C.relatedParty.salesToGroup) + '%', n0(C.relatedParty.salesToGroupFY25), `+${n1((C.relatedParty.salesToGroup / C.relatedParty.salesToGroupFY25 - 1) * 100)}%`],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(F26.revenue)}**`, '100%', n0(F26.revFY25), `+${F26.revenueGrowth}%`] },
    ], source: 'AR FY26 notes 21, 21.1, 28 and 29 (cuts overlap; each is a different split of the same revenue)' } },
    { callout: `**So what:** about 80% of revenue is recognised over time, i.e. projects and services billed as work progresses. That is why margins swing with project execution and why the order book (₹${n0(F26.orderBook)} cr, ~0.75x revenue) matters more than product prices.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From Tata Honeywell to a 75% Honeywell subsidiary; the parent is now a pure automation company',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, t, `${HSRC[s]?.what || s}`]), source: 'Company filings and press releases as cited' } },
    { p: `**Impact on the numbers.** No share issues, splits or buybacks in our data: 88.4 lakh shares of ₹10, Honeywell at 75% (the most a promoter may hold under the minimum public shareholding rule). From FY25 revenue excludes reimbursements of travel and living costs (profit-neutral), so FY25-26 revenue is not exactly comparable with FY24 and earlier (AR FY26). The only exceptional item in five years is FY26's ₹12.3 cr labour-code charge (~2% of profit), so reported EPS is a fair guide to earnings power.` },
    { exhibit: { type: 'table', title: 'The parent\'s separation and what it means for HAIL', head: ['Date', 'Event', 'Effect on HAIL'], wide: [1, 2], rows: [
      ...D.parent.events.map(([d, e]) => [d, e, '']).slice(0, 2).map((r, i) => [r[0], r[1], i === 0 ? 'None: HAIL had no advanced-materials business (AR FY26)' : 'Parent now focused on industrial and building automation, HAIL\'s whole business; HAIL calls itself "a valued system integrator" of the parent (Chairman\'s letter)']),
      ['Jul-2026', 'AGM approves FY27 related-party limits with Honeywell International (₹950 cr) and Honeywell Measurex Ireland (₹770 cr)', 'Business as usual; sales limit to Honeywell International (₹650 cr) above FY26 actual (₹408 cr)'],
    ], source: 'Honeywell press releases (30-Oct-2025, 29-Jun-2026); AR FY26 and AGM notice' } },
    { callout: '**Why it matters for valuation:** a pure-play Honeywell automation parent could route more engineering and manufacturing to India (bull case) or rationalise sites globally (bear case). There is no sign of a change in the 75% stake or the related-party terms by 30-Sep-2026.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Automation demand in India: capex, energy transition and buildings, with plenty of global competitors',
  blocks: [
    { p: D.industry.automation },
    { p: D.industry.drivers },
    { p: `${D.industry.risks} ${D.industry.exports}` },
    { callout: '**Our read:** the domestic opportunity is real and broad (process plants, buildings, infrastructure, new energy, semiconductors), but HAIL competes with ABB, Siemens, Schneider, Emerson and Yokogawa for every large project, and the last three years show that winning orders and earning margins on them are different things.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach HAIL?', title: 'Partly: orders are growing, but revenue and profit have lagged them',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches HAIL', 'Verdict'], wide: [1], rows: [
      ['Industrial and energy capex (oil and gas, chemicals, metals)', 'External order book +14.1% to ₹3,514 cr in FY26; unexecuted performance obligations +32% to ₹1,621 cr (AR FY26)', '**Yes, in orders**'],
      ['Infrastructure and buildings (airports, metros, data centres)', 'Airport lighting (Noida) and gigafactory orders cited by JM (Nov-2025); Building Solutions targets data centres and semiconductors (AR FY26)', '**Yes**'],
      ['Conversion into revenue', 'Domestic revenue +15.4% in FY26 but Q1FY27 total revenue +1.8%; domestic CAGR ~10% FY22-25 (JM)', '**Partial**'],
      ['Conversion into profit', 'EPS flat FY24-26; ₹100 cr+ a year of loss-contract provisions', '**Not yet**'],
      ['Honeywell global outsourcing to India', 'Exports +5.1% in FY26 after −9.8% in FY25 (restated basis); depends on Honeywell\'s site decisions', '**Weak**'],
    ], source: 'AR FY26; JM Financial (17-Nov-2025); Screener.in' } },
  ],
};

module.exports = { business, history, industry, tailwind };
