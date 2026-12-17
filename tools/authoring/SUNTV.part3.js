// Sun TV report, part 3: broadcasting, movies, cricket franchises, moat.
const X = require('./SUNTV.ctx');
const { C, D, AS, F, n0, n1, pc, SA, SQ, QL, yr, RP, CK, DEALS, seg, lines, SRH, LEEDS, PARTS, MULT, shares, price, mcap } = X;
const Y = yr('FY26'), Y5 = yr('FY25'), L5 = SA.map(a => a.fy), FY = F.years;
const BL = AS.businessLines, g = (k, i) => pc(BL.growth[k][i]);
const AR = 'Annual reports FY23, FY25, FY26; GAM estimates';
const cp = q => q.cricketIncome - q.cricketCosts;

const broadcasting = {
  id: 'broadcasting', nav: 'Broadcasting', kicker: 'Business line 1', title: 'Broadcasting: subscription is growing on price, advertising is shrinking, and the margin fell in FY26',
  blocks: [
    { p: `Broadcasting (advertising, subscription and a little content trading) brought in ₹${n0(Y.tvRev)} cr in FY26, ${Math.round(Y.tvRev / Y.rev * 100)}% of revenue, almost exactly the ₹${n0(Y5.tvRev)} cr of FY25. Inside that flat total, subscription rose ₹${n0(Y.sub - Y5.sub)} cr and advertising fell ₹${n0(1445.7 - Y.ad)} cr.` },
    { p: `**Advertising.** Income peaked at ₹${n0(yr('FY23').ad)} cr in FY23 and was ₹${n0(Y.ad)} cr in FY26. The standalone figure has been stuck near ₹280-290 cr a quarter for five quarters (₹${n1(SQ.at(-1).adSa)} cr in Q1FY27, −2.6% on a year earlier). The cause is industry-wide: Motilal Oswal (12-Aug-2026) calls the "gradual shift in FMCG ad spends toward digital platforms" a structural headwind for TV broadcasters. We forecast ${g('ad', 0)} / ${g('ad', 1)} / ${g('ad', 2)} for FY27-29E.` },
    { p: `**Subscription.** Income rose ${n1((Y.sub / Y5.sub - 1) * 100)}% to ₹${n0(Y.sub)} cr in FY26 and domestic subscription grew 3.3% in Q1FY27. Growth comes from price and from collecting more of what is due, because the number of paying homes is falling. We forecast ${g('sub', 0)} / ${g('sub', 1)} / ${g('sub', 2)}. **One disclosure needs watching:** subscription income billed to distributors the promoter controls or influences was ₹${n0(RP.subscriptionViaPromoterEntities.FY26)} cr in FY26 (${Math.round(RP.subscriptionViaPromoterEntities.FY26 / Y.sub * 100)}% of the total) against ₹${n0(RP.subscriptionViaPromoterEntities.FY25)} cr in FY25, and pay-channel charges paid to them rose from ₹${n0(RP.payChannelChargesToThem.FY25)} cr to ₹${n0(RP.payChannelChargesToThem.FY26)} cr. The annual report does not explain the change; it reads like a shift of distribution to group agents, not new revenue (see Governance).` },
    { pair: [
      { type: 'column', title: 'Broadcasting revenue: flat in total, with the mix moving to subscription', unit: '₹ crore; FY27-29E = GAM', x: [...L5, ...FY], series: [{ name: 'Subscription', values: [...SA.map(a => a.sub), ...lines.sub], fmt: 'num' }, { name: 'Advertising', values: [...SA.map(a => a.ad), ...lines.ad], fmt: 'num' }], labels: 'all', source: AR },
      { type: 'line', title: 'Standalone advertising and domestic subscription by quarter', unit: '₹ crore', x: QL, series: [{ name: 'Domestic subscription', values: SQ.map(q => q.subDomSa), fmt: 'num' }, { name: 'Advertising', values: SQ.map(q => q.adSa), fmt: 'num' }], labels: 'all', min: 200, max: 550, source: 'Results filings and press reports of them' },
    ] },
    { exhibit: { type: 'table', title: 'Broadcasting: our estimates (₹ crore)', head: ['', 'FY25', 'FY26', ...FY], rows: [
      ['Advertising and slots', n0(Y5.ad), n0(Y.ad), ...lines.ad.map(n0)],
      ['Subscription', n0(Y5.sub), n0(Y.sub), ...lines.sub.map(n0)],
      { hl: true, cells: ['**Broadcasting revenue**', `**${n0(Y5.tvRev)}**`, `**${n0(Y.tvRev)}**`, ...seg('tv').revenue.map(v => `**${n0(v)}**`)] },
      ['EBITDA (our split; see note)', n0(Y5.tvEb), n0(Y.tvEb), ...seg('tv').adjEbitda.map(n0)],
      ['EBITDA margin', n1(Y5.tvEb / Y5.tvRev * 100) + '%', n1(Y.tvEb / Y.tvRev * 100) + '%', ...seg('tv').adjEbitda.map((v, i) => n1(v / seg('tv').revenue[i] * 100) + '%')],
    ], source: 'AR FY25, FY26; GAM estimates. The company reports one segment. Broadcasting EBITDA = company EBITDA less the cricket profit the company states and less movie income at an assumed 90% margin (film cost is amortised below EBITDA). Content trading (₹4 cr) is inside revenue.' } },
    { callout: `**So what:** on our split, broadcasting EBITDA fell from ₹${n0(Y5.tvEb)} cr to ₹${n0(Y.tvEb)} cr in FY26 on the same revenue, because programme and carriage costs rose. We assume revenue stays about flat and the margin holds near that level (${n1(seg('tv').adjEbitda[0] / seg('tv').revenue[0] * 100)}% in FY27E, ${n1(seg('tv').adjEbitda[2] / seg('tv').revenue[2] * 100)}% in FY29E). This is the part of Sun TV that the market's low multiple is about.` },
  ],
};

