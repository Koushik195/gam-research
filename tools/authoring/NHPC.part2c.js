// NHPC report, part 2c: operations (availability, generation, incentives, receivables) and the group (NHDC, the Chenab
// and Ratle joint ventures, Jal Power, ex-Lanco Teesta-VI, Bundelkhand Saur, NHPC Renewable Energy, JVs; minorities).
const X = require('./NHPC.ctx');
const { n0, n1, rup, OPS, PAF, GEN, INC, RCV, GRP, L26, ASJ, A } = X;
const qY = ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], sY = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], dY = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const MI = ASJ.taxBuild.mi;

const operations = {
  id: 'operations', nav: 'Operations', kicker: 'Operations', title: `Operations: availability ${PAF.FY26}% in FY26 (norm ${OPS.napafConsolidatedPct}%) with Teesta-V shut; generation back to ${n0(GEN.FY26)} MU; receivables down to ${A.debtorDays.at(-1)} days`,
  blocks: [
    { p: `Two numbers drive a hydro plant's revenue. **Availability (PAF)** decides the capacity charge: consolidated PAF was ${PAF.FY25}% in FY25 and ${PAF.FY26}% in FY26 against a normative ${OPS.napafConsolidatedPct}% (standalone ${OPS.pafPct.FY26}% against ${OPS.napafPct}%), pulled down by Teesta-V (510 MW), shut from Oct-2023 to Jul-2026 after a glacial lake burst, and by silt and flood damage at other stations in the monsoon. Q1FY27 was ${PAF.Q1FY27}%. **Generation** decides the energy charge and the secondary-energy incentive: ${n0(GEN.FY24)} MU in FY24 and ${n0(GEN.FY25)} MU in FY25 (weak rains), ${n0(GEN.FY26)} MU in FY26 with Parbati-II and Subansiri adding, and ${n0(GEN.Q1FY27)} MU in Q1FY27 (${n0(GEN.Q1FY26)} MU a year earlier). Incentives were ₹${n0(INC.FY26.total)} cr in FY26, ₹${n0(INC.FY26.secondary)} cr of it from secondary energy, which disappears in a dry year.` },
    { p: `**Collections are no longer a problem.** Since the late-payment-surcharge rules of 2022 made states clear their arrears, debtor days fell from ${A.debtorDays[A.labels.indexOf('FY22')]} (FY22) to ${A.debtorDays.at(-1)} (FY26). At Mar-2026 receivables were ₹${n0(RCV.Mar26.reported)} cr, of which ₹${n0(RCV.Mar26.unbilled)} cr unbilled and only ₹${n0(RCV.Mar26.over45d)} cr overdue beyond 45 days; NHPC collected ₹${n0(RCV.realisationFY26)} cr in FY26 (₹${n0(RCV.realisationFY25)} cr in FY25). Receivables rise every Q1 with monsoon billing (₹${n0(RCV.Jun26.reported)} cr at Jun-2026).` },
    { pair: [
      { type: 'line', title: `Consolidated availability by quarter: ${PAF.Q4FY26}% in the lean Q4FY26, ${PAF.Q1FY27}% in Q1FY27`, unit: 'Plant availability factor (%)', x: qY, series: [{ name: 'PAF', values: qY.map(q => PAF[q]), fmt: 'n1' }], labels: 'all', min: 50, max: 90, lines: [{ v: OPS.napafConsolidatedPct, text: `Norm ${OPS.napafConsolidatedPct}%` }], source: 'Q4FY26 call; Q1FY27 presentation' },
      { type: 'column', title: `Debtor days: ${A.debtorDays[A.labels.indexOf('FY23')]} (FY23) to ${A.debtorDays.at(-1)} (FY26)`, unit: 'Days (incl. unbilled revenue)', x: dY, series: [{ name: 'Debtor days', values: dY.map(y => A.debtorDays[A.labels.indexOf(y)]), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Availability, generation and incentives', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Standalone PAF (%)', ...sY.map(y => n1(OPS.pafPct[y]))],
      ['Standalone generation (MU)', ...sY.map(y => n0(OPS.generationMu[y]))],
      ['Consolidated generation (MU)', ...sY.map(y => n0(GEN[y]))],
      ['Incentives: secondary energy (₹ cr)', '–', '–', '–', n0(INC.FY25.secondary), n0(INC.FY26.secondary)],
      ['Incentives: availability and deviation (₹ cr)', '–', '–', '–', n0(INC.FY25.paf + INC.FY25.deviation), n0(INC.FY26.paf + INC.FY26.deviation)],
    ], source: 'AR FY26 ten-year summary; Q1FY27 presentation; Q4FY26 call (incentives). Standalone PAF includes Teesta-V at zero from Oct-2023; ~80% without it (Q4FY26 call).' } },
    { callout: '**Our read:** operations are good where NHPC controls them (collections, running plants) and volatile where it does not (rain, floods, silt). Teesta-V\'s return adds ~₹500 cr a year of fixed charge from FY27. We assume normal hydrology; a dry year costs mainly the ~₹570 cr of secondary-energy incentive, a wet year adds to it.' },
  ],
};

const group = {
  id: 'group', nav: 'The group', kicker: 'Subsidiaries and JVs', title: `The group: NHDC is the one subsidiary that earns today; the Chenab joint venture is next, and minority partners take ~42-49% of both`,
  blocks: [
    { p: `**NHDC** (51.08%, with the Madhya Pradesh government) owns Indira Sagar (1,000 MW) and Omkareshwar (520 MW) on the Narmada; in FY26 it earned ₹914 cr with 97.85% availability, and its minority owner took ₹${n0(L26.nci)} cr of the group's profit. **Chenab Valley Power Projects** (58.16%, with Jammu & Kashmir's JKSPDC) is building Pakal Dul (1,000 MW), Kiru (624 MW) and Kwar (540 MW); once they run, 41.84% of their profit goes to the partner. **Ratle** (51%) is building an 850 MW plant in J&K. **Jal Power** (100%, Rangit-IV) is being merged into NHPC; **Teesta-VI** came from Lanco through insolvency in 2019 and was merged in. **Bundelkhand Saur Urja** (90.63%) and **NHPC Renewable Energy** (100%) carry the solar and green-hydrogen plans; **APGENCO NHPC Green Energy** is a 50:50 pumped-storage JV in Andhra Pradesh. None is listed, so there is no stake to value separately: all sit inside consolidated book, which is what we value, after minorities.` },
    { pair: [
      { type: 'stacked', title: 'Profit to minority partners: NHDC now, the Chenab projects from FY28E', unit: '₹ crore', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'NHDC (Madhya Pradesh govt)', values: [Math.round(L26.nci), ...MI.nhdc] }, { name: 'Chenab Valley (JKSPDC)', values: [0, ...MI.cvppl] }, { name: 'Others', values: [0, ...MI.others] }], labels: 'none', source: 'AR FY26 (FY26 total minorities); GAM Research (taxBuild)' },
      { type: 'hbar', title: 'NHPC\'s share of each company', unit: '% held by NHPC', x: GRP.filter(g => g.stakePct < 100).map(g => g.entity.split(' (')[0]), series: [{ name: 'Stake', values: GRP.filter(g => g.stakePct < 100).map(g => g.stakePct), fmt: 'pct' }], labels: 'all', source: 'AR FY26' },
    ] },
    { exhibit: { type: 'table', title: 'Subsidiaries, joint ventures and associates', head: ['Company', 'NHPC stake', 'Partner', 'Assets', 'FY26'], wide: [3, 4], rows: GRP.map(g => [g.entity, `${g.stakePct}%`, g.partner, g.assets, g.fy26]).map(r => r.map(rup)), source: 'AR FY26 (Form AOC-1 and notes); Q1FY27 presentation; Q4FY26 call' } },
    { callout: `**Why it matters:** the headline capacity overstates what shareholders own. Minorities took ₹${n0(L26.nci)} cr of FY26 profit, almost all of it NHDC's partner; from FY28 the J&K partner's share of Pakal Dul and Kiru adds ~₹250-380 cr a year more. Our tax-plus-minorities line deducts both, and our book value is owners' equity only.` },
  ],
};

module.exports = { operations, group };
