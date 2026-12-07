// Bharti Airtel report, part 3: one chapter per important segment (India mobile, Homes & DTV, Airtel Business, Indus, Africa).
const X = require('./BHARTIARTL.ctx');
const { SQ, QL, A26, Q1, Q1Y, n0, n1, pc, seg, F, STAKES, VAL } = X;
const FYE = ['FY26', 'FY27E', 'FY28E', 'FY29E'];
const path3 = (k, hk) => [A26[hk + 'Rev'], ...seg(k).revenue.map(Math.round)];
const pathE = (k, hk) => [A26[hk + 'Ebitda'], ...seg(k).adjEbitda.map(Math.round)];
const mg = (k, hk) => FYE.map((_, i) => i ? Math.round(seg(k).adjEbitda[i - 1] / seg(k).revenue[i - 1] * 1000) / 10 : Math.round(A26[hk + 'Ebitda'] / A26[hk + 'Rev'] * 1000) / 10);
const qm = k => SQ.map(q => (q[k + 'Rev'] ? Math.round(q[k + 'Ebitda'] / q[k + 'Rev'] * 1000) / 10 : null));
const SRC = 'Quarterly KPI workbooks; GAM estimates';

const mobile = {
  id: 'mobile', nav: 'India mobile', kicker: 'Segment: India mobile', title: 'India mobile: ARPU ₹264, the industry\'s highest, and still rising without a price increase',
  blocks: [
    { p: `Mobile revenue was ₹${n0(A26.mobRev)} cr in FY26 (+12.7%) and ₹${n0(Q1.mobRev)} cr in Q1FY27 (+9.2% YoY), EBITDA ₹${n0(Q1.mobEbitda)} cr (${n1(Q1.mobEbitda / Q1.mobRev * 100)}% margin). ARPU rose from ₹211 before the July-2024 increase to ₹245 after it, and to ₹264 since through mix alone: smartphones (80% of customers), unlimited 5G plans, postpaid (30 mn, record 1 mn adds in Q1FY27, helped by "Fast Lane" 5G network slicing) and international roaming. Customers grew 3.8% in a year to 376.5 mn. In August 2026 Airtel withdrew its ₹299 entry plan (users now start at ₹349); Jio kept ₹299 and offered price locks to Sep-2027. **Our forecast:** +8.5% in FY27E with no headline tariff change, +13% in FY28E assuming ~10% early in FY28, +9% in FY29E; margin 61% rising to 63%.` },
    { pair: [
      { type: 'column', title: 'Mobile revenue and EBITDA (₹ crore)', unit: '₹ crore', x: FYE, series: [{ name: 'Revenue', values: path3('mob', 'mob'), fmt: 'num' }, { name: 'EBITDA', values: pathE('mob', 'mob'), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: 'Customers keep growing ~1% a quarter', unit: 'Mobile customers (mn)', x: QL, series: [{ name: 'Customers', values: SQ.map(q => q.mobSubs), fmt: 'n1' }], labels: 'ends', min: 340, max: 385, source: SRC },
    ] },
    { callout: `**What a tariff increase is worth:** every 10% on Q1FY27's annualised mobile revenue (~₹${n0(Q1.mobRev * 4 / 1000)}K cr) at ~90% flow-through adds ~₹${n0(Q1.mobRev * 4 * 0.1 * 0.9 / 1000)}K cr of EBITDA, ~₹${n0(Q1.mobRev * 4 * 0.1 * 0.9 * (1 - VAL.HEXA_SHARE) * X.MULT.base / X.shares)} a share at our multiple. Our base assumes one such step in FY28; the street mostly assumes 10-15% within FY27.` },
  ],
};

const homes = {
  id: 'homes', nav: 'Homes & Digital TV', kicker: 'Segment: Homes and Digital TV', title: 'Homes: fast growth, but the FWA push brought churn; DTH is in slow decline',
  blocks: [
    { p: `Homes revenue rose 32% to ₹${n0(A26.homeRev)} cr in FY26 and 33% to ₹${n0(Q1.homeRev)} cr in Q1FY27, with 14.7 mn homes. Net adds fell from ~1.1 mn a quarter to 473K in Q1FY27 after Airtel tightened acquisition of fixed-wireless (FWA) customers: cheap entry offers had brought "round-tripping", higher churn and poor cohorts, and memory and chip costs raised the cost of each FWA box. Management now leads with fibre in the ~400 cities where most demand sits. ARPU fell from ₹537 to ₹523 in a year. Digital TV (DTH and IPTV) earned ₹${n0(A26.dthRev)} cr in FY26 (−1%), its margin down from 51% to 43% in a year as streaming takes share. **Our forecast:** Homes +22% / +18% / +16%, margin ~48.5-49%; DTV flat with margin drifting to 40%.` },
    { pair: [
      { type: 'line', title: 'Homes margin ~49-50%; DTV margin falling', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'Homes', values: qm('home'), fmt: 'pct' }, { name: 'Digital TV', values: qm('dth'), fmt: 'pct' }], labels: 'last', min: 35, max: 60, source: SRC },
      { type: 'column', title: 'Homes revenue: ₹7,775 cr in FY26, ~₹13,000 cr by FY29E', unit: '₹ crore', x: FYE, series: [{ name: 'Revenue', values: path3('home', 'home'), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { callout: '**So what:** Homes is small (5% of segment EBITDA) but is Airtel\'s second growth engine and the base for "convergence" bundles that cut mobile churn. The Q1FY27 slowdown is self-inflicted and fixable; the risk is that Jio, the larger FWA player, keeps prices low.' },
  ],
};

const b2b = {
  id: 'b2b', nav: 'Airtel Business & Nxtra', kicker: 'Segment: Airtel Business', title: 'Airtel Business: connectivity plus a data-centre build that needs outside money',
  blocks: [
    { p: `Airtel Business earned ₹${n0(A26.abRev)} cr of revenue and ₹${n0(A26.abEbitda)} cr of EBITDA in FY26 (${n1(A26.abEbitda / A26.abRev * 100)}% margin); Q1FY27 revenue ₹${n0(Q1.abRev)} cr (+12.0% YoY), margin ${n1(Q1.abEbitda / Q1.abRev * 100)}%. It is three businesses: enterprise connectivity (low-single-digit market growth, high margins), global wholesale (price pressure, SMS moving to apps) and digital services (cloud, cybersecurity, IoT, CPaaS and Nxtra's data centres), which are accelerating. Nxtra has ~300 MW and plans 1 GW in a few years (Google is a contracted customer); in March 2026 it agreed a ~US$1 bn raise (Alpha Wave US$435 mn, Carlyle US$240 mn, Anchorage US$35 mn, Airtel the rest) at ~US$3.1 bn post-money, subject to approvals. Management expects margins to drift slightly lower as digital grows. **Our forecast:** +11% / +12% / +12%, margin 43.5% easing to 42.5%.` },
    { exhibit: { type: 'table', title: 'Airtel Business (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', n0(X.yr('FY24').abRev), n0(X.yr('FY25').abRev), n0(A26.abRev), ...seg('ab').revenue.map(n0)],
      ['EBITDA', n0(X.yr('FY24').abEbitda), n0(X.yr('FY25').abEbitda), n0(A26.abEbitda), ...seg('ab').adjEbitda.map(n0)],
    ], source: SRC + '. FY26 revenue is below FY25 because Q4FY25 onwards the segment is reported on a narrower basis (Q4FY25 ₹5,316 cr vs Q3FY25 ₹5,646 cr).' } },
    { callout: '**In the SOTP** we value Airtel Business, Nxtra included, at the India multiple and deduct Carlyle\'s existing ~24% of Nxtra at the deal\'s implied pre-money value (~₹4,800 cr). When the new money closes, Nxtra gets ~US$710 mn of outside cash and the outside stake rises by about the same value, so the deal is value-neutral at its price. Data centres priced like listed Indian peers would be worth more; we do not add that option.' },
  ],
};

const indus = {
  id: 'indus', nav: 'Indus Towers', kicker: 'Subsidiary: Indus Towers (51.26%)', title: 'Indus Towers: a steady tower landlord, valued at its share price',
  blocks: [
    { p: `Indus (consolidated since 19-Nov-2024) earned ₹${n0(A26.pasRev)} cr of revenue and ₹${n0(A26.pasEbitda)} cr of EBITDA in FY26; Q1FY27 revenue +4.6% YoY with 2.68 lakh towers and 4.32 lakh co-locations (sharing factor 1.62). About two-fifths of its EBITDA is earned from Airtel itself, which is why ₹${n0(-A26.elimEbitda)} cr of EBITDA disappears in consolidation. Indus is entering three African markets alongside Airtel Africa. At the 30-Sep close Indus was worth ₹${n0(X.VAL.P.INDUSTOWER.mcapCr)} cr; Airtel\'s 51.26% ₹${n0(STAKES.indus.value)} cr, ₹${n0(STAKES.indus.net)} cr after our 20% discount (₹${n0(STAKES.indus.net / X.shares)} a share).` },
    { callout: '**Risk:** Vodafone Idea is a large Indus tenant. Its AGR relief and fresh equity reduce the risk of unpaid rent; if Vi shrank, Indus would lose tenancies but Airtel would gain customers.' },
  ],
};

const africa = {
  id: 'africa', nav: 'Airtel Africa', kicker: 'Subsidiary: Airtel Africa (79.11%)', title: 'Airtel Africa: 20%+ constant-currency growth, now 79% owned, Airtel Money to list',
  blocks: [
    { p: `Africa contributed ₹${n0(A26.afrRev)} cr of revenue (27% of the group) and ₹${n0(A26.afrEbitda)} cr of EBITDA in FY26; in Q1FY27 revenue was ₹${n0(Q1.afrRev)} cr (+45% in rupees, +21% in constant currency) and EBITDA ₹${n0(Q1.afrEbitda)} cr (${n1(Q1.afrEbitda / Q1.afrRev * 100)}%). Customers 189 mn; data customers 87 mn; Airtel Money revenue over US$400 mn a quarter (+26%). Management: Africa resembles India ten years ago (tele-density ~45%, smartphone penetration ~52%). In Q1FY27 Airtel swapped 146.8 mn new shares for ICIL\'s 16.31% of Airtel Africa (62.6% → 78.9%; 79.11% after Airtel Africa\'s buybacks). On 23-Sep-2026 Airtel Money announced its intention to float in London. **Our forecast:** ₹72,000 cr revenue in FY27E, then +12.5% and +11% in rupees, margin ~50-50.5%.` },
    { pair: [
      { type: 'line', title: 'Africa EBITDA margin ~48-50%', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'Africa', values: qm('afr'), fmt: 'pct' }], labels: 'all', min: 40, max: 55, source: SRC },
      { type: 'column', title: 'Africa revenue in rupees (₹ crore)', unit: '₹ crore', x: FYE, series: [{ name: 'Revenue', values: path3('afr', 'afr'), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { callout: `**In the SOTP** we take Airtel\'s 79.11% at the market: ~${n0(VAL.AAF.sharesMn)} mn shares at 308.44p (the 21-28 Sep buyback price) and ₹128.09/£ give ₹${n0(STAKES.afr.mcap)} cr for 100%, ₹${n0(STAKES.afr.value)} cr for Airtel\'s stake, ₹${n0(STAKES.afr.net)} cr after 20% (₹${n0(STAKES.afr.net / X.shares)} a share). The stock is listed, so its market price already reflects currency risk; we do not second-guess it.` },
  ],
};

module.exports = { mobile, homes, b2b, indus, africa };
