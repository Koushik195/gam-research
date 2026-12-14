// Gujarat Energy report, part B: cover, the story in charts, and the merger of parts 2-6. Shared inputs in
// GUJENERGY.ctx.js; forecast and valuation figures follow assumptions.json.
const X = require('./GUJENERGY.ctx');
const { F, V, SA, SP, ST, n0, n1, n2, pc1, price, sh, OWN, MULT, TRX, MV, rating, medTp, daily, now, INV, nc27, X21, OWN21, tpOf, CB } = X;
const P2 = require('./GUJENERGY.part2'), P3 = require('./GUJENERGY.part3'), P4 = require('./GUJENERGY.part4'), P5 = require('./GUJENERGY.part5'), P6 = require('./GUJENERGY.part6');
const val = nm => SP.find(p => p.name === nm).perShare, cashPs = (nc27 - INV.book - INV.other) / sh, stakePs = (0.8 * INV.book + INV.other) / sh;

const cover = {
  headline: `Cash-rich and cheap, but the case is narrow: ${rating}`,
  lead: `Gujarat Energy is the old Gujarat Gas plus its parent's gas trading business, merged in May 2026. The pipelines have gone to a separate company. At ₹${n2(price)}, the market pays only ${n1(now.m)}x EBITDA for India's largest city gas network once cash, stakes and trading are taken out. We value the parts at **{{dcf.tp|inr}}** a share, {{dcf.upside|chg}}. That clears our 15% line for a BUY by about three points, so small changes in our numbers would make it a HOLD.`,
  arguments: [
    { h: 'Cash and stakes are a third of the value', p: `We expect about ₹${n0(cashPs)} a share of net cash by September 2027, and count stakes at ₹${n0(stakePs)}. The company had ₹7,000+ cr in August 2026 and no bank debt. Most of it sits with a state-owned finance company, and the plan for it is due by the December quarter.` },
    { h: 'CNG grows; Morbi does not', p: `CNG volume rose 13% in the June quarter. Morbi's tile makers took 8 mmscmd of gas when propane ran out in May and June, and 3 by August. We plan on 2.2. Profit stays near ₹${n0(F.pat[1])} cr in FY28E, about the same as FY26.` },
    { h: 'Trading is real, but not at the June pace', p: `Gas trading earned ₹731 cr in one quarter. Management still guides to ₹1,100-1,200 cr a year. We use ₹${n0(F.seg.trd.adjEbitda[1])} cr for FY28E and value it at ${n1(TRX.base)}x, the middle of the three brokers.` },
    { h: 'A short history decides the multiple', p: `Our ${n1(MULT.base)}x for city gas comes from three months of prices since the pipelines left. The old Gujarat Gas traded at ${n1(OWN21.med)}x. On that history the shares would be worth about ₹${n0(tpOf({ c: X21 }).tp)}. We show it, but do not use it: the business mix and Morbi have changed.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (clean audit; merger, one-offs and unprovided claims)', v: 'AMBER' },
    { k: 'Governance (state on every side; no plan for the cash)', v: 'AMBER' },
    { k: 'Predictability (Morbi and trading swing)', v: 'RED' },
    { k: 'Earnings momentum (June quarter fading)', v: 'AMBER' },
    { k: 'Competitive position (largest city gas network)', v: 'GREEN' },
    { k: 'Valuation (cash-backed; BUY by a small margin)', v: 'GREEN' },
  ],
  catalysts: [
    'September quarter results (due by mid-November 2026): Morbi volume and trading profit without the fuel shortage.',
    'The plan for the cash, promised by the December 2026 quarter.',
    'Propane and spot LNG prices; return of Qatar cargoes (CARE: October-November 2026).',
    'Decision on a propane import terminal.',
    'Tax refund of about ₹900 cr (a year or more away).',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'CNG grows every year', unit: 'CNG volume (mmscmd)', x: [...SA.map(a => a.fy), ...F.years], series: [{ name: 'CNG', values: [...SA.map(a => a.cgdVolCng), ...CB.parts.cng], fmt: 'n1' }], labels: 'all', source: 'Investor presentations; GAM estimates' },
      { type: 'column', title: 'Factories swing with the propane price', unit: 'Industrial volume (mmscmd)', x: [...SA.map(a => a.fy), ...F.years], series: [{ name: 'Industry', values: [...SA.map(a => a.cgdVolInd), ...CB.parts.morbi.map((v, i) => +(v + CB.parts.otherInd[i]).toFixed(2))], fmt: 'n1' }], labels: 'all', source: 'Investor presentations; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'June 2026: a record quarter, not a new normal', unit: 'Net profit (₹ crore)', x: X.QS.map(q => q.q), series: [{ name: 'Net profit', values: X.QS.map(q => q.pat), fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone). Q3FY26 is FY26 less the other three quarters.' },
      { type: 'column', title: 'EBITDA: flat at about ₹3,000-3,200 cr', unit: 'EBITDA (₹ crore)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'EBITDA', values: [3116, 3186, ...F.ebitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone, merged company); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'City gas margin: we stay at the low end of guidance', unit: 'EBITDA per scm (₹)', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'EBITDA per scm', values: [+(2021.1 / 9.62 / 36.5).toFixed(2), CB.base.margin, ...CB.margin], fmt: 'n1' }], labels: 'all', lines: [{ v: 5.5, text: 'Guidance floor 5.5' }], source: 'Annual report FY26, note 57, over city gas volume; GAM estimates' },
      { type: 'line', title: `The price has implied ${n1(OWN.med)}x for city gas`, unit: 'EV ÷ FY28E city gas EBITDA (x)', x: daily.map(r => r.lab), series: [{ name: 'Implied multiple', values: daily.map(r => Math.round(r.m * 100) / 100), fmt: 'x' }], labels: 'last', lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }], source: 'Screener.in daily closes from 2-Jul-2026; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What makes up the {{dcf.tp|inr}} target', unit: '₹ a share', x: ['City gas (after central costs)', 'Gas trading', 'E&P and wind', 'Net cash', 'Stakes'], series: [{ name: '₹ a share', values: [val('City gas') + val('Central costs'), val('Gas trading'), val('Oil & gas production') + val('Wind power'), cashPs, stakePs].map(Math.round), fmt: 'inr' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: 'Our target against the street', unit: '₹ a share', x: [...ST.map(s => s.short), 'GAM', 'Share price'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'GAM', source: 'Broker notes of 12-Aug-2026; GAM Research' },
    ] },
  ],
};
narrative.blocks[3].pair[0].title = `What makes up the ₹${n0(V.tp)} target`;

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cgd, P3.trading, P3.other, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