const movies = {
  id: 'movies', nav: 'Movies', kicker: 'Business line 2', title: 'Movies: one Rajinikanth film can add ₹300-400 cr of revenue to a year, and then it is gone',
  blocks: [
    { p: `Sun Pictures makes one or two large Tamil films a year. Movie income was ₹${n0(yr('FY24').movies)} cr in FY24 (Jailer), ₹${n0(Y5.movies)} cr in FY25 and ₹${n0(Y.movies)} cr in FY26 (Coolie, released August 2025). ₹${n0(149.39)} cr of the FY26 income came through a promoter-group distributor, Sun Business Solutions. ${C.movies.accounting}` },
    { p: `${C.movies.jailer2} We assume movie income of ₹${n0(seg('movies').revenue[0])} cr in FY27E and ₹${n0(seg('movies').revenue[1])} cr a year after that, the average of a big-film year and an ordinary one. Films under production stood at ₹${n0(C.balanceMar26.intangiblesUnderDevelopment)} cr on the balance sheet at March 2026; that cost will be amortised when the films release.` },
    { callout: `**How to read the numbers.** A film's income sits in EBITDA and its cost sits in amortisation, so EBITDA overstates what films earn. Q2FY26 shows it: EBITDA ₹${n0(SQ[1].ebitda)} cr and depreciation and amortisation ₹${n0(SQ[1].dep)} cr, against about ₹100 cr in other quarters. The company does not disclose profit by film. We value movie EBITDA at the same ${MULT.base}x as broadcasting, which comes to ₹${n0(PARTS.perShare.core - seg('tv').adjEbitda.slice(1).reduce((s, v) => s + v, 0) / 2 * MULT.base / shares)} a share; that is generous for a hit-driven business, and small.` },
  ],
};

