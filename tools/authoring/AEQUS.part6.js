// Aequs report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./AEQUS.ctx');
const { ruleText, ratingFor } = require('../../src/ratings');
const { F, AJ, n0, n1, pc1, price, shares, evMULT, ALT, EVW, rating, buyBelow, sellAbove, medTp, ebitdaSep, secEv, tpEv, mvM, sa, Q1, FY26, BS, J, G, W, C } = X;
const rt = m => ratingFor((tpEv(m) / price - 1) * 100);
const perTurn = ebitdaSep / shares; // ₹ a share for each 1x of EV/EBITDA
const perMargin = evMULT.base * (F.sales[1] + F.sales[2]) / 2 * 0.01 / shares; // 1 point of Sep-28E EBITDA margin
const f26 = sa('FY26');

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real aerospace franchise inside a loss-making group, priced above what the rule supports. ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's largest listed commercial-aerospace parts maker (aerospace revenue ₹${n0(f26.aeroRev)} cr in FY26, segment margin ${n1(f26.aeroM)}%, order book US$${Q1.orderBookUsd} mn), attached to a consumer start-up that lost ₹${n0(-f26.consE)} cr of EBITDA in FY26 and ₹${n0(-Q1.consE)} cr in Q1FY27. Net debt ₹${n0(J.netDebt)} cr at Jun-26 and capex of ₹${n0(G.capexFY27)} cr this year.` },
    { callout: `**What you are paying:** ${n1(X.evSepNow)}x our Sep-28E EBITDA, against a median of ${n1(EVW.med)}x since 1-Jan-2026. The house rule (own median moved ${pc1(secEv)} with the defence/aerospace peers) gives ${evMULT.base}x and {{dcf.tp|inr}}. The EV/Sales check gives ₹${n0(mvM('evs').value)}; the DCF is negative; the street median is ₹${n0(medTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Consumer utilisation reaches ${G.consUtilQ4FY27[0]}-${G.consUtilQ4FY27[1]}% and EBITDA breakeven in ${G.consBreakevenQtr}, as guided`, 'Medium', 'Q2-Q4 FY27 consumer segment EBITDA'],
      ['Aerospace growth at the top of the 25-30% guide with margins above 22%', 'Medium-High', 'Order-book conversion; new Tier-1 programmes'],
      ['Equity (warrants, later raise) funds capex without straining the balance sheet', 'High', `₹${n0(W.amountCr * W.upfrontPct / 100)} cr upfront on allotment after the October EGM`],
      ['The peers re-rate (the street\'s aerospace set moved up in the window)', 'Medium', `On that set the value is ~₹${n0(tpEv(ALT.aero))} (${rt(ALT.aero)})`],
    ], source: 'Q1FY27 call; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Consumer ramp stalls (utilisation flat at ~22%)', 'Medium', `Losses persist; each point of Sep-28E EBITDA margin ≈ ₹${n1(perMargin)} a share at ${evMULT.base}x`],
      ['Airbus/Boeing build-rate cuts or supply-chain shocks', 'Medium', 'Aerospace growth below 20%'],
      ['Customer concentration (top two 42% of FY26 revenue)', 'Medium', 'A programme loss or re-sourcing hits aerospace revenue'],
      ['Rupee strength vs the US dollar (93-94% of revenue dollar-linked)', 'Low-Medium', 'Lower rupee revenue; FX gains reverse in other income'],
      ['More equity at lower prices; cash burn larger than planned', 'Medium', `Dilution; ~US$150 mn raise flagged by management`],
      ['The market keeps paying today\'s multiple, or the peers de-rate further', 'Medium', `Each 1x of EV/EBITDA ≈ ₹${n1(perTurn)} a share; bear case {{scen.bear.tp|inr}}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Where the lines are.** On today's numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n1(price)}, its all-time high, five days after the promoter warrants were priced at ₹${W.pricePerWarrant}.`,
      `**What we would underwrite:** aerospace growing ${AJ.segments[0].growth.join(' / ')}% at ~22% margins, and a consumer business that reaches breakeven in FY28E rather than Q4FY27.`,
      '**What would change our mind:** two quarters of consumer EBITDA near breakeven with utilisation above 40% (upside), or aerospace growth below 20% (downside).',
      `**Biggest swing factor:** the multiple. Each 1x of EV/EBITDA is ~₹${n1(perTurn)} a share; each point of Sep-28E EBITDA margin ~₹${n1(perMargin)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY26', v: `₹${n0(FY26.revenue)} cr`, d: `+${Math.round((FY26.revenue / FY26.revenueFY25 - 1) * 100)}%; Q1FY27 +${Math.round((Q1.revenue / Q1.revenueQ1FY26 - 1) * 100)}%` },
      { k: 'Order book (Jun-26)', v: `US$${Q1.orderBookUsd} mn`, d: 'about 3x FY26 aerospace revenue' },
      { k: 'Consumer segment EBITDA', v: `−₹${n0(-f26.consE)} cr`, d: `FY26; Q1FY27 −₹${n0(-Q1.consE)} cr` },
      { k: 'EV ÷ our Sep-28E EBITDA', v: `${n1(X.evSepNow)}x`, d: `own median since 1-Jan-26: ${n1(EVW.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['SEZ', 'Special Economic Zone: Aequs\' Belagavi aerospace cluster, an export zone with customs and tax benefits.'],
      ['Tier-1 / Tier-2 supplier', 'A Tier-1 sells directly to the aircraft or engine maker; a Tier-2 sells to a Tier-1.'],
      ['Build rate', 'How many aircraft of a programme a maker produces a month; suppliers\' volumes follow it.'],
      ['Order book', 'The value of firm purchase orders not yet delivered.'],
      ['Segment EBITDA', 'Company measure for each segment, including the other income allocated to it.'],
      ['Operational EBITDA', 'Company measure: EBITDA excluding other income; close to Screener\'s operating profit, the basis we value on.'],
      ['Utilisation', 'Output as a share of installed capacity.'],
      ['Preferential warrants', 'Rights issued to named investors to subscribe for shares later at a fixed price; part paid upfront.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median multiple over the same window, on the valuation date.'],
      ['Recently-listed rule', 'House rule: for a recently listed stock, the own-multiple window skips the listing months.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': 'First year shown: Screener\'s FY22 column is standalone and is dropped.',
  'pat@FY23': 'Profit for EPS (after minorities), as Screener reports for EPS.',
  'sales@FY25': `Dip to ₹${n0(sa('FY25').rev)} cr as toy customers destocked (consumer revenue ₹${n0(sa('FY25').consRev)} cr).`,
  'otherIncome@FY26': `Includes ₹${n0(FY26.fxGain)} cr of exchange gains and the JV share of profit.`,
  'pat@FY26': `Tax of ₹${n0(FY26.tax)} cr paid on a consolidated loss before tax.`,
  'eps@FY26': `On ${n1(shares)} cr shares after the Dec-2025 IPO.`,
  'sales@FY27E': `Segment build: aerospace +${AJ.segments[0].growth[0]}%, consumer +${AJ.segments[1].growth[0]}%; guidance +${G.revenueGrowth[0]}-${G.revenueGrowth[1]}%.`,
  'pat@FY27E': 'No tax booked on the loss (engine); the company would pay ~₹40-55 cr at its profitable entities.',
};

module.exports = { risks, glossary, statementNotes };
