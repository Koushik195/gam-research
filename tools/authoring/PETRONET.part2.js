// Petronet LNG report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./PETRONET.ctx');
const { C, D, n0, n1, F } = X;
const VA = C.volumes, B = C.business;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Petronet does: it turns imported LNG back into gas and charges a toll for it',
  blocks: [
    { p: B.summary },
    { exhibit: { type: 'table', title: 'Two ways Petronet earns the same toll', head: ['', '"Sales" (long-term, back-to-back)', '"Regas" or tolling (third-party)'], wide: [1, 2], rows: [
      ['Who buys the LNG', 'Petronet, from QatarEnergy (7.5 mmtpa contract to 2028, renewed to 2048 on a delivered basis)', 'The customer (GAIL, IOC, BPCL, GSPC, Torrent, Deepak, Exxon contract holders), from anyone'],
      ['What Petronet books as revenue', 'The full gas price (₹40,289 cr in FY26 for 428 TBTU)', 'Only the regas tariff (₹3,057 cr in FY26 for 473 TBTU)'],
      ['What Petronet earns', 'The regas tariff built into the price, plus small marketing margins', 'The regas tariff'],
      ['Who carries the price risk', 'The buyers (GAIL, IOC, BPCL take the gas back-to-back under take-or-pay)', 'The customer'],
      ['Q1FY27', '31 TBTU (118 TBTU a year earlier): Qatar on force majeure', '176 TBTU (102 TBTU a year earlier)'],
    ], source: 'AR FY26 revenue note; Q1FY27 call; PL 13-Aug-2026' } },
    { pair: [
      { type: 'column', title: 'Dahej carries the company; Kochi is a quarter used', unit: 'LNG processed (TBTU)', x: VA.years, series: [{ name: 'Dahej', values: VA.dahejTbtu.map(Math.round), fmt: 'num' }, { name: 'Kochi', values: VA.kochiTbtu.map(Math.round), fmt: 'num' }], labels: 'none', stacked: true, source: 'Annual reports FY23, FY25, FY26' },
      { type: 'line', title: 'Utilisation: Dahej 92-97% in FY24-26; Kochi 26% at best', unit: 'Capacity utilisation (%)', x: VA.years, series: [{ name: 'Dahej (17.5 mmtpa)', values: VA.dahejUtilPct, fmt: 'pct0' }, { name: 'Kochi (5 mmtpa)', values: VA.kochiUtilPct, fmt: 'pct0' }], labels: 'all', min: 0, max: 110, source: 'Annual reports. Dahej was 15 mmtpa in FY19 and 17.1-17.5 from FY20; 22.5 mmtpa from 31-Mar-2026.' },
    ] },
    { callout: '**So what:** revenue tells you about LNG prices, not about Petronet. The numbers that matter are TBTU handled, the tariff per mmBtu and the use-or-pay money collected when customers do not show up. In Q1FY27 revenue halved while EBITDA rose 32%, because the Qatari gas Petronet normally resells stopped and its customers paid only the toll on their own cargoes.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: built by the four state oil companies, expanded four times, untouched by M&A',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Source'], wide: [1], rows: C.history, source: 'Company filings and broker notes as listed' } },
    { p: 'Petronet has never bought or sold a business; its history is one of building capacity at Dahej (15 to 17.5 to 22.5 mmtpa) and waiting for the Kochi pipelines. The FY18 bonus doubled the share count to 150 crore. Ship charters for the Qatar trade came on the balance sheet as leases in FY20 (Ind AS 116), which moved charter hire out of operating costs and into depreciation (₹411 cr in FY19, ₹776 cr in FY20) and interest (₹99 cr to ₹403 cr): one reason EBITDA jumped 21% in FY20.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: India needs the LNG, but has more terminals than it uses',
  blocks: [
    { p: D.industry.role },
    { p: D.industry.crisis },
    { p: D.industry.tariff },
    { callout: '**What it means for Petronet:** demand for imported gas is not the problem; India\'s gas use is policy-backed (city gas, fertiliser, refineries) and customers replaced two-thirds of the lost Qatari volume within a quarter. The problem is bargaining power. Terminal capacity is in surplus, the customers own half of Petronet, and the Dahej contracts are re-negotiated for the renewed Qatar volume from 2028.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the sector tailwind reach Petronet?', title: 'Tailwind test: gas demand growth reaches Dahej only up to its capacity, and Kochi not at all yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind vs what reaches the P&L', head: ['Tailwind', 'Reaches Petronet?', 'Evidence'], wide: [2], rows: [
      ['Rising LNG imports (city gas, power, refineries)', 'Partly', `Volumes ${n0(VA.totalTbtu[0])} TBTU (FY20) to ${n0(VA.totalTbtu[6])} TBTU (FY26): no growth, because Dahej was full and Kochi lacks pipelines. The 5 mmtpa Dahej expansion (Mar-2026) creates room for ~+28% at Dahej; we assume Dahej reaches ~80% of the bigger capacity in FY28E`],
      ['Tariff escalation', 'Yes, until 2028', 'Dahej ~₹69 and Kochi ~₹98/mmBtu, +5% a year; flat or lower on the renewed Qatar volume is the street debate (MOSL assumes -5% in FY28)'],
      ['High spot LNG prices', 'Mixed', 'Trading and inventory gains (₹494 cr in Q1FY27), but high spot prices also cut volumes (Dahej 66% of 22.5 mmtpa in Q1FY27)'],
      ['Energy security (storage)', 'Capex, not profit yet', 'Gopalpur (two tanks), one more tank at Kochi (~₹1,200 cr) and possible Dahej tanks after the crisis; returns depend on new tariffs'],
      ['Petrochemical demand', 'From FY30 at best', 'India\'s polypropylene deficit of 4-5 mmtpa by 2030 (HSIE); Petronet\'s 0.5 mmtpa plant starts mid-FY29'],
    ], source: 'Annual reports; Q4FY26 and Q1FY27 calls; HSIE 28-Sep-2026; MOSL 28-Sep-2026' } },
    { callout: `**Verdict:** the gas tailwind is real but Petronet's share of it is capped by its own capacity and by what its customers will pay. Our FY29E volume of ${n0(F.years.length && X.bld[2].v)} TBTU is ~${Math.round((X.bld[2].v / VA.totalTbtu[6] - 1) * 100)}% above FY26 over three years; EBITDA grows a little faster thanks to tariffs, but depreciation, interest and lost treasury income eat it.` },
  ],
};

module.exports = { business, history, industry, tailwind };