const cricket = {
  id: 'cricket', nav: 'Cricket franchises', kicker: 'Business line 3', title: `Cricket: three teams that earned ₹${n0(Y.cricketProfit)} cr before tax in FY26, and an IPL team others would pay far more for`,
  blocks: [
    { p: `${CK.teams}. Most of an IPL team's income is its one-tenth share of the league's central pool (media rights and league sponsors); the rest is team sponsorship, tickets and prize money. Income more than doubled in FY24 when the 2023-27 media-rights cycle began, and has been flat since: ₹${n0(CK.annual[2].income)} cr, ₹${n0(CK.annual[3].income)} cr, ₹${n0(CK.annual[4].income)} cr.` },
    { exhibit: { type: 'table', title: 'Cricket franchises: income and costs as the company states them (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Income', n0(Y5.cricketIncome), n0(Y.cricketIncome), n0(SQ[0].cricketIncome), n0(SQ.at(-1).cricketIncome)],
      ['Corresponding costs', n0(Y5.cricketCosts), n0(Y.cricketCosts), n0(SQ[0].cricketCosts), n0(SQ.at(-1).cricketCosts)],
      { hl: true, cells: ['**Profit before tax and overheads**', `**${n0(Y5.cricketProfit)}**`, `**${n0(Y.cricketProfit)}**`, `**${n0(cp(SQ[0]))}**`, `**${n0(cp(SQ.at(-1)))}**`] },
      ['Margin', Math.round(Y5.cricketProfit / Y5.cricketIncome * 100) + '%', Math.round(Y.cricketProfit / Y.cricketIncome * 100) + '%', Math.round(cp(SQ[0]) / SQ[0].cricketIncome * 100) + '%', Math.round(cp(SQ.at(-1)) / SQ.at(-1).cricketIncome * 100) + '%'],
    ], source: 'Notes to the FY26 and Q2FY26 results; Q1FY27 results as reported on 12-Aug-2026. All three teams together; FY26 includes Sunrisers Leeds from 28-Jul-2025' } },
    { p: `Q1FY27 was strong: income ₹${n0(SQ.at(-1).cricketIncome)} cr against ₹${n0(SQ[0].cricketIncome)} cr and profit ₹${n0(cp(SQ.at(-1)))} cr against ₹${n0(cp(SQ[0]))} cr, which Motilal Oswal puts down to a larger central pool and a better season on the field. We forecast cricket revenue of ₹${n0(seg('cricket').revenue[0])} / ₹${n0(seg('cricket').revenue[1])} / ₹${n0(seg('cricket').revenue[2])} cr at a ${AS.segments.find(s => s.key === 'cricket').marginPct[0]}% margin, falling to ${AS.segments.find(s => s.key === 'cricket').marginPct[2]}% in FY29E. ${DEALS.mediaRights} FY29E is the first year of the next cycle, so we assume no growth in it.` },
    { h: 'What the IPL team is worth' },
    { exhibit: { type: 'table', title: 'Two IPL teams changed hands in 2026', head: ['Team', 'Value', 'Buyer', 'Date'], wide: [2], rows: [
      ['Royal Challengers Bengaluru', `${DEALS.rcb.usd} (about ₹${n0(DEALS.rcb.value)} cr)`, DEALS.rcb.buyer, DEALS.rcb.date],
      ['Rajasthan Royals', `${DEALS.rr.usd} (about ₹${n0(DEALS.rr.value)} cr)`, DEALS.rr.buyer, DEALS.rr.date],
      { hl: true, cells: ['**Sunrisers Hyderabad in our base case**', `**₹${n0(SRH.base)} cr**`, 'The lower of the two (Rajasthan Royals) less our standard 20% discount', '30-Sep-2026'] },
    ], source: 'Business Today (3-May-2026) and other press reports. We have not seen the sale agreements; the reports do not say whether the Rajasthan Royals price includes its sister teams abroad' } },
    { p: `These prices are about 24-25 times the FY26 income of all three of Sun TV's teams together, and more than 60 times their profit. Buyers are paying for scarcity (ten teams, no relegation, a share of rights that has risen with each cycle) and for owning a trophy. Whether that is sensible is a fair question; that two unrelated groups paid it within six weeks is a fact. We take the lower price and deduct 20%, our standard discount for an asset valued off market prices inside an operating company, since Sun TV has not said it will sell or separate the team. That gives ₹${n0(SRH.base)} cr, ₹${n0(SRH.base / shares)} a share and ${Math.round(SRH.base / mcap * 100)}% of the market value at ₹${n0(price)}. Sunrisers Leeds goes in at its July 2025 cost (₹${n0(LEEDS.base)} cr). Sunrisers Eastern Cape is not valued separately.` },
    { callout: `**The whole call rests here.** Motilal Oswal values the IPL team at ₹${n0(SRH.mofsl)} cr (7x revenue) and Elara, in February, at ₹${n0(SRH.elara)} cr (28x earnings). On Motilal Oswal's figures our method gives ₹${n0(X.altTp.srhMofsl)}; on a multiple of what the teams earn, ₹${n0(X.altTp.srhEarnings)}. The Valuation chapter shows each as a row.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: still the leader in Tamil television, in a market that is losing viewers and advertisers',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Strength', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(c => String(c).replace(/Rs/g, '₹'))), source: 'AR FY26; FICCI-EY 2026; press reports of the 2026 team sales; GAM Research' } },
    { p: `**Honest verdict.** Sun TV has a real moat in its languages: the leading channel and a deep library that distributors need to carry. But a moat protects a share of a market, and this market is shrinking. The evidence is in the numbers: advertising income down 15% in three years, EBITDA margin down from 64% to 50%, and return on capital down from above 40% to 16% (though much of that last fall is idle cash). The IPL team is a different kind of asset: scarce, and worth more to a buyer than its earnings suggest. We rate the competitive position **AMBER**.` },
  ],
};
module.exports = { broadcasting, movies, cricket, moat };
