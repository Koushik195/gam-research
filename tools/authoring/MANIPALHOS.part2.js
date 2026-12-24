// Manipal report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./MANIPALHOS.ctx');
const { C, D, n0, AK, Q1 } = X;
const NW = C.network;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A pan-India multispecialty hospital chain: 49 hospitals, 13,140 beds, three metro strongholds',
  blocks: [
    { p: `Manipal Health Enterprises runs multispecialty hospitals that treat complex (tertiary and quaternary) cases: heart, cancer, brain, gut, bone and kidney care (the six "CONGO-R" specialties, 65% of in-patient revenue in Q1FY27). At Jun-2026 it had ${NW.jun26.hospitals} hospitals and ${n0(NW.jun26.licensedBeds)} licensed beds in 14 states and union territories: ${n0(NW.jun26.ownedBeds)} in hospitals it owns or leases and ${n0(NW.jun26.omBeds)} in hospitals it operates and maintains for others (O&M, including the 2,235-bed Kasturba Hospital at Manipal). Of the owned beds, ${n0(NW.jun26.operationalBeds)} were in use. It employs 24,700+ people and works with 11,000+ doctors. Almost all revenue is patient care (in-patients ~70%+ of the market's value); HealthMap, a diagnostics business inside government hospitals, adds ~₹59 cr a quarter.` },
    { p: 'Payors (FY26): cash 30%, insurance and third-party administrators 50%, government schemes 14%, others 6% (RHP). International patients are ~3% of revenue. Digital channels brought ~₹710 cr of revenue (23%) in Q1FY27.' },
    { exhibit: { type: 'table', title: 'The network at Jun-2026', head: ['Region', 'Hospitals', 'Licensed beds', 'Notes'], wide: [3], rows: NW.regions.map(r => [r[0], r[1], n0(r[2]), r[3]]), source: 'Q1FY27 presentation p.7' } },
    { pair: [
      { type: 'hbar', title: 'Three metro strongholds', unit: 'Licensed beds, Jun-2026', x: NW.metros.map(m => `${m[0]} (${m[1]} hospitals)`), series: [{ name: 'Beds', values: NW.metros.map(m => m[2]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.7' },
      { type: 'column', title: 'Karnataka\'s share of revenue is falling as the network spreads', unit: 'Share of revenue from Karnataka hospitals (%)', x: NW.karnatakaRevenueShare.map(r => r[0]), series: [{ name: 'Karnataka', values: NW.karnatakaRevenueShare.map(r => r[1]), fmt: 'pct' }], labels: 'all', source: 'RHP risk factor 1' },
    ] },
    { callout: '**What makes it different:** no other private chain leads in three metros (Bengaluru, Kolkata, Pune), and over half of its beds are outside metros. The cost is a lower average price per bed-day than Max or Medanta, which concentrate on Delhi NCR and Mumbai.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From one Bengaluru hospital (1991) to India\'s largest network, built by acquisition',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened'], wide: [1], rows: C.history, source: 'RHP (via Axis Capital IPO note p.7); Q1FY27 presentation and call; Business Standard 5-Aug-2026' } },
    { p: `**The IPO (Jul-Aug 2026).** Price ₹590 (band ₹560-590); ₹8,000.22 cr fresh issue (13.56 cr new shares) and an offer for sale of 2.16 cr shares (₹1,275 cr) by Temasek's Imperius, the Pai family's MEMG India, TPG and four other investors. Subscribed 3.27x; anchors took ₹4,167 cr. Shares rose from 117.98 cr to 131.54 cr (+11.5%). Uses: ₹5,553 cr to repay the Sahyadri NCDs, ₹574 cr to buy Sahyadri's minority shareholders, the rest (at most 25% of the gross) for general purposes. The stock opened at ₹652 and closed ₹708.3 on ${X.ASOF_TXT} (+20% on the issue price).` },
    { callout: '**Impact on our numbers:** we put the Mar-2026 balance sheet on a pro forma basis for the IPO and use 131.54 cr shares throughout (FY26 EPS pro forma ₹6.78 against ₹7.71 reported on the pre-IPO count). Sahyadri is in FY26 for six months only, which flatters FY27E growth by ~6-7 points.' },
  ],
};

const I = D.industry;
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian hospitals: a ₹7.7 trillion market growing 10-12% a year, still fragmented',
  blocks: [
    { p: `CRISIL (quoted in the RHP) puts India's healthcare delivery market at ${I.marketFY26}. ${I.ipShare}. ${I.privateShare}. ${I.fragmentation}, so large chains can keep taking share. By specialty: ${I.specialtyMix}. ${I.geography}: growth outside metros is faster, helped by rising insurance cover and government schemes.` },
    { exhibit: { type: 'table', title: 'How Manipal compares with the largest listed chains (FY26, company definitions)', head: ['', 'Manipal', 'Apollo', 'Fortis', 'Max'], rows: [
      ['Revenue (₹ cr)', '10,336', '25,229', '9,128', '10,065'], ['Licensed beds', '13,037', '10,970', '6,100', '6,131'], ['Occupancy', '64%', '67%', '68%', '76%'],
      ['ARPOB (₹/day)', '68,938', 'n.a.', '68,767', '77,800'], ['ALOS (days)', '2.78', '3.17', '4.21', '4.10'], ['Adj. EBITDA margin', '25.6%', '14.9% (incl. pharmacy)', '23.4%', '26.2%'],
      ['Government payors', '14%', '9%', '21%', '22%'],
    ], source: 'RHP peer comparison (Axis Capital IPO note p.12-13); peer figures as reported in the RHP' } },
    { callout: '**So what:** Manipal is the biggest by beds but not by revenue per bed. Its ARPOB is close to Fortis and ~11% below Max, its occupancy is lower than both, and its very short stays are the efficiency edge.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Manipal? Yes, mostly through volumes',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwind vs what Manipal shows', head: ['Tailwind', 'Evidence at Manipal', 'Verdict'], wide: [1], rows: [
      ['More insured patients, more complex care', `CONGO-R 61.6% (FY24) → 64.3% (FY26) → ${Q1.congoRPct}% (Q1FY27); insurance ~50% of IP revenue`, 'Reaches it'],
      ['Volume growth in tier-2/3 cities', 'IP volumes +26% a year FY24-26; Rest of India revenue +31% in Q1FY27 (occupancy 72%)', 'Reaches it'],
      ['Pricing (ARPOB) +5-8% a year', 'ARPOB +2.5% FY24-25, +8.9% FY26; Q1FY27 ex-Sahyadri +8.7%', 'Mostly'],
      ['Consolidation by large chains', 'Four acquisitions since 2021; Sahyadri is the largest', 'Yes, but at a price (returns)'],
      ['Government schemes (PM-JAY etc.)', '14% of revenue; slow collections hurt Q1 margins', 'Mixed'],
    ], source: 'RHP; Q1FY27 presentation and call; GAM Research' } },
  ],
};

module.exports = { business, history, industry, tailwind };
