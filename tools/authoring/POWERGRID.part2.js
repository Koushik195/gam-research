// POWERGRID report, part 2: what the company is (network, the two ways it earns, the businesses), history, and the industry
// with the listed power peers. Regulated model and growth are in part2b; operations and other businesses in part2c.
const X = require('./POWERGRID.ctx');
const { n0, n1, n2, rup, NET, OB, BIZ, C26, TB, P, pbNow, shortName, price, mcap, SET, A, b } = X;
const tot26 = C26.revenue, j = OB.Jun26;
const peerRows = ['POWERGRID', ...SET].map(s => { const p = P[s], pb = pbNow[s], me = s === 'POWERGRID';
  return [me ? '**Power Grid**' : shortName(s), n0(me ? mcap : p.mcapCr), n0(p.revenue), me ? `${n1(A.ebitdaMargin[b])}%*` : `${n1(p.ebitdaMargin)}%`, `${n1(p.roe)}%`, n1(p.pe), me ? `${n1(p.evEbitda)}*` : n1(p.evEbitda), n2(pb.cur)]; });

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: `What Power Grid is: the owner of India's inter-state grid, ${n0(NET.Jun26.ckm)} circuit km and ${NET.Jun26.substations} substations, earning a regulated return on almost all of it`,
  blocks: [
    { p: `Power Grid builds, owns and runs most of India's inter-state transmission system: at Jun-2026, ${n0(NET.Jun26.ckm)} circuit km of lines, ${NET.Jun26.substations} substations with ${n0(NET.Jun26.mva)} MVA of transformers, ${NET.Mar26.hvdc} HVDC links and ${n0(NET.Mar26.irMw)} MW of inter-regional capacity, about ${NET.Mar26.irSharePct}% of the country's. It does not buy or sell electricity. It is paid for keeping lines available, whoever uses them, through the national transmission pool that all inter-state users pay into. In FY26 ₹${n0(BIZ.transmission.FY26)} cr of the ₹${n0(tot26)} cr of revenue (${Math.round(BIZ.transmission.FY26 / tot26 * 100)}%) was transmission charges; consultancy and project work (now mostly smart meters) brought ₹${n0(BIZ.consultancy.FY26)} cr and the telecom business (fibre on its towers) ₹${n0(BIZ.telecom.FY26)} cr.` },
    { p: 'It earns in two ways. **Regulated tariff (RTM)**: projects awarded by the government are priced cost-plus by CERC: a 15.5% post-tax return on equity for assets commissioned before Apr-2024 (15% base for later ones, grossed up for tax), depreciation, interest on 70% debt, operating costs and working capital, all paid in full if the line is available at least ~98% of the time, with an incentive above that. **Tariff-based competitive bidding (TBCB)**: since 2011 most new inter-state lines are auctioned; the lowest bid for a 35-year tariff wins, and the return depends on what was bid and how well the line is built. The regulated book is old and large; the TBCB book is young and growing fast.' },
    { pair: [
      { type: 'hbar', title: `Revenue by business, FY26: transmission ${Math.round(BIZ.transmission.FY26 / tot26 * 100)}%`, unit: '₹ crore', x: ['Transmission charges', 'Consultancy and smart meters', 'Telecom'], series: [{ name: 'FY25', values: [BIZ.transmission.FY25, BIZ.consultancy.FY25, BIZ.telecom.FY25], fmt: 'num' }, { name: 'FY26', values: [BIZ.transmission.FY26, BIZ.consultancy.FY26, BIZ.telecom.FY26], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated note 35' },
      { type: 'hbar', title: `Work in hand, Jun-2026: ₹${(j.total / 1e5).toFixed(2)} lakh cr, ${Math.round(j.tbcb / j.total * 100)}% competitively bid`, unit: '₹ crore', x: ['TBCB (bid) projects', 'Regulated (RTM) projects', 'Other (consultancy, telecom, BESS)'], series: [{ name: 'Jun-2026', values: [j.tbcb, j.rtm, j.other], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (includes ₹50,419 cr of work in progress)' },
    ] },
    { exhibit: { type: 'table', title: 'The businesses and what they earn', head: ['Business', 'How it earns', 'FY26 revenue (₹ cr)', 'What to watch'], wide: [1, 3], rows: [
      ['Regulated transmission (RTM)', 'Cost-plus tariff from CERC: 15.5% post-tax RoE (15% for assets after Apr-2024), depreciation, interest, O&M; incentive above normative availability', `${n0(BIZ.transmission.FY26)} (RTM and TBCB together)`,'Tariff steps down after 12 years as loans are repaid; CERC 2029-34 regulations'],
      ['TBCB transmission (64 subsidiaries)', 'Fixed 35-year tariff won in auctions; newer projects on finance-lease accounting (income, no depreciation)', 'inside transmission', `Win share (${TB.FY26.sharePct}% of tariffs awarded in FY26, ${TB.FY27toJul.sharePct}% in FY27 to July) and the returns bid`],
      ['Consultancy and smart meters', 'Project-management fees; smart meters under a service-concession model (construction income near cost)', n0(BIZ.consultancy.FY26), `Smart meters ₹${n0(BIZ.smartMeters.FY26)} cr in FY26; low margin in the build phase`],
      ['Telecom (POWERTEL)', 'Leases fibre and bandwidth on the transmission network', n0(BIZ.telecom.FY26), 'Data-centre demand; competition'],
      ['Battery storage, synchronous condensers', 'New: regulated BESS at substations (14% RoE, from Mar-2026); first TBCB BESS and SynCon wins', 'nil', `Kalikiri ${TB.bess.mw} MW / ${TB.bess.mwh} MWh at ₹${TB.bess.annualTariffCr} cr a year`],
      ['PGInvIT and JVs', '15% of PGInvIT units; JV stakes (Torrent Power Grid, Teesta Valley, Parbati Koldam held for sale); EESL', 'other income', 'Sale of the held-for-sale stakes (₹2,956 cr of assets)'],
    ].map(r => r.map(rup)), source: 'AR FY26; Q4FY26 and Q1FY27 presentations; CERC Tariff Regulations 2024; GAM Research. RTM/TBCB revenue split not disclosed.' } },
    { callout: '**Why this matters for the valuation:** almost all of Power Grid\'s profit is a contracted or regulated return on capital it has already spent, paid by a national pool with strong payment security. That is why the market values it on book, like a bond with growth: what matters is how fast book grows (capitalisation) and the return earned on it (regulated vs bid).' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: from taking over the central generators\' lines to building most of India\'s grid, now in a second build-out',
  blocks: [
    { exhibit: { type: 'table', title: 'Key dates', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['1989', 'Incorporated by the Government of India; took over the transmission assets of NTPC, NHPC, NEEPCO and others in the early 1990s', 'A national grid owner from day one'],
      ['Oct-2007', 'Listed (IPO)', 'GoI holds 51.34% today'],
      ['FY12-FY19', 'Peak of the first build-out: ₹20,000-26,000 cr of capex a year; inter-regional capacity built up', 'The assets now crossing 12 years, when tariffs step down'],
      ['FY21-FY23', 'Capex falls to ~₹9,000 cr a year as fewer lines are awarded; May-2021 PGInvIT IPO (five TBCB SPVs sold, 15% of units kept); 1:3 bonus (FY22)', 'Profit flat from FY22'],
      ['Jul-2023 to Aug-2024', 'Power and PSU stocks re-rate; second 1:3 bonus (FY24); CERC 2024-29 regulations keep 15.5% RoE for existing assets (Mar-2024)', 'Forward P/B from ~1.8x to ~3x; ₹358 peak (Aug-2024, bonus-adjusted)'],
      ['FY25-FY26', 'Renewable-evacuation awards restart capex: ₹26,255 cr (FY25), ₹39,967 cr (FY26); 9 TBCB wins in FY26', 'Capitalisation ₹28,206 cr in FY26, three times FY25'],
      ['Q1FY27', 'Profit flat on regulatory timing; works in hand ₹1.76 lakh cr', 'Earnings lag the capex'],
      ['30-Sep-2026', `Close ₹${n1(price)}`, `${Math.round((1 - price / 358.25) * 100)}% below the Aug-2024 peak; near the 52-week low (₹251, Feb-2026)`],
    ].map(r => r.map(rup)), source: 'Company filings and annual reports; Screener.in prices (bonus-adjusted)' } },
    { callout: '**What the history says:** Power Grid\'s profit follows its capex with a lag of two to four years. The FY21-FY23 capex trough is why profit has been flat; the FY25-FY27 capex surge is why it should grow from FY28. The 2023-24 re-rating priced that recovery early.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & peers', kicker: 'Industry', title: 'Industry: renewables need a second national grid; most of it is auctioned, and Power Grid wins about half',
  blocks: [
    { p: `India plans 900+ GW of non-fossil capacity by FY36. Solar and wind are built far from the cities (Rajasthan, Gujarat, Ladakh, offshore), so they need new long lines, HVDC links and storage. The Central Electricity Authority puts the inter-state transmission needed at ~₹7.9 lakh cr by FY36, most of it to be bid out in the next three to four years, with another ~₹6.4 lakh cr for the Brahmaputra basin hydro (company, Q1FY27; ICICI Direct). Projects are split between regulated awards (mostly to Power Grid) and auctions (TBCB), where Power Grid competes with Adani Energy Solutions, Sterlite and Tata Power among others. It won ${TB.FY26.won} of ${TB.FY26.bid} bids in FY26 (~${TB.FY26.sharePct}% of the annual tariff awarded) and ${TB.FY27toJul.won} of ${TB.FY27toJul.bid} in FY27 to July.` },
    { exhibit: { type: 'table', title: 'Listed power peers, the sector-factor set (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'ROE', 'P/E (x)', 'EV/EBITDA (x)', 'P/B (x, exact book)'], rows: peerRows,
      source: `Screener.in and NSE closes (asof-peers, ${X.ASOF_TXT}); P/B on the latest published book. * Power Grid: margin on the company's FY26 lines (Screener ${n1(P.POWERGRID.ebitdaMargin)}%); Screener's trailing EV/EBITDA uses the depressed FY26/TTM EBITDA and is overstated.` } },
    { callout: `**Where Power Grid sits:** the most expensive large regulated utility on book (${n2(pbNow.POWERGRID.cur)}x vs NTPC ${n2(pbNow.NTPC.cur)}x and NHPC ${n2(pbNow.NHPC.cur)}x) and mid-pack on earnings (P/E ${n1(P.POWERGRID.pe)}x vs ${n1(P.NTPC.pe)}x and ${n1(P.NHPC.pe)}x). The premium reflects the higher return on equity (~16% vs 10-14%) and the absence of fuel, hydrology and demand risk: a line is paid for being available, not for being used.` },
  ],
};

module.exports = { business, history, industry, ...require('./POWERGRID.part2b'), ...require('./POWERGRID.part2c') };
