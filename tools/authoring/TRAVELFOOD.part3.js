// Travel Food Services report, part 3: concessions and renewal risk (the airport book), the Delhi T3 change, the joint ventures.
const X = require('./TRAVELFOOD.ctx');
const { C, F, n0, n1, FY26, build, YRS } = X;
const CO = C.concessions, JV = C.jointVentures.list, jv = re => JV.find(j => re.test(j.name));
const t3 = CO.items.find(i => /T3/.test(i.airport));

const concessions = {
  id: 'concessions', nav: 'Concessions & renewals', kicker: 'The airport book', title: 'Five airports made 86% of revenue with 3.5 years left on average: renewals are the whole story',
  blocks: [
    { p: `${CO.summary} **The concentration is the main risk in this stock.** At Mar-2025 Bengaluru, Chennai, Delhi, Kolkata and Mumbai made 85.94% of revenue, and Mumbai plus Delhi alone 32.58%. Airports run by Adani and GMR (outside the ventures) made 37%. The company does not disclose revenue by airport, so we cannot say which single airport is the largest; Bengaluru, Chennai and Kolkata together were about 53% of FY25 revenue (our arithmetic: 85.94% less 32.58%).` },
    { exhibit: { type: 'table', title: 'Where TFS stands at its main airports (to 30-Sep-2026)', head: ['Airport', 'Status and tenure'], wide: [1], rows: CO.items.map(i => [`**${i.airport}**`, `${i.status}${i.fy26 ? ` FY26: ${i.fy26}.` : ''}`]), source: 'RHP (1-Jul-2025) pp.40-45, 208-210; AR FY26; Q3FY26 deck; Q4FY26 and Q1FY27 calls; GMR Airports filing (via Angel One, 24-Sep-2026); Kotak PCG (17-Aug-2026)' } },
    { h: 'Delhi T3: kept the airport, halved the stake' },
    { p: `TFS Delhi T3 (TFS 60%, Delhi International Airport 40%) earned revenue of ₹${n0(X.BL.base.t3)} cr and profit of ₹32.7 cr in FY26. Its contract ran to 30-Sep-2026. On 23-Sep-2026 GMR Airports said that GMR Hospitality (GHL), its venture with TFS (GMR 70%, TFS 30%), was selected for the new T3 licence, which runs to May-2036 and can be extended by ten years; GMR put the licence fee at ~₹49 cr for FY27 and ~₹109 cr for FY28. The CEO said on 14-Aug-2026 that the tender "is for a larger set of outlets than what we currently had in T3" and that margins are similar whether TFS operates directly or through a venture. **What it does to our numbers:** T3 leaves consolidated revenue from October 2026 (we keep half a year, ₹${n0(build[0].t3)} cr, in FY27E), and TFS's share of its profit falls from 60% to 30%, now booked in the joint-venture line. The minority (DIAL's 40%) also disappears. On our estimates (not company figures) the owners lose about ₹10 cr of profit a year (~2% of EPS) until the larger T3 ramps up, but reported revenue drops ~13%: FY28E revenue grows only {{F.salesGrowth.1|pct}}.` },
    { pair: [
      { type: 'stacked', title: 'Revenue: the rest grows ~15%; T3 drops out', unit: '₹ crore; FY27E-29E GAM', x: ['FY26', ...YRS], series: [{ name: 'Everything except Delhi T3', values: [X.BL.base.exT3, ...build.map(r => r.exT3)].map(Math.round), fmt: 'num' }, { name: 'Delhi T3 (consolidated until Sep-2026)', values: [X.BL.base.t3, ...build.map(r => r.t3)].map(Math.round), fmt: 'num' }], minLabel: 100, source: 'AR FY26 p.251; GAM estimates' },
      { type: 'column', title: 'Renewal record: 21 of 22 expiring concessions kept in FY23-25', unit: 'Number of airport concessions', x: ['FY23', 'FY24', 'FY25'], series: [{ name: 'Expired', values: [6, 6, 4], fmt: 'num' }, { name: 'Renewed', values: [6, 5, 4], fmt: 'num' }], labels: 'all', source: 'RHP p.208 (renewal rate since 2009: 93.94%)' },
    ] },
    { h: 'Chennai and Kolkata: the next test' },
    { p: 'TFS has been the only F&B and lounge concessionaire at Chennai and Kolkata, both run by the Airports Authority of India, since 2014. Management said on 14-Aug-2026 that they come up for renewal at the end of March 2027 and early in Q1FY28. Kotak calls them "a key determinant of FY28E PAT". Our base case assumes TFS keeps both, but on tougher terms: this is one reason we hold the EBITDA margin at {{F.ebitdaMargin.1|pct}} in FY28E rather than returning to 39%. Losing one of them is our bear case.' },
    { callout: '**What we cannot see:** the company does not disclose revenue, margin or expiry by airport. We cannot size Chennai or Kolkata, so the valuation chapter shows the loss of "an airport worth 15% of revenue" as an illustration, not an estimate.' },
  ],
};

