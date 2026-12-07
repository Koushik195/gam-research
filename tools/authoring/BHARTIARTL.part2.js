// Bharti Airtel report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./BHARTIARTL.ctx');
const { C, D, A26, n0, n1, pc, STAKES, shares, SQ } = X;
const rup = t => String(t).replace(/Rs ?/g, '₹');
const pctOf = (a, b) => n1(a / b * 100) + '%';

const business = {
  id: 'business', nav: 'What it does', kicker: 'The company', title: 'Six businesses: India mobile pays for everything, three of the others are listed',
  blocks: [
    { p: `Bharti Airtel earned ₹${n0(A26.coEbitda)} cr of EBITDA on ₹${n0(A26.coRev)} cr of revenue in FY26. **India mobile** (376.5 mn customers, including Bharti Hexacom's 29 mn in Rajasthan and the North-East) is the engine: 48% of gross segment revenue and 53% of segment EBITDA. **Homes** (fibre and 5G fixed-wireless broadband, 14.7 mn homes), **Digital TV** (16 mn DTH and IPTV) and **Airtel Business** (enterprise connectivity, global wholesale, cloud, security, IoT and Nxtra's data centres) complete the India business. **Indus Towers** (India's largest tower company, ~2.7 lakh macro towers) has been a subsidiary since Nov-2024. **Airtel Africa** runs mobile networks and Airtel Money in 14 countries. Airtel Payments Bank and the new Airtel Money NBFC sit inside the India numbers.` },
    { exhibit: { type: 'table', title: 'Segments in FY26 (₹ crore)', head: ['Segment', 'Revenue', 'EBITDA', 'Margin', 'Share of EBITDA', 'Airtel owns'], rows: [
      ['India mobile (incl. Hexacom)', n0(A26.mobRev), n0(A26.mobEbitda), pctOf(A26.mobEbitda, A26.mobRev), pctOf(A26.mobEbitda, A26.coEbitda), '100% (Hexacom 70%)'],
      ['Homes', n0(A26.homeRev), n0(A26.homeEbitda), pctOf(A26.homeEbitda, A26.homeRev), pctOf(A26.homeEbitda, A26.coEbitda), '100%'],
      ['Digital TV', n0(A26.dthRev), n0(A26.dthEbitda), pctOf(A26.dthEbitda, A26.dthRev), pctOf(A26.dthEbitda, A26.coEbitda), '100%'],
      ['Airtel Business (incl. Nxtra)', n0(A26.abRev), n0(A26.abEbitda), pctOf(A26.abEbitda, A26.abRev), pctOf(A26.abEbitda, A26.coEbitda), '100% (Nxtra ~76% before the 2026 raise)'],
      ['Indus Towers', n0(A26.pasRev), n0(A26.pasEbitda), pctOf(A26.pasEbitda, A26.pasRev), pctOf(A26.pasEbitda, A26.coEbitda), '51.26%'],
      ['Airtel Africa', n0(A26.afrRev), n0(A26.afrEbitda), pctOf(A26.afrEbitda, A26.afrRev), pctOf(A26.afrEbitda, A26.coEbitda), '79.11% (62.6% before Q1FY27)'],
      ['Eliminations', n0(A26.elimRev), n0(A26.elimEbitda), '–', pctOf(A26.elimEbitda, A26.coEbitda), 'Indus rent from Airtel'],
      { hl: true, cells: ['**Group**', `**${n0(A26.coRev)}**`, `**${n0(A26.coEbitda)}**`, pctOf(A26.coEbitda, A26.coRev), '100%', ''] },
    ], source: 'Quarterly KPI workbooks (sum of Q1-Q4FY26, company-definition EBITDA); stakes from Q1FY27 results and BSE shareholding' } },
    { callout: `**So what:** a rupee of India EBITDA belongs wholly to Airtel shareholders; a rupee of Indus EBITDA only 51 paise, of Africa 79 paise, of Hexacom 70 paise. Minorities took ₹7,128 cr of FY26 profit (21%). That is why the street (and we) value the India business on a multiple and the three listed subsidiaries at what the market pays for Airtel's stakes: ₹${n0(Math.round((STAKES.afr.value + STAKES.indus.value + STAKES.hexa.value) / shares))} a share at the 30-Sep prices.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From price war and AGR losses to the most profitable telco in India',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['Event', 'Source date'], wide: [0], rows: C.history.map(h => [rup(h.v), X.shortDate(h.published)]), source: 'Company filings and releases; press (dates as shown)' } },
    { p: 'Four corporate actions matter for the numbers. **The rights issue (Oct-2021)** was paid 25% up front and 75% in a single call in March 2026 (₹15,696 cr): 391 mn shares became fully paid, and only 1.1 mn remain partly paid. **The FCCBs** (US$1 bn, 1.5%) were converted at ₹452 by Feb-2025; none remain. **Indus Towers** became a subsidiary on 19-Nov-2024 when its buyback lifted Airtel above 50%: FY25 revenue and EBITDA include it for four and a half months, FY26 in full, and a one-off revaluation gain sits in FY25 profit. **The ICIL swap** (Q1FY27) added 146.8 mn shares (+2.4%) for 16.31% of Airtel Africa: EPS-accretive because Africa\'s attributable profit rises more than the share count. We restate FY26 EPS on the post-swap 624.1 cr shares (BHARTIARTL.patch.js).' },
    { callout: '**Promoter structure:** Bharti Telecom (BTL) owns 39.5%; it is ~50.6% held by the Mittal family\'s Bharti Enterprises and ~49.4% by Singtel. Singtel also held 7.5% directly through Pastel at Mar-2026 (9.5% a year earlier) and has been selling down to equalise with the Mittals inside BTL. Overhang: further Singtel block sales; the Chairman (Q4FY26 call) wants more of both families\' shares to sit inside BTL.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A three-player market that has not raised prices in two years',
  blocks: [
    { p: rup(D.industry.structure.v) },
    { h: 'Tariffs' }, { p: rup(D.industry.tariffs.v) },
    { h: 'Vodafone Idea and the AGR relief' }, { p: rup(D.industry.ideaAgr.v) },
    { h: 'Jio\'s IPO' }, { p: D.industry.jioIpo.v + ' A listed Jio will give investors a second large pure-play India telecom stock and a fresh market multiple for Indian mobile.' },
    { callout: '**So what:** India has three private operators and a state player; Airtel and Jio take almost all the profit. Prices last went up in July 2024 (10-21%). Every broker\'s target assumes another 10-15% in the next 6-12 months, but neither the company nor Jio has said so, and Jio is holding entry prices ahead of its IPO. Tariff timing is the single biggest swing factor in this report.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Airtel?', title: 'Data use, premiumisation and data centres reach Airtel; tariff repair depends on Jio',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwinds and Airtel\'s exposure', head: ['Tailwind', 'Evidence', 'Reaches Airtel?'], wide: [1], rows: [
      ['Data use per user', `India mobile data use 34.4 GB per customer per month in Q1FY27 (+36% YoY)`, 'Yes, but unlimited plans mean usage is not paid for: management\'s "pricing architecture" point'],
      ['Smartphone and postpaid upgrades', `Smartphone data customers 80% of base (+21 mn YoY); postpaid 30.0 mn (+1.0 mn in Q1FY27)`, 'Yes: drives ARPU without a price rise (₹250 to ₹264 in a year)'],
      ['Tariff repair', 'No increase since Jul-2024; Airtel removed its ₹299 entry plan (Aug-2026); Jio kept it', 'Not yet: needs Jio to move'],
      ['Home broadband', `Homes revenue +33% YoY; 14.7 mn homes`, 'Yes, but slowing: FWA reset in Q1FY27'],
      ['Data centres / AI', 'Nxtra ~300 MW, 1 GW ambition; US$1 bn raised at ~US$3.1 bn (Mar-2026)', 'Yes, with outside equity: Airtel keeps control, not all the value'],
      ['Africa demand', 'Constant-currency revenue +21% (Q1FY27); 189 mn customers; Airtel Money listing', 'Yes, but in rupees it depends on currencies'],
    ], source: 'Q1FY27 KPI workbook, press release and call; Nxtra press release (30-Mar-2026); Light Reading (20-Aug-2026)' } },
    { callout: '**Verdict:** the volume and mix tailwinds clearly reach Airtel, which is why revenue grows ~9-10% a year in India without a price increase. The price tailwind the street counts on is not in Airtel\'s hands.' },
  ],
};

module.exports = { business, history, industry, tailwind };
