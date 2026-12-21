// IndiGo report, part 3: revenue (capacity x revenue per seat-km), costs (fuel, the rest, forex), the fleet and engine
// groundings, and the moat.
const X = require('./INDIGO.ctx');
const { C, D, n0, n1, n2, Q1, SA, SQ, f26, f25, f24, lines, BL, CBD, fxLoss, exFx, F, AS } = X;
const P4 = 'Q4FY26 presentation (29-May-2026)', P1 = 'Q1FY27 presentation (23-Jul-2026)', CALL1 = 'Q1FY27 call (23-Jul-2026)', MEET = 'Analysts Meet presentation (8-Jun-2026)';
const rup = s => String(s).replace(/Rs ?/g, '₹');
const BZ = C.business, Y = C.fy26, G = C.guidance, rpa26 = BL.fy26.revenue * 1e7 / (BL.fy26.askBn * 1e9);
const perAsk = (cr, ask) => cr * 1e7 / (ask * 1e9);
const yrRows = SA.filter(r => r.fuel).map(r => [r.fy, n1(r.askBn), n2(perAsk(r.revenue, r.askBn)), n2(perAsk(r.fuel, r.askBn)), n2(perAsk(r.revenue - r.exFxEbitda - r.fuel, r.askBn)), n1(r.exFxEbitda / r.revenue * 100) + '%']);

const revenue = {
  id: 'revenue', nav: 'Revenue build', kicker: 'Revenue', title: `Revenue = seat-km × revenue per seat-km: ASK +${BL.askGrowth.join('% / +')}% and revenue per ASK ${BL.revPerAskGrowth.map(v => (v >= 0 ? '+' : '−') + Math.abs(v)).join('% / ')}% for FY27-29E`,
  blocks: [
    { p: `IndiGo's revenue is capacity (ASK) times revenue per ASK. In FY26 capacity grew ${n1((f26.askBn / f25.askBn - 1) * 100)}% and revenue per ASK fell to ₹${n2(rpa26)}, because fares (yield ₹${f26.yield} against ₹${f25.yield}) fell as the industry added seats. Q1FY27 was the reverse: capacity +${Q1.askGrowthPct}% and yields +${Q1.yieldGrowthPct}% to ₹${Q1.yield}, as airlines passed on part of the fuel shock. Guidance: ${rup(G.fy27Ask).toLowerCase()}; ${rup(G.q2Ask).toLowerCase()}; ${rup(G.q2Prask).toLowerCase()}; ${rup(G.fy28to30).toLowerCase()}.` },
    { exhibit: { type: 'table', title: 'Our revenue build', head: ['', 'FY26', ...lines.map(r => r.y)], rows: [
      ['Capacity (ASK, bn)', n1(BL.fy26.askBn), ...lines.map(r => n1(r.ask))],
      ['growth', `+${n1((f26.askBn / f25.askBn - 1) * 100)}%`, ...BL.askGrowth.map(v => `+${v}%`)],
      ['Revenue per ASK (₹)', n2(rpa26), ...lines.map(r => n2(r.rpa))],
      ['growth', `${n1((rpa26 / perAsk(f25.revenue, f25.askBn) - 1) * 100)}%`, ...BL.revPerAskGrowth.map(v => `${v >= 0 ? '+' : '−'}${Math.abs(v)}%`)],
      { hl: true, cells: ['**Revenue (₹ cr)**', `**${n0(f26.revenue)}**`, ...lines.map(r => `**${n0(r.rev)}**`)] },
      ['growth', `+${n1((f26.revenue / f25.revenue - 1) * 100)}%`, ...lines.map(r => `+${n1(r.gr)}%`)],
    ], source: `${P4}; ${P1}; ${CALL1}; GAM estimates. The FY26 revenue per ASK uses revenue from operations (incl. ancillary and other operating revenue).` } },
    { pair: [
      { type: 'column', title: `Yield by quarter: ₹${Math.min(...SQ.map(q => q.yield))} to ₹${Math.max(...SQ.map(q => q.yield))} per passenger-km`, unit: 'Ticket revenue per RPK (₹)', x: SQ.map(q => q.q), series: [{ name: 'Yield', values: SQ.map(q => q.yield), fmt: 'n2' }], labels: 'all', source: 'Results presentations' },
      { type: 'column', title: `Capacity by quarter: ${n1(SQ[0].askBn)} bn to ${n1(Q1.askBn)} bn ASK`, unit: 'ASK (bn)', x: SQ.map(q => q.q), series: [{ name: 'ASK', values: SQ.map(q => q.askBn), fmt: 'n1' }], labels: 'all', source: 'Results presentations' },
    ] },
    { callout: `**Our view:** FY27E revenue growth of ${n1(lines[0].gr)}% is mostly price (+${BL.revPerAskGrowth[0]}% per ASK), which follows the fuel shock and is not a gain in pricing power; we take it back by 1% in FY28E as fuel eases. Capacity growth then returns to the guided range. Our FY27E revenue (₹${n0(lines[0].rev)} cr) compares with the June consensus of ₹${n0(D.consensus.fy27.revenue)} cr (SBICAP, before Q1) and Motilal Oswal's ₹1,02,250 cr.` },
  ],
};