const ventures = {
  id: 'ventures', nav: 'Joint ventures', kicker: 'Joint ventures & associates', title: `The ventures earned ₹${n1(FY26.jvShare)} cr in FY26, 15% of profit; Semolina (Adani) is most of it`,
  blocks: [
    { p: `TFS accounts for its ventures with the equity method: their revenue and EBITDA are not in TFS's, only its share of their profit after tax (₹${n1(FY26.jvShare)} cr in FY26, ₹${n1(FY26.jvShareFy25)} cr in FY25). Screener adds this share to "other income"; the company shows it as a separate line above profit before tax. **Semolina Kitchens** (24.99%; Adani Airport Holdings 50.02%) runs Mumbai, Navi Mumbai, Ahmedabad, Jaipur, Lucknow, Guwahati and Thiruvananthapuram: ₹${n0(jv(/Semolina/).rev100)} cr of revenue and ₹${n0(jv(/Semolina/).pat100)} cr of profit at 100% in FY26, of which TFS's share was ₹${n1(jv(/Semolina/).share26)} cr; TFS also earned ₹${n0(jv(/Semolina/).fee)} cr of management fees from it. **MALS** (44.4%), the Mumbai lounge company, stopped operating in May 2024 and now earns interest on its cash (TFS's share ₹${n1(jv(/MALS/).share26)} cr, down from ₹${n1(jv(/MALS/).share25)} cr). **GMR Hospitality** (30%) runs Hyderabad, Goa Mopa and, from August 2026, Bhogapuram; it barely broke even in FY26 and adds Delhi T3 from October. **SSP Malaysia** (49.9%) has a negative net worth, so no share is booked.` },
    { pair: [
      { type: 'hbar', title: 'FY26 share of profit by venture', unit: '₹ crore', x: ['Semolina Kitchens (24.99%)', 'MALS (44.4%, closed, cash)', 'GMR Hospitality (30%)', 'SSP TFS Hong Kong (49%)'], series: [{ name: 'Share', values: [FY26.jv.skl, FY26.jv.mals, FY26.jv.ghl, FY26.jv.hk], fmt: 'n1' }], labels: 'all', source: 'AR FY26 note 37 (pp.259-264)' },
      { type: 'column', title: 'Our joint-venture forecast', unit: 'Share of profit (₹ crore)', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Share of JVs', values: [47, 66, 70, 90, 105], fmt: 'num' }], labels: 'all', source: 'AR FY26; GAM estimates (in assumptions.json other income)' },
    ] },
    { callout: '**Why it matters for valuation.** P/E captures the ventures through EPS. EV/EBITDA does not: their profit is not in EBITDA and their book value (₹79 cr for Semolina, which earned TFS ₹56 cr in FY26) understates them. This is one reason the street uses P/E, and one reason we only use EV/EBITDA as a cross-check.' },
  ],
};

module.exports = { concessions, ventures };
