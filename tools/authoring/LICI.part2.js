// LIC report, part B-2: the story in charts, what the company does, history.
const X = require('./LICI.ctx');
const { C, n0, n1, n2, price, sh, H, PS, ALL, NM, SELF, ownMed, ownNow, mult, factor, V, SC, qlab, tpAt, evMar26, evMar27, ST, K, Q1, F6, multPost, multNow, multNoF } = X;
const sorted = [...ST.brokers].sort((a, b) => a.target - b.target);
const short = b => b.broker.replace(/ \(.*\)/, '').replace(' Securities', '').replace(' Global', '').replace(' Capital Markets', ' Cap');
const wf = [Math.round(evMar26 * mult / sh), Math.round((evMar27 - evMar26) * mult / sh)]; wf.push(wf[0] + wf[1]);
const A6 = F6.apeSplit;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: `LIC's P/EV: ${n2(ownMed)}x median since listing, ${n2(ownNow)}x on 30-Sep-2026`, unit: 'Price ÷ last published EV (x)', x: H.map(r => qlab(r.date)), series: [{ name: 'LIC', values: H.map(r => Math.round(r[SELF].pev * 100) / 100), fmt: 'x' }], labels: 'last', min: 0.3, max: 1.0, lines: [{ v: Math.round(ownMed * 100) / 100, text: `Median ${n2(ownMed)}x`, color: '#cf8f1f' }, { v: mult, text: `Our ${n2(mult)}x` }], source: 'BSE/NSE closes (as traded; shares doubled from the 29-May-2026 bonus record date); LIC EV disclosures (March and September only); GAM Research' },
      { type: 'line', title: 'The private insurers have de-rated hard since 2022; LIC has barely moved', unit: 'Price ÷ last published EV (x)', x: H.map(r => qlab(r.date)), series: ALL.map(k => ({ name: NM[k], values: H.map(r => Math.round(r[k].pev * 100) / 100), fmt: 'x' })), labels: 'last', source: 'BSE/NSE closes; company EV disclosures; GAM Research (life-set note, HDFCLIFE.ctx.js)' },
    ] },
    { pair: [
      { type: 'waterfall', title: `Our target: Mar-27E EV at ${n2(mult)}x`, unit: '₹ per share (base case)', x: ['EV Mar-26 × multiple', 'EV growth to Mar-27', 'Value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: `GAM Research; EV ₹${n0(evMar26)} cr (Mar-26) +10.5% = ₹${n0(evMar27)} cr; ${n2(ownMed)}x own median × (1 − ${n1(-factor * 100)}% peers' move) = ${X.rawMult.toFixed(3)}x, rounded to ${n2(mult)}x; value rounded to the ₹${V.tp} target` },
      { type: 'hbar', title: 'Far below every broker: they pay 0.6-0.7x EV 18 months out; the rule gives 0.45x', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'Share price', 'GAM bull', ...sorted.map(short)], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, price, SC.bull.tp, ...sorted.map(b => b.target)], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; broker targets standing on 30-Sep-2026 (see Street view; BOB Capital ₹1,001 before the bonus = ₹500.5)' },
    ] },
    { pair: [
      { type: 'column', title: `VNB: +41.6% in FY26, +${n1(Q1.vnbYoY)}% in Q1FY27`, unit: 'VNB (₹ crore, net)', x: [...K.map(k => k.fy), 'Q1FY26', 'Q1FY27'], series: [{ name: 'VNB', values: [...K.map(k => k.vnb), Q1.vnbPrev, Q1.vnb], fmt: 'num' }], labels: 'all', source: 'LIC results decks FY24 and FY26; Q1FY27 press release (6-Aug-2026)' },
      { type: 'stacked', title: `Non-par rose to ${n1(F6.nonParShareInd)}% of individual new business in FY26`, unit: '% of individual APE', x: ['FY23', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [
        { name: 'Participating', values: [91.1, 100 - F6.nonParShareIndPrev, 100 - F6.nonParShareInd, 100 - Q1.nonParSharePrev, 100 - Q1.nonParShare].map(v => Math.round(v * 10) / 10), fmt: 'pct' },
        { name: 'Non-participating', values: [8.9, F6.nonParShareIndPrev, F6.nonParShareInd, Q1.nonParSharePrev, Q1.nonParShare], fmt: 'pct', color: '#2f7d4f' },
      ], labels: 'all', min: 0, max: 100, source: 'LIC FY24 deck p. 35 (FY23 8.89%), FY26 deck p. 21; Q1FY27 press release' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: the multiple', unit: `Value on Mar-27E EV, ₹; price ₹${n1(price)}`, x: [`${n2(X.AS.multBear)}x (bear: HDFC Life's de-rating)`, `${n2(mult)}x (base: the rule)`, `${n2(multPost)}x (since Dec-2024)`, `${n2(X.L12.mult)}x (last 12 months)`, `${n2(multNow)}x (today)`, `${n2(multNoF)}x (own median, no sector move)`], series: [{ name: 'Value', values: [tpAt({ m: X.AS.multBear }), tpAt(), tpAt({ m: multPost }), tpAt({ m: X.L12.mult }), tpAt({ m: multNow }), tpAt({ m: multNoF })], fmt: 'inr' }], labels: 'all', highlight: `${n2(mult)}x (base: the rule)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; EV +10.5% to March 2027 in every row' },
      { type: 'column', title: 'APE by line of business, FY26 (₹ crore)', unit: '₹ crore', x: ['Par', 'Non-par savings', 'ULIP', 'Annuity', 'Protection', 'Group'], series: [{ name: 'APE', values: [A6.indPar, A6.nonParSavings, A6.ulip, A6.annuity, A6.protection, A6.group], fmt: 'num' }], labels: 'all', source: 'LIC FY26 deck p. 20' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest life insurer: 57% of new premium, an agency army, and a book that is mostly participating',
  blocks: [
    { p: `LIC sells life insurance and long-term savings to individuals and groups. Of FY26 new business on APE (₹${n0(F6.ape)} cr), individual participating policies were ₹${n0(A6.indPar)} cr, individual non-participating ₹${n0(A6.indNonPar)} cr (savings ₹${n0(A6.nonParSavings)} cr, ULIP ₹${n0(A6.ulip)} cr, annuity ₹${n0(A6.annuity)} cr, protection ₹${n0(A6.protection)} cr) and group ₹${n0(A6.group)} cr. In a participating policy most of the surplus goes to policyholders as bonuses, so shareholders earn a thin margin; non-participating products (guaranteed savings, protection, annuity, ULIP) carry far higher margins for shareholders. That is why the shift to non-par drives the story.` },
    { exhibit: { type: 'table', title: 'LIC in numbers', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Total premium (₹ cr)', n0(488148), n0(F6.totalPremium), n0(Q1.totalPremium)], ['APE (₹ cr)', n0(K[2].ape), n0(F6.ape), n0(Q1.ape)], ['VNB margin', `${K[2].vnbMargin}%`, `${F6.vnbMargin}%`, `${Q1.vnbMargin}%`],
      ['Share of first-year premium', `${F6.fypiSharePrev}%`, `${F6.fypiShare}%`, `${Q1.fypiShare}% (individual ${Q1.indShare}%, group ${Q1.groupShare}%)`], ['Assets under management (₹ cr)', n0(5452297), n0(F6.aum), n0(Q1.aum)], ['Overall expense ratio', '12.42%', `${F6.expenseRatio}%`, `${Q1.expenseRatio}%`],
    ], source: 'LIC FY26 deck pp. 10, 12-13, 20 (21-May-2026); Q1FY27 press release (6-Aug-2026)' } },
    { p: `Distribution is overwhelmingly its own agents: LIC has ${F6.agentShare}% of the industry\'s agents (FY26 deck p. 25). Bancassurance and alternate channels sold just 2.7 lakh individual policies in FY26, down 36% (deck p. 12), against 1.84 crore in all. The group business (gratuity and superannuation funds, group term) makes LIC the default provider for many employers and the government.` },
    { callout: `**What the scale looks like:** ₹${n0(F6.totalPremium)} cr of premium and ₹${n0(F6.aum)} cr of assets in FY26, VNB ₹${n0(F6.vnb)} cr at a ${F6.vnbMargin}% margin, EV ₹${n0(evMar26)} cr, solvency ${F6.solvency}%. Its VNB margin is still below the private insurers\' (ICICI Pru Life 26.7% in Q1FY27, its results deck).` },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: 70 years a state monopoly, four years listed, and the government has started selling',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['1956', 'Set up as a statutory corporation; 70 years on 1-Sep-2026', 'Government-owned ever since'],
      ['Sep-2022', 'Accounting change: surplus on non-par business transferred to shareholders', 'Reported profit jumps from FY23 (₹' + n0(X.SA[1].pat) + ' cr, consolidated)'],
      ['17-May-2022', 'Listed after the government sold 3.5% in an IPO', 'Price history from Jun-2022; public float 3.5%'],
      ['Dec-2023 / May-2024', 'Exemption to reach 25% public float by May-2032; SEBI gives until 16-May-2027 for 10%', 'A known, long overhang'],
      ['FY24-FY26', 'Push into non-par products', `Non-par 8.9% of individual APE (FY23) to ${n1(F6.nonParShareInd)}% (FY26); VNB margin 16.2% to 21.2%`],
      ['29-May-2026', 'First bonus issue, 1:1 (board 13-Apr-2026)', `Shares ${n0(C.shares.pre)} crore to ${n0(C.shares.crore)} crore; per-share figures halve`],
      ['4/5-Aug-2026', `Government OFS of up to 6.5% at a ₹${C.ofs.floor} floor (about 10% below the market)`, 'Government about 90%; the 10% public-float rule met'],
    ], source: 'LIC press release (6-Aug-2026); FY24 deck (30-May-2024); Business Standard (21-Dec-2023, 15-May-2024, 14-Apr-2026); Business Today (31-May and 4-Aug-2026)' } },
    { callout: '**Why the history matters for valuation.** LIC has only four years of price history, all of it at 0.56-0.88x EV, while the private insurers fell from 2.5-3.5x to 1.2-2.0x. Our rule takes LIC\'s median since listing and adjusts it by how far the private insurers have fallen over the same points. That pulls the multiple well below anything LIC has traded at, which is the main question for the reviewer of this report.' },
  ],
};
module.exports = { narrative, business, history };
