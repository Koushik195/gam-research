// Timken India report, part 3: end-market chapters (rail & mobile; process & distribution; exports) and the moat scorecard.
// One reported segment; end-market revenue from the calls; forecasts from assumptions.json businessLines (checked in ctx).
const X = require('./TIMKEN.ctx');
const { C, D, BL, n0, n1, SA, SQ } = X;
const H = SA.filter(a => a.rail != null), YR = [...H.map(a => a.fy + (a.approx ? '*' : '')), 'FY27E', 'FY28E', 'FY29E'];
const line = k => [...H.map(a => a[k]), ...['FY27E', 'FY28E', 'FY29E'].map(y => BL[y][k])];
const gr = (k, y, p) => Math.round((BL[y][k] / BL[p][k] - 1) * 100);
const g3 = k => `+${gr(k, 'FY27E', 'FY26')}% / +${gr(k, 'FY28E', 'FY27E')}% / +${gr(k, 'FY29E', 'FY28E')}%`;
const QS = SQ.filter(q => q.rail != null), QX = QS.map(q => q.q);
const qline = k => QS.map(q => q[k]);
const F26 = C.fy26, RP = C.relatedParty, Q1 = C.q1fy27, SRC = 'Call transcripts; *FY23-24 approximate; GAM estimates FY27-29E';

