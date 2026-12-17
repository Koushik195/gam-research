// Cello World report, part 3: the three segments, plants and costs, competitive advantage scorecard.
const X = require('./CELLO.ctx');
const { C, SA, SQ, sa, sq, n0, n1, pc, Q1, Q1P, CAP, GU, build, F, BL } = X;
const g = (k, a, z, y) => (Math.pow(sa(z)[k] / sa(a)[k], 1 / y) - 1) * 100;
const yoy = k => (Q1.segments[k] / Q1P.segments[k] - 1) * 100;
const q4 = sq('Q4FY26');

const segments = {
  id: 'segments', nav: 'The three segments', kicker: 'Segments', title: `Consumerware stalls, writing instruments jump on the Cello pen brand, furniture goes sideways`,
  blocks: [
    { h: `Consumerware: ${n1(sa('FY26').consumerware / sa('FY26').revenue * 100)}% of revenue, gross margin ${sa('FY26').gmConsumerware}%` },
    { p: `Revenue rose from ₹${n0(sa('FY22').consumerware)} cr (FY22) to ₹${n0(sa('FY26').consumerware)} cr (FY26), ${n1(g('consumerware', 'FY22', 'FY26', 4))}% a year, but most of that came by FY24; growth in FY26 was ${n1((sa('FY26').consumerware / sa('FY25').consumerware - 1) * 100)}%, partly from glass and appliances sold at low margins. The gross margin slipped from ${sa('FY24').gmConsumerware}% (FY24) to ${sa('FY26').gmConsumerware}% (FY26) and ${q4.gmConsumerware}% in Q4FY26: glass sales grew "without any profits", steel bottles bought from Indian makers cost more than Chinese imports (5-6 points of steelware margin lost) and appliances carry lower margins (Q4 call). In Q1FY27 revenue fell ${n1(-yoy('consumerware'))}% to ₹${n1(Q1.segments.consumerware)} cr after 10-20% price rises (gross margin back to ${Q1.segments.gmConsumerware}%) and with steel SKUs down from ~150 to 20-25. Excluding steel, consumerware grew "a modest 4-5%" (Q1 call).` },
    { p: `**Our forecast:** +${BL.growth.consumerware[0]}% in FY27E (₹${n0(build[0].consumerware)} cr), +${BL.growth.consumerware[1]}% and +${BL.growth.consumerware[2]}% in FY28-29E as the steel lines (peak ~₹300 cr) and the glass furnace (peak ₹250-275 cr) fill. Management expects the steel ramp-up over "a couple of quarters" and positive momentum as channel stock has been cut.` },
    { h: `Writing instruments and stationery: ${n1(sa('FY26').writing / sa('FY26').revenue * 100)}% of FY26, ${n1(Q1.segments.writing / Q1.revenue * 100)}% of Q1FY27` },
    { p: `Unomax grew from ₹${n0(sa('FY22').writing)} cr (FY22) to ₹${n0(sa('FY24').writing)} cr (FY24), then fell to ₹${n0(sa('FY25').writing)} cr (FY25). In 2025 the promoters' firm CPIW bought the Cello pen brand back from BIC and Cello World started selling Cello pens from Q4FY26 (Q4FY26 segment revenue ₹${n1(q4.writing)} cr). Q1FY27 writing revenue rose ${n1(yoy('writing'))}% to ₹${n1(Q1.segments.writing)} cr, but the gross margin fell to ${Q1.segments.gmWriting}% (${sq('Q1FY26').gmWriting}% a year earlier) because many inherited Cello SKUs were loss-making; management is cutting them and expects Unomax-level margins "in the next couple of quarters". Capex of ₹50-60 cr over a year (moulds and machines, some bought from BIC Cello) was guided on the Q3FY26 call. **Our forecast:** +${BL.growth.writing[0]}% / +${BL.growth.writing[1]}% / +${BL.growth.writing[2]}% (₹${n0(build[0].writing)} / ${n0(build[1].writing)} / ${n0(build[2].writing)} cr).` },
    { h: `Moulded furniture and allied: ${n1(sa('FY26').furniture / sa('FY26').revenue * 100)}% of revenue, gross margin ~40%` },
    { p: `Revenue has stayed between ₹${n0(sa('FY22').furniture)} cr and ₹${n0(sa('FY25').furniture)} cr since FY22 (FY26 ₹${n0(sa('FY26').furniture)} cr; Q1FY27 ₹${n1(Q1.segments.furniture)} cr, ${n1(yoy('furniture'))}%). Management: "this segment is not going to be a revenue driver for us even in the future"; the aim is to hold revenue and profit. Q3FY26 furniture revenue fell "owing to falling prices" (Q3 presentation). **Our forecast:** ${BL.growth.furniture[0]}% / +${BL.growth.furniture[1]}% / +${BL.growth.furniture[2]}%.` },
    { exhibit: { type: 'table', title: 'Segment revenue and gross margin', head: ['', ...SA.map(r => r.fy), 'Q1FY26', 'Q1FY27'], rows: [
      ['Consumerware (₹ cr)', ...SA.map(r => n0(r.consumerware)), n1(Q1P.segments.consumerware), n1(Q1.segments.consumerware)],
      ['  gross margin', ...SA.map(r => r.gmConsumerware + '%'), sq('Q1FY26').gmConsumerware + '%', Q1.segments.gmConsumerware + '%'],
      ['Writing instruments (₹ cr)', ...SA.map(r => n0(r.writing)), n1(Q1P.segments.writing), n1(Q1.segments.writing)],
      ['  gross margin', ...SA.map(r => r.gmWriting + '%'), sq('Q1FY26').gmWriting + '%', Q1.segments.gmWriting + '%'],
      ['Moulded furniture (₹ cr)', ...SA.map(r => n0(r.furniture)), n1(Q1P.segments.furniture), n1(Q1.segments.furniture)],
      ['  gross margin', ...SA.map(r => r.gmFurniture + '%'), sq('Q1FY26').gmFurniture + '%', Q1.segments.gmFurniture + '%'],
    ], source: 'Q1FY27 investor presentation; PL Capital Q1FY27 note (quarterly segment revenue, 10-Aug-2026)' } },
  ],
};

