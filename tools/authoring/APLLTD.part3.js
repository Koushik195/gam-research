// Alembic Pharmaceuticals report, part 3: India branded, US generics (and US branded), ex-US generics & API, moat.
const X = require('./APLLTD.ctx');
const { D, n0, n1, SA, SQ, QL, Q1, FY26, BL, build, YRS, mixPct } = X;

const india = {
  id: 'india', nav: 'India branded', kicker: 'Segment: India', title: 'India (33% of sales): strong old brands and a booming animal-health arm, but human health has grown ~3-5% for two years',
  blocks: [
    { p: `India branded sales were ₹${n0(FY26.india)} cr in FY26 (+${FY26.growth.india}%) and ₹${Q1.india} cr in Q1FY27 (+7%). Alembic is #${Q1.ipmRank} in the Indian market with a ${Q1.ipmSharePct}% share and #${Q1.rxRank} by prescription volume (137.6 mn prescriptions, IQVIA MAT Jun-2026); its brands lead their molecules (Azithral, Althrocin, Roxid, Gestofit, Isofit). The portfolio is split into acute (21% of India sales in Q1FY27, −2% YoY), specialty (57%, +5%: gynaecology, gastro and ophthalmology growing, some divisions dragging) and animal health (22%, +24%; haematinics and antibiotics such as Sharkoferrol). Only ${Q1.nlemPct}% of the portfolio is under price control. Management concedes the human-health side underperformed: a new Sales & Marketing Head (Ramesh Juneja) is reviewing "each territory" and expects positive trends "in a quarter or two"; FY27 guidance is high single digit, "bridging the gap" to market growth.` },
    { pair: [
      { type: 'column', title: 'India branded: ₹1,926 cr (FY22) to ₹2,458 cr (FY26), 6% a year', unit: 'India branded sales (₹ crore); FY27-29E = GAM', x: [...SA.map(s => s.fy), ...YRS], series: [{ name: 'India', values: [...SA.map(s => s.india), ...build.india.map(Math.round)], fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Company presentations; GAM' },
      { type: 'hbar', title: 'India sales mix, Q1FY27', unit: '% of India branded sales', x: ['Specialty', 'Animal health', 'Acute'], series: [{ name: 'Share', values: [Q1.indiaMix.specialty, Q1.indiaMix.animal, Q1.indiaMix.acute].map(v => Math.round(v / Q1.india * 100)), fmt: 'pct0' }], labels: 'all', highlight: 'Animal health', source: 'BOBCAPS (4-Aug-2026), company data' },
    ] },
    { exhibit: { type: 'table', title: 'India: what we model and why', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [5], rows: [
      ['India sales (₹ cr)', n0(FY26.india), ...build.india.map(n0), 'High single digit guided; animal health ~20%, human health recovering slowly'],
      ['Growth', `+${FY26.growth.india}%`, ...BL.growth.india.map(v => `+${v}%`), 'Below the ~9-10% market in FY27, at it from FY28'],
      ['Share of group revenue', '33%', ...mixPct('india').map(v => n1(v) + '%'), 'Falls as exports grow faster'],
    ], source: 'Company; GAM (APLLTD.ctx.js checks the build against model revenue)' } },
    { callout: '**Our view:** India is Alembic\'s highest-quality business and its biggest disappointment. The brands are real, but two years of 4-7% growth in a 9-10% market mean share loss outside animal health. A leadership change is a reasonable response; we model a return to market growth only from FY28 and would want two quarters of human-health growth above 8% before believing it.' },
  ],
};

const us = {
  id: 'us', nav: 'US generics & brands', kicker: 'Segment: US', title: 'US (30-36% of sales): +49% in Q1FY27 on Bosutinib, launches and the rupee; the exclusivity ends in Nov-2026, and Pivya has to prove itself',
  blocks: [
    { p: `US sales grew from ₹${n0(SA.find(s => s.fy === 'FY23').us)} cr in FY23 to ₹${n0(FY26.us)} cr in FY26 and jumped to ₹${Q1.us} cr in Q1FY27 (+49%; ~${Q1.usCcGrowthPct}% in constant currency; ~US$83 mn per MOSL against a US$55-60 mn run-rate for four years). Three things drove it: Bosutinib (a leukaemia drug launched in Jun-2026 with 180-day exclusivity on two strengths, until Nov-2026; only one month in Q1), ~13 launches in Q4FY26-Q1FY27 gaining share, and the weaker rupee. Excluding Bosutinib the US grew 20-25%. Management raised FY27 US guidance to mid-to-high teens (from 10-15%) with ~15 more launches in Q2-Q4, but warns of erosion and that Bosutinib's sales will fall "quite drastic[ally]" once competition comes. **US branded:** Alembic Therapeutics launched Pivya (pivmecillinam, uncomplicated urinary infections in women) in Feb-2026, made by a contract manufacturer and sold by a small field force; two smaller complementary products were in-licensed. It costs ~150bp of FY27 group margin; management targets breakeven as a trend by the end of FY27 and a profit from FY28.` },
    { pair: [
      { type: 'column', title: 'US sales by quarter: ₹778 cr in Q1FY27', unit: 'US (₹ crore)', x: QL, series: [{ name: 'US', values: SQ.map(q => q.us), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations' },
      { type: 'column', title: 'Our US path: +18% in FY27E, then +5% / +7%', unit: 'US (₹ crore); FY27-29E = GAM', x: [...SA.map(s => s.fy), ...YRS], series: [{ name: 'US', values: [...SA.map(s => s.us), ...build.us.map(Math.round)], fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Company; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'US: the arithmetic of FY27E', head: ['', 'Value', 'Note'], wide: [2], rows: [
      ['FY26 US sales', `₹${n0(FY26.us)} cr`, 'Q1-Q4: ₹523 / 566 / 553 / 564 cr'],
      ['Q1FY27 actual', `₹${Q1.us} cr`, 'One month of Bosutinib'],
      ['Our FY27E', `₹${n0(build.us[0])} cr (+${BL.growth.us[0]}%)`, `Q2-Q4 average ₹${n0((build.us[0] - Q1.us) / 3)} cr, ${n1(((build.us[0] - Q1.us) / (FY26.us - 523) - 1) * 100)}% above FY26's Q2-Q4`],
      ['Guidance', 'Mid-to-high teens (INR)', 'Raised on 4-Aug-2026 from low-to-mid teens'],
      ['FY28E / FY29E', `+${BL.growth.us[1]}% / +${BL.growth.us[2]}%`, 'Bosutinib gone and base erosion vs ~15 launches a year and a profitable branded line'],
    ], source: 'Company; MOSL (4-Aug-2026); GAM' } },
    { callout: '**Our view:** Q1 showed what Alembic\'s plants can do when they have something scarce to sell. The difficulty is that exclusivities expire: FY28 has to replace Bosutinib with new launches and a branded business that is still a cost. We are below both brokers on FY28 US growth; if the ex-Bosutinib run-rate (~US$75 mn a quarter, per the DSP question on the call) holds, our FY28E is too low.' },
  ],
};

const exus = {
  id: 'exus', nav: 'Ex-US & API', kicker: 'Segments: ex-US and API', title: 'Ex-US generics (20%) doubled in four years; API (16%) is steady, volume-led and exposed to China',
  blocks: [
    { p: `**Ex-US generics** grew from ₹${n0(SA[0].exUs)} cr in FY22 to ₹${n0(FY26.exUs)} cr in FY26 (18% a year) and ₹${Q1.exUs} cr in Q1FY27 (+17%). It is mainly a partner (B2B) business in Europe, Canada, Australia, Brazil, Chile and South Africa, so quarters are lumpy; Alembic is adding its own front ends (a Canadian JV, a Saudi JV, subsidiaries in Thailand, the Philippines and Germany). Guidance: ~15% in FY27. **API** sold ₹${n0(FY26.api)} cr in FY26 (+${FY26.growth.api}%) and ₹${Q1.api} cr in Q1FY27 (+33%, volume-led on a strong order book). Management says it sells at premium prices to customers who value compliance and does not compete with Chinese makers at the bottom; it guides ~10%, "above that" after Q1.` },
    { pair: [
      { type: 'column', title: 'Ex-US: ₹775 cr to ₹1,494 cr in four years', unit: 'Ex-US generics (₹ crore); FY27-29E = GAM', x: [...SA.map(s => s.fy), ...YRS], series: [{ name: 'Ex-US', values: [...SA.map(s => s.exUs), ...build.exUs.map(Math.round)], fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Company; GAM' },
      { type: 'column', title: 'API: flat FY23-26, then +33% in Q1FY27', unit: 'API (₹ crore); FY27-29E = GAM', x: [...SA.map(s => s.fy), ...YRS], series: [{ name: 'API', values: [...SA.map(s => s.api), ...build.api.map(Math.round)], fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Company; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'Ex-US and API: what we model', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [5], rows: [
      ['Ex-US (₹ cr)', n0(FY26.exUs), ...build.exUs.map(n0), `Growth ${BL.growth.exUs.join(' / ')}%: ~15% guided; new front ends`],
      ['API (₹ cr)', n0(FY26.api), ...build.api.map(n0), `Growth ${BL.growth.api.join(' / ')}%: Q1 +33%; ~10% guided`],
    ], source: 'Company; GAM' } },
    { callout: '**Our view:** ex-US is the quiet success, but it is a partner business with modest margins and no brand moat. API is a useful hedge on supply and costs; its Q1 jump is order-book timing, so we model a normal year after FY27.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: narrow in Indian brands and animal health; none in US generics and API',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: D.moat.map(([s, e, w]) => [s, e, `**${w}**`]), source: 'GAM Research, from company presentations, calls and the AR' } },
    { exhibit: { type: 'table', title: 'Returns: the moat does not show up in ROCE', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E'], rows: [
      ['ROCE (Screener / GAM)', ...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => X.A.roce[X.ix(f)] + '%'), '{{F.roce.0|pct}}'],
      ['ROE', ...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => n1(X.A.roe[X.ix(f)]) + '%'), '{{F.roe.0|pct}}'],
      ['Gross margin (company)', '–', '–', '–', '73%', '73%', '~71% (Q1)'],
    ], source: 'Screener.in; Q4FY26 presentation; GAM' } },
    { callout: `**Verdict:** ${D.moatVerdict}` },
  ],
};

module.exports = { india, us, exus, moat };
