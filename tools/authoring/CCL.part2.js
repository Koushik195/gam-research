// CCL Products report, part 2: what the company does; history and corporate actions.
const X = require('./CCL.ctx2');
const { n0, n1, C, fy26, fy25, SEGF, F, segShare } = X;
const PF = C.profile, CAP = PF.capacityT, NG = C.pl.ngonFy26, SW = C.pl.swissFy26, BL = C.businessLines.fy26;
const sh = (a, t) => Math.round(a / t * 1000) / 10;
const segM = (k, i) => SEGF[k].adjEbitda[i] / SEGF[k].revenue[i] * 100;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What CCL does: makes instant coffee in bulk for other people\'s brands (90% of revenue, ~97% of EBITDA) in India and Vietnam, and sells its own Continental Coffee in India (10%)',
  blocks: [
    { p: `CCL Products is one of the world's largest makers of private-label instant coffee. It buys green coffee (mostly robusta) from Vietnam, India, Brazil, Indonesia and Africa, roasts it, brews it into an extract and dries it into soluble coffee in three forms: **spray-dried** powder (hot air; the cheapest and largest volume), **agglomerated** granules (spray-dried powder clumped into granules) and **freeze-dried** granules (frozen and dried under vacuum; the premium format, which earns 30-40% more EBITDA per kilo). It then sells that coffee in bulk or in finished jars and sachets to coffee brands, retailers' own labels and food-service buyers in 110+ countries; overseas sales are ~87% of revenue, the top five customers only ~15%, and it offers 1,000+ blends. Capacity is ~${n0(CAP.total)} tonnes a year: about ${n0(CAP.vietnam)} t at Ngon Coffee in Dak Lak, Vietnam (tax-exempt, expanded from 10,000 t and operational in FY26) and the rest (~${n0(CAP.indiaDerived)} t, derived) at Duggirala and Kuvvakolli in Andhra Pradesh. A Swiss subsidiary (Continental Coffee SA) agglomerates and packs for European private-label clients. Vietnam is now the heart of the group: Ngon earned revenue of ₹${n0(NG.revenue)} cr and a profit of ₹${n0(NG.pat)} cr in FY26, against a consolidated ₹${n0(C.pl.fy26.pat)} cr, so roughly 45% of revenue (before eliminations) and about four-fifths of profit. The second, much smaller business is **Continental Coffee**, CCL's own brand in India: ~₹${BL.b2c} cr of branded sales in FY26 (+47%), #3 nationally behind Nescafé and Bru, run at a 5-6% EBITDA margin while it grows.` },
    { pair: [
      { type: 'hbar', title: 'FY26: B2B is 90% of revenue and ~97% of EBITDA; B2C 10% and ~3%', unit: '% of FY26 revenue and of EBITDA (segment EBITDA derived; B2C at 5%)', x: ['B2B: revenue', 'B2B: EBITDA', 'B2C: revenue', 'B2C: EBITDA'], series: [{ name: 'Share', values: [sh(fy26.b2bRev, fy26.totRev), sh(fy26.b2bEbitda, fy26.ebitda), sh(fy26.b2cRev, fy26.totRev), sh(fy26.b2cEbitda, fy26.ebitda)], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 call; Keynote Capitals (14-May-2026); GAM (derived split)' },
      { type: 'column', title: `Vietnam: ~45% of revenue and ~80% of profit; Ngon revenue ₹${n0(NG.revenueFy25)} cr → ₹${n0(NG.revenue)} cr, profit ₹${n0(NG.patFy25)} cr → ₹${n0(NG.pat)} cr`, unit: '₹ crore, FY25 and FY26 (subsidiary accounts; before group eliminations)', x: ['Ngon revenue FY25', 'Ngon revenue FY26', 'Ngon profit FY25', 'Ngon profit FY26', 'Group profit FY26'], series: [{ name: '₹ cr', values: [Math.round(NG.revenueFy25), Math.round(NG.revenue), Math.round(NG.patFy25), Math.round(NG.pat), Math.round(C.pl.fy26.pat)], fmt: 'num' }], labels: 'all', source: 'AR FY26 board report (subsidiary performance)' },
    ] },
    { exhibit: { type: 'table', title: 'The plants and the two businesses', head: ['Unit / business', 'What it does', 'FY26', 'Our FY29E'], wide: [1, 2], rows: [
      ...PF.plants.map(([nm, what]) => [nm, what, nm.startsWith('Dak') ? `Revenue ₹${n0(NG.revenue)} cr, profit ₹${n0(NG.pat)} cr, no income tax` : nm.startsWith('Les') ? `Revenue ₹${n0(SW.revenue)} cr, loss ₹${n1(-SW.pat)} cr` : 'Inside the standalone company (revenue ₹2,216 cr)', '–']),
      ['**B2B instant coffee**', 'Private label and bulk: exports plus ~₹210 cr to Indian clients and cafés', `₹${n0(fy26.b2bRev)} cr; EBITDA ~₹${n0(fy26.b2bEbitda)} cr (derived)`, `₹${n0(SEGF.b2b.revenue[2])} cr; EBITDA ₹${n0(SEGF.b2b.adjEbitda[2])} cr (${n1(segM('b2b', 2))}%)`],
      ['**B2C: Continental Coffee**', 'Instant and filter coffee in India; Percol in the UK (~₹26-27 cr)', `₹${n0(fy26.b2cRev)} cr; EBITDA ~₹${n0(fy26.b2cEbitda)} cr (5%)`, `₹${n0(SEGF.b2c.revenue[2])} cr; EBITDA ₹${n0(SEGF.b2c.adjEbitda[2])} cr (${n1(segM('b2c', 2))}%)`],
      { hl: true, cells: ['**Group**', '77,000 t; ~60-70% utilised', `**₹${n0(fy26.totRev)} cr; EBITDA ₹${n0(fy26.ebitda)} cr**`, '**₹{{F.sales.2|num}} cr; EBITDA ₹{{F.ebitda.2|num}} cr**'] },
    ], source: 'AR FY26 (manufacturing footprint, board report); ICRA (30-Jul-2026); Q1FY27 call; GAM estimates' } },
    { callout: `**So what:** CCL is a manufacturing and sourcing business, not a consumer brand. Its profit is set by how many tonnes it sells, the mix of freeze-dried and small packs, and what it earns per kilo on top of green coffee. Coffee prices move its revenue, inventory and debt a lot and its profit per kilo very little. In our FY29E numbers B2B is still ${Math.round(segShare('b2b', 2))}% of revenue.` },
  ],
};

const HI = C.history;
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Guntur coffee exporter to a two-country instant-coffee platform: no equity raised, one big capex cycle, tiny acquisitions',
  blocks: [
    { p: 'CCL was incorporated in 1961 and is run by the Challa family from Hyderabad. It built an export-oriented instant-coffee plant at Duggirala in the 1990s, put up India\'s first freeze-dried unit there in 2005, and in the next decade built Ngon Coffee in Vietnam, close to the robusta farms that supply most instant coffee. The share count has not changed in years (13.35 cr shares of ₹2, including 5 lakh issued to an employee trust in FY23), so the growth has been funded by profit and debt. The table lists what changed the numbers.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['2005', HI.find(h => h.when === '2005').event, 'Start of the higher-margin freeze-dried business'],
      ['2009-2015', HI.find(h => h.when === '2009-2015').event, 'Vietnam income exempt from corporate tax for the project\'s life: the group tax rate is 7-16% since FY23'],
      ['2021', HI.find(h => h.when === '2021').event, 'Faster capacity at Kuvvakolli (freeze-dried)'],
      ['Jun-2023', HI.find(h => h.when === 'Jun-2023').event, 'Immaterial money; a UK retail foothold (~₹26-27 cr of FY26 revenue)'],
      ['FY23-FY26', HI.find(h => h.when === 'FY23-FY26').event, 'Depreciation ₹64 cr → ₹152 cr; interest ₹34 cr → ₹129 cr; FY24 EPS −12%'],
      ['FY26', HI.find(h => h.when === 'FY26').event, 'Net debt ₹1,716 cr → ₹1,073 cr; finance cost set to fall'],
      ['Jul-2026', HI.find(h => h.when === 'Jul-2026').event, 'Cheaper working-capital lines'],
    ], source: 'AR FY26; Q1FY27 call; ICRA (30-Jul-2026); Free Press Journal (Jun-2023); baophapluat.vn (9-Sep-2026)' } },
    { callout: '**Why it matters for valuation:** reported EPS since FY21 is clean (no minorities, exceptional items of ₹1 cr in FY26 and nil before, no share issuance of note), so the forward P/E history we use needs no adjustment. The one structural change is the tax rate: Vietnam\'s growing share pulled it from 22% (FY22) to 7-16%.' },
  ],
};

module.exports = { business, history };
