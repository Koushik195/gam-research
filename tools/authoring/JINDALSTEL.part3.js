// Jindal Steel report, part 3: steel economics (volume × price × EBITDA per tonne), Angul ramp-up and raw materials, moat.
const X = require('./JINDALSTEL.ctx');
const { C, F, SA, SG, Q1, bld, EPT, eptAvg, MULT, shares, n0, n1 } = X;
const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const QS = SG.quarterly;
const perT = v => n0(v * bld[1].vol / 10); // ₹ cr of FY28E EBITDA per ₹v/t
const perSh = v => n0(v * bld[1].vol / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple

const steel = {
  id: 'steel', nav: 'Steel economics', kicker: 'The core business', title: `Volume is the lever: 8.7 MT sold on 15.6 MTPA of capacity; EBITDA per tonne ₹10,500-13,300 since FY23, ₹${n0(Q1.adjEbitdaPerT)} in Q1FY27`,
  blocks: [
    { p: `We forecast Jindal as one steel business: sales volume × revenue per tonne gives revenue; volume × EBITDA per tonne gives EBITDA. Unlike most peers, the volume here is mostly in Jindal's own hands: the plant exists. Steelmaking capacity is 15.6 MTPA, but iron-making (blast furnaces plus DRI) limits liquid steel to ~11-11.5 MT this year; DRI-2 (2 MTPA), a full year of BF-2 at its 13,000 t/day rating and bought-in scrap and HBI lift it to 12.5-13 MT, management says. We forecast sales of ${n1(bld[0].vol)} / ${n1(bld[1].vol)} / ${n1(bld[2].vol)} MT in FY27-29E. EBITDA per tonne is the part the market sets. It was ₹${n0(EPT.FY22)} in FY22 (Screener basis), then ₹${n0(eptAvg(['FY23', 'FY24', 'FY25', 'FY26']))} on average over FY23-FY26, falling to ₹${n0(EPT.FY26)} in FY26 (company basis) as start-up costs and a weak Q3 (₹6,981/t) hit. Q1FY27 printed ₹${n0(Q1.adjEbitdaPerT)}: flats +₹7,000/t and longs +₹4,500/t on realisations against coking coal up US$23/t and a ~₹2,000/t hit from the BOF relining shutdown.` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: we assume about the FY23-26 average', unit: '₹ per tonne sold (FY22-24 Screener basis; FY25-26 company adjusted)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.adjEbitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 track record (volumes); Screener; presentations; GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA per tonne: ₹7,000 to ₹15,700 in six quarters', unit: '₹ per tonne (company adjusted)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.adjEbitdaPerT), fmt: 'num' }], labels: 'all', source: 'Company presentations Q1FY25-Q1FY27; Q2FY26 = FY26 less the other quarters' },
    ] },
    { exhibit: { type: 'table', title: 'The steel build (consolidated; checked against the model)', head: ['', 'FY24', 'FY25', 'FY26', ...F.years], rows: [
      ['Sales volume (MT)', ...['FY24', 'FY25', 'FY26'].map(f => n1(SA.find(a => a.fy === f).salesMt)), ...bld.map(r => n1(r.vol))],
      ['Revenue per tonne (₹)', ...['FY24', 'FY25', 'FY26'].map(f => n0(SA.find(a => a.fy === f).nsrPerT)), ...bld.map(r => n0(r.nsr))],
      ['Revenue (₹ cr)', ...['FY24', 'FY25', 'FY26'].map(f => n0(SA.find(a => a.fy === f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹)', ...['FY24', 'FY25', 'FY26'].map(f => n0(SA.find(a => a.fy === f).adjEbitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...['FY24', 'FY25', 'FY26'].map(f => `**${n0(SA.find(a => a.fy === f).adjEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
      ['EBITDA, Screener basis (₹ cr; incl. one-off FX)', ...['FY24', 'FY25', 'FY26'].map(f => n0(SA.find(a => a.fy === f).screenerEbitda)), ...F.ebitda.map(v => n0(v))],
    ], source: 'Company (AR FY26, presentations), Screener.in; GAM estimates. FY24 EBITDA on Screener basis; FY25-26 company adjusted (before one-off FX: +₹561 cr in FY26).' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'FY28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹1,000', `±₹${perT(1000)} cr`, `±₹${perSh(1000)}`],
      [`Volume ±1 MT (at ₹${n0(bld[1].ept)}/t)`, `±₹${n0(bld[1].ept / 10)} cr`, `±₹${n0(bld[1].ept / 10 * MULT.base / shares)}`],
      ['Steel price ±₹1,000/t with costs unchanged', `±₹${perT(1000)} cr`, `±₹${perSh(1000)}`],
      ['Coking coal ±US$10/t (~0.75 t per tonne of hot metal; ~₹95/US$)', `∓₹${perT(700)} cr`, `∓₹${perSh(700)}`],
    ], source: 'GAM Research estimate: US$10/t of coking coal ≈ ₹950 per tonne of coal at ~₹95/US$; ~0.75 t of coal per tonne of blast-furnace hot metal, less for the DRI share, ≈ ₹700 per tonne of steel.' } },
    { callout: `**Our view:** the market already sees the volume; the question is the margin on it. At ₹12,000 a tonne in FY28-29E we sit at the FY23-26 average, not at Q1FY27's ₹${n0(Q1.adjEbitdaPerT)} plus the promised cost savings. Each ₹1,000/t is worth ~₹${perSh(1000)} a share; each 1 MT of volume ~₹${n0(bld[1].ept / 10 * MULT.base / shares)}.` },
  ],
};

