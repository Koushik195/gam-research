// Gujarat Energy report, part 2: what the company does, the merger and what the numbers cover, industry, tailwind test.
const X = require('./GUJENERGY.ctx');
const { C, A26, n0, n1, sh, F } = X;
const share = k => `${Math.round(A26[k] / A26.segEbitda * 100)}%`;
const fmtD = d => { const [y, m, dd] = d.split('-'); return `${+dd}\u00a0${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}\u00a0${y}`; };

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'India\'s largest city gas company, now joined to a gas trader',
  blocks: [
    { p: `Gujarat Energy sells gas to vehicles, homes, shops and factories through its own pipes. It holds 27 city gas licences in six states and one union territory, with 844 CNG stations, 24.8 lakh homes and about 4,500 factories on ~45,900 km of pipe (June 2026). Since the merger it also buys and resells gas in bulk: about 12 mmscmd on average over five years, third in India. Two smaller businesses produce oil and gas, and wind power (124 MW).` },
    { exhibit: { type: 'table', title: 'Four businesses, FY26', head: ['Business', 'What it does', 'Revenue (₹ cr)', 'EBITDA (₹ cr)', 'Share of EBITDA'], wide: [1], rows: [
      ['City gas', 'CNG for vehicles (39% of volume), gas for industry (49%), homes and shops (11%). 8.69 mmscmd', n0(A26.cgdRev), n0(A26.cgdEbitda), share('cgdEbitda')],
      ['Gas trading', 'Buys LNG cargoes and Indian gas and sells to its own city gas arm, fertiliser makers, power plants and other city gas firms. 10.19 mmscmd', n0(A26.trdRev), n0(A26.trdEbitda), share('trdEbitda')],
      ['Oil and gas production', 'Stakes in 16 blocks, 11 of them producing, mostly small fields in Gujarat', n0(A26.epRev), n0(A26.epEbitda), share('epEbitda')],
      ['Wind power', '79 turbines, 123.9 MW, sold under long contracts', n0(A26.windRev), n0(A26.windEbitda), share('windEbitda')],
    ], source: 'Annual report FY26, note 57; Q1FY27 presentation. City gas revenue after excise; trading revenue is outside sales only.' } },
    { p: 'It also owns stakes in unlisted companies, at ₹2,158 cr of book value: Sabarmati Gas (49.94%, city gas), GSPC LNG (36.80%, the Mundra terminal) and two gas power plants that barely run. Only Sabarmati earns money. The chapter on other assets covers them.' },
    { callout: '**So what:** city gas is 58% of segment EBITDA and trading 40%. The two depend on each other: 8.9 of the 12.2 mmscmd traded in the June quarter went to the company\'s own city gas customers.' },
  ],
};

