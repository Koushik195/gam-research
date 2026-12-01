// Adani Total Gas report, part 3: CNG, PNG, gas sourcing and unit margins, JV and new businesses, moat.
const X = require('./ATGL.ctx');
const { C, D, SG, AS, F, bld, n0, n1, pc, perScm, perScmQ, real26, eps26 } = X;
const V = C.volumes, N = C.network, J = C.ioagpl, Q = C.q1fy27, SRC = C.sourcing;
const A5 = SG.annual, cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;

const cng = {
  id: 'cng', nav: 'CNG', kicker: 'Segment: CNG', title: `CNG: 69% of volume, growing ~18% a year; the margin depends on Government gas`,
  blocks: [
    { p: `CNG volume rose from ${A5[0].cng} MMSCM (FY22) to ${A5[4].cng} MMSCM (FY26), a ${Math.round(cagr(A5[0].cng, A5[4].cng, 4))}% annual rate, and by 18% in Q1FY27 (${Q.cng} vs ${Q.cngPrev} MMSCM). Drivers: more stations (${N.mar26.cngStations} at Mar-26, ${N.jun26.cngStations} at Jun-26), more of them on the steel grid rather than supplied by truck from "mother" stations, and CNG cars (17% of 4-wheeler+ sales in FY26) and light commercial vehicles; management says CNG vehicle numbers grow ~30% a year. CNG three-wheelers are shrinking as electric ones take over, and taxi fleets are electrifying, so the mix is shifting to private cars and goods vehicles.` },
    { pair: [
      { type: 'column', title: `CNG volume: ${A5[0].cng} → ${A5[4].cng} MMSCM in four years`, unit: 'CNG sales (MMSCM)', x: A5.map(a => a.fy), series: [{ name: 'CNG', values: A5.map(a => a.cng), fmt: 'num' }], labels: 'all', source: 'AR FY26 key statistics' },
      { type: 'column', title: 'PNG volume: flat-to-slow (industrial users are price-sensitive)', unit: 'PNG sales (MMSCM)', x: A5.map(a => a.fy), series: [{ name: 'PNG', values: A5.map(a => a.png), fmt: 'num' }], labels: 'all', source: 'AR FY26 key statistics' },
    ] },
    { callout: '**Why CNG margins are under pressure:** CNG and home PNG are "priority" users of APM gas, but the Government has cut the share of CNG demand covered by APM gas several times since Oct-2024 (≈20% from 16-Oct-2024, again from 16-Nov-2024, ATGL ~13%; another cut from 16-Apr-2025). The gap is filled with new-well gas (priced at 12% of the Indian crude basket, "significantly more than $5 per MMBtu" in Q1FY27 per management) and LNG. ATGL raised CNG prices in Q1FY27 but says it keeps an eye on the gap to petrol: "consumer first".' },
  ],
};

const png = {
  id: 'png', nav: 'PNG (homes, industry)', kicker: 'Segment: PNG', title: 'Piped gas: 11 lakh homes, but industry is two-thirds of PNG volume and buys on price',
  blocks: [
    { p: `PNG volume was ${n1(A5[4].png)} MMSCM in FY26 (+6%), barely above FY22 (${A5[0].png} MMSCM): PNG fell in FY23 (336 → 293 MMSCM), the year LNG prices spiked, and has recovered slowly. Industrial customers (${V.fy26PngSplit.industrial} MMSCM, ~69% of PNG) use gas instead of propane, LPG, fuel oil or coal and switch when gas is dear; some cut usage again in early 2026 (management). Homes are a policy priority and a long-term customer base (${N.mar26.pngHomesLakh} lakh at Mar-26, ${n0(N.jun26.pngHomes)} at Jun-26; ~1.37 lakh added in FY26, a record ~50,000 in Q4FY26), but each home uses only ~0.4 scm a day, so ${N.mar26.pngHomesLakh} lakh homes consumed just ${V.fy26PngSplit.domestic} MMSCM in FY26. Commercial customers (hotels, hospitals, canteens) are small (${V.fy26PngSplit.commercial} MMSCM) but growing (543 added in FY26, 392 in Q1FY27 alone).` },
    { exhibit: { type: 'table', title: 'PNG customers and volumes', head: ['', 'Mar-26', 'Jun-26', 'FY26 volume (MMSCM)', 'FY26 growth'], rows: [
      ['Homes', `${N.mar26.pngHomesLakh} lakh`, n0(N.jun26.pngHomes), n1(V.fy26PngSplit.domestic), '+6%'],
      ['Industrial', '~3,090', n0(N.jun26.industrial), n0(V.fy26PngSplit.industrial), '+6.4%'],
      ['Commercial', '~6,880', n0(N.jun26.commercial), n0(V.fy26PngSplit.commercial), '+6.0%'],
      { hl: true, cells: ['**Total PNG**', `**${n0(N.mar26.iAndC)} I&C**`, `**${n0(N.jun26.iAndC)} I&C**`, `**${n1(A5[4].png)}**`, '**+6%**'] },
    ], source: 'AR FY26 business review; Q1FY27 media release. Mar-26 industrial/commercial split derived from Jun-26 counts less Q1 additions.' } },
  ],
};

