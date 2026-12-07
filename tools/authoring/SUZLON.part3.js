// Suzlon report, part 3: WTG orders & execution, O&M annuity, the deferred-tax story, and the moat scorecard.
const X = require('./SUZLON.ctx');
const { C, D, F, AS, BL, YRS, n0, n1, n2, SA, SQ, A26, A25, FY26, Q1, rup, epsPre, epsNrm, epsRep } = X;
const DQ = SQ.filter(q => q.deliveriesMw);

const wtg = {
  id: 'wtg', nav: 'Turbines: orders & execution', kicker: 'WTG segment', title: `Turbines: a 6.1 GW order book and record deliveries, but commissioning lags and the margin slipped`,
  blocks: [
    { p: `Deliveries rose from 710 MW (FY24) to 1,550 MW (FY25) and ${n0(FY26.deliveriesMw)} MW (FY26), and Q1FY27 was a record first quarter at ${Q1.deliveriesMw} MW (+${Q1.deliveriesYoY}%) despite West Asia logistics disruptions that pushed out 10-20% of planned deliveries. Revenue is booked on delivery; commissioning (when the turbine produces power, often dependent on the customer's land and grid) lags: ${FY26.commissionedMw} MW were commissioned in FY26 and ${Q1.commissionedMw} MW in Q1FY27, with ${n0(Q1.erectedMw)} MW erected and waiting at Jun-2026. The order book was ${n0(FY26.orderBookMw)} MW at Mar-2026 and ${n0(Q1.orderBookMw)} MW at Jun-2026 (${n0(Q1.orderBookJulMw)} MW with July orders): about two years of deliveries at our FY27E-28E run-rate, so inflows of ~3-4 GW a year are needed to sustain growth. Management says 60% of FY27 orders so far came through its own land bank (DevCo), and EPC contracts take longer to sign.` },
    { pair: [
      { type: 'column', title: 'Quarterly deliveries: H2-heavy every year', unit: 'MW delivered', x: DQ.map(q => q.q), series: [{ name: 'Deliveries', values: DQ.map(q => q.deliveriesMw), fmt: 'num' }], labels: 'all', source: 'Company calls and presentations (Q2FY25 derived from +121% in Q2FY26)' },
      { type: 'column', title: 'WTG revenue per MW delivered rises with EPC scope', unit: '₹ crore per MW; FY27-29E = GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Revenue per MW', values: [+(A25.wtgRev / A25.deliveriesMw).toFixed(2), +(A26.wtgRev / A26.deliveriesMw).toFixed(2), ...YRS.map(y => BL[y].revPerMw)], fmt: 'n2' }], labels: 'all', source: 'AR FY26 segment note; deliveries per the investor meet; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Our WTG build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Deliveries (MW)', n0(BL.FY26.deliveriesMw), ...YRS.map(y => n0(BL[y].deliveriesMw))],
      ['Revenue per MW (₹ cr)', n2(BL.FY26.revPerMw), ...YRS.map(y => n2(BL[y].revPerMw))],
      { hl: true, cells: ['**WTG revenue (₹ cr)**', `**${n0(BL.FY26.wtg)}**`, ...YRS.map(y => `**${n0(BL[y].wtg)}**`)] },
      ['O&M revenue', n0(BL.FY26.oms), ...YRS.map(y => n0(BL[y].oms))],
      ['Foundry & forging (incl. to Suzlon)', n0(BL.FY26.ff), ...YRS.map(y => n0(BL[y].ff))],
      ['Others, eliminations, other operating income', n0(BL.FY26.others + BL.FY26.interSeg + BL.FY26.otherOpInc), ...YRS.map(y => n0(BL[y].others + BL[y].interSeg + BL[y].otherOpInc))],
      { hl: true, cells: ['**Group revenue (Screener basis)**', `**${n0(X.blSum('FY26'))}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
    ], source: 'AR FY26; GAM estimates (businessLines in assumptions.json; checked to sum to model revenue)' } },
    { callout: `**So what:** ${rup(AS.businessLines._deliveriesWhy)} The swing factor is margin, not volume: WTG EBITDA was ${n1((A26.wtgSegProfit + A26.wtgDep) / A26.wtgRev * 100)}% in FY26 (AR basis) and the Q1FY27 WTG contribution margin was ${Q1.wtgContributionPct}%. Each point of group EBITDA margin is ~₹${n2(F.sales[1] / 100 * 0.748 / F.shares)} of FY28E EPS.` },
  ],
};

const oms = {
  id: 'oms', nav: 'O&M annuity', kicker: 'O&M segment', title: 'O&M: a 16 GW fleet earning 35-40% margins, the steadiest part of the business',
  blocks: [
    { p: `Suzlon services ~16.1 GW (10,000+ turbines) in India under long-term contracts with yearly fee escalation of 4-5% and machine availability above 95%; its Renom subsidiary services other makers' turbines and solar plants (3,585 MW under management at Jun-2026). O&M revenue was ₹${n0(A25.omsRev)} cr in FY25 and ₹${n0(A26.omsRev)} cr in FY26 (+${Math.round((A26.omsRev / A25.omsRev - 1) * 100)}%), with a segment EBITDA margin of ${n1((A26.omsSegProfit + A26.omsDep) / A26.omsRev * 100)}% on the AR basis (management quotes 40.5% for FY26 on its own definition). Q1FY27 revenue was ₹${Q1.omsRev} cr (+${Math.round((Q1.omsRev / Q1.omsRevPrev - 1) * 100)}%) at a 43.3% margin, which management calls elevated; it expects "high 30s, closer to 40%". The FY31 plan aims for 70 GW of RE assets under management (18 GW today) through multi-brand wind, solar O&M within 25 km of its sites and repowering.` },
    { exhibit: { type: 'table', title: 'O&M economics (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', '2,061', n0(A25.omsRev), n0(A26.omsRev), ...YRS.map(y => n0(BL[y].oms))],
      ['Segment EBITDA (AR basis; FY27-29E at 36%)', n0(738 + 25), n0(A25.omsSegProfit + A25.omsDep), n0(A26.omsSegProfit + A26.omsDep), ...YRS.map(y => n0(BL[y].oms * 0.36))],
      ['Margin', '37.0%', `${n1((A25.omsSegProfit + A25.omsDep) / A25.omsRev * 100)}%`, `${n1((A26.omsSegProfit + A26.omsDep) / A26.omsRev * 100)}%`, '36.0%', '36.0%', '36.0%'],
    ], source: 'AR FY24 and FY26 segment notes; GAM estimates' } },
    { callout: '**So what:** at 36% the O&M business earns ~₹1,000-1,250 cr of EBITDA a year in FY27-29E, roughly a quarter of the group\'s. Nuvama values it separately on a DCF. It is the part of Suzlon a moat analysis can lean on; it is also why group margins fall as turbine volumes rise.' },
  ],
};

