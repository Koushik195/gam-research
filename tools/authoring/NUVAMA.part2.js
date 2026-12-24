// Nuvama Wealth report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./NUVAMA.ctx');
const { C, A, b, n0, n1, Q1, FY26, SA } = X;
const P = C.profile;
const lakh = v => (v / 100000).toFixed(2);
const cg = (a, z, y) => Math.round((Math.pow(z / a, 1 / y) - 1) * 100);
const s0 = SA[0], s5 = SA.at(-1), s2 = SA[2];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Four businesses on one platform: wealth for the affluent and the very rich, asset services, capital markets and a young asset manager',
  blocks: [
    { p: `Nuvama (formerly Edelweiss Wealth Management) runs four businesses. **Wealth management** (₹${n0(Q1.wm)} cr of Q1FY27 revenue) has two arms. *Nuvama Wealth* serves ~${P.affluentClientsMn} mn affluent and high-net-worth clients through ~${n0(P.nwRms)} relationship managers and ~${n0(P.ewms)} external wealth managers (independent advisers who use its platform); it earns on managed products (MPIS: mutual funds, PMS and AIFs it distributes, ₹${n0(P.mpisAssetsCr)} cr), broking, and a ₹${n0(P.nwLoanBookCr)} cr loan book against securities. *Nuvama Private* serves ~${n0(P.families)} ultra-rich families and family offices through ~${P.npRms} senior bankers; it earns recurring fees on ₹${n0(P.npArrAssetsCr)} cr of ARR assets (advisory and managed accounts) and transactional fees on the rest of ₹${lakh(P.npClientAssetsCr)} lakh crore of client assets. **Asset services** (₹${n0(Q1.as)} cr) clears trades, holds custody and does fund accounting for ~${P.asClients} foreign portfolio investors, AIFs and brokers (₹${lakh(P.asAssetsCr)} lakh crore of assets); it earns fees and the interest on clients' cash collateral. **Capital markets** (₹${n0(Q1.cm)} cr) is institutional equities broking and research (~${P.ieClients} institutions), investment banking and fixed income. **Asset management** (₹${n0(Q1.am)} cr; AUM ₹${n0(P.amAumCr)} cr) runs private-market funds (commercial real estate, private credit) and listed-equity strategies, with a mutual fund to come.` },
    { pair: [
      { type: 'hbar', title: 'Client assets by business, Jun-2026', unit: '₹ \'000 crore', x: ['Nuvama Private', 'Asset services', 'Nuvama Wealth', 'Asset management'], series: [{ name: 'Assets', values: [P.npClientAssetsCr, P.asAssetsCr, P.nwClientAssetsCr, P.amAumCr].map(v => Math.round(v / 1000)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck pp.18-20, 25-42' },
      { type: 'hbar', title: 'Where Q1FY27 revenue came from', unit: '₹ crore, company (net) basis', x: ['Nuvama Wealth', 'Asset services', 'Nuvama Private', 'Capital markets', 'Asset management'], series: [{ name: 'Revenue', values: [Q1.nw, Q1.as, Q1.np, Q1.cm, Q1.am], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck pp.2-4' },
    ] },
    { callout: `**Why the mix matters.** Wealth is the steadier half: Q1FY27 wealth revenue rose ${Math.round((Q1.wm / Q1.wmPrev - 1) * 100)}% and its profit before tax ${Math.round((Q1.wmPbt / Q1.wmPbtPrev - 1) * 100)}%. Asset services and capital markets earned ₹${Q1.ascmPbt} cr of profit before tax in Q1FY27 (${Math.round(Q1.ascmPbt / Q1.opbt * 100)}% of the total) at a much lower cost-to-income, but depend on trading volumes, clients' collateral, deal flow and a few large foreign clients. The company does not split the profit of asset services and capital markets (Q1FY27 call).` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From Edelweiss\'s broking arm to a PAG-controlled listed company in 2023; a 1:5 split in Dec-2025',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'AR FY26; company decks and calls; Screener' } },
    { p: `**Effect on the numbers.** The listed entity took its present shape with the Sep-2023 demerger, so Screener's usable annual history starts in FY24 (earlier years belong to the pre-demerger company and show no EPS); company decks give segment figures back to FY21. Shares rose from ${n1(A.shares[0])} cr (FY24) to ${n1(A.shares[b])} cr (FY26) through employee stock options; every per-share figure is on the post-split basis (1:5, record date 26-Dec-2025). FY26 EPS ₹${X.n2(A.eps[b])} (Screener; AR basic ₹${FY26.epsBasic}, diluted ₹${FY26.epsDiluted}), dividend ₹${FY26.dps}.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian financial wealth is moving into managed products and advice; foreign investors and derivatives traders need clearing and custody',
  blocks: [
    { p: 'Nuvama sells to three pools of money. **Rich and affluent Indians** are moving savings from property, gold and deposits into listed shares, mutual funds, PMS and alternative funds, and the richest families into advisory accounts and private-market funds that pay recurring fees rather than commissions; Nuvama\'s wealth client assets grew ~19% a year over FY21-26 (company decks). **Foreign portfolio investors and trading firms** need a clearing member and custodian in India; their activity follows FPI flows, the derivatives market and SEBI\'s rules (the press reported in 2025 that Nuvama is the local trading partner of Jane Street, the subject of a SEBI case that year). **Companies and institutions** raise equity and debt and trade through institutional brokers; this pool is the most cyclical.' },
    { exhibit: { type: 'table', title: 'Who competes for the same clients', head: ['Business', 'Competitors', 'How they compete'], wide: [2], rows: [
      ['Private wealth (UHNI)', '360 ONE WAM, Kotak and other bank private banks, foreign banks, family offices', '360 ONE is the closest listed rival; banks lend cheaply and cross-sell; new firms hire bankers with their books'],
      ['Affluent wealth', 'Anand Rathi Wealth, bank wealth arms, IIFL Capital, Motilal Oswal, online brokers', 'Product shelf, RM reach and the external-adviser network'],
      ['Asset services', 'Custodian banks (global and Indian) and other professional clearing members', 'Service, technology and pricing for foreign investors and trading firms; banks compete with their balance sheets'],
      ['Capital markets', 'Kotak, ICICI Securities, Axis Capital, JM Financial, Motilal Oswal, IIFL Capital, foreign banks', 'Research, distribution to institutions, deal pipeline'],
    ], source: 'Q1FY27 deck and call; GAM Research (competitor lists are our classification)' } },
    { callout: '**Regulation.** Wealth products sit under SEBI\'s mutual-fund, PMS, AIF and investment-adviser rules, the lending arm under the RBI\'s NBFC rules, and clearing under the exchanges\' clearing corporations and SEBI\'s margin rules. Changes to derivatives rules or to how client collateral must be held (cash vs government securities) move asset-services revenue directly (Q1FY27 call). Two clearing disputes from 2020 are before the Supreme Court (governance chapter).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the growth of Indian wealth and markets reach Nuvama? Yes in wealth and asset services; asset management is behind its own aim',
  blocks: [
    { exhibit: { type: 'table', title: 'Aims set at listing vs what Nuvama delivered', head: ['Measure', 'Five-year aim (Sep-2023)', 'Nuvama, FY23 to FY26', 'Verdict'], rows: [
      ['Wealth client assets', '2-2.5x (15-20% a year)', `₹${n0(s2.nwAssets + s2.npAssets)} cr to ₹${n0(s5.nwAssets + s5.npAssets)} cr, ${cg(s2.nwAssets + s2.npAssets, s5.nwAssets + s5.npAssets, 3)}% a year`, 'On track'],
      ['Asset-services client assets', '2-2.5x', `₹${n0(s2.asAssets)} cr to ₹${n0(s5.asAssets)} cr (${(s5.asAssets / s2.asAssets).toFixed(1)}x); flat in FY26 after the client loss`, 'Ahead'],
      ['Asset-management AUM', '6-8x', `₹${n0(s2.amAum)} cr to ₹${n0(s5.amAum)} cr (${(s5.amAum / s2.amAum).toFixed(1)}x in three years; ₹${n0(P.amAumCr)} cr at Jun-2026)`, 'Behind'],
      ['Wealth revenue', '–', `₹${n0(s0.wm)} cr (FY21) to ₹${n0(s5.wm)} cr (FY26), ${cg(s0.wm, s5.wm, 5)}% a year`, 'Ahead of assets (better mix)'],
      ['Capital-markets revenue', '–', `₹${n0(s0.cm)} cr to ₹${n0(s5.cm)} cr (FY21-26), ${cg(s0.cm, s5.cm, 5)}% a year; −19% in FY26`, 'Cyclical'],
    ], source: 'Q1FY27 deck pp.47-49 (aims); company decks FY21-FY26; GAM arithmetic' } },
    { callout: '**Verdict: the tailwind reaches Nuvama in wealth and asset services**, faster than its own aims, and reaches revenue because more money moves into managed products. Asset management is well behind its 6-8x aim and loses money in FY27 (guided ~₹35-40 cr). Our forecasts grow wealth revenue ~15-16% a year and asset services ~16-25% (our view).' },
  ],
};

module.exports = { business, history, industry, tailwind };