const history = {
  id: 'scheme', nav: 'The merger and what the numbers cover', kicker: 'Corporate actions', title: 'Three companies folded in, the pipelines taken out: which numbers can be compared',
  blocks: [
    { p: `Until May 2026 the state held its gas businesses in a chain: GSPC (trading, production) was the parent of GSPL (pipelines), which owned 54% of Gujarat Gas. The scheme removed the chain. GSPC, GSPL and GSPC Energy merged into Gujarat Gas, and the pipelines moved to a new company, **GSPL Transmission**, whose shares went straight to our shareholders.` },
    { exhibit: { type: 'table', title: 'The scheme, step by step', head: ['Date', 'Event', 'What it means'], wide: [1, 2], rows: [...C.scheme].sort((a, b) => a.date.localeCompare(b.date)).map(s => [fmtD(s.date), s.event.replace(/Rs/g, '₹'), s.effect.replace(/Rs/g, '₹')]), source: 'Annual report FY26, notes 1, 58 and 59; record-date filing of 19-Jun-2026; listing approval of 28-Sep-2026 (summary of the BSE filing); NSE close 30-Sep-2026' } },
    { exhibit: { type: 'table', title: 'What each set of numbers covers', head: ['Period', 'City gas', 'Trading, E&P, wind', 'Gas pipelines', 'How we use it'], wide: [4], rows: [
      ['Up to FY24 (Screener)', 'Yes', 'No', 'No', 'Old Gujarat Gas. Shown for city gas trends only'],
      ['FY25 P&L, restated', 'Yes', 'Yes', 'Shown separately (₹722 cr of profit)', 'Comparable, using profit from continuing operations'],
      ['FY25 balance sheet and cash flow', 'Yes', 'Yes', '**Included**', 'Not comparable with FY26'],
      ['FY26 and all its quarters', 'Yes', 'Yes', 'No', 'Our base year. EPS ₹24.50'],
      ['Q1FY27', 'Yes', 'Yes', 'No', 'Same basis as FY26'],
      ['December 2025 quarter on Screener', 'Yes', 'No', 'No', 'Old Gujarat Gas. Replaced by FY26 less the other three quarters'],
    ], source: 'Annual report FY26, notes 57-59; Motilal Oswal 12-Aug-2026 (same December quarter figures); GAM Research' } },
    { bullets: [
      `**Share count:** 68.84 cr old shares, less 37.29 cr held by GSPL and cancelled, plus 62.27 cr new shares = **${X.n2(sh)} cr**. All per-share numbers here use it.`,
      '**Share price:** Screener has scaled down prices before 2-Jul-2026 by about 13% for the pipeline shares. We checked the size of this adjustment at three year-ends. The exact ex-date was not in a filing we could read; we use the record date.',
      '**Pipelines:** Gujarat Energy owns no part of GSPL Transmission. Anyone who held our shares on 2-Jul-2026 already has those shares (worth ₹48 for each Gujarat Energy share at the 30-Sep-2026 close). Our target does not include them.',
      '**Tax:** GSPC brought old losses into the merger. That created a ₹1,250 cr tax credit in FY25 and an expected refund of about ₹900 cr, which management says is at least a year away.',
    ] },
    { callout: '**So what:** one clean full year (FY26), one restated year and one quarter are enough to value the company. They are not enough to judge how it performs in a normal year.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'City gas: steady growth in cars and homes, a price fight in factories',
  blocks: [
    { p: 'A city gas company gets a licence for an area, lays pipes and has a period in which nobody else may sell there. Vehicles and homes are steady customers. CNG is about 46% cheaper than petrol and 25% cheaper than diesel (company, August 2026), and the government wants homes to move from LPG cylinders to piped gas. Factories are different: they compare gas with propane, coal and steam every month.' },
    { p: 'The government gives cheap domestic gas (APM gas) first to homes and CNG, but the allocation is being cut step by step. It met about 23% of the company\'s city gas needs in FY26 and 14% in the June quarter, when factories used much more. New-well gas gave 6%, long-term contracts 9%. The other 69% came from spot LNG and from the company\'s own trading arm.' },
    { p: 'In March 2026 the conflict in West Asia stopped LNG cargoes from Qatar. CARE expects them to stay suspended until October or November. Spot LNG was near US$20 per mmBtu in August. Propane supply was hit harder at first, so tile makers in Morbi had to buy gas. That is why the June quarter was so strong.' },
    { exhibit: { type: 'hbar', title: 'Where city gas came from, June 2026 quarter', unit: '% of city gas volume', x: ['Spot LNG and own trading arm', 'APM gas', 'Long-term LNG', 'New-well gas', 'GAIL pool gas'], series: [{ name: 'Share', values: [69, 14, 9, 6, 2], fmt: 'pct0' }], labels: 'all', source: 'Management, Q1FY27 call (12-Aug-2026)' } },
    { callout: '**So what:** the steady half of the business (CNG and homes) depends on government gas that is shrinking. The other half depends on the gap between LNG and propane prices. Long-term LNG from 2028 should help both.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the push for gas reach this company\'s profit? Yes for CNG, not yet for factories',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches profit?', 'Evidence'], wide: [2], rows: [
      ['More CNG vehicles', 'Yes', 'CNG volume up from 1.99 mmscmd in FY22 to 3.43 in FY26 and 3.76 in Q1FY27 (+13%). 75 new stations planned in FY27'],
      ['Homes moving from LPG to piped gas', 'Slowly', '59,000 homes added in the June quarter, but homes are only 6-9% of volume'],
      ['Factories moving to cleaner fuel', 'No', 'No rule forces it. Industrial volume fell from 7.91 mmscmd (FY22) to 4.29 (FY26) as Morbi went to propane'],
      ['Cheaper LNG from 2028', 'Not yet', 'About 2 mt a year under contract now; management wants at least 4 mt by 2030'],
      ['One company instead of three', 'Partly', 'Lower tax from old losses and one buying desk. City gas margin per unit has not risen'],
    ], source: 'Q1FY27 call and presentation; annual reports; GAM Research' } },
    { callout: `**Verdict:** CNG is a real and steady tailwind. We have it growing about 9-10% a year after FY27E, below the 12-13% management expects, because licences are opening to rivals. Industrial gas is a price trade, not a growth story. We hold total city gas volume at ${n1(X.CB.vol[1])} mmscmd in FY28E.` },
  ],
};

module.exports = { business, history, industry, tailwind };
