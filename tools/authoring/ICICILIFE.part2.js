// ICICI Prudential Life report, part B-2: the story in charts, what the company does, history.
const X = require('./ICICILIFE.ctx');
const { C, n0, n1, n2, price, sh, H, PS, ALL, NM, SELF, ownMed, ownNow, mult, factor, V, SC, qlab, tpAt, evMar26, evMar27, ST, K, Q1, F6, multPost, multNow } = X;
const sorted = [...ST.brokers].sort((a, b) => a.target - b.target);
const short = b => b.broker.replace(/ \(.*\)/, '');
const wf = [Math.round(evMar26 * mult / sh), Math.round((evMar27 - evMar26) * mult / sh)]; wf.push(wf[0] + wf[1]);
const mar = X.EVS.filter(r => r.date.endsWith('-03-31') && r.date >= '2021-03-31');
const vnbFall = (K.find(k => k.fy === 'FY24').vnb / K.find(k => k.fy === 'FY23').vnb - 1) * 100;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: `ICICI Pru Life's P/EV: ${n2(ownMed)}x median since 2021, ${n2(ownNow)}x on 30-Sep-2026`, unit: 'Price ÷ last published EV (x)', x: H.map(r => qlab(r.date)), series: [{ name: 'ICICI Pru Life', values: H.map(r => Math.round(r[SELF].pev * 100) / 100), fmt: 'x' }], labels: 'last', min: 0.5, max: 3.5, lines: [{ v: Math.round(ownMed * 100) / 100, text: `Median ${n2(ownMed)}x`, color: '#cf8f1f' }, { v: mult, text: `Our ${n2(mult)}x` }], source: 'BSE/NSE closes; company EV disclosures (March and September only); GAM Research' },
      { type: 'line', title: 'The whole life set has de-rated, ICICI Pru and HDFC Life most', unit: 'Price ÷ last published EV (x)', x: H.map(r => qlab(r.date)), series: ALL.map(k => ({ name: NM[k], values: H.map(r => Math.round(r[k].pev * 100) / 100), fmt: 'x' })), labels: 'last', source: 'BSE/NSE closes; company EV disclosures; GAM Research (life-set note, HDFCLIFE.ctx.js)' },
    ] },
    { pair: [
      { type: 'waterfall', title: `Our target: Mar-27E EV at ${n2(mult)}x`, unit: '₹ per share (base case)', x: ['EV Mar-26 × multiple', 'EV growth to Mar-27', 'Value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: `GAM Research; EV ₹${n0(evMar26)} cr (Mar-26) +12.5% = ₹${n0(evMar27)} cr; ${n2(ownMed)}x own median × (1 − ${n1(-factor * 100)}% peers' move) = ${X.rawMult.toFixed(3)}x, rounded to ${n2(mult)}x; value rounded to the ₹${V.tp} target` },
      { type: 'hbar', title: 'Below every broker: they pay 1.3-1.5x EV 18 months out; we pay 1.30x EV 6 months out', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'Share price', ...sorted.map(short)], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, price, ...sorted.map(b => b.target)], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; broker targets standing on 30-Sep-2026 (see Street view)' },
    ] },
    { pair: [
      { type: 'column', title: 'VNB growth is back: +10.9% in FY26, +24.9% in Q1FY27', unit: 'VNB (₹ crore)', x: [...K.map(k => k.fy), 'Q1FY26', 'Q1FY27'], series: [{ name: 'VNB', values: [...K.map(k => k.vnb), Q1.vnbPrev, Q1.vnb], fmt: 'num' }], labels: 'all', source: 'ICICI Pru Life results decks FY21-Q1FY27' },
      { type: 'stacked', title: `Protection rose to ${n1(Q1.apeMix.protection)}% of new business; unit-linked fell to ${n1(Q1.apeMix.linked)}%`, unit: '% of APE', x: ['FY26', 'Q1FY26', 'Q1FY27'], series: [
        { name: 'Unit-linked', values: [F6.apeMix.linked, Q1.apeMixPrev.linked, Q1.apeMix.linked], fmt: 'pct' }, { name: 'Non-linked savings', values: [F6.apeMix.nonLinked, Q1.apeMixPrev.nonLinked, Q1.apeMix.nonLinked], fmt: 'pct' },
        { name: 'Annuity + group funds', values: [n1(F6.apeMix.annuity + F6.apeMix.groupFunds), n1(Q1.apeMixPrev.annuity + Q1.apeMixPrev.groupFunds), n1(Q1.apeMix.annuity + Q1.apeMix.groupFunds)].map(Number), fmt: 'pct' }, { name: 'Protection', values: [F6.apeMix.protection, Q1.apeMixPrev.protection, Q1.apeMix.protection], fmt: 'pct', color: '#2f7d4f' },
      ], labels: 'all', source: 'ICICI Pru Life FY26 and Q1FY27 decks (product mix on APE)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: the multiple', unit: `Value on Mar-27E EV, ₹; price ₹${n1(price)}`, x: [`${n2(X.AS.multBear)}x (bear: HDFC Life's de-rating)`, `${n2(multNow)}x (today)`, `${n2(mult)}x (base: the rule)`, `${n2(multPost)}x (since Dec-2024)`, `${n2(X.AS.multBull)}x (bull: SBI Life's de-rating)`, `${n2(X.multNoF)}x (own median, no sector move)`], series: [{ name: 'Value', values: [tpAt({ m: X.AS.multBear }), tpAt({ m: multNow }), tpAt(), tpAt({ m: multPost }), tpAt({ m: X.AS.multBull }), tpAt({ m: X.multNoF })], fmt: 'inr' }], labels: 'all', highlight: `${n2(mult)}x (base: the rule)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; EV +12.5% to Mar-2027 in every row' },
      { type: 'column', title: 'Embedded value per share has compounded; the price has not', unit: '₹ per share at 31 March', x: mar.map(r => 'Mar-' + r.date.slice(2, 4)), series: [{ name: 'EV per share', values: mar.map(r => Math.round(r.ev / X.C.shares.crore)), fmt: 'num' }], labels: 'all', source: `Company EV ÷ ${n1(X.C.shares.crore)} crore shares (Mar-26 count, for comparability); share price ₹${n1(price)} on 30-Sep-2026, ₹${n1(H[0][SELF].px)} on 30-Jun-2021` },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A top-three private life insurer with the most unit-linked book and the least concentrated distribution',
  blocks: [
    { p: `ICICI Prudential Life sells life insurance and long-term savings: unit-linked plans (ULIPs, ${F6.apeMix.linked}% of FY26 new business on APE), non-linked savings (${F6.apeMix.nonLinked}%), protection (${F6.apeMix.protection}%), annuities (${F6.apeMix.annuity}%) and group funds (${F6.apeMix.groupFunds}%). In a ULIP the customer\'s money sits in market funds and the customer bears the market risk, so the insurer earns fund charges rather than a spread: lower margin per policy, but a large asset base (₹${n0(Q1.aum)} cr at June 2026) and little interest-rate guarantee risk. ICICI Bank owns 50.8% and Prudential plc 21.9% (June 2026).` },
    { exhibit: { type: 'table', title: 'Where new business comes from (% of APE)', head: ['Channel', 'FY26 mix', 'FY26 growth', 'Q1FY27 mix', 'Q1FY27 growth'], rows: [
      ...[['Bancassurance (ICICI Bank and ~52 others)', 'banca'], ['Agency (own advisors)', 'agency'], ['Partnership distribution (brokers, non-bank partners)', 'partnership'], ['Direct (online, own offices)', 'direct'], ['Group', 'group']].map(([t, k]) => [t, `${n1(F6.channelMix[k])}%`, X.chg(F6.channelYoY[k]), `${n1(Q1.channelMix[k])}%`, X.chg(Q1.channelYoY[k])]),
    ], source: 'ICICI Pru Life FY26 deck (p. 9, 14-Apr-2026) and Q1FY27 deck (p. 9, 15-Jul-2026)' } },
    { p: `No channel is more than about 30% of new business. Management counts "over 52 banks and 1,500 partnerships" and calls the footprint "very, very diversified" (Q1FY27 call). The weak spot is agency: ${X.chg(F6.channelYoY.agency)} in FY26 and ${X.chg(Q1.channelYoY.agency)} in Q1FY27, while partnership distribution (${X.chg(Q1.channelYoY.partnership)}) and group (${X.chg(Q1.channelYoY.group)}) carried the quarter.` },
    { callout: `**What the scale looks like:** total premium ₹${n0(F6.totalPremium)} cr and APE ₹${n0(F6.ape)} cr in FY26, VNB ₹${n0(F6.vnb)} cr at a ${F6.vnbMargin}% margin, EV ₹${n0(evMar26)} cr, solvency ${F6.solvency}%, an 11.8% share of new-business sum assured (Q1FY27).` },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: from ULIP leader to a protection push, and now Prudential is leaving',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['2000', 'Joint venture of ICICI Bank and Prudential plc', 'ICICI Bank ~51%, Prudential ~22% today'],
      ['Sep-2016', 'Listed on NSE and BSE: "the first insurance company in India to be listed on both the national exchanges"', 'Price history in our data starts 30-Sep-2016'],
      ['FY24', 'Non-linked savings shrinks; mix moves back to unit-linked', `VNB margin 32.0% (FY23) to 24.6% (FY24); VNB ${X.chg(vnbFall)}`],
      ['FY26 (Q3)', 'GST exemption on individual life premiums ("Zero GST"); insurers lose input-tax credit', `Retail protection ${X.chg(Q1.retailProtectionYoY)} in Q1FY27; cost ratio ${n1(Q1.costRatio)}% of premium (${n1(Q1.costRatioPrev)}%)`],
      ['FY26', 'Persistency slips (13-month 89.1% in FY25 to 84.5%)', `EV hit by a ₹${n0(-X.W.persistencyVariance)} cr persistency variance; operating RoEV 11.9%`],
      ['17-May-2026', 'Prudential agrees to buy 75% of Bharti Life; approvals expected to require it to cut its stake here to under 10% and stop being a promoter', 'Stock fell 8.6% intraday to ₹489 on 18-May-2026; about 12% of the shares (21.9% less 10%) to come to market'],
      ['24-Jun-2026', 'RBI approves ICICI Bank buying up to 2% more', 'Keeps ICICI Bank\'s holding above 50% (50.8% at June 2026)'],
      ['6-Jul-2026', 'Board approves reclassifying Prudential as an investor and renaming the company ICICI Life Insurance', 'Shareholders approved the name (reported 21-Sep-2026); NSE symbol still ICICIPRULI on 30-Sep-2026'],
    ], source: 'Company filings and annual report FY26; Q1FY27 call transcript (filed 22-Jul-2026); Business Today (18-May and 25-Jun-2026); Angel One (21-Sep-2026)' } },
    { callout: '**Why the history matters for valuation.** Our multiple uses ICICI Pru\'s P/EV since June 2021. Over that window the stock fell from about 3x EV to 1.2x: the FY24 margin reset, slow VNB growth in FY24-FY26, the sector-wide de-rating and, in 2026, Prudential\'s planned exit. The house rule takes the median of the whole window and adjusts it by how far the peers have de-rated.' },
  ],
};
module.exports = { narrative, business, history };
