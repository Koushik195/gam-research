// Astral report, part 3: plumbing; paints & adhesives; the CPVC resin plant and margins; moat.
const X = require('./ASTRAL.ctx');
const { D, SA, SQ, QL, F, AS, AJ, LINES, Q1, n0, n1, n2, sa } = X;
const B = AJ.build, f26 = sa('FY26');
const tax = 1 - AS.taxRate[1] / 100;
const epsPerPp = F.sales[1] / 100 * tax / F.shares; // ₹ EPS per point of FY28E margin
const yrs = ['FY26', ...F.years];

const plumbing = {
  id: 'seg-plumbing', nav: 'Plumbing', kicker: 'Segment', title: 'Plumbing: tonnes +14% a year since FY21, margin back to 19-20%; price per kg is the weak link',
  blocks: [
    { p: `Astral sold ${n0(f26.plVol)} tonnes of plumbing products in FY26 (+15.8%) for ₹${n0(f26.plRev)} cr (+11.5%) and a segment EBITDA of ₹${n0(f26.plEbitda)} cr (19.6%, ₹${n1(f26.plEbitda / f26.plVol * 1e4)} a kg). Capacity was 417,640 t, 63% used over the year. Revenue per kg fell from ₹225 (FY22) to ₹178 (FY26) as PVC prices fell and agri and drainage pipe grew faster than CPVC, but EBITDA per kg has held at ~₹35 since FY24 (₹42 at the FY22 peak) because Astral kept its premium and filled new plants. Q1FY27: volume flat at ${n0(Q1.plVol)} t (the industry −9-10%; ten days of dispatches lost to a new SAP system in April), revenue +${n1(Q1.plRevYoY)}% on realisation of ₹${Q1.plReal}/kg, and margin ${n1(Q1.plMargin)}% (${n1(Q1.plMarginLy)}% a year earlier) on less agri pipe and better use of the Kanpur and Hyderabad plants. July volume rose 40% as dealers restocked after the MIP; August was "double-digit". Guidance: at least 10% volume growth and a 16-18% margin for FY27.` },
    { pair: [
      { type: 'column', title: 'Plumbing volume: 136,590 t in FY21, 263,030 t in FY26', unit: 'Thousand tonnes', x: [...SA.map(r => r.fy), ...F.years], series: [{ name: 'Volume', values: [...SA.map(r => Math.round(r.plVol / 1000)), ...LINES.map(r => Math.round(r.plVol / 1000))], fmt: 'num' }], labels: 'all', source: 'Investor Presentation (20-May-2026); GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA per kg ₹42 at the FY22 peak, ~₹35 since FY24; revenue per kg ₹225 → ₹178', unit: '₹ per kg', x: SA.map(r => r.fy), series: [{ name: 'Revenue per kg', values: SA.map(r => Math.round(r.plRev / r.plVol * 1e4)), fmt: 'num' }, { name: 'EBITDA per kg', values: SA.map(r => Math.round(r.plEbitda / r.plVol * 1e5) / 10), fmt: 'n1' }], labels: 'all', source: 'Investor Presentation (20-May-2026); GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly plumbing volume: 84k t in Q4FY26, 56k t in Q1FY27', unit: 'Thousand tonnes', x: QL, series: [{ name: 'Volume', values: SQ.map(q => Math.round(q.plVol / 1000)), fmt: 'num' }], labels: 'all', source: 'JM Financial (12-Aug-2026), from company releases' },
      { type: 'column', title: 'Quarterly plumbing margin: 16.4% (Q1FY26) to 18.9% (Q1FY27)', unit: 'Segment EBITDA margin (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => Math.round(q.plEbitda / q.plRev * 1000) / 10), fmt: 'n1' }], labels: 'all', source: 'JM Financial (12-Aug-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Our business-line build (FY26 actual, FY27-29E)', head: ['', ...yrs], rows: [
      ['Plumbing volume (t)', n0(B.base.plVol), ...LINES.map(r => n0(r.plVol))],
      ['volume growth', '+15.8%', ...B.plVolGrowth.map(g => `+${g}%`)],
      ['Plumbing realisation (₹/kg)', n1(B.base.plReal), ...LINES.map(r => n1(r.plReal))],
      ['Plumbing revenue (₹ cr)', n0(f26.plRev), ...LINES.map(r => n0(r.pl))],
      ['Paints & adhesives revenue (₹ cr)', n0(f26.paRev), ...LINES.map(r => n0(r.pa))],
      { hl: true, cells: ['**Total revenue (₹ cr) = model**', '**6,569**', ...LINES.map(r => `**${n0(r.total)}**`)] },
    ], source: 'GAM Research (assumptions.json build; checked to sum to model revenue)' } },
    { callout: `**Our assumptions:** ${B._plVolWhy} ${B._plRealWhy} Each 1% of FY28E plumbing volume is ~₹${n0(LINES[1].pl / 100)} cr of revenue.` },
  ],
};

const others = {
  id: 'seg-pa', nav: 'Paints & adhesives', kicker: 'Segment', title: 'Paints & adhesives: revenue +20% a year, margin halved since FY21',
  blocks: [
    { p: `Revenue rose from ₹758 cr in FY21 to ₹${n0(f26.paRev)} cr in FY26 (+20% a year) but EBITDA only from ₹140 cr to ₹${n0(f26.paEbitda)} cr: the margin fell from 18.5% to 10.2% as Gem Paints (bought in 2022) and the UK business (Seal It/Bond It) lost money or earned little while the Dahej adhesives plant and the paint brand were built. Q1FY27 revenue was ₹${n0(Q1.paRev)} cr (+${n1(Q1.paRevYoY)}%): adhesives India ₹326 cr (+24.8%, margin 12.2% vs 14.0% as raw materials rose 15-16% and price rises of 6-8% lagged), UK ₹121 cr (+26%, 8-10 points from the pound; margin 4.9% vs 0.2%), paints ₹74.5 cr (+48.7%, EBITDA break-even), DSS ₹6.7 cr (12.9% margin). Guidance: adhesives India +15-20% at ~15% margin, UK double-digit at 8-10%, paints +20-25% at a low single-digit margin.` },
    { pair: [
      { type: 'column', title: 'Paints & adhesives revenue: ₹758 cr (FY21) to ₹1,890 cr (FY26)', unit: 'Revenue (₹ crore)', x: [...SA.map(r => r.fy), ...F.years], series: [{ name: 'Revenue', values: [...SA.map(r => Math.round(r.paRev)), ...LINES.map(r => Math.round(r.pa))], fmt: 'num' }], labels: 'all', source: 'Investor Presentation (20-May-2026); GAM estimates FY27-29E' },
      { type: 'line', title: 'Segment EBITDA margin: 18.5% in FY21, 10.2% in FY26', unit: 'EBITDA margin (%)', x: SA.map(r => r.fy), series: [{ name: 'Margin', values: SA.map(r => Math.round(r.paEbitda / r.paRev * 1000) / 10), fmt: 'n1' }], labels: 'all', min: 0, source: 'Investor Presentation (20-May-2026)' },
    ] },
    { callout: `**Our view:** adhesives is a sound business that rides the same dealers and plumbers as pipes, but it is a distant second to Pidilite and its margin swings with raw materials. Paints is an option, not yet a business: ~60-65% plant use, break-even, competing with Asian Paints, Berger and Birla Opus. We grow the segment ${B.paGrowth.map(g => g + '%').join(' / ')} and assume its margin recovers toward 12-13% inside our 16.6-17.4% group margin. The demerger was withdrawn, so the segment stays in our P/E on consolidated EPS.` },
  ],
};

const resin = {
  id: 'resin', nav: 'CPVC resin & margins', kicker: 'Margins', title: 'The CPVC resin plant: the biggest margin lever, and the biggest execution test',
  blocks: [
    { p: 'Astral bought finished CPVC compound from Lubrizol until 2016, then made its own compound at Santej with Sekisui resin; management says that step lifted its margin from ~12% to 16-18%. The next step is resin itself: a 40,000-45,000 t CPVC resin plant at Dahej, to finish construction by December 2026, with trials and stabilisation in Q4FY27 and a full year in FY28. It would replace 50-60% of Astral\'s CPVC resin purchases, and utilities and approvals are sized for ~1 lakh t (phase 2 "maximum in a span of nine months"). Management says listed resin makers earn 20-30% EBITDA margins and calls the plant a "game changer". It has spent little so far (₹16 cr in Q1FY27), which suggests a cheap plant (management: "our technology cost perhaps the cheapest in the country").' },
    { exhibit: { type: 'table', title: 'Margin bridge we assume (Screener basis, % of revenue)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['EBITDA margin (Screener basis)', '16.2%', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['What drives the change', '–', 'Adhesives margin recovers; plumbing near 18-19%', 'Captive CPVC resin; plant use', 'Scale; paints mildly profitable'],
    ], source: 'GAM Research' } },
    { callout: `**Sensitivity:** each point of EBITDA margin in FY28E is ~₹${n2(epsPerPp)} of EPS (${n1(epsPerPp / F.eps[1] * 100)}% of our FY28E EPS). We give the resin plant roughly half a point in FY28 and do not assume a phase 2. It is a chemical plant run by a company that has never made resin: a delay of two or three quarters is a real risk (our bear case).` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real brand moat in plumbing, none yet in paints',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'Company filings and calls; GAM Research' } },
    { callout: '**Verdict:** Astral has a moat in plumbing: the brand plumbers ask for, the widest range, and (soon) its own CPVC resin. It shows in the numbers: ~₹35 of EBITDA per kg and a 19-20% segment margin through a bad resin cycle. The moat does not protect revenue per kg from resin prices, and it does not extend to paints. The question is not quality, it is price.' },
  ],
};

module.exports = { plumbing, others, resin, moat };