const margins = {
  id: 'margins', nav: 'Gas sourcing & margins', kicker: 'The key variable', title: `EBITDA per scm: ₹12.8 (FY24) → ₹${n1(eps26)} (FY26) → ₹8.9 (Q1FY27); we assume ₹${AS.build.ebitdaPerScm.join(' / ₹')}`,
  blocks: [
    { p: `${SRC.q1fy27} In Q4FY26 the company said ~85% of CNG and home volumes were met from APM, HPHT, new-well gas and contracts, and ~16% was bought spot. ${SRC.pool}` },
    { pair: [
      { type: 'column', title: 'EBITDA per scm by year: falling since FY24', unit: 'EBITDA ÷ gas volume (₹ per scm)', x: [...perScm.map(x => x.fy), ...F.years], series: [{ name: '₹/scm', values: [...perScm.map(x => Math.round(x.v * 10) / 10), ...AS.build.ebitdaPerScm], fmt: 'n1' }], labels: 'all', source: 'Screener.in EBITDA (consolidated, excl. other income); AR FY26 volumes; GAM estimates FY27-29E' },
      { type: 'column', title: 'By quarter: ₹8.9 in Q1FY27, the lowest in our data', unit: 'EBITDA ÷ gas volume (₹ per scm)', x: perScmQ.map(x => x.q), series: [{ name: '₹/scm', values: perScmQ.map(x => Math.round(x.v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in quarterly EBITDA; company releases (Q1FY25, Q2FY25, Q4FY25, Q4FY26 volumes derived from half-year, nine-month and annual totals)' },
    ] },
    { exhibit: { type: 'table', title: 'Our volume and margin build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Gas volume (MMSCM)', n0(AS.build.base.volume), ...bld.map(r => n0(r.vol))],
      ['Volume growth', '+14%', ...AS.build.volumeGrowth.map(g => `+${g}%`)],
      ['Net realisation (₹/scm)', n1(real26), ...bld.map(r => n1(r.real))],
      ['Revenue (₹ cr)', n0(AS.build.base.revenue), ...bld.map(r => n0(r.rev))],
      ['EBITDA per scm (₹)', n1(eps26), ...AS.build.ebitdaPerScm.map(n1)],
      { hl: true, cells: ['**EBITDA (₹ cr)**', `**${n0(AS.build.base.ebitda)}**`, ...bld.map(r => `**${n0(r.ebitda)}**`)] },
      ['Model revenue / EBITDA (check)', '', ...bld.map(r => `${n0(r.model)} / ${n0(r.modelE)}`)],
    ], source: 'GAM Research. The build reproduces the engine\'s revenue growth and EBITDA margin (checked in ATGL.ctx.js).' } },
    { callout: `**Our view:** management guided to ~₹1,500 cr of FY27 EBITDA (incl. other income) in April, before the gas pool was withdrawn; that needs ~₹11/scm for the rest of the year. Q1 delivered ₹${Q.ebitdaConsolCompany} cr on that basis (₹${Q.screener.ebitda} cr ex other income). We assume ₹${AS.build.ebitdaPerScm[0]}/scm for FY27 (EBITDA ₹{{F.ebitda.0|num}} cr), recovering to ₹${AS.build.ebitdaPerScm[2]} by FY29 as spot purchases are replaced by term contracts, but not back to FY24's ₹12.8 because APM allocation keeps falling. Each ₹1/scm is ~₹${n0(bld[1].vol / 10)} cr of FY28E EBITDA (~${Math.round(bld[1].vol / 10 / F.ebitda[1] * 100)}%).` },
  ],
};

const newbiz = {
  id: 'newbiz', nav: 'JV, EV charging, biogas', kicker: 'Other businesses', title: 'IOAGPL is the hidden growth engine; EV charging and biogas are options, not profits',
  blocks: [
    { p: `**IOAGPL (50:50 with Indian Oil)** runs ${J.gas} GAs in ${J.states}: ${J.volumeFy26} MMSCM in FY26 (+${n1(J.volumeGrowthFy26)}%), ${J.cngStations} CNG stations, ${J.pngHomesLakh} lakh homes. It is earlier in its build-out, so profits are small: ATGL's share was ₹${J.jvShareFy25} cr in FY25 and ₹${J.jvShareFy26} cr in FY26. In FY26 it raised ₹${n0(J.ccdRaise)} cr of CCDs and tied up ~₹${n0(J.newDebt)} cr of new debt; ATGL backs ₹689 cr of the CCD principal, payable FY27-30. That makes ATGL's real exposure to the JV larger than its ₹790 cr of book equity.` },
    { p: `**EV charging (ATEL, 100%)**: ${N.mar26.evPoints.toLocaleString('en-IN')} charge points (${N.mar26.evMw} MW) at Mar-26 and ${N.jun26.evPoints.toLocaleString('en-IN')} (${N.jun26.evMw} MW) at Jun-26; ${Q.evUnitsMn} million units sold in Q1FY27 (+${Q.evUnitsGrowth}%); target 10,000 points, with the focus now on utilisation and an asset-light build-operate-handover model. **Compressed biogas (ATBL, 100%)**: Barsana (UP) plant, 1,654 t sold in FY26 at a peak 7.5 tonnes a day, 11 TPD expected in FY27; ${Q.cbgSoldMt} t in Q1FY27. Neither business discloses its profit; together they are a few per cent of revenue. We value them inside the consolidated P/E, not separately.` },
    { callout: '**So what:** the JV gives ATGL a second set of maturing GAs whose profits should grow faster than the standalone business (we assume the JV share rises from ₹22 cr to ₹48 cr by FY29E), but it also needs cash and guarantees. EV charging is a hedge against the EV threat to CNG rather than a profit source today.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a licence moat, no cost or pricing moat',
  blocks: [
    { verdicts: [
      ['Licences (network exclusivity)', 'Strong', D.moat.licences, 'Nobody else can lay a city network in its GAs for 25 years.'],
      ['Pricing power', 'Weak', D.moat.pricing, 'Margins are set by Government gas allocation and the gap to petrol, diesel and LPG.'],
      ['Cost of gas', 'Weak', 'No upstream gas; APM share falling; ~15% spot in Q1FY27; no disclosed sourcing benefit from TotalEnergies\' LNG portfolio', 'A buyer, not a producer.'],
      ['Scale', 'Moderate', '53 GAs with the JV (~14% of India\'s population), but smaller than IGL and MGL by revenue (FY26: ₹16,168 cr and ₹8,246 cr vs ₹5,894 cr)', 'Scale helps procurement only at the margin.'],
      ['Substitutes and competition', 'Weakening', D.moat.threats, 'EVs are the structural threat to CNG.'],
    ], head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls; GAM Research' },
    { callout: `**Honest verdict:** ${D.moat.verdict} IGL and MGL have older, denser networks in Delhi and Mumbai with lower capex needs and higher returns (FY26 ROE ~14% each at 15x P/E); ATGL earns a similar ROE at ~100x trailing P/E.` },
  ],
};

module.exports = { cng, png, margins, newbiz, moat };
