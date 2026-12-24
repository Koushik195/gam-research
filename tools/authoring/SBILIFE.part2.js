// SBI Life report, part B-2: the story in charts, what the company does, history.
const X = require('./SBILIFE.ctx');
const { C, n0, n1, n2, price, sh, H, ALL, NM, ser, ownMed, ownNow, peerMed, peerMove, factor, mult, V, SC, qlab, tpAt, evJun26, evJun27, evMar28, ST, K, Q1, multPost, multWide, chg, up, streetVal } = X;
const sorted = [...ST.brokers].sort((a, b) => a.target - b.target), D1 = C.distribution;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: `SBI Life's P/EV: ${n2(ownMed)}x median since 2021, ${n2(ownNow)}x now; our multiple ${mult}x`, unit: 'Price ÷ last published EV (x)', x: H.map(r => qlab(r.date)), series: [{ name: 'SBI Life', values: ser('SBILIFE').map(v => Math.round(v * 100) / 100), fmt: 'x' }], labels: 'last', min: 1, max: 3.6, lines: [{ v: Math.round(ownMed * 100) / 100, text: `Median ${n2(ownMed)}x`, color: '#cf8f1f' }, { v: mult, text: `Our multiple ${mult}x`, color: '#b4232a' }], source: 'BSE/NSE closes; SBI Life EV disclosures; 22 quarter-end points; GAM Research' },
      { type: 'line', title: 'All three private insurers de-rated; SBI Life the least', unit: 'P/EV ÷ own median since 2021', x: H.map(r => qlab(r.date)), series: ALL.map(k => ({ name: NM[k], values: ser(k).map(v => Math.round(v / peerMed[k] * 100) / 100), fmt: 'x' })), labels: 'last', lines: [{ v: 1, text: 'Own median' }], source: 'BSE/NSE closes; company EV disclosures; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: `How far each has fallen against its own median (30-Sep-2026)`, unit: 'P/EV now vs own median since Jun-2021', x: ALL.map(k => NM[k]), series: [{ name: 'Move', values: ALL.map(k => Math.round(peerMove[k] * 1000) / 10), fmt: 'pct' }], labels: 'all', highlight: 'SBI Life', source: `GAM Research. The two peers\' median (${chg(factor * 100)}) is the sector move we apply` },
      { type: 'waterfall', title: `Our target: ${mult}x on June-2027 embedded value`, unit: '₹ per share', x: ['EV Jun-26 × multiple', 'One year of EV growth', 'Target'], series: [{ name: '₹/share', values: [Math.round(V.parts[0].perShare), Math.round(V.parts[1].perShare), V.tp] }], fmt: 'num', totalFmt: 'num', source: `GAM Research; EV ₹${n0(evJun26)} cr (Jun-26) +17% = ₹${n0(evJun27)} cr` },
    ] },
    { pair: [
      { type: 'column', title: 'EV has compounded at about 17% a year', unit: 'IEV (₹ crore)', x: C.ev.filter(r => r.date >= '2022-03-31').map(r => qlab(r.date)), series: [{ name: 'EV', values: C.ev.filter(r => r.date >= '2022-03-31').map(r => r.ev), fmt: 'num' }], labels: 'ends', source: 'SBI Life results releases (half-yearly to FY24, quarterly from Jun-24)' },
      { type: 'line', title: 'Operating return on EV has slipped from 22.9% to 19.7%', unit: 'Operating RoEV (%)', x: K.map(k => k.fy), series: [{ name: 'Operating RoEV', values: K.map(k => k.opRoev), fmt: 'pct' }], labels: 'all', min: 15, max: 25, source: 'SBI Life releases; Motilal Oswal (24-Jul-2026) for FY21-FY25' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: the multiple', unit: `Value at each P/EV on Jun-27E EV, ₹; price ₹${n0(price)}`, x: ['1.50x (bear multiple, base EV)', `${mult}x (base)`, `${multWide}x (set widened to LIC and MFSL)`, '2.0x (today\'s own; bull multiple, base EV)', `${n2(ownMed)}x (own median, no sector move)`], series: [{ name: 'Value', values: [tpAt({ m: 1.5 }), tpAt(), tpAt({ m: multWide }), tpAt({ m: 2.0 }), tpAt({ m: ownMed })], fmt: 'inr' }], labels: 'all', highlight: `${mult}x (base)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; EV Jun-27E at 17% growth' },
      { type: 'hbar', title: 'We are below every broker: they pay 1.9-2.0x EV 18 months out', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'Share price', ...sorted.map(b => b.broker)], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, price, ...sorted.map(b => b.target)], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; broker targets standing on 30-Sep-2026 (see Street view)' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest private life insurer, built on State Bank of India\'s branches',
  blocks: [
    { p: `SBI Life sells life insurance: savings policies (unit-linked, participating and non-participating), protection (term and credit life), annuities and group products. State Bank of India owns 55.3% and is also its biggest distributor. In FY26 it wrote ₹${n0(C.fy26.gwp)} cr of gross premium and ₹${n0(C.fy26.ape)} cr of APE, and led the private market in individual rated premium with a ${C.fy26.privShareIRP}% share (${Q1.privShareIRP}% in Q1FY27). It manages ₹${n0(Q1.aum)} cr of policyholders\' and shareholders\' money (Jun-2026).` },
    { exhibit: { type: 'table', title: 'The business on 30-Jun-2026', head: ['Item', 'Q1FY27', 'FY26', 'Note'], wide: [3], rows: [
      ['APE (₹ cr)', n0(Q1.ape), n0(C.fy26.ape), `+${Q1.apeYoY}% in Q1 (group protection); individual rated premium +${Q1.irpYoY}%`], ['VNB (₹ cr) and margin', `${n0(Q1.vnb)} · ${Q1.vnbMargin}%`, `${n0(C.fy26.vnb)} · ${C.fy26.vnbMargin}%`, 'Guidance 26-28%'],
      ['APE mix: ULIP / non-par / par / protection / annuity and group savings', `${Q1.apeMix.ulip} / ${Q1.apeMix.nonPar} / ${Q1.apeMix.par} / ${Q1.apeMix.protection} / ${Q1.apeMix.annuity + Q1.apeMix.groupSavings}%`, 'ULIP 59% of APE', 'Unit-linked share falling'],
      ['Channel mix of APE: bancassurance / agency / others', `${Q1.channelMix.banca} / ${Q1.channelMix.agency} / ${Q1.channelMix.others}%`, '60 / 29 / 11%', 'SBI and regional rural banks make up most of banca'],
      ['Embedded value (₹ cr)', n0(evJun26), n0(C.fy26.ev), `₹${n0(Q1.evPerShare)} a share`], ['Net worth (₹ cr) · solvency', `${n0(Q1.netWorth)} · ${Q1.solvency}%`, `${n0(C.fy26.netWorth)} · ${C.fy26.solvency}%`, 'No debt'],
    ], source: 'SBI Life Q1FY27 release and investor presentation (24-Jul-2026), pp. 2-5 and 34; FY26 release (22-Apr-2026)' } },
    { p: `**Distribution.** ${n0(D1.offices)} offices, ${n0(D1.agents)} agents, ${D1.bancaPartners} bancassurance partners with ${D1.partnerBranches} branches, ${D1.corporateAgents} corporate agents and ${D1.brokers} brokers (Jun-2026). SBI\'s branches sold ${D1.sbiBranchProductivity}. Agency APE grew 24% in Q1FY27, banca 10%; banks other than SBI grew 19%, and a tie-up with J&K Bank was announced.` },
    { callout: '**One parent, one channel, the lowest costs.** SBI\'s branch network gives SBI Life scale at a total cost ratio of 10.6% of premium in FY26 (12.0% in Q1FY27, with GST and labour-code costs). The same dependence is the main risk: anything that loosens a bank\'s tie to one insurer (open architecture, curbs on bank-led selling) hits SBI Life hardest.' },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: a joint venture that became SBI\'s listed insurer; regulation drove 2025-26',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['Oct-2000', 'Incorporated as a joint venture of State Bank of India and BNP Paribas Cardif', 'Started selling through SBI branches'],
      ['3-Oct-2017', 'Listed on NSE and BSE (offer for sale by both owners)', 'No new money raised; 100 crore shares'],
      ['FY20-FY21', 'BNP Paribas Cardif sells down (5.2% at Mar-20, 0.2% at Mar-21); SBI from 57.6% to 55.5% by market sales', 'SBI the only promoter; free float up'],
      ['Q3FY22', 'EV moved to an effective-tax-rate basis "as per industry standards"', 'Mar-20 and Mar-21 EV restated up (Mar-21 ₹33,386 cr to ₹36,402 cr)'],
      ['FY24', 'EV disclosure moves from half-yearly to quarterly (from Jun-24)', 'More EV points for our P/EV history'],
      ['FY26', 'GST 2.0: individual life premiums exempted, input-tax credit lost; labour codes', `EV hit ₹570 cr; VNB margin hit ~1.1 points into Q1FY27`],
      ['Q1FY27', 'Group protection APE ₹1,230 cr (₹300 cr a year earlier); J&K Bank tie-up', 'APE +36%; margin 26.2%'],
    ], source: 'SBI Life annual reports FY21 and FY22; FY22 call (5-May-2022); results releases FY24-Q1FY27' } },
    { callout: '**No corporate actions distort the numbers:** no acquisitions, no capital raise, shares up only 0.3% in nine years. The one break is the EV basis change in FY22; we use the restated (effective-tax) series throughout, as MFSL did.' },
  ],
};
module.exports = { narrative, business, history };