const tax = {
  id: 'tax', nav: 'Tax losses & reported profit', kicker: 'Accounting', title: 'Deferred tax: why FY25-26 profits are flattered and FY27E EPS barely grows',
  blocks: [
    { p: `Suzlon carries large tax losses from its crisis years (~₹14,000 cr of carried-forward losses cited by an analyst on the Q3FY26 call). As auditors judged future profits "reasonably certain", it recognised deferred-tax assets (DTA): ₹639 cr (net) in FY25, then ₹718 cr in Q2FY26 and ₹281 cr in Q4FY26 (₹749 cr net for FY26 after deferred-tax charges in Q1 and Q3). The balance sheet DTA rose from ₹645 cr to ₹1,394 cr. These credits are non-cash, and so are the charges that follow: from FY27 the P&L shows a normal-looking tax charge (Q1FY27: ₹84 cr, 22% of PBT) while actual cash tax stays near zero until the losses are used. Management says ₹3,000-3,500 cr of DTA remains unrecognised and only deferred-tax charges are expected for the next two years.` },
    { exhibit: { type: 'table', title: 'Three ways to read EPS (₹ per share)', head: ['Basis', 'FY24', 'FY25', 'FY26', 'FY27E', 'Use in this report'], wide: [5], rows: [
      ['Reported', n2(epsRep[2024]), n2(epsRep[2025]), n2(epsRep[2026]), '{{F.eps.0|n2}}', 'Headline; house since-2021 sensitivity'],
      { hl: true, cells: ['**Before one-offs (DTA recognition, exceptional items)**', `**${n2(epsPre[2024])}**`, `**${n2(epsPre[2025])}**`, `**${n2(epsPre[2026])}**`, '**{{F.eps.0|n2}}**', '**Base for the own-multiple history (house practice)**'] },
      ['Full 25.17% tax on PBT before exceptional items', n2(epsNrm[2024]), n2(epsNrm[2025]), n2(epsNrm[2026]), '{{F.eps.0|n2}}', 'Sensitivity (same tax basis as our forecasts)'],
    ], source: 'Screener.in; AR FY26 MD&A; Q2FY26 and Q4FY26 calls; GAM. FY24-26 on weighted shares.' } },
    { callout: `**What it means:** on a like-for-like basis the FY26 "₹2.33" is ₹${n2(epsPre[2026])} before one-offs or ₹${n2(epsNrm[2026])} with a full tax charge; our FY27E EPS of ₹{{F.eps.0|n2}} is after a 23% book tax charge. The tax losses still have value, as cash: the recognised DTA saves ~₹${n1(X.shield.recognised)} a share of future tax and the unrecognised balance up to ~₹${n1(X.shield.unrecHi)} more (undiscounted). We add them to the DCF cross-check, not to the P/E target.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A real installed-base moat in service; in turbines, scale and local content rather than pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'GAM Research based on company filings and calls' } },
    { callout: '**Verdict:** a narrow moat. The O&M fleet is a genuine, sticky annuity, and in India Suzlon has more turbines, sites, service staff and local suppliers than anyone. But turbine making is a cyclical, competitive manufacturing business: Suzlon almost went bust in the last cycle, prices are set by tenders and large buyers, and the next technology step (5-6 MW platforms) is one where Chinese makers are ahead. Returns should settle well below FY26\'s 40% ROE as working capital and new businesses absorb capital.' },
  ],
};

module.exports = { wtg, oms, tax, moat };
