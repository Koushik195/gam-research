// Sun TV report, part 2: what the company does, history, industry, tailwind test.
const X = require('./SUNTV.ctx');
const { C, D, A, F, n0, n1, pc, SA, yr, b, F26, CK, DEALS } = X;
const Y = yr('FY26'), L5 = SA.map(a => a.fy), share = k => Math.round(Y[k] / Y.rev * 100);
const AR = 'Annual reports FY23, FY25, FY26 (consolidated revenue note)';
const IND = D.industry;

const business = {
  id: 'business', nav: 'What it does', kicker: 'Business', title: 'What Sun TV does: south India\'s biggest broadcaster, a film studio, three cricket teams and a large pile of cash',
  blocks: [
    { p: `${C.profile.what} It has ${n0(C.profile.employees)} employees. The company reports a single segment, so we use the revenue note to split the business into the three lines that matter.` },
    { exhibit: { type: 'table', title: 'Revenue by line, FY26 (₹ crore)', head: ['Line', 'FY26', 'Share', 'FY25', 'Change', 'How it earns'], wide: [5], rows: [
      ['Subscription', n0(Y.sub), share('sub') + '%', n0(yr('FY25').sub), pc((Y.sub / yr('FY25').sub - 1) * 100), 'Fees from cable and DTH operators for carrying the channels, export of programmes, and Sun NXT app subscriptions'],
      ['Advertising and broadcast slots', n0(Y.ad), share('ad') + '%', n0(1445.7), pc((Y.ad / 1445.7 - 1) * 100), 'Ad time sold on the channels and on FM radio; slots sold to programme producers'],
      ['Cricket franchises', n0(Y.cricket), share('cricket') + '%', n0(yr('FY25').cricket), pc((Y.cricket / yr('FY25').cricket - 1) * 100), 'Share of each league\'s media-rights and sponsorship pool, team sponsorship, tickets and prize money'],
      ['Movies', n0(Y.movies), share('movies') + '%', n0(yr('FY25').movies), 'Coolie', 'Theatrical distribution and sale of rights of films Sun Pictures produces'],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(Y.rev)}**`, '100%', n0(F26.revenueFY25), pc((Y.rev / F26.revenueFY25 - 1) * 100), 'FY25 as restated in AR FY26'] },
    ], source: 'AR FY26 note 22 (p206)' } },
    { pair: [
      { type: 'column', title: 'Subscription is now the largest line; advertising has shrunk three years running', unit: '₹ crore', x: L5, series: [{ name: 'Subscription', values: SA.map(a => a.sub), fmt: 'num' }, { name: 'Advertising', values: SA.map(a => a.ad), fmt: 'num' }], labels: 'all', source: AR },
      { type: 'column', title: 'Cricket income more than doubled in FY24; movies follow the release calendar', unit: '₹ crore', x: L5, series: [{ name: 'Cricket', values: SA.map(a => a.cricket), fmt: 'num' }, { name: 'Movies', values: SA.map(a => a.movies), fmt: 'num' }], labels: 'all', source: AR },
    ] },
    { p: `**How the money is made.** A serial or film is paid for once and sold several times: to advertisers, to cable and DTH operators, to the company's own app and to other platforms. Costs are largely fixed, so a channel that leads its market keeps most of each extra rupee. That is why the EBITDA margin was above 60% for years. Two things have changed. Advertisers are moving budgets to digital media, and the newer businesses (cricket, films) earn lower margins and need more capital.` },
    { callout: `**The fourth asset is cash.** Net cash and investments were ₹${n0(X.nc[2026])} cr at March 2026, a third of the market value. In FY26 treasury income (₹${n0(C.otherIncomeFY26.treasuryIncomeFY26)} cr) was about a quarter of profit before tax.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: a Tamil channel in 1993, an IPL team in 2012, a UK team in 2025',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What happened'], wide: [1], rows: C.history, source: 'Annual reports; exchange filings; press reports as cited in the research file' } },
    { p: `**Effect on the numbers.** Three events shape the financial history. (1) The IPL's 2023-27 media-rights sale lifted cricket income from ₹${n0(yr('FY23').cricket)} cr in FY23 to ₹${n0(yr('FY24').cricket)} cr in FY24. (2) Big Sun Pictures films make single years jump: movie income was ₹${n0(yr('FY24').movies)} cr in FY24 (Jailer), ₹${n0(yr('FY25').movies)} cr in FY25 and ₹${n0(Y.movies)} cr in FY26 (Coolie), and the film's cost is amortised in the release quarter. (3) The UK team cost ${CK.leeds.price.split(',')[0]} in July 2025; it sits on the balance sheet as a franchise right of ₹${n0(C.balanceMar26.franchiseRightLeeds)} cr that is not amortised. There have been no share issues, buybacks or bonus issues in the period; the share count is unchanged at 39.41 crore.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: television still reaches most homes, but its advertising and its paying homes are both shrinking',
  blocks: [
    { p: `${IND.tvHomes} ${IND.tvAd} These are all-India figures from the FICCI-EY report; regional channels in the south have held up better than Hindi and English ones, but the direction is the same. Sun's own advertising income fell ${Math.abs(Math.round((Y.ad / 1445.7 - 1) * 100))}% in FY26.` },
    { exhibit: { type: 'table', title: 'What is happening to each revenue pool', head: ['Pool', 'Direction', 'Evidence', 'What it means for Sun'], wide: [2, 3], rows: [
      ['TV advertising', 'Falling', 'Linear-TV advertising −10.3% in 2025, the fourth yearly fall (FICCI-EY)', 'Sun\'s advertising: ₹1,522 cr (FY23) to ₹1,292 cr (FY26); −2.6% in Q1FY27'],
      ['TV subscription', 'Falling for the industry', 'Pay-TV homes fell by 11 million in 2025; industry subscription revenue −8%', 'Sun\'s subscription rose 8.6% in FY26 after price increases; Q1FY27 domestic +3.3%'],
      ['Streaming', 'Growing', 'About 40 million connected TVs; JioHotstar, Netflix, Amazon and YouTube compete for viewing time', 'Sun NXT is small; the company does not disclose its subscribers'],
      ['Cricket rights', 'Plateau expected', IND.iplRights, 'The central pool is most of an IPL team\'s income; a flat renewal means flat income from 2028'],
      ['Films', 'Hit-driven', 'Budgets and star fees are rising', 'One or two big films a year; results swing with each'],
    ], source: 'FICCI-EY M&E report 2026 (as reported 24-Mar-2026); Media Partners Asia (24-Mar-2026); company filings' } },
    { p: `**Rivals.** ${IND.rivals} The largest rival is now JioStar, which owns the strongest competing channels in each southern language and the IPL broadcast and streaming rights. Zee has said it may bid for the next IPL rights.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the growth in Indian media is in digital and sport; only the cricket teams catch it',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach Sun TV?', head: ['Tailwind', 'Does it reach Sun?', 'Evidence'], wide: [2], rows: [
      ['Digital advertising growth', 'No', 'Advertising income down 15% in three years; no disclosed digital advertising revenue'],
      ['Streaming subscriptions', 'A little', 'Sun NXT is inside subscription income; size not disclosed'],
      ['Subscription price increases', 'Yes, for now', `Subscription +${n1((Y.sub / yr('FY25').sub - 1) * 100)}% in FY26; but the number of paying homes is falling`],
      ['Rising value of sports rights and teams', 'Yes', `Two IPL teams sold in 2026 for ₹${n0(DEALS.rr.value)} cr and ₹${n0(DEALS.rcb.value)} cr; Sun paid ₹85 cr a year for ten years for its franchise`],
      ['Regional-language content demand', 'Partly', 'Sun owns its serials and a film library in four languages; it sells some rights to other platforms'],
    ], source: 'Company filings; press reports of the 2026 team sales; GAM Research' } },
    { callout: `**Verdict:** the core television business faces a headwind, not a tailwind. The one part of Sun TV with the wind behind it is cricket, and its value sits in what a buyer would pay for the team more than in what the team earns (about ₹${n0(Y.cricketProfit)} cr before tax in FY26).` },
  ],
};
module.exports = { business, history, industry, tailwind };