const costs = {
  id: 'costs', nav: 'Costs, fuel & forex', kicker: 'Costs', title: `Fuel per seat-km ₹${CBD.fuelPerAskFy26.toFixed(2)} in FY26, ₹${Q1.fuelCask} in Q1FY27; we assume ₹${CBD.fuelPerAsk.join(' / ₹')} for FY27-29E`,
  blocks: [
    { p: `Before forex, IndiGo's operating cost per ASK in FY26 was ₹${n2(CBD.fuelPerAskFy26 + CBD.nonFuelPerAskFy26)}: fuel ₹${n2(CBD.fuelPerAskFy26)} (₹${n0(Y.fuel)} cr) and everything else ₹${n2(CBD.nonFuelPerAskFy26)} (maintenance ₹${n0(Y.maintenance)} cr, staff ₹${n0(Y.employee)} cr, airport and navigation ₹${n0(Y.airport)} cr, aircraft rentals ₹${n0(Y.rentals)} cr and other). ${rup(C.q1fy27.context)}. Fuel per ASK was ₹${Q1.fuelCask} in Q1FY27 against ₹${Q1.fuelCaskPrior} a year earlier, and cost per ASK before fuel and forex ₹${Q1.caskExFuelExFx} (+${Q1.caskExFuelExFxGrowthPct}%). Management guides that cost to rise at "the higher side of the single digit" for the year.` },
    { exhibit: { type: 'table', title: 'Unit economics (₹ per ASK) and our assumptions', head: ['Year', 'ASK (bn)', 'Revenue / ASK', 'Fuel / ASK', 'Other costs / ASK (before forex)', 'Margin before forex'], rows: [
      ...yrRows,
      ...lines.map(r => [`**${r.y}**`, n1(r.ask), n2(r.rpa), n2(r.fuel), n2(r.nf), `${n1(r.m)}%`]),
    ], source: `Results presentations; AR FY26; GAM estimates. Other costs = revenue − EBITDA before forex − fuel. Non-fuel cost per ASK grows ${CBD.nonFuelGrowth.join('% / ')}%.` } },
    { pair: [
      { type: 'column', title: `Forex loss in expenses: ₹${n0(SA[0].forex)} cr (FY22) to ₹${n0(Y.forexInExpenses)} cr (FY26); we assume ₹${n0(fxLoss[0])} cr a year`, unit: '₹ crore', x: [...SA.map(r => r.fy), ...X.YRS], series: [{ name: 'Forex loss', values: [...SA.map(r => r.forex), ...fxLoss].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Results presentations; GAM estimates' },
      { type: 'line', title: `Margin before forex: ${n1(f24.exFxEbitda / f24.revenue * 100)}% (FY24) to ${n1(f26.exFxEbitda / f26.revenue * 100)}% (FY26); ${lines.map(r => n1(r.m)).join('% / ')}% (FY27-29E)`, unit: 'EBITDA before forex, % of revenue', x: [...SA.map(r => r.fy), ...X.YRS], series: [{ name: 'Margin before forex', values: [...SA.map(r => r.exFxEbitda / r.revenue * 100), ...lines.map(r => r.m)].map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Results presentations; GAM estimates' },
    ] },
    { callout: `**Forex, and how we treat it:** the forex line (₹${SA.map(r => `${n0(r.forex)} cr in ${r.fy}`).join(', ₹')}) mostly revalues dollar lease liabilities. We charge the FY22-26 median, ₹${n0(fxLoss[0])} cr a year, in reported EBITDA, EPS and the DCF. We value the company on EBITDA before forex, because the same rupee move raises the lease liabilities that are already in our enterprise value; counting it in both would count it twice.` },
  ],
};

const FL = BZ.fleetJun26;
const fleet = {
  id: 'fleet', nav: 'Fleet & groundings', kicker: 'Fleet', title: `${FL.total} aircraft at Jun-2026, ${BZ.orderBook.yetToBeDelivered} on order; Pratt & Whitney groundings "in the 40s"`,
  blocks: [
    { exhibit: { type: 'table', title: 'The fleet by ownership', head: ['', 'Jun-2025', 'Mar-2026', 'Jun-2026'], rows: [
      ['Owned', FL.jun25.owned, FL.mar26.owned, FL.owned], ['Finance lease', FL.jun25.financeLease, FL.mar26.financeLease, FL.financeLease],
      ['Operating lease', FL.jun25.operatingLease, FL.mar26.operatingLease, FL.operatingLease], ['Damp lease (aircraft with crew, from other airlines)', FL.jun25.dampLease, FL.mar26.dampLease, FL.dampLease],
      { hl: true, cells: ['**Total**', ...[FL.jun25, FL.mar26, FL].map(x => `**${x.owned + x.financeLease + x.operatingLease + x.dampLease}**`)] },
    ], source: `${P1}; ${P4}. ${rup(FL.note)}.` } },
    { bullets: [
      `**Groundings:** ${rup(BZ.aog.text)} (Q4FY26 call, 29-May-2026). ${rup(BZ.pwCompensation.text)}`,
      `**Order book:** ${BZ.orderBook.yetToBeDelivered} aircraft yet to be delivered (${MEET}), including ${BZ.orderBook.a350} A350-900 widebodies (order raised from 30 in 2025). ${rup(BZ.cfmMou.text)} (${CALL1}).`,
      `**Targets for FY30:** ${rup(BZ.fy30Targets.note)} (${MEET}).`,
      `**Ownership:** ${rup(C.events.ifsc.text)} (board, 29-May-2026).`,
    ] },
    { callout: '**Our read:** the order book is the industry\'s scarcest asset while Airbus and the engine makers deliver late, and it lets IndiGo grow when rivals cannot. The cost is visible too: aircraft on the ground still cost lease rent and crew, partly offset by compensation that the company does not quantify. We cannot show EBITDA before that compensation (see data gaps), so part of FY25-26 margin may not repeat once the groundings end.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Low unit cost and scale are real advantages; protection from fuel and the rupee is not',
  blocks: [
    { exhibit: { type: 'table', title: 'Sources of advantage, tested', head: ['Source', 'Verdict', 'Evidence'], wide: [2], rows: D.moat.map(r => [`**${r[0]}**`, r[1], rup(r[2])]), source: `${P4}; ${P1}; ${MEET}; broker notes as cited; GAM Research` } },
    { callout: `**Verdict:** IndiGo has a cost and network moat over other Indian airlines, which is why it holds two-thirds of the market and earned a margin before forex of ${n1(Math.min(...[f24, f25, f26].map(r => r.exFxEbitda / r.revenue * 100)))}-${n1(Math.max(...[f24, f25, f26].map(r => r.exFxEbitda / r.revenue * 100)))}% in FY24-26. But the moat is against rivals, not against fuel or the rupee, and those decide the reported result. A business with that exposure earns a cyclical multiple, not a franchise one.` },
  ],
};

module.exports = { revenue, costs, fleet, moat };
