// HDFC Life report, part B-2: the story in charts, the business, history.
const X = require('./HDFCLIFE.ctx');
const { C, n0, n1, n2, price, sh, series, own, lifeSet, sectorMove, mult, multRaw, evJun26, evJun27, V, SC, ST, qlab, tpAt, evPs, PEERS } = X;
const K = C.annualKpis, SN = C.snapshot, Q1 = C.q1fy27;
const NM = { HDFCLIFE: 'HDFC Life', SBILIFE: 'SBI Life', ICICIPRULI: 'ICICI Pru Life' };
const sorted = [...ST.brokers].sort((a, b) => a.target - b.target);
const S = series.HDFCLIFE;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: `HDFC Life's P/EV: ${n2(own.med)}x median since 2021, ${n2(own.now)}x now`, unit: 'Price ÷ last published EV (x)', x: S.map(p => qlab(p.d)), series: [{ name: 'HDFC Life', values: S.map(p => Math.round(p.v * 100) / 100), fmt: 'x' }], labels: 'last', lines: [{ v: Math.round(own.med * 100) / 100, text: `Median ${n2(own.med)}x`, color: '#cf8f1f' }, { v: mult, text: `Our multiple ${n2(mult)}x` }], source: 'BSE/NSE quarter-end closes; HDFC Life EV disclosures; GAM Research (method in Valuation)' },
      { type: 'line', title: 'The whole listed set de-rated: SBI Life and ICICI Pru Life too', unit: 'Price ÷ last published EV (x)', x: S.map(p => qlab(p.d)), series: ['HDFCLIFE', ...PEERS].map(k => ({ name: NM[k], values: series[k].map(p => Math.round(p.v * 100) / 100), fmt: 'x' })), labels: 'last', source: 'BSE/NSE closes; company EV disclosures; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: `Our multiple: own median × the peers' move = ${n2(mult)}x`, unit: 'P/EV (x)', x: ['Own median since 2021', `× peers' move ${X.chg(sectorMove * 100)}`, 'House multiple (rounded)', 'Today'], series: [{ name: 'x', values: [Math.round(own.med * 100) / 100, Math.round(multRaw * 100) / 100, mult, Math.round(own.now * 100) / 100], fmt: 'x' }], labels: 'all', highlight: 'House multiple (rounded)', source: 'GAM Research; peers = SBI Life and ICICI Pru Life against their own medians' },
      { type: 'hbar', title: 'Our target sits inside the street\'s range', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'Share price', ...sorted.map(b => b.broker.split(' (')[0])], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, price, ...sorted.map(b => b.target)], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; broker targets standing on 30-Sep-2026 (see Street view)' },
    ] },
    { pair: [
      { type: 'column', title: 'Embedded value keeps compounding', unit: 'EV (₹ crore), quarter-ends', x: C.ev.filter(r => r.date >= '2023-03-31').map(r => qlab(r.date)), series: [{ name: 'EV', values: C.ev.filter(r => r.date >= '2023-03-31').map(r => r.ev), fmt: 'num' }], labels: 'ends', source: 'HDFC Life investor presentations; Jun-26 includes ₹1,000 cr of new capital' },
      { type: 'line', title: 'But the return on it is falling', unit: 'Operating return on EV (%)', x: K.map(k => k.fy), series: [{ name: 'Operating RoEV', values: K.map(k => k.opRoev), fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: 'HDFC Life Q1FY27 investor presentation p.12' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Mix has shifted from traditional savings to ULIPs, now back', unit: '% of individual APE', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [['ULIP', 0], ['Non-par savings', 1], ['Annuity', 2], ['Protection', 3], ['Par', 4]].map(([nm, i], j) => ({ name: nm, values: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'].map(c => +SN.productMix[c].split('/')[i]), fmt: 'pct', ...(j === 4 ? { color: '#7a6fb0' } : {}) })), source: 'HDFC Life investor presentations (Q4FY25 p.46; Q1FY27 p.37)' },
      { type: 'column', title: 'HDFC Bank: half the retail business, flat in Q1FY27', unit: '% of individual APE, Q1FY27', x: ['Banca (all banks)', 'of which HDFC Bank', 'Agency', 'Non-bank alliances', 'Direct'], series: [{ name: 'Share', values: [57, Q1.hdfcBankShareOfRetailApe, 18, 15, 10], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 investor presentation p.4; call transcript (HDFC Bank 47% of retail APE)' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'One of India\'s three largest private life insurers, half-owned and largely distributed by HDFC Bank',
  blocks: [
    { p: `HDFC Life sells life insurance: savings policies (unit-linked, non-participating with guaranteed returns, and participating with bonuses), protection (term cover, including credit-linked cover on loans), and annuities. It had ${Q1.industryShare}% of the industry\'s new business in Q1FY27 (individual weighted premium), ₹${(Q1.aum / 100000).toFixed(1)} lakh crore of assets under management and 700-plus branches. HDFC Bank, its promoter, owns ${X.D.ownership.jun26.promoters}% and sold ${Q1.hdfcBankShareOfRetailApe}% of its retail new business in Q1FY27; it was paid ₹${n0(C.hdfcBankCommission.fy26Cr)} cr of the ₹${n0(C.hdfcBankCommission.totalCommissionCr)} cr total commission in FY26.` },
    { exhibit: { type: 'table', title: 'What it sells and through whom (% of individual APE)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ...[['Unit-linked', 0], ['Non-par savings', 1], ['Annuity', 2], ['Protection', 3], ['Participating', 4]].map(([nm, i]) => [nm, ...['FY24', 'FY25', 'FY26', 'Q1FY27'].map(c => `${SN.productMix[c].split('/')[i]}%`)]),
      ...[['Bancassurance', 0], ['Agency', 1], ['Non-bank alliances', 2], ['Direct', 3]].map(([nm, i]) => [nm, ...['FY24', 'FY25', 'FY26', 'Q1FY27'].map(c => `${SN.channelMix[c].split('/')[i]}%`)]),
    ], source: 'HDFC Life Q1FY27 investor presentation p.37' } },
    { exhibit: { type: 'table', title: `HDFC Life on ${X.ASOF_TXT}`, head: ['Item', 'Value', 'Note'], wide: [2], rows: [
      ['Share price', `₹${n0(price)}`, 'NSE close'], ['Shares in issue', `${n1(sh)} crore`, 'After the June 2026 issue to HDFC Bank'], ['Market value', `₹${n0(price * sh)} cr`, ''],
      ['EV (Jun-2026)', `₹${n0(evJun26)} cr`, `₹${n0(evPs)} a share; P/EV ${(price / evPs).toFixed(2)}x`], ['VNB (FY26)', `₹${n0(K.at(-1).vnb)} cr`, `Margin ${SN.vnbMargin[3]}%`],
    ], source: 'NSE; HDFC Life Q1FY27 investor presentation; GAM Research' } },
    { callout: '**The franchise in one line:** a well-run, diversified insurer whose growth now depends on getting HDFC Bank\'s branches back to growth while regulators reshape commissions, costs, accounting and capital.' },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: an acquisition, a new parent, and three rule changes that each cut the margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ...C.history.map(([w, e]) => [w, e, { 'Jan-2022': 'Shares +4.5%; EV +₹2,910 cr', '2023': 'Same promoter group, now a bank', 'Apr-2023': 'FY23 VNB pulled forward; margin −90 bp FY22-24 (management)', 'Oct-2024': 'About −100 bp on margin (management)', 'Sep-2025': 'About −300 bp on margin, 60 bp left after Q1FY27', '16-Jun-2026': 'Solvency 177% → 185%' }[w] || '']),
    ], source: 'HDFC Life Q1FY27 call transcript (15-Jul-2026) and presentation; FY26 annual report; MFSL research (EV notes); Angel One (16-Jun-2026)' } },
    { callout: '**Why the history matters for valuation.** Our multiple rule takes HDFC Life\'s P/EV since April 2021. In 2021 the stock traded at 4.6-5.3x EV; from 2022 to 2025 it traded at 2.5-3.6x, and in 2026 below 2.1x. The early points lift the median, but the peers\' move over the same window pulls the multiple back; we show a post-2023 window as a sensitivity.' },
  ],
};
module.exports = { narrative, business, history };
