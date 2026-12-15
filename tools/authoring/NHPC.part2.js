// NHPC report, part 2: what the company is (plants, how it sells, the group), history, and the industry with the listed
// power peers. How it earns and growth are in part2b; operations and the group in part2c.
const X = require('./NHPC.ctx');
const { n0, n1, n2, rup, CAP, GEN, INC, L26, P, pbNow, shortName, price, mcap, SET, A, b, PROF } = X;
const hyd = CAP.installedMw, nhdcMw = hyd.hydro - hyd.standaloneHydro, genY = ['FY17', 'FY18', 'FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const peerRows = ['NHPC', ...SET].map(s => { const p = P[s], pb = pbNow[s], me = s === 'NHPC';
  return [me ? '**NHPC**' : shortName(s), n0(me ? mcap : p.mcapCr), n0(p.revenue), me ? `${n1(A.ebitdaMargin[b])}%*` : `${n1(p.ebitdaMargin)}%`, `${n1(p.roe)}%`, n1(p.pe), n1(p.evEbitda), n2(pb.cur)]; });

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: `What NHPC is: India's largest hydro generator, ${n0(hyd.total)} MW in ${hyd.stations} stations, selling almost all of it on cost-plus tariffs set by CERC`,
  blocks: [
    { p: `NHPC is a Navratna central public sector company under the Ministry of Power, set up in 1975 and listed in 2009. At Jun-2026 the group ran ${n0(hyd.total)} MW: ${n0(hyd.standaloneHydro)} MW of hydro in NHPC itself (Himachal Pradesh, Jammu & Kashmir, Sikkim, Uttarakhand, the North East and elsewhere), ${n0(nhdcMw)} MW of hydro in NHDC, its 51%-owned joint venture with the Madhya Pradesh government, and ${n0(hyd.re)} MW of solar and wind. That is ~${n1(CAP.indiaHydroSharePct)}% of India's hydro capacity. In FY26 it generated ${n0(GEN.FY26)} MU (${n0(GEN.hydroFY26)} MU hydro) and booked ₹${n0(L26.revenue)} cr of revenue. It sells to state distribution companies under long-term agreements; it also trades power and acts as a government agency for renewable tenders, earning only a margin.` },
    { p: `**How a hydro plant is paid.** CERC fixes an annual fixed charge for each plant: return on equity (15.5% after tax for run-of-river plants, 16.5% for storage and pumped-storage plants, grossed up for tax), interest on the debt (70% of cost), depreciation, operating costs and working capital. Half is paid as a capacity charge if the plant is available for at least the normative share of the time (PAF); half as an energy charge on its "design energy", the output expected in a normal year. Above that NHPC earns incentives: on secondary energy (generation above design energy) and on availability above the norm. In FY26 incentives were ₹${n0(INC.FY26.total)} cr (₹${n0(INC.FY25.total)} cr in FY25), equal to about a quarter of reported profit. So NHPC's profit depends on two things it only partly controls: how fast its plants are built and approved, and how much it rains.` },
    { pair: [
      { type: 'hbar', title: `Installed capacity, Jun-2026: ${n0(hyd.total)} MW, ${Math.round(hyd.hydro / hyd.total * 100)}% hydro`, unit: 'MW', x: ['NHPC hydro (standalone)', 'NHDC hydro (51%)', 'Solar and wind'], series: [{ name: 'MW', values: [hyd.standaloneHydro, nhdcMw, hyd.re], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation' },
      { type: 'column', title: `Generation: ${n0(Math.min(...genY.map(y => GEN[y])))}-${n0(Math.max(...genY.map(y => GEN[y])))} MU a year; the rain sets the level`, unit: 'MU (consolidated, excl. infirm power)', x: genY, series: [{ name: 'Generation', values: genY.map(y => GEN[y]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { exhibit: { type: 'table', title: 'The businesses and what they earn', head: ['Business', 'How it earns', 'Size', 'What to watch'], wide: [1, 3], rows: [
      ['Hydro power, NHPC standalone', 'CERC cost-plus tariff; incentives above design energy and normative availability', `${n0(hyd.standaloneHydro)} MW; average tariff ₹3.98/kWh (FY26)`, 'Rainfall, floods and silt; CERC orders on new plants'],
      ['Hydro power, NHDC (51.08%)', 'Same CERC tariff; Indira Sagar and Omkareshwar on the Narmada', `${n0(nhdcMw)} MW; FY26 profit ₹914 cr, 48.92% to the Madhya Pradesh government`, 'Generation; dividends to the minority owner'],
      ['Solar and wind', 'Long-term PPAs at bid or CPSU-scheme tariffs', `${n0(hyd.re)} MW; 1,190 MW under construction`, 'Low returns vs hydro; commissioning of the CPSU-scheme plants'],
      ['Trading and renewable implementing agency', 'Margin on power bought and sold', 'Small', 'Revenue without much profit'],
      ['Projects under construction', 'Earn nothing until commissioned; interest capitalised', `${n0(CAP.underConstructionMw.total)} MW, ₹${n0(CAP.underConstructionMw.costCr)} cr anticipated cost of hydro`, 'Delays and cost overruns, CERC acceptance of the final cost'],
    ].map(r => r.map(rup)), source: 'Q1FY27 presentation; AR FY26; Q4FY26 call; GAM Research' } },
    { callout: '**Why this matters for the valuation:** a CERC hydro plant is close to a bond once it runs: the regulator guarantees a return on the equity put in, whatever the electricity price. The market therefore values NHPC on book. What moves the stock is how fast book turns into earning book (commissioning and tariff orders), and the rain.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: fifty years of building dams; the big projects of the 2000s took 15-23 years to finish',
  blocks: [
    { exhibit: { type: 'table', title: 'Key dates', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['1975', 'Incorporated as National Hydroelectric Power Corporation', 'The government\'s hydro builder'],
      ['2002-2003', 'Parbati-II (800 MW) and Subansiri Lower (2,000 MW) approved; Subansiri due in 2010', 'The two projects that define FY26-FY28'],
      ['Sep-2009', 'Listed (IPO)', `GoI held ${PROF.goiStakePct.Mar26}% until Mar-2026`],
      ['Dec-2011 to Oct-2019', 'Subansiri works stopped by downstream protests and litigation', 'Cost rose from ₹6,285 cr (2002 prices) to ₹30,072 cr'],
      ['Oct-2019', 'Bought Lanco\'s stalled Teesta-VI (500 MW) through insolvency', 'Now 72% built; due FY30'],
      ['Jul-2023 to Jul-2024', 'PSU and power stocks re-rate; NHPC from ₹46 to a ₹113 weekly close', 'Forward P/B from ~1x to ~2.7x'],
      ['Oct-2023', 'Glacial lake outburst flood shuts Teesta-V (510 MW)', 'Out for 33 months; back in Jul-2026'],
      ['Jan-2024', 'Government sells 3.5% at ₹66', 'First of two offers for sale'],
      ['Aug-2024', 'Navratna status', 'More freedom to invest'],
      ['Apr-2025', 'Parbati-II commissioned, ~23 years after approval', 'Earned 80% of its claimed tariff in FY26 and lost ₹150 cr after a cloudburst cut generation'],
      ['Dec-2025 to May-2026', 'First four Subansiri units (4 x 250 MW) commissioned', '1,850 MW added in FY26, the most ever'],
      ['Jun-2026', 'Government sells 6.01% at a ₹71 floor', `GoI ${PROF.goiStakePct.Jun26}%`],
      ['30-Sep-2026', `Close ₹${n2(price)}`, `${Math.round((1 - price / 113.02) * 100)}% below the Jul-2024 high`],
    ].map(r => r.map(rup)), source: 'Company filings and annual reports; Q4FY26 call; press reports of the offers for sale; Screener.in prices' } },
    { callout: '**What the history says:** NHPC\'s problem has never been the tariff; it has been getting plants built. Each of its large projects has run years late and several times over budget, and every delay pushed the earnings out while the capital went in. Investors should treat company schedules as best cases.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & peers', kicker: 'Industry', title: 'Industry: hydro is back in favour as the grid\'s balancing power, but it is slow and costly to build',
  blocks: [
    { p: 'India is adding solar and wind fast, and both stop when the sun sets or the wind drops. Hydro and pumped storage can be switched on in minutes, which makes them valuable for balancing the grid in the evening peak. Since 2019 the government has treated large hydro as renewable, set hydro purchase obligations for distribution companies, and paid for flood-control and access roads out of the budget (Dibang carries a ₹6,716 cr grant) to keep tariffs down; CERC allows a higher 16.5% return for storage and pumped-storage plants. The catch is that most of the remaining potential is in the Himalaya and the North East, where projects face geology, floods, local protests and border sensitivities. NHPC, NTPC (through NEEPCO and THDC) and SJVN are the government\'s hydro builders; private players focus on pumped storage.' },
    { exhibit: { type: 'table', title: 'Listed power peers, the sector-factor set (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'ROE', 'P/E (x)', 'EV/EBITDA (x)', 'P/B (x, exact book)'], rows: peerRows,
      source: `Screener.in and NSE closes (asof-peers, ${X.ASOF_TXT}); P/B on the latest published book. * NHPC: margin on the company's FY26 lines (Screener ${n1(P.NHPC.ebitdaMargin)}%, which grosses up ~₹1,140 cr in both expenses and other income). NHPC's ROE and P/E are on reported FY26 profit, which includes ~₹900 cr of deferred-tax credit.` } },
    { callout: `**Where NHPC sits:** at ${n2(pbNow.NHPC.cur)}x trailing book it costs more than NTPC (${n2(pbNow.NTPC.cur)}x) and SJVN (${n2(pbNow.SJVN.cur)}x), and less than Power Grid (${n2(pbNow.POWERGRID.cur)}x), although its return on equity (~${n1(P.NHPC.roe)}% reported, ~6% before one-offs) is the lowest of the three large PSUs. The market is paying for the hydro growth to come and for the "green" label, not for current returns.` },
  ],
};

module.exports = { business, history, industry, ...require('./NHPC.part2b'), ...require('./NHPC.part2c') };
