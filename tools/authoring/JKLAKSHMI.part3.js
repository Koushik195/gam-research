// JK Lakshmi Cement report, part 3: the business-line build (volume × realisation + non-cement revenue; EBITDA per
// tonne), the expansion plan and the non-cement business, moat.
const X = require('./JKLAKSHMI.ctx');
const { C, F, SA, QS, Q1, bld, EPT, MULT, shares, n0, n1, yr, ND } = X;
const yrs = SA.map(a => a.fy);
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple
const a2 = ['FY25', 'FY26'];

const grey = {
  id: 'grey', nav: 'Cement economics', kicker: 'The core business', title: `EBITDA per tonne is the story: ₹${n0(EPT.FY24)} in FY24, ₹${n0(EPT.FY25)}-${n0(EPT.FY26)} since, ₹${n0(Q1.ebitdaPerT)} in Q1FY27; we use ₹${bld.map(r => n0(r.ept)).join(' / ')}`,
  blocks: [
    { p: `We forecast JK Lakshmi as one consolidated business built from its lines: cement and clinker volume × the company's cement realisation, plus non-cement revenue (ready-mix concrete, AAC blocks, plaster of Paris), less a small elimination (about 1%); EBITDA = volume × EBITDA per tonne (Screener operating profit, before other income; the ~5% margin on non-cement sales is inside it). The check in our authoring script ties the build to the model's revenue and EBITDA. ${X.AS.cementBuild._eptWhy}` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: a slow climb back towards, not past, the FY24 level', unit: '₹ per tonne sold (Screener basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company volumes (AR FY25; presentations); GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA per tonne: ₹327 to ₹976 in nine quarters', unit: '₹ per tonne (Screener basis)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes as cited in segments.json' },
    ] },
    { exhibit: { type: 'table', title: 'The business-line build (checked against the model)', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Sales volume, cement + clinker (MT)', ...a2.map(f => n1(yr(f).salesMt)), ...bld.map(r => n1(r.vol))],
      ['Cement realisation (₹/t, company basis)', ...a2.map(f => n0(yr(f).cementNsr)), ...bld.map(r => n0(r.nsr))],
      ['Volume × realisation (₹ cr)', ...a2.map(f => n0(yr(f).cementSales)), ...bld.map(r => n0(r.cement))],
      ['Non-cement revenue (₹ cr)', 'n.d.', n0(yr('FY26').nonCement), ...bld.map(r => n0(r.nc))],
      ['Revenue from operations (₹ cr)', ...a2.map(f => n0(yr(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...a2.map(f => n0(yr(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...a2.map(f => `**${n0(yr(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'Company presentations (volumes, cement realisation), Q1FY27 call (non-cement revenue), Screener.in; GAM estimates. Revenue = (volume × realisation + non-cement) less ~1% eliminations. n.d. = not disclosed.' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹50', `±₹${perT(50)} cr`, `±₹${perSh(50)}`],
      ['Volume ±0.5 MT (at ~₹800/t)', `±₹${n0(0.5 * 800 / 10)} cr`, `±₹${n0(0.5 * 800 / 10 * MULT.base / shares)}`],
      ['Cement price ±1% (~₹48/t) with costs unchanged', `±₹${n0(48 * volSep / 10)} cr`, `±₹${n0(48 * volSep / 10 * MULT.base / shares)}`],
      ['Net debt at Sep-27E ±₹300 cr (capex timing, Kutch/Nagaur land)', '–', `∓₹${n0(300 / shares)}`],
      ['Multiple ±1x', '–', `±₹${n0((bld[1].ebitda + bld[2].ebitda) / 2 / shares)}`],
    ], source: 'GAM Research' } },
    { callout: `**Our view:** our ₹${n0(bld[1].ept)}/t for FY28E assumes fuel normalises after the West Asia shock and the company keeps part of the Q1 price and market-mix gain; against that, the North adds capacity and the non-trade-heavy mix gives up price quickly when demand softens. The street sits at ₹775-826. Each ₹50/t is worth ~₹${perSh(50)} a share, and a 1% move in cement prices about the same: the equity is a geared bet on a few rupees a bag.` },
  ],
};

const growth = {
  id: 'growth', nav: 'Expansion & non-cement', kicker: 'The build-out', title: 'From 18 to 30 MTPA by FY30: Durg first (Mar-2028), then the north-east, Kutch and Nagaur; debt carries it',
  blocks: [
    { p: `${C.capacity.roadmap} Management repeated on both the May and August 2026 calls that it is "on track" for 30 MTPA by 2030.` },
    { exhibit: { type: 'table', title: 'The expansion plan as known on 30-Sep-2026', head: ['Project', 'Capacity', 'Cost and funding', 'Timing', 'How we treat it'], wide: [4], rows: [
      ['Durg line 2 + grinding at Durg, Prayagraj, Madhubani and one more eastern site', '2.3 MTPA clinker, 4.6 MTPA cement', '₹3,000 cr (₹2,100 cr term loan); ~₹400 cr spent by Jun-26', 'By Mar-2028', 'Capex in FY27-28E; volume from FY29E (+1.6 MT)'],
      ['Durg railway siding', '–', '₹325 cr (₹225 cr term loan)', 'Mar-2028; phase 1 running', 'In capex; lower freight inside FY29E per-tonne'],
      ['North-east (Assam): mines won at auction; NECEM Cements 78%', '~1.5 MTPA first phase', '₹1,500 cr', 'A year after Durg (FY29)', 'Capex in FY28-29E; no volume in our forecast years'],
      ['Kutch (Gujarat) greenfield', 'not firmed up', 'Land being bought; outside the capex guidance', 'FY30', 'Not in our numbers: upside risk to debt'],
      ['Nagaur (Rajasthan) greenfield', 'not firmed up', 'Land slow; Aravalli ruling awaited', 'After Kutch', 'Not in our numbers'],
    ], source: 'Corporate presentation (May-2026) p.12, 45-46; Q4FY26 call (21-May-2026); Q1FY27 call (6-Aug-2026); AR FY26' } },
    { pair: [
      { type: 'column', title: 'Capex: ₹660-1,010 cr a year in FY24-26, ₹1,500-2,000 cr guided for FY27-29', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in cash flow; management guidance (Q1FY27 call)' },
      { type: 'column', title: 'Net debt ÷ EBITDA: 1.3x (Mar-26) to ~2.8x (Mar-28E, Mar-29E)', unit: 'Net debt ÷ EBITDA (x), Screener basis', x: ['Mar-24', 'Mar-25', 'Mar-26', ...F.years], series: [{ name: 'x', values: [ND.FY24 / yr('FY24').screenerEbitda, ND.FY25 / yr('FY25').screenerEbitda, ND.FY26 / yr('FY26').screenerEbitda, ...F.years.map((y, i) => -F.treasury[i] / F.ebitda[i])].map(v => Math.round(v * 100) / 100), fmt: 'x' }], labels: 'all', lines: [{ v: 2.75, text: 'Management ceiling 2.5-2.75x' }], source: 'Screener.in; GAM estimates; Q1FY27 call' },
    ] },
    { p: `**Non-cement.** Ready-mix concrete (₹93 cr in Q1FY27), AAC blocks and plaster of Paris brought in ₹613 cr in FY26 and ₹185 cr in Q1FY27; management expects "around ₹800 crore plus" in FY27 at an EBITDA margin of about 5% (Q1FY27 call). At that margin ₹800 cr of sales is ~₹40 cr of EBITDA, 4% of the total: it lowers the reported percentage margin and adds little value. We keep it inside EBITDA per tonne.` },
    { callout: `**So what:** for the next two years JK Lakshmi spends ₹3,500 cr while its clinker lines are full, so volume grows only through more blending and bought-in clinker. On our numbers net debt reaches ₹${n0(-F.treasury[1])} cr by Mar-28E (${n1(-F.treasury[1] / F.ebitda[1])}x EBITDA), a little above the ceiling management named, before Durg line 2 sells a tonne. That is why our target deducts net debt at Sep-27E (₹${n0(X.nd27)} cr), and why Kutch and Nagaur, which are outside the guidance, matter.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: sound plants and a fair regional position, but no moat',
  blocks: [
    { verdicts: [
      ['Cost position', 'Moderate', '49% renewable power (178 MW); lead distance cut to 368 km; blended cement 64%. But the North kilns burn imported coal and petcoke.', 'Efficient plants; fuel exposure is the weak spot.'],
      ['Regional position', 'Moderate', 'Long-established in Rajasthan, Gujarat and Chhattisgarh; ~90% of sales in four core markets; East utilisation 94% in FY26.', 'Useful local share; ~2.5% of India.'],
      ['Pricing power', 'Weak', '41% non-trade; revenue per tonne fell ~10% in FY25; cement realisation +0.6% in FY26.', 'Margins follow regional supply and fuel.'],
      ['Product mix', 'Weak', 'Grey cement only; premium 24% of trade sales; non-cement at ~5% margin.', 'No high-margin niche to steady earnings.'],
      ['Balance sheet', 'Moderate, weakening', 'Net debt 1.3x EBITDA at Mar-26; ~2.8x by FY28E on our numbers.', 'Was a strength; now a constraint.'],
      ['Execution', 'Mixed', 'Surat line 2 on time and ramping ahead of plan; the Assam mining deal failed and ₹130 cr is in arbitration.', 'Brownfield record is good; new regions untested.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; corporate presentation (May-2026); Q4FY26 and Q1FY27 presentations and calls' },
    { callout: `**Honest verdict:** ${X.D.moat.verdict} A moat would show up as returns well above the cost of capital through the cycle; JK Lakshmi earned that only in FY21-22. What it offers instead is a low price for ordinary assets.` },
  ],
};

module.exports = { grey, growth, moat };
