// Nuvoco report, part 3: the business-line build (cement volume × revenue per tonne, RMX and others, EBITDA per tonne),
// Vadraj and the West, RMX and building materials, moat.
const X = require('./NUVOCO.ctx');
const { F, QS, Q1, bld, EPT, MULT, shares, n0, n1, yr, C } = X;
const VD = C.vadraj;
const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple

const cement = {
  id: 'cement', nav: 'Cement economics', kicker: 'The core business', title: `EBITDA per tonne is the story: ₹644-910 in FY22-26 (Screener basis), ₹${n0(Q1.ebitdaPerT)} in Q1FY27; we use ₹${bld.map(r => n0(r.ept)).join(' / ')}`,
  blocks: [
    { p: `We forecast Nuvoco as one consolidated business built from its lines: cement volume × cement revenue per tonne (the cement segment's external revenue ÷ volume: ₹4,818 in FY25, ₹5,035 in FY26), plus RMX and others as its own revenue line; EBITDA = cement volume × EBITDA per tonne on Screener's basis (consolidated operating profit, which includes RMX and building materials). The company does not disclose segment EBITDA (RMX and others lost ₹24 cr at the result level in FY26), so we do not split it. Volume: ${n1(bld[0].vol)} MT in FY27E (+${n1((bld[0].vol / yr('FY26').salesMt - 1) * 100)}%; management 'mid 7-8%'), ${n1(bld[1].vol)} MT in FY28E and ${n1(bld[2].vol)} MT in FY29E as Vadraj and 4 MTPA of East debottlenecking take capacity to ~35 MTPA. EBITDA per tonne was ₹${n0(EPT.FY26)} in FY26 and a record ₹${n0(Q1.ebitdaPerT)} in Q1FY27.` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: troughs in FY23 and FY25, ₹910 in FY26', unit: '₹ per tonne of cement sold (Screener basis, incl. RMX)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [...yrs.map(f => EPT[f]), Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ company cement volumes (AR FY26; presentations); GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly EBITDA per tonne: ₹520-1,070, lowest in the monsoon quarter', unit: '₹ per tonne (Screener basis)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in; company volumes from the presentations' },
    ] },
    { exhibit: { type: 'table', title: 'The business-line build (checked against the model)', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Cement volume (MT)', ...['FY25', 'FY26'].map(f => n1(yr(f).salesMt)), ...bld.map(r => n1(r.vol))],
      ['Cement revenue per tonne (₹)', ...['FY25', 'FY26'].map(f => n0(yr(f).cementRpt)), ...bld.map(r => n0(r.rpt))],
      ['Cement revenue (₹ cr)', ...['FY25', 'FY26'].map(f => n0(yr(f).cementRevenue)), ...bld.map(r => n0(r.cement))],
      ['RMX and others revenue (₹ cr)', ...['FY25', 'FY26'].map(f => n0(yr(f).rmxRevenue)), ...bld.map(r => n0(r.rmx))],
      ['Revenue from operations (₹ cr)', ...['FY25', 'FY26'].map(f => n0(yr(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...['FY25', 'FY26'].map(f => n0(yr(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...['FY25', 'FY26'].map(f => `**${n0(yr(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'AR FY25 and FY26 note 48 (segment revenue), AR FY26 (volumes), Screener.in; GAM estimates.' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹100', `±₹${perT(100)} cr`, `±₹${perSh(100)}`],
      ['Cement volume ±1 MT (at ~₹900/t)', '±₹90 cr', `±₹${n0(90 * MULT.base / shares)}`],
      ['Cement price ±1% (~₹50/t) with costs unchanged', `±₹${perT(50)} cr`, `±₹${perSh(50)}`],
      ['Multiple ±1x', '–', `±₹${n0((bld[1].ebitda + bld[2].ebitda) / 2 / shares)}`],
    ], source: 'GAM Research' } },
    { callout: `**Our view:** our ₹${n0(bld[0].ept)}/t for FY27E assumes Q2 falls to ~₹760 (cost +₹250/t, HDFC Securities) and H2 returns to ~₹880 as in H2FY26, net of Vadraj start-up losses. ₹${n0(bld[1].ept)} and ₹${n0(bld[2].ept)} for FY28-29E need Vadraj to turn profitable and East prices to hold; the street sits at ₹850-1,030. Each ₹100/t is worth ~₹${perSh(100)} a share: on a ~₹340 stock, the margin call matters more than the multiple.` },
  ],
};

const west = {
  id: 'vadraj', nav: 'Vadraj, RMX & building materials', kicker: 'Beyond the East', title: 'Vadraj: cheap capacity in Gujarat, but year one loses money; RMX and building materials are small and break-even',
  blocks: [
    { p: `**Vadraj.** ${VD.economics} ${VD.capex} The Surat grinding unit (2 MTPA) restarted on 11-Jul-2026 ahead of schedule but runs at low utilisation through the monsoon on clinker shipped from Chhattisgarh (HDFC Securities, 28-Sep-2026). The Kutch clinker unit (3.5 MTPA) is due from ~Jan-2027 'give or take one or two months'; its grinding unit, waste-heat power and the 4.5 km siding onto a new Indian Railways line by H1FY28; the Sachana bulk terminal near Ahmedabad by Q2FY28 (Q1FY27 presentation and call). Management's design (sea and rail for clinker, grinding at Kutch for the local OPC market, bulk rail to Sachana) is meant to avoid the trap of earlier Kutch plants that tried to ship clinker by sea alone.` },
    { exhibit: { type: 'table', title: 'Vadraj: what we know and how we model it', head: ['Item', 'What we know (by 30-Sep-2026)', 'In our numbers'], wide: [1, 2], rows: [
      ['Price paid', '₹1,800 cr (Jun-2025) + ₹200 cr for the Kutch power plant (Feb-2026)', 'In FY26 actuals (net debt, CWIP)'],
      ['Refurbishment', '₹627 cr in FY27, ₹728 cr in FY28 (Q4FY26 call)', 'Inside capex ₹900 / 975 cr'],
      ['Funding', '₹900 cr CCDs at 10.25-14.75% IRR, promoter-backed put', 'In net debt at book; accretion to Sep-27E deducted'],
      ['Volume', 'Gujarat ~1.3-1.4 MT now (from Rajasthan) → ~2 MT a year by Q4FY27', 'Inside FY27-29E volume growth of 7-9%'],
      ['Profitability', "Year one costs 'high'; parity with North India in years two-three (management). HDFC Securities: −₹400 / +300 / +600 per t FY27-29E", 'Inside consolidated ₹900 / 930 / 960 per t'],
      ['Accounting', 'Reverse acquisition at fair value; Vadraj is a separate company, so its start-up losses cannot be set off against the parent\'s profit', 'Tax rate 37% in FY27E, falling to 32%'],
    ], source: 'AR FY26 notes 60-62; Q4FY26 and Q1FY27 calls; CRISIL (19-Aug-2026); HDFC Securities (28-Sep-2026)' } },
    { p: '**RMX and building materials.** Ready-mix concrete from 58 plants and the Zero M range (construction chemicals, tile adhesives, wall putty, dry plaster) made ₹1,066 cr of revenue in FY26 (+5.5%) and a ₹24 cr loss at the segment-result level (₹2.5 cr profit in FY25). They keep Nuvoco close to builders and dealers and pull through cement; they do not add value on their own yet. We grow them 10% a year inside consolidated EBITDA and give them no separate value. The RMX unit carries goodwill that the auditor tests for impairment every year (a key audit matter in AR FY26).' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: strong East brands, no cost edge, no moat in the returns',
  blocks: [
    { verdicts: [
      ['Brands and trade reach', 'Moderate', 'Concreto and Duraguard are East market leaders; premium 43% of volume, trade 74% (FY26).', 'A price premium of a few rupees a bag, not pricing power.'],
      ['Cost position', 'Weak-Moderate', 'Fuel mix flexible (petcoke cut to 27%); 82% blended cement; but long leads (~327 km) and North plants on petcoke.', 'Competitive in the East, not lowest-cost.'],
      ['Regional position', 'Moderate', 'One of the largest in the East; small in the North (~6 MTPA); new and sub-scale in Gujarat.', 'Exposed to the weakest-priced region.'],
      ['Pricing power', 'Weak', 'EBITDA per tonne ₹644-910 over FY22-26, with two troughs in five years.', 'Margins follow fuel and East supply.'],
      ['Execution', 'Moderate-Strong', 'Surat restarted ahead of schedule; FY26 capex ₹712 cr vs ₹700 cr guided; integrations of Lafarge and Emami done.', 'Delivers on projects.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls; Screener.in' },
    { callout: '**Honest verdict:** there is no moat here. ROCE has been 2-7% since FY22 (Screener), never above the cost of capital, because Nuvoco paid for capacity in a region where prices have been poor. Its brands are real in the East and its management executes; that earns it a place in the market, not excess returns.' },
  ],
};

module.exports = { cement, west, moat };