const plants = {
  id: 'plants', nav: 'Plants & costs', kicker: 'Plants and costs', title: 'Two new plants are the swing factor: glass at ~60% and steel bottles still ramping; polymers and gas set the cost line',
  blocks: [
    { exhibit: { type: 'table', title: 'Capacity and utilisation (management, 10-Aug-2026)', head: ['Plant / line', 'Status', 'Peak revenue potential'], wide: [1], rows: [
      ['Falna glassware furnace (Rajasthan, ~20,000 TPA, Mar-2024)', 'Utilisation ~60%; plant revenue +30-35% YoY in Q1FY27, partly from old stock; Chinese dumping slows the ramp-up; gas ~80% dearer than in March', '₹250-275 cr (MOSL ₹200-250 cr; PL ₹200-270 cr)'],
      ['Daman opalware', 'Utilisation 80-85%; "almost at complete capacity"', 'n.d.'],
      ['Steel bottles (Rajasthan, 8 lines)', 'Production started; lines below optimal efficiency; 20-25 SKUs vs ~150 when imported; more lines planned for early FY28', '~₹300 cr with eight lines'],
      ['Writing instruments (Daman units VII-VIII)', 'Cello pen range being re-tooled; ₹50-60 cr capex over a year (Q3FY26 call)', 'n.d.'],
    ], source: 'Q1FY27 call (10-Aug-2026); MOSL and PL notes (10-Aug-2026); Q3FY26 call' } },
    { p: `**Costs.** Raw materials were ${n1(100 - C.fy26.grossMargin)}% of FY26 revenue (polymers such as PP and PVC, steel, glass batch, gas for the furnace), employees ${n1(C.fy26.employee / C.fy26.revenue * 100)}% and other expenses ${n1(C.fy26.otherExpenses / C.fy26.revenue * 100)}% (company figures). In Q1FY27 polymer prices were up 12-20%, gas ~80%, and Cello raised prices 7-20% (about 12-13% on average in consumerware); ~90% of the rise was in the Q1 numbers. Management says no further price rises are possible because Chinese prices have not risen. Advertising and promotion run at 2.5-3% of revenue, mostly in-shop and digital rather than television.` },
    { callout: `**Why margins matter so much here:** each point of EBITDA margin on FY28E revenue (₹${n0(F.sales[1])} cr) is ~₹${n0(F.sales[1] * 0.01)} cr of EBITDA, ~₹${n1(F.sales[1] * 0.01 * 0.75 / F.shares)} of EPS. Management says margins can return to ~26% (glass and steel +2-2.5 points, Cello pens +1 point) if demand holds; we assume ${n1(F.ebitdaMargin[2])}% by FY29E.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a strong brand and distribution, but no pricing power against imports; a narrow moat at best',
  blocks: [
    { verdicts: [
      ['Brand', 'Strong', '"Cello" is a 60-year household name; the pen brand is back in the group. But the trademark belongs to CPIW, a promoter firm, not to the listed company.', 'Supports shelf space and premium SKUs; ownership is a governance point.'],
      ['Distribution and range', 'Strong', '5,000+ distributors, 20,000+ SKUs, ~2,000 new SKUs a year; online 16% of sales', 'Hard for small rivals to copy; not a barrier for Milton, Borosil or online-first brands.'],
      ['Manufacturing', 'Moderate', '77% in-house; the only Indian consumer company with its own glassware furnace (company claim)', 'Cost control and speed; but the new plants are under-used and Chinese imports undercut glass and steel.'],
      ['Pricing power', 'Weak', '7-20% price rises in Q1FY27 cut volumes; "I don\'t think we can do any more price increases" (Q1 call)', 'Margins follow input costs.'],
      ['Switching costs / network effects', 'None', 'Household goods; consumers switch freely', 'No lock-in.'],
    ], head: ['Source', 'Strength', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Company presentations and calls; GAM Research' },
    { callout: '**Verdict:** Cello has a real brand and distribution franchise (it earned 23-26% EBITDA margins, excluding other income, in FY22-FY25), but no moat that protects margins when costs rise or imports are cheap. Competitive position: AMBER (matches the cover).' },
  ],
};

module.exports = { segments, plants, moat };
