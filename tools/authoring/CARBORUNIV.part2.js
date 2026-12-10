// Carborundum Universal report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CARBORUNIV.ctx');
const { C, D, A, n0, n1, b, A26, SA, OWN, OWNR, epsCore } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const F26 = C.fy26;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Three linked businesses: the minerals (Electrominerals) feed the grinding wheels (Abrasives) and the technical ceramics (Ceramics)',
  blocks: [
    { p: `CUMI makes **abrasives** (grinding wheels, cut-off and thin wheels, sandpaper and belts, diamond and CBN super-abrasives), **ceramics** (wear-resistant linings, engineered ceramics, metallised cylinders used in vacuum interrupters, refractories, ballistic tiles) and **electrominerals** (brown and white fused alumina, silicon carbide, zirconia-based grains). It fuses its own minerals in electric-arc furnaces in Kerala and Tamil Nadu and at VAW in Russia, uses part of them in its own wheels and ceramics, and sells the rest to other abrasive and refractory makers. Abrasives and minerals are consumables tied to how busy factories are; technical ceramics are specified into customers' equipment and change slowly.` },
    { p: `FY26 consolidated revenue was ₹${n0(F26.revenue)} cr: Abrasives ₹${n0(A26.abRev)} cr, Ceramics ₹${n0(A26.ceRev)} cr, Electrominerals ₹${n0(A26.emRev)} cr (before inter-segment sales of ₹196 cr; AR FY26 note 32). The India company (standalone) had sales of ₹3,024 cr; the rest comes from Rhodius and Awuko (Germany), VAW (Russia), Foskor Zirconia (South Africa), CUMI Australia, Sterling Abrasives (60%) and smaller units. Murugappa group companies own 38.9%.` },
    { exhibit: { type: 'table', title: 'CUMI in numbers (FY26, consolidated)', head: ['Item', 'Value', 'Source'], rows: [
      ['Revenue from operations', `₹${n0(F26.revenue)} cr (sale of products ₹${n0(F26.sales)} cr)`, 'AR FY26'],
      ['Segments (revenue / PBIT margin)', `Abrasives ₹${n0(A26.abRev)} cr / ${A26.abMargin}%; Ceramics ₹${n0(A26.ceRev)} cr / ${A26.ceMargin}%; Electrominerals ₹${n0(A26.emRev)} cr / ${A26.emMargin}%`, 'AR FY26 MD&A, note 32'],
      ['EBITDA (Screener basis, excl. other income)', `₹${n0(A.ebitda[b])} cr (${A.ebitdaMargin[b].toFixed(1)}%)`, 'Screener.in'],
      ['Exceptional items', `−₹${n0(-F26.exceptional)} cr (Awuko wind-down ₹119 cr; Foskor write-down ₹16 cr)`, 'AR FY26 note 29'],
      ['Net profit to owners / EPS', `₹${n0(F26.patOwners)} cr / ₹${F26.eps} (₹${n1(epsCore[2026])} before exceptional items)`, 'AR FY26; PL'],
      ['Standalone (India) sales / profit', '₹3,024 cr / ₹416 cr (incl. ₹76 cr subsidiary dividend)', 'Q4FY26 call'],
      ['Capex', `₹${F26.capex} cr (FY27 guide ~₹400 cr)`, 'Q4FY26 and Q1FY27 calls'],
      ['Goodwill / VAW assets', `₹${n1(F26.goodwill)} cr / ₹${n0(F26.vawAssets)} cr (22.5% of group assets)`, 'AR FY26 note 5A; auditor\'s report'],
    ], source: 'Company filings as cited' } },
    { callout: '**So what:** two businesses live in one stock: a growing, well-run Indian materials company and an overseas portfolio that has lost money since FY24. The investment case rests on how fast the second stops dragging on the first.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a 1954 joint venture to a global group; the overseas buying spree is now being unwound',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened'], wide: [1], rows: C.history.map(([w, t]) => [w, rup(t)]), source: 'AR FY22, FY24, FY26; Q4FY26 and Q1FY27 calls' } },
    { p: `**Impact on the numbers.** Rhodius and Awuko lifted Abrasives revenue from ₹${n0(SA.find(a => a.fy === 'FY22').abRev)} cr (FY22) to ₹${n0(SA.find(a => a.fy === 'FY23').abRev)} cr (FY23) but cut the segment margin from ${SA.find(a => a.fy === 'FY22').abMargin}% to ${SA.find(a => a.fy === 'FY23').abMargin}%. Exceptional items are material in FY25-26 (₹104 cr and ₹135 cr before tax), so we value on EPS before them: the forward-P/E median since Apr-2021 is ${n1(OWN.med)}x on that basis against ${n1(OWNR.med)}x on reported EPS (which drops FY26 as a trough year). The share count is unchanged at ~19.05 cr (ESOP allotments only).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A two-player organised market in India, global commodity grains, and a slow-moving technical-ceramics niche',
  blocks: [
    { p: rup(D.industry.summary) },
    { exhibit: { type: 'table', title: 'What drives each business', head: ['Driver'], rows: D.industry.drivers.map(d => [rup(d)]), source: D.industry.src } },
    { exhibit: { type: 'table', title: 'CUMI vs Grindwell Norton (FY26)', head: ['', 'CUMI', 'Grindwell Norton'], rows: [
      ['Revenue (₹ cr)', n0(A.sales[b]), n0(X.P.GRINDWELL.revenue)],
      ['EBITDA margin', `${A.ebitdaMargin[b].toFixed(1)}%`, `${X.P.GRINDWELL.ebitdaMargin}%`],
      ['ROE', `${n1(A.roe[b])}%`, `${X.P.GRINDWELL.roe}%`],
      ['Trailing P/E at 30-Sep-2026', `${n1(X.P.CARBORUNIV.pe)}x`, `${n1(X.P.GRINDWELL.pe)}x`],
      ['Owner', 'Murugappa group 38.9%', 'Saint-Gobain'],
      ['Overseas units', 'Russia, Germany, South Africa, Australia, USA', 'Few'],
    ], source: 'Screener.in (as of 30-Sep-2026 via asof-peers); company filings' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does India\'s manufacturing push reach CUMI? Yes in India; the group number hides it',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches CUMI', 'Verdict'], wide: [1], rows: [
      ['Indian factory and capex activity', 'Standalone sales +8.6% (FY26) and +21.2% (Q1FY27), all three segments growing; Abrasives growth "predominantly volume-driven" (Q1FY27 call)', 'Yes'],
      ['China+1 / anti-dumping on Chinese grains', 'Standalone EMD exports doubled in FY26 to ~33% of sales, heading to ~40%; EU duties on Chinese alumina helped (Q4FY26, Q1FY27 calls)', 'Yes'],
      ['Grid and switchgear (vacuum interrupters)', 'Metallised cylinders cited in the Ceramics guidance raise to 23-25%; CUMI says it is the world\'s second-largest maker', 'Yes, but undisclosed in size'],
      ['Semiconductors, EV power electronics', 'Wafer-fab equipment parts "very small" in FY27; AMB/DBC substrates from FY28; HPSiC 5N, 6N route chosen', 'Not yet in numbers'],
      ['Overseas industrial demand', 'Rhodius sales −8.8% in euro (FY26), VAW −35% in roubles; Awuko and Foskor closed', 'No'],
    ], source: 'Q4FY26 call (15-May-2026); Q1FY27 call (10-Aug-2026); AR FY26' } },
    { callout: '**Verdict:** the Indian tailwinds are real and visible in the standalone numbers. Their effect on group EPS has been swamped by overseas losses; from FY27 more of it should show through, which is what our forecasts assume.' },
  ],
};

module.exports = { business, history, industry, tailwind };
