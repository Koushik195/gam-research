// Chennai Petroleum report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, refining, CBRPL, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in CHENNPETRO.ctx.js; forecast and valuation figures are live tokens.
const X = require('./CHENNPETRO.ctx');
const { F, V, A, SG, GB, EPT, GRMH, bld, n0, n1, price, mv, OWN, MULT, sectorMv, rating, medTp, epsSep, ebSep, fwdEvNow, fwdPe, SP, evRows, ST, shares, HFT, CB, ebPerUsd, grmAvg } = X;
const P2 = require('./CHENNPETRO.part2'), P3 = require('./CHENNPETRO.part3'), P4 = require('./CHENNPETRO.part4'), P5 = require('./CHENNPETRO.part5'), P6 = require('./CHENNPETRO.part6');
const netCashPart = SP.find(p => /net cash/.test(p.name)) || { value: 0 }, refPart = SP.find(p => p.name.startsWith('Refining')) || { value: 0 };

const cover = {
  headline: 'A good refinery priced for a windfall it does not keep: SELL',
  lead: `Chennai Petroleum refines 10.5 MMTPA at Manali and sells ~90% of it to its parent, Indian Oil. It earned ₹3,103 cr in FY26 (GRM US$9.28/bbl) and ₹1,031 cr in Q1FY27, but in that quarter, with Singapore margins near US$25/bbl, export duties left it US$8.78. The stock (₹${n0(price)}) has priced the boom: ${n1(fwdEvNow)}x our FY28E core EBITDA against a ${n1(OWN.med)}x median since 2021. We value it the street's way, on EV/EBITDA: ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr (GRM fading from US$9.0 to 7.5) plus net cash, with the Nagapattinam JV at its ₹${n0(HFT)} cr invested book. **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (₹977 and ₹1,592; median ₹${n0(medTp)}) is kinder. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A pure margin play, and the margin is set elsewhere', p: `EBITDA was ₹1,038 cr in FY25 (GRM US$4.22) and ₹5,698 cr in FY23 (US$11.91); every US$1/bbl is ~₹${n0(ebPerUsd)} cr. CPCL runs at 108-112% of capacity, so volume cannot grow much; it sells at an industry transfer price (RTP) and, in crises, the Government takes the windfall through export duties. Q1FY27 showed it: the best crack market in years, a GRM below FY26's.` },
    { h: 'Well run, not a moat', p: 'Record throughput (11.71 MMT), distillate yield (79.1%) and energy efficiency, and a GRM above Singapore every year since FY22. That premium (US$0.4-3.9/bbl) rides on the benchmark; it does not protect against it. Debt is gone (net debt ₹216 cr at Mar-26 from ₹9,000 cr in FY22) and the payout is 30%.' },
    { h: 'Nagapattinam is an open cheque', p: `CPCL owns 25% of a 9 MMTPA JV refinery (CBRPL) whose cost rose from ₹29,361 cr to ₹36,400 cr and which is being redesigned because the returns did not work; it is not approved. ₹${n0(HFT)} cr is sunk (₹${n0(HFT / shares)} a share), ₹${n0(CB.capitalCommitment)} cr more is committed. We carry it at invested book (base and bull) and at land value in the bear case.` },
    { h: 'Valuation: the price needs a crisis that lasts', p: `CPCL's own forward EV/EBITDA has a median of ${n1(OWN.med)}x since Apr-2021 (FY25 left out as a trough) and refiners trade ${Math.abs(sectorMv).toFixed(1)}% below their five-year medians: ${MULT.base}x. At that multiple the price needs a GRM of ~US$${n1(P5.impGrm)} for two years. Cross-checks: P/E ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}, which only a decade of steady margins would deliver.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (inventory effects, FX inside costs)', v: 'AMBER' },
    { k: 'Governance (1 of 10 independent directors; Iranian co-promoter)', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (vs own history)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): GRM after the export duties, throughput through the scheduled maintenance, inventory effects.',
    'Export-duty reviews (fortnightly) on diesel and jet fuel, and RTP changes.',
    'Government decision on the reconfigured Nagapattinam (CBRPL) project: cost, structure, CPCL\'s equity.',
    'Diesel cracks as the Gulf disruption eases and new Asian refineries start.',
    'Board: independent director appointments; a bonus issue (management: "at the right time").',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fyH = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], QG = SG.grmQuarterly, qs = X.M.quarterly;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'GRM: US$4.2 in FY25, US$11.9 in FY23; ours fades from 9.0 to 7.5', unit: 'GRM (US$/bbl)', x: [...fyH, ...F.years], series: [{ name: 'GRM', values: [...fyH.map(f => GRMH[f]), ...GB.grm], fmt: 'n1' }], labels: 'all', lines: [{ v: Math.round(grmAvg * 100) / 100, text: 'FY22-26 average' }], source: 'Company; GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA per tonne follows the GRM: ₹993 to ₹5,035', unit: 'EBITDA per tonne of crude (₹)', x: [...fyH, ...F.years], series: [{ name: '₹ per tonne', values: [...fyH.map(f => EPT[f]), ...bld.map(r => r.ebitda * 10 / r.vol)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in, company volumes; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly GRM: export duties capped Q1FY27 at US$8.78', unit: 'GRM (US$/bbl)', x: QG.labels, series: [{ name: 'GRM', values: QG.values, fmt: 'n1' }], labels: 'all', source: 'Company results and calls; ICRA' },
      { type: 'column', title: 'Quarterly EBITDA: −₹675 cr to ₹2,036 cr in two years', unit: 'EBITDA (₹ crore)', x: qs.labels, series: [{ name: 'EBITDA', values: qs.ebitda, fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: 'Net debt: ₹9,018 cr (FY22) to ₹216 cr (FY26); net cash ahead', unit: 'Net debt (₹ crore; negative = net cash)', x: ['Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', ...F.years], series: [{ name: 'Net debt', values: [...[7, 8, 9, 10, 11].map(i => A.netDebt[i]), ...F.treasury.map(t => -(t - HFT))].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (CBRPL assets excluded)' },
      { type: 'line', title: `Forward core EV/EBITDA: ${n1(OWN.med)}x median, our ${MULT.base}x, ${n1(fwdEvNow)}x now`, unit: 'EV less cash, investments, CBRPL ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(Math.min(r.m, 15) * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA; FY25-forward year capped at 15x' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: ['Refining (EV/EBITDA)', 'Net cash excl. CBRPL', 'CBRPL at invested book'], series: [{ name: '₹/share', values: [refPart.value / shares, (netCashPart.value - HFT) / shares, HFT / shares].map(Math.round), fmt: 'inr' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker} (${s.date.slice(5, 7) === '07' ? 'Jul' : 'Apr'})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker targets as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.refining, P3.cbrpl, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