const angul = {
  id: 'angul', nav: 'Angul and raw materials', kicker: 'Execution', title: 'Angul is built; filling it depends on iron, ore logistics and coal, all coming in FY27',
  blocks: [
    { p: `**What was built.** The Angul expansion took the site from 6 to 12 MTPA of steelmaking: BF-2 (4.6 MTPA) and BOF-2 (3 MTPA) in Sep-2025, BOF-3 (3 MTPA) in Mar-2026, a 1.2 MTPA cold-rolling complex, the 1,050 MW Shree Bhoomi power plant and a 10 km coal pipe conveyor from the Utkal C mine. Still to come: DRI-2 (2 MTPA) and a second 6 MTPA pellet plant, and the 192 km Barbil-Angul slurry pipeline (18 MTPA), which was in final trials in late July. ₹${n0(37457)} cr of the ₹47,043 cr programme had been spent by Jun-2026.` },
    { p: `**Why output lags capacity.** Steelmaking (15.6 MTPA) is ahead of iron-making. BF-2 ran at ~11,000 t/day in July against a 13,000 t/day rating (management: 12,000 by September, 13,000 by December); BF-1 runs above its 10,000 t/day rating. Without more metallics (DRI-2, scrap, HBI) the company says it can make ~11.5 MT, then 12.5-13 MT after blast-furnace adjustments. Our 12.0 MT (FY28E) and 13.0 MT (FY29E) of sales sit inside that path; filling all 15.6 MTPA needs bought-in metallics at market prices, which would come at a lower margin.` },
    { exhibit: { type: 'table', title: 'Raw materials and logistics: what changes in FY27-28', head: ['Item', 'Status at 30-Sep-2026 (as known)', 'Effect'], wide: [1, 2], rows: [
      ['Iron ore', 'Captive mines Tensa, Kasia, Roida-I; Thakurani-A1 (~50 MT resource) won Mar-2026; captive share ~16% (Q4FY26) → ~28% (Q1FY27) → ~40% exit FY27', 'Lower cost; Odisha ore prices are set by NMDC and OMC'],
      ['Slurry pipeline Barbil-Angul', '192 km, 18 MTPA; end-to-end laid, trials in Jul-2026', '~₹700/t saving once running (CFO)'],
      ['Thermal coal', 'Gare Palma IV/6, Utkal C (conveyor), Utkal B1 dispatch started Q1FY27, Utkal B2 to come; Saradhapur Jalatap East (3.25 bn t) awarded Mar-2025', 'Coal gasification (syngas) for DRI and power'],
      ['Coking coal', 'Own mines in Mozambique and South Africa; ~50% captive coal mix in Q1FY27; Australia (Wollongong) closed and written down in Q4FY26', 'Partly hedged against seaborne prices; Australian option gone'],
      ['Port', 'Jindal Paradip Port (25 MTPA) ramping up in FY27; first vessels handled in Q1', 'Lower logistics cost'],
    ], source: 'Q4FY26 presentation (2-May-2026); Q1FY27 presentation and call (24/25-Jul-2026); AR FY26' } },
    { callout: '**So what:** most of the cost savings that would lift EBITDA per tonne (pipeline, captive coal and ore, port, utilisation) arrive in FY27-28. We credit some of them, enough to hold ₹12,000/t as spreads ease, not to add to it. The bull case gives them full credit.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: captive raw materials and a niche in plates, rails and structurals; no pricing power',
  blocks: [
    { verdicts: [
      ['Raw-material integration', 'Moderate', 'Captive iron ore (going to ~40%), thermal coal for coal-gasification DRI and power, coking coal from Mozambique and South Africa, slurry pipeline and port.', 'Lower and steadier cost than a non-integrated mill; not the lowest in India.'],
      ['Product niche', 'Moderate', 'Only private-sector rail maker (head-hardened rails for 18-19 of 22 metro systems), heavy plates and Q&T plates, sheet piles, round billets, large structurals; value-added 66% of Q1FY27 sales.', 'Some protection in longs and plates; HRC is a commodity.'],
      ['Scale', 'Moderate', '15.6 MTPA of steelmaking capacity, about half of JSW Steel\'s ~32 MTPA in India (excluding its joint ventures).', 'Big enough to matter; utilisation is the issue.'],
      ['Pricing power', 'None', 'Steel prices follow import parity; India was a net importer in Q4FY26 and Q1FY27.', 'Returns rise and fall with the cycle.'],
      ['Balance sheet and capital access', 'Moderate', 'Net debt 1.7x EBITDA; CARE AA+ (Q1FY27); history of a debt crisis (FY16-FY20, net debt ₹35,918 cr at Mar-20).', 'Adequate today; depends on the ramp-up.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q1FY27 presentation and call; GAM Research' },
    { callout: '**Honest verdict:** Jindal is a well-integrated steelmaker with some real product niches, but it has no moat in the sense that matters for valuation. It cannot hold prices above import parity, and its returns since FY23 (ROCE 10-14%) are below what management promised for the new capacity. Investors are buying a ramp-up and a cycle, not a franchise.' },
  ],
};

module.exports = { steel, angul, moat };