const railMobile = {
  id: 'rail-mobile', nav: 'Rail & mobile', kicker: 'End-markets 1-2', title: 'Rail and mobile: rail is lumpy and slow right now; trucks and tractors are strong',
  blocks: [
    { p: `**Rail (₹${n0(F26.endMarkets.rail)} cr, 23% of FY26).** Timken supplies tapered cartridge bearings for freight wagons, locomotives and coaches, a market where railway approval is a barrier to entry. Rail grew 17% in FY25 (Q4FY25's ₹303 cr was "the best ever in 30 years") but only 1.4% in FY26 and 2% in Q1FY27 (₹${n0(Q1.endMarkets.rail)} cr): "government buying, especially on the railway side, is slow" as funds go to defence and infrastructure, and tenders are a couple of months late (CMD, Q1FY27 call). Quarterly rail revenue swings from ₹129 cr to ₹278 cr. The ₹120 cr Jamshedpur cup-and-cone line should produce from Nov-Dec 2026, with export rail markets (Africa, the US) as well as India in mind.` },
    { p: `**Mobile & others (₹${n0(F26.endMarkets.mobile)} cr, 20%).** Bearings for heavy trucks, tractors and off-highway equipment (backhoes, excavators); no passenger cars or two-wheelers. Mobile grew 17% in FY26 and 18% in Q1FY27 (₹${n0(Q1.endMarkets.mobile)} cr) on a strong truck and tractor year (tractor sales 10.5 lakh, +11%, with pre-buying before the TREM V norms of Apr-2026; AR FY26). Price increases for steel were passed to truck and tractor makers in Q1FY27 (CMD).` },
    { pair: [
      { type: 'column', title: `Rail: ${g3('rail')} on our numbers`, unit: 'Rail revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Rail', values: line('rail'), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: `Mobile: ${g3('mobile')} on our numbers`, unit: 'Mobile & others revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Mobile', values: line('mobile'), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { exhibit: { type: 'column', title: 'Quarterly rail revenue swings by 2x; mobile has climbed steadily', unit: '₹ crore (standalone)', x: QX, series: [{ name: 'Rail', values: qline('rail'), fmt: 'num' }, { name: 'Mobile', values: qline('mobile'), fmt: 'num' }], labels: 'none', source: 'Call transcripts (Q2-Q4FY25 not disclosed in the calls we read)' } },
    { callout: `**Our view:** rail is a structural driver with bumpy timing; we model ${g3('rail')} with the new line from FY28. Mobile is cyclical and has had two good years; we fade it to high single digits.` },
  ],
};

const processDist = {
  id: 'process-distribution', nav: 'Process & distribution', kicker: 'End-markets 3-4', title: 'Process and distribution: the fastest growers in management\'s view, and where Bharuch\'s new capacity goes',
  blocks: [
    { p: `**Process industries (₹${n0(F26.endMarkets.process)} cr, 19%).** Large spherical and cylindrical roller bearings for steel and metals plants, cement, mining and wind-turbine gearboxes. Process grew 7% in FY26, then 31% in Q1FY27 (₹${n0(Q1.endMarkets.process)} cr), "largely wind" plus metals projects; gearbox makers increasingly build in India and export (CMD). The new Bharuch plant (~₹750 cr) makes exactly these bearings: ₹80 cr of revenue in FY26, ~₹50 cr in Q1FY27, near breakeven; SRB utilisation 40-45% heading for ~70% by Aug-Sep 2026; management guides an asset turn of ~2x on ~₹310-320 cr of machinery. MNCL argues it largely replaces bearings Timken used to import from group plants, so it adds margin more than sales.` },
    { p: `**Distribution (₹${n0(F26.endMarkets.distribution)} cr, 17%).** Replacement bearings sold through industrial and automotive distributors, the annuity on the installed base. It grew 11% in FY25, slipped 1% in FY26 and grew 5% in Q1FY27. Management expects process and distribution to grow fastest over the next two years as steel, cement and mining capacity rises (Q4FY26 call).` },
    { pair: [
      { type: 'column', title: `Process: ${g3('process')} on our numbers`, unit: 'Process revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Process', values: line('process'), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: `Distribution: ${g3('distribution')} on our numbers`, unit: 'Distribution revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Distribution', values: line('distribution'), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { callout: '**So what:** process is where the Bharuch investment pays back. If SRB/CRB volumes keep growing at Q1FY27\'s pace, our +18% for FY27E is conservative; if wind orders pause, process reverts to high single digits and Bharuch stays under-used.' },
  ],
};

const exportsCh = {
  id: 'exports', nav: 'Exports to Timken', kicker: 'End-market 5', title: 'Exports: a fifth of revenue, sold to the parent, growing on US tariffs',
  blocks: [
    { p: `Exports are intercompany sales of bearings (mainly tapers) to the Timken group: ₹${n0(F26.endMarkets.exports)} cr in FY26 (+21%) and ~₹200 cr in Q1FY27 (+22%). The US is the pull: US tariffs on Chinese tapered bearings are far higher than on Indian ones (CMD). By geography, outside-India revenue was ₹${n0(F26.exportsGeo)} cr in FY26, of which the US ₹${n0(F26.usa)} cr (AR FY26 note 34; ₹${n0(F26.usaFY25)} cr in FY25, so growth came from other group destinations). Related-party sales were ₹${n0(RP.salesToGroup)} cr (₹${n0(RP.timkenCorpSales)} cr to The Timken Corporation, US, ₹${n0(RP.tkrSales)} cr to The Timken Company).` },
    { pair: [
      { type: 'column', title: `Exports: ${g3('exports')} on our numbers`, unit: 'Export revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'Exports', values: line('exports'), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'Group flows: buys ₹1,191 cr, sells ₹671 cr, pays ₹84 cr royalty', unit: 'FY26, ₹ crore', x: ['Purchases from group', 'Sales to group', 'Royalty'], series: [{ name: 'FY26', values: [RP.purchasesFromGroup, RP.salesToGroup, RP.royalty], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 36' },
    ] },
    { callout: '**So what:** exports use Indian capacity well, but Timken India is a price-taker: the parent sets the transfer price (an APA with the tax authorities covers it) and decides which plant makes what. The parent\'s 80/20 portfolio review could move volumes either way. MNCL thinks export margins have peaked; we fade export growth from 15% to 10%.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real in rail and heavy industry; weaker where OEMs negotiate',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'AR FY26; call transcripts; GAM Research' } },
    { callout: '**Verdict: a narrow moat.** Approval in rail, the Timken name in heavy bearings and a broad installed base protect volumes. But margins have fallen from 23% to 18% in four years, which says pricing power is limited against truck makers, PSU rate contracts and the parent\'s own transfer prices.' },
  ],
};

module.exports = { railMobile, processDist, exportsCh, moat };
