// Mazagon Dock report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./MAZDOCK.ctx');
const { C, D, A, ROOT, n0, n1, rup, b, OBM } = X;
const PR = C.profile, OB = C.orderBook.history;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['MAZDOCK', 'GRSE', 'COCHINSHIP', 'HAL', 'BEL', 'BDL', 'SOLARINDS', 'MIDHANI'];
const seg = s => OBM.filter(o => o.seg === s).reduce((t, o) => t + o.jun26, 0);

const business = {
  id: 'business', nav: 'What Mazagon Dock does', kicker: 'The business', title: 'India\'s destroyer and submarine yard: few, very large contracts from one customer',
  blocks: [
    { p: `Mazagon Dock Shipbuilders (MDL), on Mumbai's dockyard road since 1774 and owned by the government since 1960, builds warships and submarines for the Indian Navy. It has delivered 809 vessels since 1960, including 34 warships and 8 submarines: the Delhi, Kolkata and Visakhapatnam-class destroyers, Shivalik and Nilgiri-class frigates, and the six Scorpene (Kalvari-class) submarines built with France's Naval Group. It is the only Indian yard that has built both destroyers and conventional submarines. Its two management divisions are **Shipbuilding** (destroyers, frigates, Coast Guard and commercial vessels) and **Submarine & Heavy Engineering** (submarines, refits, ONGC offshore platforms and pipelines). It publishes no segment figures (it is exempt from segment reporting as a defence producer), only the order book by programme. Since 19-Jan-2026 it also owns 51% of Colombo Dockyard, Sri Lanka's largest yard, and it holds 47.21% of the unlisted Goa Shipyard.` },
    { exhibit: { type: 'table', title: 'The order book by programme (₹ crore, standalone)', head: ['Programme', 'Division', 'Contract value', '31-Mar-2026', '30-Jun-2026'], wide: [0], rows: [
      ...OBM.map(o => [o.prog, o.seg, n0(o.value), n0(o.mar26), n0(o.jun26)]),
      { hl: true, cells: ['**Total**', '', '', `**${n0(OBM.reduce((t, o) => t + o.mar26, 0))}**`, `**${n0(OBM.reduce((t, o) => t + o.jun26, 0))}**`] },
    ], source: 'MDL investor presentations (30-Apr-2026 and 30-Jul-2026). The balance includes pending work and spares on delivered vessels: all four P-17A frigates are delivered but ₹7,587 cr remains on that line.' } },
    { pair: [
      { type: 'hbar', title: `Shipbuilding ₹${n0(seg('Shipbuilding'))} cr, submarines & heavy engineering ₹${n0(seg('Submarine & heavy engineering'))} cr`, unit: 'Order book at 30-Jun-2026 (₹ crore)', x: OBM.map(o => o.prog.replace(/ \(.*\)$/, '').replace(/:.*$/, '')), series: [{ name: 'Balance', values: OBM.map(o => o.jun26), fmt: 'num' }], labels: 'all', source: 'MDL Q1FY27 investor presentation (30-Jul-2026)' },
      { type: 'column', title: 'Order book cover: from ~8x revenue (FY22) to 1.4x', unit: 'Order book ÷ that year\'s revenue (x)', x: X.SA.filter(a => a.orderBookEnd).map(a => a.fy), series: [{ name: 'Cover', values: X.SA.filter(a => a.orderBookEnd).map(a => Math.round(a.orderBookEnd / a.rev * 10) / 10), fmt: 'x' }], labels: 'all', source: 'AR FY26 (order book); Screener.in revenue; GAM calculation' },
    ] },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Capacity', rup(PR.capacity)],
      ['People', rup(PR.employees)],
      ['Subsidiary and associate', rup(PR.subsidiaries)],
      ['Customers', 'Ministry of Defence (Navy, Coast Guard) ~80-90% of the book (CMD, Oct-2025); ONGC; Shipping Corporation of India; Navi Merchants (Denmark)'],
      ['Partners', 'Naval Group (Scorpene, export MoU); TKMS (P-75(I)); Swan Defence (Landing Platform Dock teaming); DRDO (AIP plug)'],
    ], source: 'AR FY26; corporate presentation (23-Sep-2026); Q2FY26 call (28-Oct-2025)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a dry dock (1774) to a listed Navratna: the corporate actions that shape the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1960-1992', 'Nationalised (1960); first warship 1972; first Indian-built submarine (HDW Type 209) 1992', 'The design and submarine base that later won P-75'],
      ['2005-2015', 'P-75 Scorpene contract (2005), P-15B destroyers (2011), P-17A frigates (2015)', 'The contracts behind the FY23-26 revenue and margin boom'],
      ['Oct-2020', 'IPO at ₹145 (₹72.5 post-split): government sold 15.17% (₹444 cr); 157x subscribed', 'Government at 84.83%; market value below the cash pile for two years'],
      ['FY22-26', 'Deliveries: P-15B destroyers (Oct-2021 to Dec-2024), last Scorpenes (2021-Jan-2025), P-17A frigates (Dec-2024 to Apr-2026)', `Revenue ₹${n0(A.sales[b - 4])} cr to ₹${n0(A.sales[b])} cr; EBITDA margin 8% to 17-18%`],
      ['Jun-2024', 'Navratna status', 'More financial autonomy for capex and JVs'],
      ['Dec-2024', '1:2 stock split (face value ₹10 to ₹5)', 'Shares 40.34 cr; Screener restates per-share history'],
      ['Apr-2025', 'Government offer for sale: 3.61% at a ₹2,525 floor (~₹3,673 cr reported)', 'Government at 81.22%; domestic institutions from 1.7% to 5.2%'],
      ['Q4FY25-Q1FY26', '₹1,000 cr of onerous-contract provisions on fixed-price Coast Guard and Navi Merchants MPV contracts', 'Margin 3.8% in Q4FY25 and 11% in Q1FY26'],
      ['Jan-Mar 2026', 'Colombo Dockyard: rights shares (41.73%, 19-Jan-2026) plus mandatory offer (to just over 51%); cost ₹237 cr', `Consolidated from 19-Jan-2026: ~₹166 cr of FY26 revenue, ₹${n0(A.borrowings[b])} cr of debt, small minority interest`],
      ['Sep-2026', 'MoUs as anchor yard for greenfield clusters at Dighi (Maharashtra) and Dugarajapatnam (Andhra Pradesh, ~₹15,000 cr over 5-7 years)', 'Not in our forecasts: structure, partners and funding undecided'],
    ], source: 'Company presentations and AR FY26; Business Standard (IPO, split); DPE/company (Navratna); press (OFS, Colombo Dockyard); Q2FY26 call' } },
    { callout: '**Corporate actions and per-share data:** one stock split (1:2, Dec-2024) since listing; no bonus, buyback or equity issue. Screener restates per-share history for the split, so all EPS and P/E figures here are on today\'s 40.34 cr shares. The government sold 15.17% at the IPO and 3.61% in Apr-2025; a further ~5% sale in FY27 was reported as planned (Aug-2026) but had not happened by 30-Sep-2026.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian warship building: a large pipeline, allocated slowly and increasingly shared',
  blocks: [
    { p: rup(D.industry.structure) },
    { p: `${rup(D.industry.economics)} That is why MDL's profit came in a wave as the P-15B, P-75 and P-17A programmes closed, and why its margin will dip as new contracts start.` },
    { exhibit: { type: 'table', title: 'The naval pipeline MDL is chasing (status on 30-Sep-2026)', head: ['Programme', 'Size (₹ crore)', 'Status', 'MDL\'s position'], wide: [2, 3], rows: [
      ['P-75(I): six AIP submarines (with TKMS)', '~70,000 (reports up to 99,000)', 'Negotiated; Finance Ministry cleared (May-2026); CCS approval pending', 'Sole compliant bidder'],
      ['Three more Scorpenes (P-75 add-on)', '~36,000', 'Negotiated in 2025; not sanctioned; reported dropped on cost (Nov-2025)', 'Only possible builder'],
      ['P-17B frigates (seven)', '~US$8 bn', 'RFP issued 16-Sep-2026 to several yards; bids due early 2027', 'Competes with GRSE, Goa Shipyard, Cochin, L&T'],
      ['Next-generation destroyers (P-18 / NGD)', '~70,000-80,000', 'Acceptance of necessity pending', 'Natural builder (all recent destroyers)'],
      ['Landing Platform Docks', '~35,000-40,000', 'DAC approval Oct-2025; RFP awaited', 'Bidding with Swan Defence (Pipavav)'],
      ['Mine countermeasure vessels', '~40,000', 'RFP awaited', 'One of several bidders'],
      ['Next-generation corvettes', 'Goa Shipyard share ~13,500', 'Goa Shipyard L2 (ICICI Direct, May-2026)', 'Through its 47% associate only'],
    ], source: 'Q2FY26 call (28-Oct-2025); ThePrint, idrw, Army Recognition, Shephard (2025-26); ICICI Direct (5-May-2026)' } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter: MDL +12% (standalone +5.5%)', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Mazagon Dock', source: 'Screener.in (consolidated quarters)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: shipyards earn far less than defence electronics', unit: 'EBITDA margin, FY26 (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'Mazagon Dock', source: 'Screener.in (peers at the 30-Sep-2026 close)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the naval tailwind is real, but it reaches MDL\'s revenue only after FY28',
  blocks: [
    { verdicts: [
      ['Navy fleet expansion and indigenisation', 'Yes, later', `A ₹3.4 lakh crore pipeline (SMIFS, Jun-2026); but MDL's book is ₹${n0(OB.at(-1)[1])} cr (1.4x revenue) and no order above ₹1,000 cr was signed in Apr-Sep 2026.`, 'Orders arrive in a few huge contracts; timing, not demand, is the problem.'],
      ['Submarines (P-75(I), extra Scorpenes)', 'Partly', 'MDL is the only realistic builder; P-75(I) awaits CCS; the extra Scorpenes may be dropped.', 'A signed P-75(I) secures FY28-35 revenue but adds little before FY29.'],
      ['Surface combatants (P-17B, NGD, LPD, MCMV)', 'Shared', 'Frigate and corvette orders are split across yards (P-17A: MDL 4, GRSE 3; P-17B RFP to several yards).', 'MDL will win a share, not all.'],
      ['Commercial shipbuilding policy', 'Not yet', 'Navi Merchants MPVs needed onerous-contract provisions; greenfield yards at MoU stage.', 'So far a cost, not a profit stream.'],
      ['Regional repair and exports (Colombo Dockyard)', 'Small', 'Colombo Dockyard ~₹860 cr revenue, loss-making (ICICI Direct); a UK cable-ship order (Jul-2026).', 'Adds revenue, dilutes margin near term.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company filings and presentations; press and broker reports to 30-Sep-2026; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
