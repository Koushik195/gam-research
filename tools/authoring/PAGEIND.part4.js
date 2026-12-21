// Page Industries report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./PAGEIND.ctx');
const { C, D, F, A, AS, n0, n1, pc1, b, OI26, FY26, Q1, BS, CF, EM, JM, sa, sq, fcfAfterLeases, ttmOI } = X;
const G = C.guidance, GV = C.governance;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const [q1a, q4, q1] = [sq('Q1FY26'), sq('Q4FY26'), sq('Q1FY27')];
const m = q => n1(q.ebitda / q.revenue * 100) + '%';
const CQ = D.consensus.q1fy27;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${n1((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%, volume +${Q1.volumeGrowthPct}%, profit ${yoy(Q1.pat, Q1.patQ1FY26)}: a miss, with a timing excuse that Q2 must prove`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Pieces sold (mn)', n1(q1a.volumeMn), n1(q4.volumeMn), n1(q1.volumeMn), yoy(q1.volumeMn, q1a.volumeMn)],
      ['Revenue', n1(Q1.revenueQ1FY26), n0(q4.revenue), n1(Q1.revenue), yoy(Q1.revenue, Q1.revenueQ1FY26)],
      ['Revenue per piece (₹)', n1(q1a.revPerPiece), n1(q4.revPerPiece), n1(q1.revPerPiece), yoy(q1.revPerPiece, q1a.revPerPiece)],
      ['EBITDA', n1(Q1.ebitdaQ1FY26), n0(q4.ebitda), n1(Q1.ebitda), yoy(Q1.ebitda, Q1.ebitdaQ1FY26)],
      ['EBITDA margin', Q1.marginQ1FY26Pct + '%', m(q4), Q1.marginPct + '%', `${Math.round((Q1.marginPct - Q1.marginQ1FY26Pct) * 100)} bp`],
      ['Profit before tax', n1(Q1.pbtQ1FY26), '–', n1(Q1.pbt), yoy(Q1.pbt, Q1.pbtQ1FY26)],
      { hl: true, cells: ['**Net profit**', `**${n1(Q1.patQ1FY26)}**`, `**${n0(q4.pat)}**`, `**${n1(Q1.pat)}**`, `**${yoy(Q1.pat, Q1.patQ1FY26)}**`] },
      ['Interim dividend (₹ a share)', String(Q1.interimDpsQ1FY26), '150', String(Q1.interimDps), ''],
    ], source: 'Q1FY27 press release and presentation (13-Aug-2026); call (transcript 19-Aug-2026); Screener.in quarterly results. Q1FY27 pieces per the call (61.9 mn; the press release prints 61.2 mn).' } },
    { bullets: [
      `**Against expectations:** revenue was ${n1(Math.abs((Q1.revenue / CQ.revenue - 1) * 100))}% below consensus (₹${n0(CQ.revenue)} cr), EBITDA ${n1(Math.abs((Q1.ebitda / CQ.ebitda - 1) * 100))}% below and profit ${n1(Math.abs((Q1.pat / CQ.pat - 1) * 100))}% below (consensus as shown by Emkay, 14-Aug-2026). The shares fell 4.7% the next day.`,
      rs(`**Volume:** ${G.volume}`),
      rs(`**Pricing:** ${G.pricing} Revenue per piece rose only ${yoy(q1.revPerPiece, q1a.revPerPiece)} in Q1 because low-priced socks and accessories outgrew.`),
      rs(`**Margin:** ${G.margin} Gross margin fell ~190 bp to ${Q1.grossMarginPct}% (Emkay). ${G.inputs}`),
      rs(`**Capacity and systems:** ${G.capacity} ${G.digital}`),
      rs(`**Competition:** ${G.competition}`),
    ] },
    { callout: '**Why it matters:** management says about 3% of the quarter\'s sales slipped into Q2 and that shops sold more than Page billed. If so, Q2FY27 should show volume growth well above 10%. If Q2 is another 5-6%, the double-digit goal for FY27 is gone and the bulls\' 50x multiple loses its support. Q2FY27 results (due by mid-November 2026) are the most important data point for this stock in a year.' },
  ],
};

const fcf26 = fcfAfterLeases('FY26'), fcf25 = fcfAfterLeases('FY25');
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean. Profit turns into cash over a cycle, with inventory as the swing item',
  blocks: [
    { bullets: [
      `**Revenue is net of trade incentives and returns.** FY26 gross billing was ₹${n0(FY26.saleOfProducts + FY26.tradeIncentives + FY26.salesReturns)} cr; incentives took ₹${n1(FY26.tradeIncentives)} cr and returns ₹${n1(FY26.salesReturns)} cr (₹77.4 cr in FY25). The accrual for dealer incentives was ₹${n1(BS.dealerIncentiveAccrual)} cr at Mar-26. Revenue is booked on delivery, which is why undelivered invoices at the end of June 2026 moved to Q2.`,
      `**One exceptional item.** ₹${n1(FY26.exceptional)} cr in Q3FY26 for the new labour codes (past-service gratuity ₹24.0 cr, leave ₹10.1 cr, contract staff ₹0.9 cr). It is ${n1(FY26.exceptional / FY26.pbtBeforeExceptional * 100)}% of FY26 pre-tax profit; EPS before it was ₹708.3 against ₹${n1(FY26.eps)} reported. Screener nets it against other income, so our FY26 "other income" of ₹${n0(A.otherIncome[b])} cr is ₹${n1(OI26.total)} cr before the charge.`,
      `**Other income is small and partly one-off.** ₹${n1(OI26.total)} cr in FY26 (${n1(OI26.total / FY26.pbtBeforeExceptional * 100)}% of pre-tax profit): bank interest ₹${n1(OI26.bankInterest)} cr, late-payment charges from customers ₹${n1(OI26.latePaymentCharges)} cr, provisions written back ₹${n1(OI26.writeBacks)} cr (₹${n1(OI26.writeBacksFY25)} cr in FY25), other ₹${n1(OI26.otherNonOperating + OI26.grants + OI26.fx + OI26.otherInterest)} cr. The trailing four quarters to Jun-26 were ₹${n0(ttmOI)} cr before the charge. We forecast ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr, without the large write-backs.`,
      `**Cash conversion follows inventory.** Operating cash was ₹${n0(CF.FY25.cfo)} cr in FY25 (inventory down ₹${n0(CF.FY25.inventoryChange)} cr) and ₹${n0(CF.FY26.cfo)} cr in FY26 (inventory up ₹${n0(-CF.FY26.inventoryChange)} cr) against net profit of ₹${n0(FY26.patFY25)} cr and ₹${n0(FY26.pat)} cr. After capex and leases, free cash was ₹${n0(fcf25)} cr and ₹${n0(fcf26)} cr: ${Math.round((fcf25 + fcf26) / (FY26.patFY25 + FY26.pat) * 100)}% of profit over the two years.`,
      `**Leases are modest.** Lease payments of ₹${n1(CF.FY26.leasePrincipal + CF.FY26.leaseInterest)} cr in FY26 are ${n1((CF.FY26.leasePrincipal + CF.FY26.leaseInterest) / FY26.ebitda * 100)}% of EBITDA, so EBITDA is close to cash profit.`,
      rs(`**Audit.** ${GV.auditor}. ${GV.auditTrail} Tax ${n1(FY26.tax / FY26.pbt * 100)}% (statutory 25.17%). ${GV.penalties}`),
    ] },
    { callout: '**Accounting flag: GREEN.** Simple accounts: one business, no subsidiaries, no acquisitions, no capitalised brand, almost no debt, a clean audit opinion and tax at the full rate. The items to watch are operational, not accounting: inventory (which hid the FY23 over-stocking for a year) and the size of trade incentives.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The promoters (${OH.promoters}) own ${OH.categories.promoters}% (Jun-2026). Domestic institutions own ${OH.categories.dii}% (mutual funds ${OH.categories.mutualFunds.toFixed(2)}%), foreign investors ${OH.categories.fii}% and the public ${OH.categories.public}%. ${OH.trend}.` },
  { p: `**Promoter holding.** ${GV.promoterHolding.wording}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders', head: ['Holder', 'Stake', 'As of'], wide: [0], rows: [['Ramesh Genomal (promoter)', '14.29%', 'Mar-2026'], ['Sunder Genomal (promoter, Chairman)', '11.23%', 'Mar-2026'], ['Promoter group (all)', OH.categories.promoters + '%', 'Jun-2026'], ...Object.entries(OH.named).filter(([k2]) => k2 !== 'asOf').map(([k2, v]) => [k2, v.toFixed(2) + '%', 'Mar-2026']), ['Mutual funds (all)', OH.categories.mutualFunds.toFixed(2) + '%', 'Jun-2026'], ['Foreign portfolio investors (all)', OH.categories.fii + '%', 'Jun-2026'], ['Domestic institutions (all, incl. mutual funds)', OH.categories.dii + '%', 'Jun-2026'], ['Public', OH.categories.public + '%', 'Jun-2026']], source: 'Shareholding pattern for the quarter ended 30-Jun-2026 (BSE via Screener.in); Q1FY27 presentation; AR FY26 note 15 for named holders above 5% (Mar-2026; Nalanda held 5.58% at Mar-2025). Named holders at Jun-2026 were not collected.' } },
  { callout: '**Our read:** this is an institutional stock: funds own over half of it, and two mutual-fund schemes alone held 16% at Mar-2026. Domestic funds have been absorbing foreign selling for a year. That concentration cuts both ways: a change of mind by a few holders moves the price.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: GREEN. Professional managers, a promoter family that takes dividends not deals, and simple accounts',
  blocks: [
    { p: rs(`${C.management.map(x => `${x.name}: ${x.role}`).join('; ')}. ${GV.board}`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', rs(GV.auditor + '.'), 'Low accounting risk; the auditor is rotating as the law requires.'],
      ['Board', 'Moderate', 'Seven independent directors of thirteen; five members of the promoter family, one of them executive; non-executive promoter Chairman.', 'Meets the rules; the family has a large voice for a 42.9% holder.'],
      ['Management', 'Strong', rs('Run by professionals: MD V S Ganesh (pay Rs10.2 cr, 324x the median employee, +28.75% in FY26) and CEO Karthik Yathindra (since Apr-2025, Rs7.8 cr).'), 'Family ownership with professional management; pay is high but disclosed.'],
      ['Related parties', 'Strong', rs(GV.relatedParties), 'Almost none. One independent director\'s law firm earns small fees from the company.'],
      ['Capital allocation', 'Strong', `No acquisitions, almost no debt, capex ~2% of revenue, ₹${FY26.dpsFY25} and ₹${FY26.dps} a share paid for FY25 and FY26.`, 'Cash goes back to shareholders.'],
      ['Promoter holding', 'Moderate', GV.promoterHolding.wording, 'A watch point, not a red flag.'],
      ['Disclosure', 'Moderate', 'Quarterly calls and presentations with volume, store counts and working-capital days; but no revenue by category or channel, and the Q1FY27 press release and call give different volume and store numbers.', 'Investors cannot see how women\'s wear, athleisure or e-commerce are doing.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (board report, corporate governance report, form AOC-2, notes 15 and 41); BSE shareholding patterns; company calls' },
    { callout: '**Governance flag: GREEN** (matches the cover). We found no regulatory action, no related-party dealings of any size and no accounting concerns. The watch points are the fall in the promoter holding during FY25 and the thin disclosure by category and channel.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, 6-11% below the bullish brokers because we do not assume double-digit volume growth',
  blocks: [
    { p: `Revenue comes from the pieces build (volume +${AS.build.volumeGrowth.join('% / +')}%, revenue per piece +${AS.build.realisationGrowth.join('% / +')}%): {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (guidance 19-21%; FY26 ${n1(sa('FY26').marginPct)}%). Depreciation ${AS.depRateOnGrossBlock}% of gross block (₹{{F.dep.0|num}} cr in FY27E; Q1 ran at ₹29 cr a quarter), finance cost ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr, other income ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr, tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%, capex ₹${AS.capex.join(' / ')} cr. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (FY26 net of ₹35 cr exceptional)', ref: 'fin.otherIncome' }, { name: 'Finance cost', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' }, { name: 'Capex (cash)', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Dividend per share in history = payout ratio × EPS (Screener).' } },
    { exhibit: { type: 'table', title: 'GAM vs Emkay (14-Aug-2026, after Q1) and JM Financial (21-May-2026, before Q1)', head: ['', 'GAM FY27E', 'Emkay', 'JM', 'GAM FY28E', 'Emkay', 'JM', 'GAM FY29E', 'Emkay', 'JM'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(EM.revenue.FY27E), n0(JM.revenue.FY27E), '{{F.sales.1|num}}', n0(EM.revenue.FY28E), n0(JM.revenue.FY28E), '{{F.sales.2|num}}', n0(EM.revenue.FY29E), '–'],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', n1(EM.ebitdaMarginPct.FY27E) + '%', n1(JM.ebitdaMarginPct.FY27E) + '%', '{{F.ebitdaMargin.1|pct}}', n1(EM.ebitdaMarginPct.FY28E) + '%', n1(JM.ebitdaMarginPct.FY28E) + '%', '{{F.ebitdaMargin.2|pct}}', n1(EM.ebitdaMarginPct.FY29E) + '%', '–'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${n1(EM.eps.FY27E)}**`, `**${n1(JM.eps.FY27E)}**`, '**{{F.eps.1|n1}}**', `**${n1(EM.eps.FY28E)}**`, `**${n1(JM.eps.FY28E)}**`, '**{{F.eps.2|n1}}**', `**${n1(EM.eps.FY29E)}**`, `**${n1(JM.eps.FY29E)}**`] },
    ], source: 'Emkay result update (14-Aug-2026); JM Financial result update (21-May-2026). No dated full-year consensus on or before 30-Sep-2026 was verified.' } },
    { callout: `Our EPS is ${Math.round((1 - F.eps[0] / EM.eps.FY27E) * 100)}% / ${Math.round((1 - F.eps[1] / EM.eps.FY28E) * 100)}% / ${Math.round((1 - F.eps[2] / EM.eps.FY29E) * 100)}% below Emkay's for FY27-29E. The gap is revenue: Emkay has +15% / +14% / +14%, which needs double-digit volume growth every year; we have ~+12% / +11% / +10%. Margins are close (ours ${AS.ebitdaMargin[0]}-${AS.ebitdaMargin[2]}%, Emkay 21%). Even so, our EPS grows ~${Math.round(X.epsCagr)}% a year over FY26-29E (~${Math.round((Math.pow(F.eps[2] / sa('FY26').epsBeforeExceptional, 1 / 3) - 1) * 100)}% from FY26 EPS before the exceptional charge), about the same pace as FY23-26 (~10% a year), on a larger base.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
