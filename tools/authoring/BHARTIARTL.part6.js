// Bharti Airtel report, part 6: multiple derivation, sensitivity rows, DCF detail, peers, risks and the honest summary.
const X = require('./BHARTIARTL.ctx');
const { V, F, n0, n1, pc, price, shares, EI, MULT, MOVE, VAL, sotpAt, streetMult, dcfRows, DCF, dcfTp, dcfSens, dcfClaims, ASOF_TXT, medTp, rating, buyBelow, sellAbove, OWN, GM, groupEv, groupEvAt, ND, sotpIndiaAtGroupMedian } = X;
const R = VAL.ROWS, rr = s => R.find(r => r.sym === s);
const mvTxt = R.filter(r => r.role !== 'self').map(r => `${r.name} ${pc(r.evMove)} (${n1(r.ev)}x vs ${n1(r.ev5)}x)${r.role === 'excluded' ? ', excluded' : r.role === 'sensitivity' ? ', sensitivity only' : ''}`).join('; ');

const CORE = VAL.CORE, mv = m => VAL.half(CORE.med * (1 + m / 100));
const derivation = {
  id: 'derivation', nav: 'Multiple derivation', kicker: 'Valuation detail', title: `Deriving the India multiple: Bharti's own ${n1(CORE.med)}x, less the telecom de-rating, = ${MULT.base}x`,
  blocks: [
    { exhibit: { type: 'table', title: 'Deriving the India multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Step', 'Evidence', 'Result'], wide: [1], rows: [
      ['1. Own history (group)', `Bharti's consolidated one-year-forward EV/EBITDA, weekly, Apr-2021 to ${ASOF_TXT} (FY27E-28E from our model; no trough years): median ${n1(OWN.med)}x (${n1(X.fwdNow)}x at the last close).`, `${n1(OWN.med)}x`],
      ['2. Indus stripped out', `From Apr-2023 (forward years that contain consolidated Indus): EBITDA less Indus's contribution (₹10,882 cr in FY26); EV less the market value of Airtel's Indus stake (47.95% / 50% / 51.26%), Indus's net debt and its minority at book once consolidated (BHARTIARTL.val2.js). Hexacom is India mobile and stays in. Airtel Africa cannot be stripped (its price history is not in our data); it trades at roughly half India's multiple, so it biases the median down.`, `Median **${n1(CORE.med)}x** (25th percentile ${n1(CORE.p25)}x)`],
      ['3. Sector move (B48 telecom set)', `Trailing EV/EBITDA at ${ASOF_TXT} vs five-year median: ${mvTxt}. Bharti itself ${pc(rr('BHARTIARTL').evMove)} (not used, §7c)`, `Median of Indus, Tata Comm, RailTel **${pc(MOVE)}**`],
      ['4. India multiple', `${n1(CORE.med)}x x (1 ${n1(MOVE)}%) = ${n1(CORE.med * (1 + MOVE / 100))}x, nearest half-turn`, `**${MULT.base}x** (bull ${MULT.bull}x: own median, no move; bear ${MULT.bear}x: own 25th percentile, de-rated)`],
      ['5. Against the street', VAL.STREET_INDIA.map(s => `${s[0]} ${s[1]}x`).join('; ') + '. Brokers price India alone; our own history prices the group.', `Street median ${VAL.STREET_MED}x; less the move ${VAL.STREET_MULT.base}x → ₹${n0(X.brokerAnchored)} (sensitivity)`],
      ['6. Listed stakes', 'Airtel Africa, Indus Towers, Bharti Hexacom at the 30-Sep-2026 market value less 20% (§7c; street 10-25%)', '₹' + n0(Math.round((X.STAKES.afr.net + X.STAKES.indus.net + X.STAKES.hexa.net) / shares)) + ' a share'],
      ['7. Peer set', 'Natural set IDEA, INDUSTOWER, TATACOMM, BHARTIHEXA; IDEA excluded (losses except a one-off AGR write-back; EV moved by dues relief); BHARTIHEXA listed Apr-2024 (sensitivity); widened with RAILTEL (exchange industry "Telecom - Services") under the thin-peer rule', 'Set written at the top of BHARTIARTL.ctx.js'],
    ], source: `Screener.in prices, EBITDA and balance sheets (Bharti and Indus) to ${ASOF_TXT}; broker notes 5-6 Aug-2026; BHARTIARTL.val.js, val2.js` } },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Brokers\' India multiple less the sector move (the street-anchored view)', `India ${VAL.STREET_MED}x x (1 ${n1(MOVE)}%) = ${VAL.STREET_MULT.base}x`, n0(X.brokerAnchored)],
      ['Street multiples on our numbers', `India ${VAL.STREET_MED}x; stakes less 25%`, n0(streetMult)],
      ['DCF (ours)', 'FCFF FY28-37E, WACC 11.3%, g 5.5%', n0(dcfTp)],
      ['Deduct the ₹34,704 cr sub-judice AGR provision', 'Treat it as debt', `${n0(sotpAt({ nd: ND.agrSubJudice }))} (−₹${n0(ND.agrSubJudice / shares)})`],
      ['Own median without stripping Indus', `${n1(OWN.med)}x x (1 ${n1(MOVE)}%) = ${VAL.half(OWN.med * (1 + MOVE / 100))}x`, n0(sotpIndiaAtGroupMedian)],
      ['No sector move', `India ${MULT.bull}x`, n0(sotpAt({ m: MULT.bull }))],
      ['Sector move without RailTel (Indus + Tata Comm only)', `Move ${pc(VAL.SUBSETS['Indus + Tata Comm only (no widening)'])} → ${mv(VAL.SUBSETS['Indus + Tata Comm only (no widening)'])}x`, n0(sotpAt({ m: mv(VAL.SUBSETS['Indus + Tata Comm only (no widening)']) }))],
      ['Sector move including Vodafone Idea', `Move ${pc(VAL.SUBSETS['Including Vodafone Idea'])} → ${mv(VAL.SUBSETS['Including Vodafone Idea'])}x`, n0(sotpAt({ m: mv(VAL.SUBSETS['Including Vodafone Idea']) }))],
      ['P/E analogue of the sector move', `Move ${pc(VAL.MOVE_PE)} → ${mv(VAL.MOVE_PE)}x`, n0(sotpAt({ m: mv(VAL.MOVE_PE) }))],
      ['Group EV/EBITDA on its own history (cross-check)', `${GM}x group EBITDA; consolidated net debt and minorities at book`, n0(groupEv)],
      ['Holding discount 0% / 25%', 'Stakes at full market value / less 25%', `${n0(sotpAt({ disc: 0 }))} / ${n0(sotpAt({ disc: 0.25 }))}`],
      ['Each 1x on the India multiple', `Sep-28E India EBITDA ₹${n0(EI)} cr`, n0(EI / shares)],
    ], source: 'GAM Research. Per PLAYBOOK §7c these views are shown, not added to the base multiple.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF (ours): engine free cash flow without the working-capital release (₹ crore)', head: ['Year', 'Revenue', 'EBITDA margin', 'FCFF (engine)', 'WC release removed', 'FCFF (ours)'], rows: dcfRows.map(r => [r.year, n0(r.sales), n1(r.margin) + '%', n0(r.fcff), n0(r.dWc), n0(r.fcffOwn)]), source: 'GAM Research. Tax line includes minorities, so FCFF is roughly Airtel\'s share.' } },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore'], rows: [['PV of FY28-37E FCFF', n0(DCF.pv)], ['PV of terminal value (g 5.5%)', n0(DCF.tv)], ['Consolidated net debt incl. leases and dues, Sep-27E', n0(dcfClaims)], ['Equity value', n0(DCF.eq)], { hl: true, cells: ['**12-month DCF value per share (rounded)**', `**₹${n0(dcfTp)}**`] }, ['Terminal value share of EV', Math.round(DCF.tv / DCF.ev * 100) + '%']], source: 'GAM Research; WACC 11.3% (engine cost of equity with beta 0.8)' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): WACC down the side, terminal growth across', head: ['WACC \\ g', ...dcfSens.gs.map(g => n1(g) + '%')], rows: dcfSens.ws.map((w, i) => [n1(w) + '%', ...dcfSens.grid[i].map(n0)]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Telecom peers at the 30-Sep-2026 close', head: ['Company', 'Role', 'Market value (₹ cr)', 'P/E (x)', 'EV/EBITDA (x)', 'Five-year median EV/EBITDA', 'Move'], rows: R.map(r => [r.name, { self: 'Bharti (not used)', used: 'Used', excluded: 'Excluded (distorted)', sensitivity: 'Sensitivity (listed 2024)' }[r.role], n0(VAL.P[r.sym].mcapCr), n1(r.pe), n1(r.ev), n1(r.ev5), pc(r.evMove)]), source: `Screener.in trailing multiples scaled to the NSE close on ${ASOF_TXT}. RailTel's consolidated P&L on Screener stops at FY23; its multiple chart is current. Hexacom's median is since Oct-2024.` } },
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & summary', kicker: 'Risks and the honest summary', title: `${rating} on the house rule: the best operator, but its own history says the group is priced richly; the street's 12x for India says otherwise`,
  blocks: [
    { exhibit: { type: 'table', title: 'Risks to our view', head: ['Risk', 'Direction', 'What it would do'], wide: [2], rows: [
      ['A 10-15% tariff increase in FY27 (street case)', 'Upside', `Our bull case {{scen.bull.tp|inr}}; each 10% adds ~₹${n0(X.Q1.mobRev * 4 * 0.1 * 0.9 * (1 - VAL.HEXA_SHARE) * MULT.base / shares)} a share at our multiple`],
      ['Jio IPO priced at a rich India multiple', 'Upside', `If the market confirms the brokers' ~12x for Indian mobile, the parts are worth ~₹${n0(X.brokerAnchored)} at 11x (each 1x on India ₹${n0(EI / shares)} a share)`],
      ['No tariff increase before FY29; Vodafone Idea competes on price', 'Downside', 'Our bear case {{scen.bear.tp|inr}}'],
      ['African currencies weaken again', 'Downside', 'Africa is valued at its share price, but group earnings and the stock would fall'],
      ['AGR: the ₹34,704 cr sub-judice provision becomes payable', 'Downside', `−₹${n0(ND.agrSubJudice / shares)} a share`],
      ['Capex step-up for data centres or 6G spectrum', 'Downside', 'Net debt falls more slowly; more outside equity in Nxtra'],
      ['Singtel block sales', 'Short-term downside', 'Overhang on the share price, not on value'],
    ], source: 'GAM Research' } },
    { h: 'The honest summary' },
    { p: `**What you buy:** India's highest-quality mobile franchise, growing revenue ~9-10% a year without a price increase, with options on homes, data centres and fintech, plus 79% of a fast-growing African telco and control of India's largest tower company. **What you pay:** ₹${n0(price)}, ${n1(price / X.sep(F.eps))}x Sep-28E EPS and ~${n1(X.impliedIndia)}x Sep-28E EBITDA for the India business, against ${MULT.base}x on Bharti's own history less the sector de-rating. **Why the rule says ${rating}:** the market already pays more for India than Bharti's own group multiple has averaged since 2021, and listed telecom peers have de-rated. **Why we are not more negative:** that history includes Airtel Africa at a much lower multiple (it biases our multiple down), the brokers' 12x would give ~₹${n0(X.brokerAnchored)}, our DCF ₹${n0(dcfTp)}, and the first tariff increase would lift our numbers. **How we would act:** ${rating} at {{dcf.tp|inr}} on the rule as written (flagged); we would buy below ₹${n0(buyBelow)} and sell above ₹${n0(sellAbove)}, and revisit when a tariff increase is announced or the Jio IPO prices Indian mobile.` },
  ],
};

module.exports = { derivation, risks };
