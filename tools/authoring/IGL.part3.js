// Indraprastha Gas report, part 3: CNG and the EV threat, PNG and new GAs, gas sourcing and margins, associates and
// diversification, competitive advantage.
const X = require('./IGL.ctx');
const { C, D, SG, F, AS, n0, n1, real26, eps26, perScm, perScmQ, bld, OIB } = X;
const A5 = SG.annual, Q = C.q1fy27, AC = SG.associates;
const perRupee = bld[1].vol / 10;

const cng = {
  id: 'cng', nav: 'CNG & the EV threat', kicker: 'Segment: CNG', title: 'CNG: three-quarters of volume; private cars keep it growing while Delhi\'s fleets go electric',
  blocks: [
    { p: `CNG volume rose from ${n0(A5[0].cng)} MMSCM in FY22 to ${n0(A5[4].cng)} MMSCM in FY26, but growth slowed to 4-6% a year in FY25-26 as Delhi Transport Corporation (DTC) replaced its CNG buses with electric ones: DTC took ~1.5 lakh kg a day in Q1FY26 and almost nothing in Q1FY27. Excluding DTC, IGL's CNG grew ~11% in Q1FY27 (Delhi +9%, GAs outside Delhi-NCR +27%), helped by the 2025 GST cut on CNG cars and ~27,300 vehicle additions and conversions a month. Private cars are ~48-50% of CNG volume; buses 12%, commercial vehicles 19%, taxis 14% and three-wheelers 7-8%.` },
    { pair: [
      { type: 'column', title: `CNG volume: ${n0(A5[0].cng)} → ${n0(A5[4].cng)} MMSCM in four years`, unit: 'CNG sales (MMSCM)', x: A5.map(a => a.fy), series: [{ name: 'CNG', values: A5.map(a => Math.round(a.cng)), fmt: 'num' }], labels: 'all', source: 'AR FY23, FY25 and FY26 directors\' reports' },
      { type: 'hbar', title: 'IGL\'s CNG volume by vehicle type (Q1FY27)', unit: '% of CNG volume (approx.)', x: ['Private cars', 'Commercial vehicles', 'Taxis', 'Buses', 'Three-wheelers'], series: [{ name: 'Share', values: [49, 19, 14, 12, 7.5], fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 call (14-Aug-2026); midpoints of the ranges given' },
    ] },
    { exhibit: { type: 'table', title: 'The EV threat, line by line (Delhi-NCR policy as of Sep-2026)', head: ['Vehicle type', 'Share of IGL CNG', 'Policy', 'Estimated volume effect'], wide: [2, 3], rows: [
      ['DTC buses', 'Was ~3% (1.5 lakh kg/day)', 'Fleet already electric', 'Already lost; no further drag from FY28'],
      ['Three-wheelers', '7-8% (70-80% of it in Delhi)', 'Only e-3Ws registered in Delhi from 1-Jan-2027 (EV Policy 2.0, Jul-2026)', 'Management: <1% of CNG in 2027, 2-3% by 2030; MOSL ~0.6% a year'],
      ['Light goods vehicles (N1, ≤3.5t)', 'Part of 19%', 'No new petrol/diesel/CNG N1 in Delhi from 1-Jan-2027; five NCR districts from Jul-2027 (CAQM, 19-Aug-2026)', '~14-15k CNG replacements a year lost in Delhi (MOSL); gradual'],
      ['Medium goods vehicles (N2)', 'Small', 'Electric-only in Delhi from 2028; CNG still allowed outside the five districts', 'Small, after FY28'],
      ['Private cars and taxis', '~60-65%', 'Not covered', 'The swing factor: a car mandate would change the case'],
    ], source: 'Q1FY27 call; Motilal Oswal 10-Sep-2026 (Delhi EV Policy 2.0, CAQM order); GAM Research' } },
    { callout: '**Our view:** the near-term EV hit is small (we assume CNG keeps growing ~6-7% a year, i.e. 1-1.5 points less than without the new rules), but the direction of policy matters more than the arithmetic: Delhi has moved from CNG-first to EV-first for every fleet it controls. The bear case is the same logic reaching taxis and private cars. That is why we do not pay a premium multiple for IGL\'s volumes.' },
  ],
};

const png = {
  id: 'png', nav: 'PNG & new areas', kicker: 'Segment: PNG and new GAs', title: 'Piped gas: 35 lakh homes and a steadier margin, but only a quarter of volume; new GAs give half the growth',
  blocks: [
    { p: `PNG volume grew from ${n0(A5[0].png)} MMSCM (FY22) to ${n0(A5[4].png)} MMSCM (FY26), ~6% a year. It includes homes (35 lakh connections at Jun-2026; 3.7 lakh added in FY26 and ~1 lakh in Q1FY27), ~13,600 industrial and commercial customers (1 mmscmd of industrial sales was a record in FY26) and bulk sales of natural gas to other entities. Homes get priority APM gas and are sticky; industrial users switch to LPG, propane or fuel oil when gas is dear (industrial demand was "subdued" in Q3FY26 and PNG fell 7% q/q in Q1FY27).` },
    { pair: [
      { type: 'column', title: 'PNG volume: steady, ~6% a year', unit: 'PNG sales incl. natural gas to others (MMSCM)', x: A5.map(a => a.fy), series: [{ name: 'PNG', values: A5.map(a => Math.round(a.png)), fmt: 'num' }], labels: 'all', source: 'AR FY23, FY25 and FY26' },
      { type: 'column', title: 'Daily gas sales: 7.0 → 9.4 mmscmd (FY22-26)', unit: 'Average sales (MMSCM a day)', x: [...A5.map(a => a.fy), ...F.years], series: [{ name: 'mmscmd', values: [...A5.map(a => a.mmscmd), ...bld.map(r => Math.round(r.mmscmd * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'AR FY26; GAM estimates FY27-29E' },
    ] },
    { p: 'The **newer GAs** (Karnal, Rewari, Kaithal, Muzaffarnagar-Shamli, Meerut, Kanpur, Ajmer-Pali-Rajsamand and others) grew 27% in Q1FY27 and gave ~50% of incremental sales, but were only ~13-14% of volume in 9MFY26. They earn less per scm until volumes build (management: Rewari now earns "better EBITDA"). IGL has also accepted, conditionally, parts of Gurugram it had earlier contested and is studying Faridabad, and started LNG retailing with CONCOR and a CNG station at Noida International Airport.' },
    { callout: '**So what:** PNG and the new GAs make IGL less Delhi-dependent over time, but they are not big enough to change the arithmetic before FY29: Delhi still decides the volume growth rate, and gas cost decides the margin.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Gas sourcing & margins', kicker: 'The key variable', title: `EBITDA per scm: ₹7.7 (FY24) → ₹${n1(eps26)} (FY26) → ₹3.3 (Q1FY27); we assume ₹${AS.build.ebitdaPerScm.join(' / ₹')}`,
  blocks: [
    { p: `In Q1FY27 48% of IGL's gas was domestic (APM ~2.6 mmscmd, down from ~3.4 in Q3FY26; new-well gas ~1.26; HPHT 0.6-0.7) and 52% imported: long-term LNG ~3.9-4.0 mmscmd, the Government's crisis gas pool 0.6-0.7 and spot ~0.25-0.3 at $17-22/MMBtu. Gas cost was ₹40-45/scm (PL Capital: ₹43.3, +23% y/y) against a net realisation of ₹52.1; gross margin fell to ₹8.8/scm and EBITDA to ₹3.4/scm (company basis). IGL raised CNG prices by ~₹6/kg and PNG prices in mid-Q1 and by a further ₹3.9/kg by September: Motilal Oswal estimates ~₹6 of a ~₹9/scm cost increase has been passed on, and Delhi CNG is still 41% cheaper than petrol. But management said gas costs rose again from July and would not guide for the coming quarters; its ₹7/scm is a long-term aim it has not met since FY24.` },
    { pair: [
      { type: 'column', title: 'EBITDA per scm by year: falling since FY24', unit: 'EBITDA ÷ gas volume (₹ per scm)', x: [...perScm.map(x => x.fy), ...F.years], series: [{ name: '₹/scm', values: [...perScm.map(x => Math.round(x.v * 10) / 10), ...AS.build.ebitdaPerScm], fmt: 'n1' }], labels: 'all', source: 'Screener.in EBITDA (consolidated, excl. other income); AR volumes; GAM estimates FY27-29E' },
      { type: 'column', title: 'By quarter: ₹3.3 in Q1FY27, the lowest in our data', unit: 'EBITDA ÷ gas volume (₹ per scm)', x: perScmQ.map(x => x.q), series: [{ name: '₹/scm', values: perScmQ.map(x => Math.round(x.v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in quarterly EBITDA; call transcripts (Q1FY25, Q4FY25, Q4FY26, Q1FY27 volumes derived). Q4FY25 includes a ₹114 cr one-off gain; Q3FY26 a ₹28 cr labour-code provision.' },
    ] },
    { exhibit: { type: 'table', title: 'Our volume and margin build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Gas volume (MMSCM)', n0(AS.build.base.volume), ...bld.map(r => n0(r.vol))],
      ['  per day (mmscmd)', '9.39', ...bld.map(r => n1(r.mmscmd))],
      ['Volume growth', '+4.5%', ...AS.build.volumeGrowth.map(g => `+${g}%`)],
      ['Net realisation (₹/scm)', n1(real26), ...bld.map(r => n1(r.real))],
      ['Revenue (₹ cr)', n0(AS.build.base.revenue), ...bld.map(r => n0(r.rev))],
      ['EBITDA per scm (₹)', n1(eps26), ...AS.build.ebitdaPerScm.map(n1)],
      { hl: true, cells: ['**EBITDA (₹ cr)**', `**${n0(AS.build.base.ebitda)}**`, ...bld.map(r => `**${n0(r.ebitda)}**`)] },
      ['Model revenue / EBITDA (check)', '', ...F.sales.map((s, i) => `${n0(s)} / ${n0(F.ebitda[i])}`)],
    ], source: 'GAM Research. The build reproduces the engine\'s revenue growth and EBITDA margin (checked in IGL.ctx.js).' } },
    { callout: `**Our view:** FY27E ₹${AS.build.ebitdaPerScm[0]}/scm assumes Q2-Q4 average ~₹5 after Q1's ₹3.3: the price hikes help, the July cost rise hurts. That is below the street (PL Capital, BOBCAPS and Motilal Oswal imply ~₹4.9-5.5). We then assume ₹${AS.build.ebitdaPerScm[1]} and ₹${AS.build.ebitdaPerScm[2]} as LNG eases, still below management's ₹7 because APM keeps falling. Each ₹1/scm is ~₹${n0(perRupee)} cr of FY28E EBITDA (~${Math.round(perRupee / F.ebitda[1] * 100)}%).` },
  ],
};

const assoc = {
  id: 'associates', nav: 'MNGL, CUGL & diversification', kicker: 'Associates and new businesses', title: 'MNGL is the hidden growth asset; solar and biogas are where the cash may leak',
  blocks: [
    { p: `**MNGL (50%)** distributes gas in Pune, Nashik and nearby areas: volume 2.19 mmscmd in Q1FY27 (+18% y/y; PNG +29% after the Samruddhi pipeline reached Nashik). **CUGL (50%)** serves Kanpur, Bareilly and nearby areas: 0.36 mmscmd (+6%), held back by local taxes on industrial gas. IGL's share of their profit was ₹${AC.shareOfProfit.FY25.toFixed(0)} cr in FY25 and ₹${AC.shareOfProfit.FY26.toFixed(0)} cr in FY26 (MNGL ₹${AC.shareOfProfit.mngl26.toFixed(0)} cr, CUGL ₹${AC.shareOfProfit.cugl26.toFixed(0)} cr), falling to ~₹52 cr in Q1FY27 as their gas costs rose too; they paid IGL ₹${AC.dividendsReceived.FY26.toFixed(0)} cr of dividends. We forecast ₹${OIB.assoc.join(' / ₹')} cr for FY27-29E. Brokers value the two stakes at ₹28-44 a share (PL Capital ₹28 after a 25% holding discount; YES Securities MNGL ₹32 + CUGL ₹5; Motilal Oswal ₹44); our P/E on consolidated EPS captures them through their profit.` },
    { p: '**Diversification:** a joint venture with Rajasthan Rajya Vidyut Utpadan Nigam for a 500 MWp solar plant (~₹450 cr of equity; IGL Rajasthan Renewables being registered), a 200 MW solar tender, compressed biogas plants (100 TPD at Narela commissioned; 250 TPD at Kaithal), LNG stations with CONCOR, and a 51% gas-meter maker (IGL Genesis Technologies; the minority partners bore −₹6 cr of its FY26 loss). Management budgets ₹500-600 cr a year for such "business development" on top of core capex and mentions international CGD opportunities.' },
    { callout: '**So what:** MNGL is worth having: it grows faster than IGL and pays dividends. The diversification is the opposite: low-return businesses (utility-scale solar is a crowded, low-margin business) where IGL has no advantage, funded by a cash pile that could be returned to shareholders. We include the guided capex in our forecasts but no profit from the new businesses before FY29.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a strong licence position in a market whose rules are changing',
  blocks: [
    { verdicts: [
      ['Licences and network', 'Strong', D.moat.licences, 'Nobody else can pipe gas in its GAs; replicating Delhi\'s station network is not possible.'],
      ['Pricing power', 'Moderate', 'Can raise prices while CNG stays well below petrol and diesel (Delhi: 41%/9% in Sep-2026); chose to pass on ~₹6 of a ~₹9/scm cost rise', 'Pricing is a choice between margin and volume, not a free lever.'],
      ['Cost of gas', 'Weak', D.moat.cost, 'A buyer, not a producer; APM share falling every year.'],
      ['Scale', 'Strong', '9.7 mmscmd in Q1FY27 and a record 58 lakh kg of CNG in one day, "the highest in the country for any CGD company" (management); FY26 revenue ₹16,168 cr', 'Scale helps sourcing and station economics at the margin.'],
      ['Substitutes', 'Weakening', D.moat.threats, 'EV mandates hit fleets first; cars are the next question.'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'AR FY26; Q1FY27 call; Motilal Oswal 10-Sep-2026; GAM Research' },
    { callout: `**Honest verdict:** ${D.moat.verdict}` },
  ],
};

module.exports = { cng, png, margins, assoc, moat };
