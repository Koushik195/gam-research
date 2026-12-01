// Oil India report, part B-3: industry, tailwind test, crude, gas, and NRL / Indian Oil / Mozambique.
const X = require('./OIL.ctx');
const { C, D, AS, SA, n0, n1, sh, ps, build, nrl, NB, stakeMv, listedMv, DISC, NRLPB, NRLV, nrlBookSep27, MOZPS, MOZ, PBMED5, pbMove, REF, refPbLevel, refPbMove, shortName } = X;
const B = AS.build, Q1 = C.q1fy27, G = C.guidance, NR = C.stakes.nrl, FY26 = SA[SA.length - 1];
const fy27 = build[0], fy28 = build[1];
const perUsd = i => { const r = build[i]; return r.crude * (1 - B.cessPct[i] / 100 - B.royaltyPct[i] / 100 * (1 + B.gstOnRoyaltyPct[i] / 100)) / B.realUsd[i]; }; // net crude revenue per US$1/bbl
const usd1 = perUsd(1) * (1 - 0.2517) / sh; // EPS per US$1/bbl in FY28E

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A crude price set in the Gulf, a gas price set in Delhi, and a market stuck in the North-East',
  blocks: [
    { p: `${D.industry.crude} ${D.industry.india}` },
    { p: `${D.industry.policy} ${D.industry.northEast}` },
    { exhibit: { type: 'table', title: 'How Oil India is paid, and who takes a share', head: ['Product', 'Share of FY26 product revenue', 'Price basis', 'Government share'], wide: [2, 3], rows: [
      ['Crude oil', '72%', 'Monthly international basket adjusted for quality; ~US$1.4/bbl below Brent in FY26', 'Royalty (onland pre-NELP 16.66%), OIDB cess (17% of crude revenue), GST on royalty, windfall tax when imposed'],
      ['Gas (APM, old wells)', '28% for all gas', '10% of the Indian crude basket, capped at US$7.00/mmBtu in FY27; North-East consumers pay 60%, the government reimburses the rest', 'Royalty 8% from May-2026; the cap itself transfers the upside to users'],
      ['New-well gas', 'small today', '1.2x the formula price, uncapped; all incremental gas from FY28 (management)', 'Royalty'],
      ['Pipelines, LPG, renewables', '~6% of revenue', 'Regulated tariffs, contracts', '–'],
    ], source: 'Oil India AR FY26 (note 33); Q1FY27 call; royalty notifications (May/Jun-2026)' } },
    { callout: '**So what:** Oil India is a price-taker on crude, a price-controlled seller of gas, and, unlike ONGC, a producer whose gas has nowhere to go until the national-grid links are built. Its earnings respond to Brent; its growth depends on pipelines it does not control.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the oil-price tailwind reach Oil India\'s shareholders? Yes in FY27; the volume tailwind is the more durable one',
  blocks: [
    { exhibit: { type: 'table', title: 'The tailwind test', head: ['Tailwind', 'Does it reach Oil India?', 'Evidence'], wide: [2], rows: [
      ['Brent spike after the Hormuz crisis', '**Yes, for now**', `Realisation US$${Q1.crudeRealUsd} in Q1FY27 vs US$${Q1.crudeRealPyUsd} a year earlier; record standalone PAT ₹${n0(Q1.patCr)} cr; no windfall tax by 30-Sep-2026`],
      ['Higher refining margins', '**Yes, through NRL**', `NRL GRM US$${Q1.nrl.grmUsd}/bbl (US$5.0 a year earlier); NRL PAT ₹${n0(Q1.nrl.patCr)} cr in Q1FY27, but OMC discounts and lower excise cut into it`],
      ['Higher gas prices', '**Barely**', 'APM capped at US$7.00 while the formula was US$9.00 (Sep-2026); Oil India\'s Q1FY27 gas realisation US$7.19'],
      ['Royalty cut (May-2026)', '**A little**', 'Gas 10% → 8% (~₹100 cr a year); its onland crude stays at 16.66%'],
      ['National push for domestic output (Mission 4+, Samudra Manthan)', '**Yes, in volumes**', 'Crude +11% YoY in Q1FY27; 100 wells planned; deepwater wells partly reimbursed'],
      ['Gas grid reaching the North-East', '**From FY28-29**', 'DNPL link (2-3 months from Aug-2026), Duliajan feeder line (~Dec-2027): 5 BCM possible by FY29'],
    ], source: 'Q1FY27 results and call; PPAC; GAM Research' } },
    { p: `Every US$1/bbl on the realisation is worth ~₹${n0(perUsd(1))} cr of crude revenue after royalty, cess and GST in FY28E, or ~₹${n1(usd1)} of EPS. Our FY28E realisation of US$${B.realUsd[1]} versus FY27E's US$${B.realUsd[0]} explains most of the fall in EPS from ₹{{F.eps.0|n1}} to ₹{{F.eps.1|n1}}. **Verdict: the 2026 price windfall reaches shareholders for one year; the volume story (oil to ~4.2 MMT, gas towards 5 BCM) is the part that can last, if the pipelines arrive.**` },
  ],
};

const crude = {
  id: 'crude', nav: 'Crude oil', kicker: 'Segment: crude oil', title: 'Crude: Mission 4+ is delivered; the next step is harder',
  blocks: [
    { p: `Oil India produced ${FY26.crudeProd} MMT of crude in FY26 (98% from Assam and Arunachal, the rest Rajasthan and JVs) and sold ${FY26.crudeSold} MMT. A record 74 wells and 307 workovers in FY26, and a new integrated way of choosing wells, lifted Q1FY27 output 11% to ${Q1.crudeProdMmt} MMT; daily output hit 11,017 t on 3-Aug-2026, a run-rate of ~4 MMT a year, the "Mission 4+" target. Management guides at least 3.9 MMT in FY27, maybe 4.0, and ~4.2 MMT by FY29 from the main producing areas; more would need near-field discoveries. The fields are mature: the AR puts the FY26 decline in well-head potential at 1,516 t/day, which new wells and workovers must replace every year.` },
    { pair: [
      { type: 'column', title: 'Crude sold: we assume ~4 MMT by FY29E', unit: 'MMT', x: [...SA.map(a => a.fy), 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Crude sold', values: [...SA.map(a => a.crudeSold), ...B.crudeSoldMmt], fmt: 'n1' }], labels: 'all', source: 'Oil India AR; GAM estimates' },
      { type: 'column', title: 'Crude revenue per tonne follows the basket and the rupee', unit: '₹ per tonne sold', x: SA.map(a => a.fy), series: [{ name: '₹/tonne', values: SA.map(a => Math.round(a.crudeRev * 1e7 / (a.crudeSold * 1e6))), fmt: 'num' }], labels: 'all', source: 'Oil India AR (revenue notes, five-year tables)' },
    ] },
    { exhibit: { type: 'table', title: 'Our crude build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Crude sold (MMT)', FY26.crudeSold, ...B.crudeSoldMmt],
      ['Brent (US$/bbl)', 70.45, ...B.brent],
      ['Oil India realisation (US$/bbl)', B.base.realUsd, ...B.realUsd],
      ['INR / US$', B.base.inrUsd, ...B.inrUsd],
      { hl: true, cells: ['**Crude revenue (₹ cr)**', `**${n0(B.base.crudeRev)}**`, ...build.map(r => `**${n0(r.crude)}**`)] },
      ['OIDB cess (₹ cr)', n0(FY26.cess), ...build.map(r => n0(r.cess))],
    ], source: 'Oil India AR FY26; GAM estimates (Brent path from EIA STEO Sep-2026, as in our ONGC report)' } },
  ],
};

const gas = {
  id: 'gas', nav: 'Natural gas', kicker: 'Segment: natural gas', title: 'Gas: reserves are not the problem; getting the gas out of Assam is',
  blocks: [
    { p: `Gas was 28% of FY26 crude-and-gas revenue (₹${n0(FY26.gasRev)} cr on ${FY26.gasSold} BCM sold, US$${FY26.gasUsd}/mmBtu). Oil India sits on a gas pool of ~121 MMTOE of 2P reserves (May-2026 call) but sells into a North-East market of a few large customers (BCPL, NEEPCO, tea gardens, city gas). In Q1FY27 production fell 8% to ${Q1.gasProdBcm} BCM: BCPL shut for maintenance, NEEPCO switched to hydro power as gas got dearer, and ~30 wells (up to 60 at times) were shut for lack of offtake. The fix is infrastructure: a 200-metre link inside NRL lets DNPL (now a common carrier) move ~1.5 mmscmd more into the Indradhanush grid within 2-3 months of Aug-2026; the Duliajan feeder line (~20% built) should open 2.5-3 mmscmd more by ~Dec-2027; NRL's expansion needs ~1.5 mmscmd more. Management: ${G.gas}.` },
    { pair: [
      { type: 'column', title: 'Gas sold: flat for five years; up from FY28E if the pipelines come', unit: 'BCM', x: [...SA.map(a => a.fy), 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Gas sold', values: [...SA.map(a => a.gasSold), ...B.gasSoldBcm], fmt: 'n1' }], labels: 'all', source: 'Oil India AR; GAM estimates' },
      { type: 'column', title: 'Gas realisation: the cap holds old gas near US$7', unit: 'US$/mmBtu', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Gas price', values: [7.34, 6.5, 6.68, 6.64, Q1.gasUsd, ...B.gasUsd], fmt: 'n1' }], labels: 'all', source: 'Oil India AR; Q1FY27 call; GAM estimates' },
    ] },
    { callout: `**So what:** at ~US$70 crude the formula (~US$7.0) falls to or below the ceiling, so the cap stops costing much, and incremental new-well gas earns ~US$8.4. Our FY28E gas revenue (₹${n0(fy28.gas)} cr) is up from FY27E (₹${n0(fy27.gas)} cr) on volume, the one line in the business that grows when crude falls. If the Duliajan feeder line slips a year, FY29E gas revenue is ~₹${n0(build[2].gas * (1 - 3.18 / B.gasSoldBcm[2]))} cr lower.` },
  ],
};

const stakes = {
  id: 'stakes', nav: 'NRL and the stakes', kicker: 'NRL, Indian Oil and Mozambique', title: `NRL is the big holding: a peak margin today, a tripled refinery tomorrow`,
  blocks: [
    { p: `**Numaligarh Refinery (69.63%)** processed ${n0(NR.fy26.throughputTmt)} thousand tonnes in FY26 (104% of its 3 MMTPA capacity) and earned PAT of ₹${n0(NR.fy26.patCr)} cr (FY25 ₹1,608 cr, FY23 ₹3,703 cr). Its margin has two parts: the gross refining margin (US$13.3/bbl in FY26, US$${Q1.nrl.grmUsd} in Q1FY27 incl. ~US$2 of inventory gains, after discounts to the OMCs that the government linked to the windfall tax) and a North-East excise concession that is not in the reported GRM. The expansion to 9 MMTPA (~₹34,000-35,000 cr, plus ₹7,200-7,300 cr for a polypropylene unit; ₹30,000 cr spent, ₹19,000 cr borrowed) brings imported crude from Paradip through a 1,630 km pipeline; units commission from Oct-2026 to Mar-2027 and should reach ~75% use by Q4FY28.` },
    { exhibit: { type: 'table', title: 'Our NRL build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Throughput (MMT)', (NR.fy26.throughputTmt / 1000).toFixed(2), ...NB.throughputMmt],
      ['GRM (US$/bbl)', NR.fy26.grmUsd, ...NB.grmUsd],
      ['Opex (US$/bbl)', '~4.5', ...NB.opexUsd],
      ['Excise benefit on the old 3 MMTPA (US$/bbl)', '~14', ...NB.exciseBenefitUsd],
      { hl: true, cells: ['**EBITDA (₹ cr)**', `**${n0(NR.fy26.ebitdaCr)}**`, ...nrl.map(r => `**${n0(r.ebitda)}**`)] },
      ['Depreciation and interest, net (₹ cr)', '505', ...NB.belowEbitda.map(n0)],
      { hl: true, cells: ['**PAT (₹ cr)**', `**${n0(NR.fy26.patCr)}**`, ...nrl.map(r => `**${n0(r.pat)}**`)] },
      ['Book value at year-end (₹ cr)', n0(NR.netWorthCr.FY26), ...nrl.map(r => n0(r.book))],
    ], source: 'Oil India AR FY26 (AOC-1); Emkay (FY26 EBITDA, GRM); Q1FY27 call; GAM estimates' } },
    { p: `We value NRL on **price-to-book**, as an unlisted refinery whose earnings are in transition: Sep-27E book of ₹${n0(nrlBookSep27)} cr × 69.63% × ${NRLPB.base}x, less the same ${DISC.base}% holding discount we apply to Indian Oil = ₹${n0(NRLV.base)} cr (₹${n0(ps(NRLV.base))} a share). The ${NRLPB.base}x is the listed refiners' five-year median P/B (${REF.map(s => `${shortName(s)} ${PBMED5[s].toFixed(2)}x`).join(', ')}; median ${refPbLevel.toFixed(2)}x) times their ${refPbMove.toFixed(1)}% move against it at 30-Sep-2026. The street uses 5.5-6x FY28 EV/EBITDA less net debt (MOSL ₹118, PL ₹61 a share) or a DCF (Emkay ₹169); at Team B's refining multiple from our Indian Oil report (3.5x EV/EBITDA) NRL's equity would be close to zero at Sep-28E, because ₹19,000+ cr of debt arrives before the earnings do.` },
    { p: `**Indian Oil (5.16%)**: ${C.stakes.listed.IOC.sharesCr.toFixed(2)} cr shares, worth ₹${n0(stakeMv.IOC)} cr (₹${n0(ps(stakeMv.IOC))} a share) at the 30-Sep-2026 close; dividends ₹728 cr in FY26. Indian Oil in turn owns ~4.9% of Oil India. **Mozambique Area 1 (4%)**: ₹${n0(MOZ.FY26)} cr invested (equity and preference shares in BREML), financed by the US$1.4 bn loan on Oil India's own balance sheet; force majeure was lifted in Nov-2025 and two 13 MMTPA LNG trains are targeted for end-2028/early 2029. We take ₹${MOZPS.base} a share, between BOB (at cost, ₹${MOZPS.bull}) and MOSL (0.5x the equity invested, ₹${MOZPS.bear}).` },
  ],
};

module.exports = { industry, tailwind, crude, gas, stakes };
