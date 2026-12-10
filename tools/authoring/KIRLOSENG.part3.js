// Kirloskar Oil Engines report, part 3: Powergen; Industrial, Distribution and International; KOEL Fluid Dynamics; Arka; moat.
const X = require('./KIRLOSENG.ctx');
const { C, D, AS, F, n0, n1, SA, SQ, BL, KFD, ARKA, SOTP, shares, price } = X;
const L = C.fy26.lines, Q = C.q1fy27.lines, AK = C.arka, SG26 = C.fy26.segments;
const yrs = ['FY26', 'FY27E', 'FY28E', 'FY29E'];
const SQS = SQ.filter(q => q.b2cRev != null);

const powergen = {
  id: 'powergen', nav: 'Powergen', kicker: 'Business line', title: `Powergen (${Math.round(L.pg / C.fy26.standalone.netSales * 100)}% of standalone sales): share gains below 750 kVA, a first hyperscale order above it`,
  blocks: [
    { p: `Powergen sales rose 32% to ₹${n0(L.pg)} cr in FY26 and 18% to ₹${n0(Q.pg)} cr in Q1FY27. The diesel-genset market grew ~18% in FY26 to ~179,000 units (including telecom) while KOEL grew 41% to 50,000+ units (Q4FY26 call): KOEL is the volume leader in the small and mid range, where it redesigned its sub-30 kVA portfolio and gained share again in Q1FY27. In high horsepower (above 750 kVA) its share was 'negligible a couple of years ago' and is now 'approaching double digits'. The June 2026 HyperNext order (96 Optiprime 2,500 kVA units, 192 MW; genset revenue in FY27, O&M over 5-6 years) is its first hyperscale data-centre win; management calls it 'a reference point rather than an endpoint' and would not discuss the pipeline (Q1FY27 call).` },
    { p: `**What we assume.** Powergen +25% in FY27E (HyperNext and NPCIL deliveries, price increases), +20% in FY28E and +18% in FY29E as Kagal capacity comes on stream: ₹${n0(BL['FY27E'].pg)} / ${n0(BL['FY28E'].pg)} / ${n0(BL['FY29E'].pg)} cr. Motilal Oswal assumes a 33% CAGR; the gap is whether more hyperscale orders follow. Price increases taken in Q1FY27 flow through from Q2-Q3 (MOSL), but realisation 'has varied' and the company would not split price from volume.` },
    { pair: [
      { type: 'column', title: 'Powergen by year: ₹1,969 cr to ₹2,598 cr; FY27-29E = GAM', unit: '₹ crore (standalone net sales)', x: ['FY25', ...yrs], series: [{ name: 'Powergen', values: [L.fy25.pg, ...yrs.map(y => BL[y].pg)], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation; GAM estimates' },
      { type: 'column', title: 'Powergen by quarter: +18% in Q1FY27', unit: '₹ crore', x: ['Q4FY25', 'Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Powergen', values: [543, Q.q1fy26.pg, 708, Q.pg], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations (Q2-Q3FY26 not split in the documents we used)' },
    ] },
    { callout: '**Our read:** the low- and mid-range franchise is strong and gaining share, but it is the competitive, lower-margin end of the market. Data centres are the upside case; one order does not yet make KOEL a second supplier to the hyperscalers.' },
  ],
};

const otherLines = {
  id: 'otherlines', nav: 'Industrial, aftermarket, exports', kicker: 'Business lines', title: 'Industrial and aftermarket growing ~20%; exports hit by West Asia',
  blocks: [
    { p: `**Industrial** (₹${n0(L.ind)} cr, +22% in FY26; ₹${n0(Q.ind)} cr, +19% in Q1FY27) sells engines into construction (+44% in Q4FY26 after the CEV BS-V change), railways (+62% in Q1), marine (+125% in Q1), mining, compressors, defence and oil and gas (first ONGC gas-genset order). Management warns that railway and marine billing is lumpy. We assume +18% / +16% / +15%.` },
    { p: `**Distribution & aftermarket** (₹${n0(L.dist)} cr, +15% in FY26; ₹${n0(Q.dist)} cr, +20% in Q1FY27) has grown double digits for 12 quarters on more service contracts, repowering and whole goods; KOEL completed its first turnkey HHP repowering (1,010 kVA) in Q1. This is the steadiest and probably the highest-margin line (no split is disclosed). We assume +18% / +17% / +16%.` },
    { p: `**International** (₹${n0(L.intl)} cr, +21% in FY26; ₹${n0(Q.intl)} cr, −11% in Q1FY27) depends on the Middle East, where the West Asia conflict choked shipping; management expects 3-6 months to normalise. We assume flat FY27E, then +15% a year.` },
    { exhibit: { type: 'table', title: 'Business-line forecasts (₹ crore; sum = model revenue)', head: ['', ...yrs], rows: [
      ['Powergen', ...yrs.map(y => n0(BL[y].pg))], ['Industrial', ...yrs.map(y => n0(BL[y].ind))], ['Distribution & aftermarket', ...yrs.map(y => n0(BL[y].dist))], ['International', ...yrs.map(y => n0(BL[y].intl))], ['Other operating income', ...yrs.map(y => n0(BL[y].ooi))],
      { hl: true, cells: ['**Standalone revenue**', ...yrs.map(y => `**${n0(X.blSum(y))}**`)] },
    ], source: 'Q4FY26 presentation (FY26); GAM estimates. The authoring script checks the sum against the engine\'s revenue.' } },
  ],
};

const kfd = {
  id: 'kfd', nav: 'KOEL Fluid Dynamics', kicker: 'Subsidiary', title: `KOEL Fluid Dynamics: a ₹${n0(SG26.b2cRev)} cr pumps business at a 9% margin, worth ~₹${n0(SOTP.base.kfd)} a share`,
  blocks: [
    { p: `KFD combines La-Gajjar (bought 2017-2022) with KOEL's own farm-pump business (transferred 11-Oct-2025). The B2C segment grew 12% in FY26 to ₹${n0(SG26.b2cRev)} cr and its PBIT rose from ₹${n0(SG26.fy25.b2cRes)} cr to ₹${n0(SG26.b2cRes)} cr (margin ${n1(SG26.fy25.b2cRes / SG26.fy25.b2cRev * 100)}% to ${n1(SG26.b2cRes / SG26.b2cRev * 100)}%). Q1FY27 was flat (revenue +3%, PBIT ₹${n1(C.q1fy27.segments.b2cRes)} cr): domestic sales grew, exports fell; channel pumps more than doubled; borrowings were cut from ₹167 cr to ₹77 cr and the rating was upgraded to AA (Q1FY27 call).` },
    { exhibit: { type: 'table', title: 'KFD (B2C segment): our numbers and value', head: ['', 'FY26', ...KFD.rows.map(r => r.fy)], rows: [
      ['Revenue (₹ cr)', n0(SG26.b2cRev), ...KFD.rows.map(r => n0(r.rev))],
      ['PBIT (₹ cr)', n0(SG26.b2cRes), ...KFD.rows.map(r => n0(r.ebit))],
      ['Net profit (₹ cr)', '–', ...KFD.rows.map(r => n0(r.pat))],
      { hl: true, cells: ['**Value**', '', `Earnings to Sep-27E: ₹${n0(KFD.earn)} cr`, `× ${KFD.pe.base}x = ₹${n0(KFD.value.base)} cr`, `**₹${n0(SOTP.base.kfd)} a share**`] },
    ], source: `Q4FY26 presentation (FY26); GAM estimates. ${AS.sotpParts.kfd._multWhy}` } },
    { p: `**The multiple.** Listed pump makers traded at ${KFD.pe.base}x trailing earnings at the 30-Sep close (Kirloskar Brothers ${n1(X.pumpPe.KIRLOSBROS)}x, Shakti Pumps ${n1(X.pumpPe.SHAKTIPUMP)}x, median rounded to the half-turn). We apply it to KFD's earnings in the twelve months to the target date. Motilal Oswal uses only 12x (₹${n0(KFD.value.bear / shares)} a share), our bear case; Kirloskar Brothers alone (${KFD.pe.bull}x) is the bull case. KFD is smaller and lower-margin than Kirloskar Brothers, so the base is generous rather than harsh.` },
  ],
};

const arka = {
  id: 'arka', nav: 'Arka (NBFC)', kicker: 'Subsidiary', title: `Arka: ₹${n0(AK.fy26.aum)} cr of AUM, ₹${n0(AK.fy26.netWorth)} cr of equity, a 2-5% return; we value it below book`,
  blocks: [
    { p: `Arka Fincap started lending in 2019-20 and is held through Arka Financial Holdings (KOEL investment ₹${n0(AK.fy26.koelInvestment)} cr). At Mar-2026: AUM ₹${n0(AK.fy26.aum)} cr (+10%), borrowings ₹${n0(AK.fy26.debt)} cr, debt/equity ${AK.fy26.de}x (${AK.fy26.deFy25}x a year earlier), GNPA ${AK.fy26.gnpa}%, 137 branches, net interest income ₹${AK.fy26.nii} cr. FY26 PAT was ₹${n1(AK.fy26.pat)} cr on net worth of ₹${n0(AK.fy26.netWorth)} cr (AR FY26 Form AOC-1), but the presentations footnote a ₹53 cr gain on a holding-structure change inside the segment's FY26 revenue. Q1FY27 PAT was ₹${n1(AK.q1fy27.pat)} cr (₹${n1(AK.q1fy27.patQ1fy26)} cr a year earlier) and AUM fell to ₹${n0(AK.q1fy27.aum)} cr as Arka invests in branches and secured retail. Management says separating Arka is the long-term plan, done 'in a stepwise manner'.` },
    { exhibit: { type: 'table', title: 'Arka: our numbers and value', head: ['', 'FY26', ...ARKA.rows.map(r => r.fy)], rows: [
      ['Net profit (₹ cr)', n1(AK.fy26.pat), ...ARKA.rows.map(r => n0(r.pat))],
      ['Net worth, year end (₹ cr)', n0(AK.fy26.netWorth), ...ARKA.rows.map(r => n0(r.book))],
      ['ROE', n1(AK.fy26.pat / AK.fy26.netWorth * 100) + '%', ...ARKA.rows.map(r => n1(r.roe) + '%')],
      { hl: true, cells: ['**Value**', '', `Sep-28E book ₹${n0(ARKA.book)} cr`, `× ${ARKA.pb.base}x = ₹${n0(ARKA.value.base)} cr`, `**₹${n0(SOTP.base.arka)} a share**`] },
    ], source: `AR FY26 Form AOC-1; Q4FY26 and Q1FY27 presentations; GAM estimates. ${AS.sotpParts.arka._pbWhy}` } },
    { p: `**Why below book.** A lender is worth more than its book only if it earns more than its cost of equity. Arka's ROE is 2-5% against a ~${AS.sotpParts.arka.ke}% cost of equity. On a residual-income basis (ROE rising from ${n1(ARKA.roe29)}% in FY29E by 1.5 points a year until it reaches ${AS.sotpParts.arka.ke}%) Arka is worth ${n2(ARKA.pbRaw.base)}x book, rounded to ${ARKA.pb.base}x; if ROE stays at the FY29E level for ten years, ${ARKA.pb.bear}x (bear). Motilal Oswal's 1.3x (bull, ₹${n0(ARKA.value.bull / shares)} a share) assumes a buyer pays for the platform. Either way Arka is ${Math.round(SOTP.base.arka / price * 100)}-${Math.round(SOTP.bull.arka / price * 100)}% of KOEL's price: it does not decide the call.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A real distribution moat in small and mid gensets; no moat yet in high horsepower; none in Arka',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'Company calls and presentations; MOSL (07-Aug-2026); GAM Research' } },
    { callout: '**Verdict:** a narrow moat. KOEL\'s scale, dealer and service network and indigenous engine range give it a durable position in the volume market, which is why it keeps gaining share. But the volume market is price-competitive (its margin is ~8 points below Cummins India\'s), the data-centre position is one order old, and a third of the equity sits in an NBFC with no edge.' },
  ],
};

function n2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
module.exports = { powergen, otherLines, kfd, arka, moat };
