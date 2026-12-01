// Oil India report, part B-2: the story in charts, what Oil India owns, history and corporate actions.
const X = require('./OIL.ctx');
const { C, V, SC, AS, SA, n0, n1, price, sh, mcap, ps, SOTP, CM, DISC, listedMv, stakeMv, NRLV, NRLPB, MOZPS, MOZV, UNL, coreSep, coreNorm, CP, implAll, implMed, current, medTp, CLOSE, FM, sectorDr, nrl, nrlBookSep27 } = X;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const mlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const B = SOTP.base, wf = [B.core, listedMv, B.disc, B.nrl, B.moz, B.unl].map(v => Math.round(ps(v)));
wf.push(Math.round(ps(B.total)));
const Q1 = C.q1fy27, NR = C.stakes.nrl, FWD = X.FM.series.filter((_, i) => i % 2 === 0);

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: the E&P core at ${CM.base}x, plus NRL, Indian Oil and Mozambique`, unit: '₹ per share (base case)', x: ['Oil India core (E&P)', 'Indian Oil stake at market', `Holding discount (${DISC.base}%)`, 'NRL (69.63%)', 'Mozambique', 'Other unlisted at cost', 'SOTP value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research; Indian Oil at the NSE close on 30-Sep-2026' },
      { type: 'line', title: `The market has paid a median ${n1(FM.median)}x forward standalone EPS since 2021`, unit: 'One-year-forward P/E on standalone EPS (x)', x: FWD.map(r => mlab(r[0])), series: [{ name: 'Forward P/E', values: FWD.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: CM.base, text: `Our core multiple ${CM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS (FY22-26), GAM estimates (FY27-28E)' },
    ] },
    { pair: [
      { type: 'column', title: 'The Hormuz spike lifts FY27E; our realisation falls back to ~US$68', unit: 'Oil India crude realisation (US$/bbl)', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Realisation', values: [83.03, 78.09, 69.04, ...AS.build.realUsd], fmt: 'n1' }], labels: 'all', source: 'Oil India AR (FY24-26); GAM assumptions from EIA STEO Sep-2026' },
      { type: 'column', title: 'Core profit: FY27E is a peak; Sep-28E is what we capitalise', unit: 'Core profit before dividends and one-offs (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Core profit', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(coreNorm[f])), ...CP.base.map(r => Math.round(r.core))], fmt: 'num' }], labels: 'all', source: 'Screener.in, Oil India AR; core = (PBT before exceptional items − dividends) × (1 − 25.17%); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Volumes: oil to ~4 MMT; gas waits for the pipelines', unit: 'Production (crude MMT, gas BCM)', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Crude', values: [3.36, 3.46, 3.45, 3.92, 4.05, 4.15], fmt: 'n1' }, { name: 'Gas', values: [3.18, 3.25, 3.19, 3.15, 3.8, 4.6], fmt: 'n1' }], labels: 'all', source: 'Oil India AR FY26; GAM estimates (guidance: oil ≥3.9 MMT in FY27, gas 3.8 BCM in FY28)' },
      { type: 'column', title: 'NRL: a peak GRM now, a bigger but lower-margin refinery later', unit: 'NRL EBITDA (₹ crore)', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'NRL EBITDA', values: [2791, NR.fy26.ebitdaCr, ...nrl.map(r => Math.round(r.ebitda))], fmt: 'num' }], labels: 'all', source: 'Emkay (FY25-26); GAM estimates (3.2 / 5.0 / 7.2 MMT, GRM US$22 / 14 / 12)' },
    ] },
    { pair: [
      { type: 'hbar', title: `NRL and Indian Oil are worth ₹${n0(ps(B.nrl + listedMv * (1 - DISC.base / 100)))} a share after our discount`, unit: '₹ per Oil India share (base case)', x: ['NRL (69.63%)', 'Indian Oil (5.16%)', 'Mozambique', 'Russia and JVs at cost'], series: [{ name: '₹/share', values: [B.nrl, listedMv * (1 - DISC.base / 100), B.moz, B.unl].map(v => Math.round(ps(v))), fmt: 'num' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our {{dcf.tp|inr}} vs the street (median ₹${n0(medTp)})`, unit: `₹ per share; price ₹${n1(price)}`, x: [...current.map(s => `${s.short} (${MON[+s.date.slice(5, 7) - 1]})`), 'GAM bear', 'GAM base', 'GAM bull'], series: [{ name: 'Target', values: [...current.map(s => s.tp), SC.bear.tp, V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'Broker notes dated Aug-Sep 2026 (see Street view); GAM Research' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What Oil India owns', kicker: 'The business', title: 'An Assam oil producer, with a refinery, a Mozambique LNG stake and Indian Oil shares attached',
  blocks: [
    { p: `${C.business.summary} Its domestic 2P reserves were ${C.business.reserves.domestic2P} MMTOE at 1-Apr-2026 (1P ${C.business.reserves.domestic1P}), about 29 years of FY26 output; the reserve replacement ratio was ${C.business.reserves.rrr}. It sells crude to the North-East refineries (NRL, Indian Oil's Digboi, Guwahati and Bongaigaon) at prices linked to the international basket, and gas mostly to North-East customers at the government's APM price.` },
    { exhibit: { type: 'table', title: 'What Oil India owns (values at 30-Sep-2026, base case)', head: ['Holding', 'What it does', 'Stake', 'Value (₹ cr)', '₹ / Oil India share', 'How we value it'], wide: [1, 5], rows: [
      ['**Oil India standalone (core)**', 'Crude, gas, pipelines, renewables; FY26 revenue ₹20,480 cr', '100%', n0(B.core), n0(ps(B.core)), `${CM.base}x Sep-28E core profit (₹${n0(coreSep('base'))} cr)`],
      ['**Numaligarh Refinery (NRL)**', '3 MMTPA refinery in Assam, expanding to 9 MMTPA; FY26 PAT ₹3,057 cr', '69.63%', n0(B.nrl), n0(ps(B.nrl)), `${NRLPB.base}x Sep-27E book (₹${n0(nrlBookSep27)} cr), less ${DISC.base}%`],
      ['**Indian Oil**', 'India\'s largest refiner and fuel retailer', `${C.stakes.listed.IOC.pct}%`, n0(stakeMv.IOC), n0(ps(stakeMv.IOC)), `NSE close ₹${CLOSE.IOC.toFixed(2)}, less ${DISC.base}%`],
      ['**Mozambique Area 1**', '4% of a 13 MMTPA LNG project (through 40% of BREML); first LNG end-2028', '4% PI', n0(B.moz), n0(MOZPS.base), 'Street values (BOB at cost ₹64, MOSL 0.5x ₹37 a share): midpoint'],
      ['Russia (Vankor, Taas) and JVs', 'Oil India International Pte; gas grid, pipelines, petrochemicals, city gas', 'various', n0(UNL), n0(ps(UNL)), 'At cost'],
      { hl: true, cells: ['**Value before the holding discount**', '', '', `**${n0(B.total - B.disc)}**`, `**${n0(ps(B.total - B.disc))}**`, `vs price ₹${n1(price)}`] },
    ], source: 'Oil India AR FY26 (note 6, AOC-1), NSE close on 30-Sep-2026, GAM Research' } },
    { p: `**Why we value the standalone company, not the group.** Consolidated accounts add NRL line by line (FY26 consolidated revenue ₹37,050 cr vs ₹21,346 cr standalone) with 30.37% minorities, and NRL is in the middle of tripling its capacity with ~₹19,000 cr of debt. PL, MOSL and HSIE value standalone earnings and add NRL and the stakes, and so do we; BOB (6.5x Jun-28E) and Emkay (DCF, ~9x) use consolidated EPS, which we show only as context.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: an Assam producer the state has turned into a small energy group',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1959 / 2009', 'Founded (with Burmah Oil) / listed on the NSE and BSE', 'Nomination acreage in Upper Assam and Arunachal'],
      ['2014-2016', 'Buys 4% of Mozambique Area 1 (through BREML, with ONGC Videsh) and stakes in Russia\'s Vankor and Taas fields (through Oil India International, Singapore, 2016)','Mozambique funded by a US$1.4 bn loan; Russian assets have since paid ~US$1 bn of dividends (May-2026 call)'],
      ['FY21', 'Covid and the oil crash: realisation US$44', 'EPS ₹10.71 (bonus-adjusted); a trough year'],
      ['26-Mar-2021', 'NRL becomes a subsidiary (69.63%) as BPCL exits; Assam 26%, EIL 4.37%', 'Consolidated accounts now refinery-led'],
      ['Apr-2023', 'Kirit Parikh gas formula (APM = 10% of the crude basket, floor US$4, ceiling US$6.50 rising US$0.25 a year)', 'Gas realisation from ~US$2-3 to US$6.5-7.3; gas revenue ₹1,367 cr (FY22) to ₹5,490 cr (FY23)'],
      ['Jul-2022 to Dec-2024', 'Windfall tax (SAED) on domestic crude', '₹1,888 cr (FY23), ₹1,405 cr (FY24), ₹781 cr (FY25)'],
      ['FY24', 'GST on royalty: back-period provision', `Exceptional charge ₹${n0(C.pbtHistory.exceptionalChargeCr.FY24)} cr; we exclude it from core profit`],
      ['Jul-2024', '1:2 bonus issue', 'Shares 108.4 cr → 162.7 cr; per-share history adjusted'],
      ['Nov-2025', 'Mozambique force majeure lifted', 'LNG targeted end-2028/early 2029'],
      ['Mar-2026', 'West Asia war; Strait of Hormuz disrupted', `Realisation US$${Q1.crudeRealUsd} in Q1FY27; NRL GRM US$${Q1.nrl.grmUsd}`],
      ['8-May / 4-Jun-2026', 'Gas royalty cut 10% → 8%; pre-NELP onland crude kept at 16.66%', '~₹100 cr a year saving for Oil India'],
    ], source: 'Oil India AR FY22, FY24, FY26; Q4FY26 and Q1FY27 calls; GAM Research' } },
    { callout: '**Corporate actions:** a 1:2 bonus in FY25 (equity ₹1,084 cr to ₹1,627 cr) left 162.66 cr shares; Screener\'s per-share history is adjusted. The actions that moved value were acquisitions and policies driven by the government: NRL, Mozambique, Russia, the gas formula, the windfall tax and the royalty cut.' },
  ],
};

module.exports = { narrative, business, history };
