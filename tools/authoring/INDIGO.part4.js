// IndiGo report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts vs consensus.
const X = require('./INDIGO.ctx');
const { C, D, F, AS, Q1, SQ, n0, n1, n2, pc1, f26, exFx, fxLoss, lines } = X;
const L1 = 'Q1FY27 presentation (23-Jul-2026); call transcript (29-Jul-2026)', s0 = SQ.find(q => q.q === 'Q1FY26'), s1 = SQ.at(-1);
const rup = s => String(s).replace(/Rs ?/g, '₹'), gp = (a, c) => pc1((a / c - 1) * 100);
const Y = C.fy26, G = C.guidance, AC = C.accounting, OH = D.ownership, CS = D.consensus;

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue ${gp(s1.revenue, s0.revenue)}, but fuel nearly doubled; EBITDA before forex ₹${n0(s1.exFxEbitda)} cr against ₹${n0(s0.exFxEbitda)} cr, and a ₹${n0(-Q1.pat)} cr loss`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Comment'], wide: [4], rows: [
      ['Revenue from operations', n0(s1.revenue), n0(s0.revenue), gp(s1.revenue, s0.revenue), `Capacity +${Q1.askGrowthPct}%; yield ₹${Q1.yield} (+${Q1.yieldGrowthPct}%); load factor ${s1.lfPct}% (${s0.lfPct}%)`],
      ['Fuel', n0(Q1.fuel), n0(Q1.fuelPrior), gp(Q1.fuel, Q1.fuelPrior), `Fuel per ASK ₹${Q1.fuelCask} against ₹${Q1.fuelCaskPrior}`],
      ['EBITDA before forex', n0(s1.exFxEbitda), n0(s0.exFxEbitda), gp(s1.exFxEbitda, s0.exFxEbitda), `${n1(s1.exFxEbitda / s1.revenue * 100)}% of revenue (${n1(s0.exFxEbitda / s0.revenue * 100)}%)`],
      ['Forex loss in expenses', n0(s1.forex), n0(s0.forex), '–', `Rupee average ₹${Q1.usdInrAvg}, close ₹${Q1.usdInrClose}; ₹${n0(Q1.forexInclHedging)} cr including hedging`],
      ['EBITDAR (company definition, forex in)', n0(Q1.ebitdar), '–', '–', `${Q1.ebitdarMarginPct}% of revenue; aircraft rentals ₹${n0(Q1.rentals)} cr`],
      ['Net profit', n0(Q1.pat), n0(Q1.patPrior), '–', `Before forex: ₹${n0(Q1.patExFx)} cr. Depreciation ₹${n0(Q1.dep)} cr; finance cost ₹${n0(Q1.financeCost)} cr`],
      ['Cash (free / total) and debt, period end', `${n0(Q1.cash.free)} / ${n0(Q1.cash.total)}`, '–', '–', `Debt ₹${n0(Q1.debt.total)} cr, of which lease liabilities ₹${n0(Q1.debt.leaseLiabilities)} cr`],
    ], source: L1 } },
    { bullets: [rup(G.fy27Ask), rup(G.q2Ask), rup(G.q2Prask), `Cost per ASK before fuel and forex: up by ${rup(G.caskExFuelExFx).replace(/^CASK ex fuel ex forex up by /, '')}`, rup(G.fy28to30), rup(G.intl), rup(G.hedging), rup(G.spread)].map(g => g + '.') },
    { callout: `**What we take from it:** fares moved faster than in any recent quarter, but not fast enough: revenue per ASK rose about ${n0((s1.revenue / s1.askBn) / (s0.revenue / s0.askBn) * 100 - 100)}% and fuel per ASK ${n0((Q1.fuelCask / Q1.fuelCaskPrior - 1) * 100)}%. Management will not guide on the gap between revenue and cost per ASK. Our FY27E EBITDA before forex (₹${n0(exFx[0])} cr) assumes the quarter was the worst of the year and that fuel per ASK eases to an average of ₹${AS.costBuild.fuelPerAsk[0]}.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Clean audit; the rupee, one-off items and undisclosed engine compensation make reported profit a poor guide',
  blocks: [
    { bullets: [
      `**The forex line dominates reported profit.** FY26: ₹${n0(Y.forexInExpenses)} cr of forex loss in expenses (net ₹${n0(Y.forexNet)} cr after a ₹${n0(Y.hedgeGainInOtherIncome)} cr hedging gain in other income). Profit after tax before forex was ₹${n0(Y.patExFx)} cr against a reported loss of ₹${n0(-Y.pat)} cr. It is a non-cash revaluation now, but the liabilities are real and are paid in dollars over the lease terms.`,
      `**Exceptional items.** FY26 carried ₹${n0(Y.exceptional)} cr: ₹${n0(Y.exceptionalLabourCodes)} cr for the new Labour Codes and ₹${n0(Y.exceptionalDisruption)} cr for the December disruption. Screener nets them into other income (₹2,755 cr against the company's ₹${n0(Y.otherIncome)} cr).`,
      `**Engine compensation is not disclosed.** ${rup(C.business.pwCompensation.text)} So we cannot show how much of the margin depends on it.`,
      `**Tax.** ${rup(AC.taxLosses)}. We charge ${AS.taxRate.join('% / ')}% for FY27-29E.`,
      `**Disputes not provided for.** ${rup(AC.taxDispute)}`,
      `**Two definitions of net debt.** ${rup(D.conflicts[2])}`,
    ] },
    { callout: `**Accounting flag: AMBER.** ${rup(AC.auditor)}; key audit matters: ${rup(AC.kam).replace(/^Key audit matters: /, '').toLowerCase()}. The company reconciles forex, exceptional items and EBITDAR every quarter. The amber is for a reported profit that swings by thousands of crore with the rupee, compensation income that is not quantified, and ₹${n0(2419 + 2203)} cr of disputed tax and IGST not provided for.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group held ${OH.promoters}%, Indian institutions ${OH.dii}%, foreign investors ${OH.fii}% and the public ${OH.public}%, across ${n0(OH.shareholders)} shareholders. ${rup(OH.trend)} ${rup(C.ownership.note)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Promoter-group holdings (31-Mar-2026)', head: ['Holder', '% of shares'], rows: OH.named.map(h => [h[0], n2(h[1])]), source: 'AR FY26 standalone note 17. Holdings a year earlier: Chinkerpoo Family Trust 8.23%, Rakesh Gangwal 5.30%.' } },
  { callout: '**Our read:** control is with the Bhatia family through InterGlobe Enterprises (35.7%). The Gangwal family\'s holdings have fallen steadily and Indian funds have taken up the supply. Until those holdings stop falling they are an overhang on the price; we have not collected the individual disclosures and do not assume when they end.' },
] });

const SOWHAT = ['Control is clear; a falling co-founder stake is supply', 'Independent chair and a busy board', 'The main governance risk: open regulatory matters', 'A new CEO in a difficult year', 'Numbers can be relied on', 'Large but disputed; rulings so far favourable', 'Cash first, modest dividends'];
const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'An independent board and a clean audit; amber for the regulator\'s findings on December 2025, an open CCI case and a CEO change',
  blocks: [
    { p: `${rup(C.events.ceo.text)} ${rup(C.events.chair.text)}. Auditor: ${rup(AC.auditor)}.` },
    { verdicts: D.governance.scorecard.map(([a, fl, ev], i) => [a, fl === 'GREEN' ? 'Good' : fl === 'AMBER' ? 'Watch' : 'Weak', rup(ev), SOWHAT[i]]), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; PIB release (17-Jan-2026); CCI notice inviting comments (comments due 13-Aug-2026); results presentations; GAM Research' },
    { h: 'December 2025 and the regulators' },
    { p: `${rup(C.events.dec25Disruption.text)} (Ministry of Civil Aviation release, 17-Jan-2026.)` },
    { p: `${rup(C.events.cci.text)} The matter is an allegation under investigation; no finding of abuse had been made at 30-Sep-2026.` },
    { callout: `**Overall: ${D.governance.flag}.** The board, the audit and disclosure are good. The amber is for an operating failure that the regulator attributed partly to management, a competition case that is still open (the notice says the Commission "prima facie held" contraventions; IndiGo has offered commitments), a new chief executive, and a co-founder family still reducing its holding. We do not adjust the forecasts or the multiple for these; they are in the risks.` },
  ],
};

const cons = (k, i) => CS[['fy27', 'fy28', 'fy29'][i]][k];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EBITDA before forex ₹${exFx.map(n0).join(' / ')} cr; EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}`,
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} (capacity and revenue per ASK, see Revenue). Margin before forex ${lines.map(r => n1(r.m) + '%').join(' / ')} (FY26: ${n1(f26.exFxEbitda / f26.revenue * 100)}%). We charge a forex loss of ₹${n0(fxLoss[0])} cr a year, so reported EBITDA is ₹{{F.ebitda.0|num}} / ₹{{F.ebitda.1|num}} / ₹{{F.ebitda.2|num}} cr. Other income ₹${AS.otherIncome.join(' / ')} cr (interest on cash), finance cost ₹${AS.interest.join(' / ')} cr, tax ${AS.taxRate.join('% / ')}%. Depreciation rises fast (₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr) because the model adds new aircraft but does not retire old ones: a conservative bias in EPS, none in the EV/EBITDA target.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY24', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (reported, after forex)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (history: net of exceptional items)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Capex (forecast incl. new right-of-use aircraft)', ref: 'fin.capex' }, { name: 'Free cash flow (forecast: after new leases)', ref: 'fin.fcf' },
    ], source: 'Company, Screener.in, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs consensus (Bloomberg, as quoted by SBICAP on 15-Jun-2026, before Q1FY27)', head: ['', 'GAM FY27E', 'Consensus FY27E', 'GAM FY28E', 'Consensus FY28E', 'GAM FY29E', 'Consensus FY29E'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(cons('revenue', 0)), '{{F.sales.1|num}}', n0(cons('revenue', 1)), '{{F.sales.2|num}}', n0(cons('revenue', 2))],
      ['EBITDA (₹ cr, reported)', '{{F.ebitda.0|num}}', n0(cons('ebitda', 0)), '{{F.ebitda.1|num}}', n0(cons('ebitda', 1)), '{{F.ebitda.2|num}}', n0(cons('ebitda', 2))],
      ['EBITDA before forex (₹ cr)', n0(exFx[0]), '–', n0(exFx[1]), '–', n0(exFx[2]), '–'],
      ['EPS (₹)', '{{F.eps.0|n2}}', n1(cons('eps', 0)), '{{F.eps.1|n2}}', n1(cons('eps', 1)), '{{F.eps.2|n2}}', n1(cons('eps', 2))],
    ], source: 'SBICAP pick of the week (15-Jun-2026) quoting Bloomberg consensus; GAM Research. We do not know whether consensus EBITDA includes a forex assumption.' } },
    { callout: `**Where we differ:** our revenue is close to consensus; our profit is lower. FY28E EBITDA (₹{{F.ebitda.1|num}} cr reported) is ${n0(Math.abs(1 - F.ebitda[1] / cons('ebitda', 1)) * 100)}% below the June consensus and EPS ${n0(Math.abs(1 - F.eps[1] / cons('eps', 1)) * 100)}% below, for three reasons: the consensus predates the Q1FY27 fuel shock; we charge ₹${n0(fxLoss[0])} cr of forex a year where brokers assume none; and our depreciation rises faster. The first matters for the target; the other two do not, because we value EBITDA before forex.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
