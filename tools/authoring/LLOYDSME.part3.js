// Lloyds Metals report, part 3: the three businesses (ferrous: ore, pellets, DRI, steel; MDO: TEIPL; copper: DRC) and the
// competitive-advantage scorecard.
const X = require('./LLOYDSME.ctx');
const { C, D, SG, F, AS, n0, n1, bld, segE, segR } = X;
const Q = C.q1fy27, G = C.guidance, BL = AS.build, SQ = SG.quarterly, Y = C.fy26;
const fy = F.years, seg = k => AS.segments.find(s => s.key === k);
const qx = SQ.filter(q => q.saEbitda).map(q => q.q);

const ferrous = {
  id: 'ferrous', nav: 'Ore, pellets, steel', kicker: 'Segment: ferrous', title: 'Ferrous: volume is secure, prices are not; pellets carry the margin',
  blocks: [
    { p: `Standalone LMEL earned ₹${n0(Y.standalone.ebitda)} cr of EBITDA in FY26 (33.0% margin) and ₹${n0(Q.standalone.ebitda)} cr in Q1FY27 alone (39.2%). Three things drove the jump: volume (Q1 ore sales ${Q.ironOre.salesMt} MT, +58% YoY, with a 1.5 MT opening stock to sell down in FY27), mix (pellets ${Q.pellets.salesMt} MT sold at ₹${n0(Q.pellets.ebitdaPerT)} a tonne of EBITDA, a quarter of them exported) and cost (the slurry pipeline saves ₹500-550 a tonne on pellets, per the MD). EBITDA per tonne of ore sold stayed at ~₹2,230 because more of the cheaper ore now goes into pellets: the margin moves down the chain (management).` },
    { pair: [
      { type: 'column', title: 'Standalone revenue by quarter: ₹2,380 cr (Q1FY26) to ₹5,413 cr (Q1FY27)', unit: 'Revenue (₹ crore)', x: qx, series: [{ name: 'Standalone revenue', values: SQ.filter(q => q.saEbitda).map(q => q.saRevenue), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck (standalone)' },
      { type: 'line', title: 'Standalone EBITDA margin: ~33% through FY26, 39% in Q1FY27', unit: 'EBITDA margin (%)', x: qx, series: [{ name: 'Margin', values: SQ.filter(q => q.saEbitda).map(q => q.saMargin), fmt: 'pct' }], labels: 'all', min: 25, source: 'Q1FY27 deck (standalone)' },
    ] },
    { exhibit: { type: 'table', title: 'Our ferrous build (external sales; ₹ crore unless stated)', head: ['', 'Q1FY27 actual', ...fy], rows: [
      ['Iron ore sold (MT) / ₹ per tonne', `${Q.ironOre.salesMt} / ${n0(Q.ironOre.realisation)}`, ...fy.map((y, i) => `${BL.oreMt[i]} / ${n0(BL.oreReal[i])}`)],
      ['Ore EBITDA per tonne (₹)', n0(Q.ironOre.ebitdaPerT), ...BL.oreEbitdaPerT.map(n0)],
      ['Pellets sold (MT) / ₹ per tonne', `${Q.pellets.salesMt} / ${n0(Q.pellets.realisation)}`, ...fy.map((y, i) => `${BL.pelletMt[i]} / ${n0(BL.pelletReal[i])}`)],
      ['Pellet EBITDA per tonne (₹)', n0(Q.pellets.ebitdaPerT), ...BL.pelletEbitdaPerT.map(n0)],
      ['DRI sold (MT) / EBITDA per tonne (₹)', `${(Q.dri.salesKt / 1000).toFixed(2)} / ${n0(Q.dri.ebitdaPerT)}`, ...fy.map((y, i) => `${BL.driMt[i]} / ${n0(BL.driEbitdaPerT[i])}`)],
      ['Steel (wire rod) sold (MT) / EBITDA per tonne (₹)', '– (mill under construction)', ...fy.map((y, i) => `${BL.steelMt[i]} / ${n0(BL.steelEbitdaPerT[i])}`)],
      { hl: true, cells: ['**Revenue**', `**${n0(Q.standalone.revenue)}**`, ...bld.map(r => `**${n0(r.rev)}**`)] },
      { hl: true, cells: ['**EBITDA**', `**${n0(Q.standalone.ebitda)}**`, ...bld.map(r => `**${n0(r.ebitda)}**`)] },
      ['of which ore / pellets / DRI + steel + other', '1,218 / 778 / 124', ...bld.map(r => `${n0(r.eOre)} / ${n0(r.ePel)} / ${n0(r.eDri + r.eStl + r.eOth)}`)],
    ], source: 'Q1FY27 deck and call; GAM estimates. LLOYDSME.ctx.js checks the build equals the ferrous segment in the model (gap < 0.3%).' } },
    { bullets: [
      `**FY27 guidance:** ${G.fy27.ironOreMt} MT of ore, ${G.fy27.pelletMt} MT of pellets, ${G.fy27.driKt} kt of DRI, ${G.fy27.steel}. Our external ore sales (${BL.oreMt[0]} MT) are what is left after ~8.5 MT goes into pellets.`,
      '**Projects:** BHQ beneficiation (30 MTPA throughput, 38% yield in the pilot, 66-67% Fe product) by Mar-2028; the 195 km Hedri-Ghugus pipeline (16 MTPA, ₹800-1,000 a tonne freight saving); a third pellet plant at Ghugus (pellets 8 → 12 MT). We include the third pellet plant from FY29 (8 MT sold) and leave BHQ volumes out of FY29E except a small ore uplift.',
      '**Steel:** a 1.2 MTPA wire-rod mill commissioning in Q4FY27 (the May deck guided 0.15-0.2 MT of FY27 output; the Aug deck only "Q4FY27 commissioning"). We model 0.05 / 0.7 / 1.0 MT at ₹2,000 / 9,000 / 10,000 a tonne of EBITDA: a start-up mill with captive ore and DRI, but selling long products into a competitive market. The original 3 MTPA Konsari plan is "on the study block", possibly larger; no Board approval.',
    ] },
    { callout: '**Our view:** this is the crown jewel and it is genuinely low-cost. But the Q1FY27 margin (39%) had help from a record pellet price, an opening ore stock and an export mix; we use ₹5,200-5,400 a tonne for pellets and ~₹2,200 for ore, not Q1\'s peaks. Every ₹500 a tonne on pellets is ~₹330-400 cr of EBITDA a year.' },
  ],
};

const T = Q.teipl, TY = Y.teipl;
const mdo = {
  id: 'mdo', nav: 'Thriveni (MDO)', kicker: 'Segment: MDO', title: 'Thriveni (TEIPL): a fast-growing mining contractor bought cheaply from the promoter, with its debt',
  blocks: [
    { p: `TEIPL is a mine developer-operator (MDO): it runs mines for owners for a fee per tonne or cubic metre. Clients: NTPC (coal: the PB West and PB North-West mines via Thriveni Sainik; the largest NTPC MDO), Odisha iron-ore lessees (34-35 MT expected in FY27, +39%), LMEL's own Surjagarh mine (19.1 MT incl. BHQ in Q1FY27, almost double a year earlier), baryte (Mangampet), gold (Geomysore, a group company outside LMEL) and Indonesian coal (being scaled down). FY26 revenue ₹${n0(TY.revenue)} cr and EBITDA ₹${n0(TY.ebitda)} cr (${TY.ebitdaMargin}%), up from ₹${n0(TY.revenueFY25)} cr and ₹${n0(TY.ebitdaFY25)} cr (14.8%) in FY25; Q1FY27 revenue ₹${n0(T.revenue)} cr (+63%) and EBITDA ₹${n0(T.ebitda)} cr (${T.ebitdaMargin}%), held back by fuel costs. Net debt incl. ₹600 cr of redeemable preference shares: ₹${n0(T.netDebtJun26)} cr (Jun-26); interest ~9-9.5%.` },
    { pair: [
      { type: 'column', title: 'TEIPL revenue: ₹6,577 cr (FY25), ₹7,871 cr (FY26), GAM ₹10,800 cr (FY27E)', unit: 'TEIPL revenue, 100% (₹ crore)', x: ['FY25', 'FY26', ...fy], series: [{ name: 'Revenue', values: [TY.revenueFY25, TY.revenue, ...segR('mdo').map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company decks; GAM estimates' },
      { type: 'column', title: 'TEIPL EBITDA: margin 14.8% → 24.5%; guided 28-30%, we use 27-28%', unit: 'TEIPL EBITDA, 100% (₹ crore)', x: ['FY25', 'FY26', ...fy], series: [{ name: 'EBITDA', values: [TY.ebitdaFY25, TY.ebitda, ...segE('mdo').map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company decks (FY26 excl. a ₹64 cr CCPS fair-value loss); GAM estimates' },
    ] },
    { bullets: [
      `**Guidance:** ${C.guidance.fy27.teiplMargin}; ${C.guidance.fy27.teiplGrowth}. Our ${seg('mdo').marginPct.join(' / ')}% margins sit below the guided range in FY27.`,
      '**Captive vs third party:** a large part of TEIPL\'s revenue is LMEL\'s own mining (eliminated on consolidation: ~₹1,175 cr in Q1FY27), so TEIPL\'s growth and LMEL\'s ore growth are partly the same thing. The MD: "it is 111, not even 11"; investors should still look at third-party growth.',
      `**Risks:** fuel pass-through (Gulf crisis), a ~₹300 cr NTPC wage receivable under dispute with no provision, the FY25 misclassification of ₹600 cr of CCPS as equity (restated; emphasis of matter), and 24.38% outside shareholders.`,
    ] },
    { callout: '**Our view:** TEIPL is a decent contracting business with a real growth runway (iron ore and coal mine ramp-ups, Tata Steel), worth ~₹' + Math.round(X.parts[1].value / X.shares) + ' a share of enterprise value at our multiple, before its own debt and the 24.38% minorities. It is not a moat business, and it ties LMEL\'s costs to a promoter-built company that LMEL now controls but did not build.' },
  ],
};

const copper = {
  id: 'copper', nav: 'Copper (DRC)', kicker: 'Segment: copper', title: 'Copper and cobalt: a DRC start-up with inherited debt; an option, not yet a business',
  blocks: [
    { p: `**Surya Mines (50%):** 16 licences (~100 sq km) in the Katanga copper belt and a 12,000 TPA SX-EW cathode plant; commercial production from Mar-2026; ${n0(Q.copper.producedT)} t in Q1FY27 for revenue of US$${Q.copper.revenueUsdM} m and EBITDA of −US$${Math.abs(Q.copper.ebitdaUsdM)} m (the EP1 oxide plant was shut for maintenance and upgrade; sulphuric acid and diesel costs rose with the Middle-East war). Ambition: 15 kt in CY27, 30 kt later. **Chemaf (49%, via Virtus Lloyds Minerals Holding with US partners):** Etoile and Mutoshi, ~70 kt copper and ~20 kt cobalt capacity when built; book assets ~US$800 m+, ~US$300 m more capex over nine months (from Aug-2026), production targeted from Q1FY28; ~US$800 m of inherited debt to be restructured. **Panguna (Papua New Guinea):** LMEL is a preferred partner of the Autonomous Bougainville Government; exploration and community work only; "impossible" to give figures (MD).` },
    { exhibit: { type: 'table', title: 'Copper: company aspiration vs our model', head: ['', 'FY27', 'FY28', 'FY29'], rows: [
      ['Company deck: copper (kt)', '8.3', '45.4', '85.3'],
      ['Company deck: cobalt (kt)', '–', '3.9', '12.5'],
      ['GAM: revenue (₹ cr, 100%)', ...segR('copper').map(n0)],
      ['GAM: EBITDA (₹ cr, 100%)', ...segE('copper').map(n0)],
      ['Street EBITDA (100%)', 'Nomura ₹371 cr', 'Nomura ₹1,909 cr; I-Sec ₹196 cr', 'Nomura ₹2,450 cr; JM ₹2,900 cr (50%)'],
    ], source: 'Q1FY27 deck (copper ramp-up chart); Nomura (11-Aug-2026); I-Sec (12-Aug-2026); JM (11-Aug-2026); GAM estimates (~25 kt in FY28E and ~45 kt in FY29E at ~US$13,000/t, Nomura\'s price)' } },
    { callout: '**Our view:** we model about half of management\'s volumes and treat copper as roughly self-funding until FY29. The SOTP values it at our multiple on Sep-28E EBITDA (₹' + n0((segE('copper')[1] + segE('copper')[2]) / 2) + ' cr at 100%) and deducts the partners\' ~51% share net of the copper debt. The risks are large: DRC politics and taxes, an idle oxide plant, financing not closed, a US-aligned offtake whose terms we have not seen.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a narrow, resource-and-logistics moat',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: D.moat.rows, source: 'GAM Research; company decks and AR FY26' } },
    { callout: `**Verdict:** ${D.moat.verdict}` },
  ],
};

module.exports = { ferrous, mdo, copper, moat };
