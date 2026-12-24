// Delhivery report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./DELHIVERY.ctx');
const { ruleText, ratingFor } = require('../../src/ratings');
const { F, n0, n1, pc1, price, evMULT, ALT, EVS, EV12, rating, buyBelow, sellAbove, medTp, ebSep, secEv, tpEv, sa, Q1, FY26, BS, mv, dcfTaxed } = X;
const r5 = v => Math.round(v / 5) * 5;
const rt = m => ratingFor((tpEv(m) / price - 1) * 100);
const perTurn = ebSep.base / F.shares; // ₹ a share for each 1x of EV/EBITDA
const perMargin = (F.sales[1] + F.sales[2]) / 2 * 0.001 * evMULT.base / F.shares; // 10bp of Sep-28E EBITDA margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the network has won the volume war; the margin is still to come. ${rating} on the rule, with the DCF as a warning`,
  blocks: [
    { callout: `**What you are buying:** India's largest third-party parcel and part-truckload network, now without its main loss-making rival, growing revenue ~20% a year, with ₹${n0(BS.companyCash)} cr of cash and deposits against ₹${n0(BS.leaseTotal)} cr of leases. Reported EBITDA margin ${n1(sa('FY26').marginPct)}% in FY26 and ${n1(X.sq('Q1FY27').marginPct)}% in Q1FY27; net profit still comes mostly from interest on cash.` },
    { callout: `**What you are paying:** ${n1(X.evSepNow)}x our Sep-28E EBITDA (leases in net debt), against a median of ${n1(EVS.med)}x since Apr-2025. The house rule (own median moved ${pc1(secEv)} with the logistics peers over the same window) gives ${evMULT.base}x and {{dcf.tp|inr}}. Our DCF (₹${n0(mv('dcf').value)}; ₹${n0(dcfTaxed)} with tax) says the price already assumes margins well above FY26's.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Fuel and wage increases are passed on in Q2-Q3FY27 and the express service margin returns to 16-18%', 'Medium-High', 'Service EBITDA margins by line (express 15.6% in Q1FY27)'],
      ['PTL service margin reaches the 15-15.5% guided for the FY27 exit', 'Medium', 'PTL yield per kg (~₹12) and service margin (11.2%)'],
      ['Integration cost ends and the ESOP charge falls after FY27', 'High', 'Reported vs adjusted EBITDA gap'],
      ['Supply-chain contracts stabilise and new initiatives lose less', 'Medium', 'SCS and new-initiative adjusted EBITDA (−₹8 cr and −₹32 cr in Q1FY27)'],
    ], source: 'Q1FY27 presentation and call; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Marketplaces insource more (Valmo, Ekart, Amazon) or push prices down', 'Medium', `Each 10bp of Sep-28E EBITDA margin ≈ ₹${n0(r5(perMargin))} a share at ${evMULT.base}x`],
      ['Fuel and wage inflation keep running ahead of price increases', 'Medium', 'Q1FY27 showed EBITDA can stall on +28% revenue'],
      ['Revenue per parcel keeps falling as small parcels grow', 'Medium-High', 'Volume growth does not reach revenue'],
      ['SoftBank (8.15%) and other pre-IPO funds keep selling', 'High', 'Price pressure around block deals'],
      ['The market pays the post-Q1 multiple, not the 18-month median', 'Medium', `At ${ALT.ev12}x (last 12 months) the value is ~₹${n0(tpEv(ALT.ev12))} (${rt(ALT.ev12)}); each 1x of EV/EBITDA ≈ ₹${n0(r5(perTurn))} a share`],
      ['Taxes arrive sooner (losses used up or expiring: ₹137 cr expire within a year)', 'Low-Medium', 'A 25% rate cuts EPS by a quarter; EV/EBITDA target unchanged'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating rests on the multiple and on the H2 margin recovery.** Our Sep-28E EBITDA (₹${n0(ebSep.base)} cr) is close to Emkay's (~₹1,573 cr); our ${evMULT.base}x is below PL's 35x and JM's 30x (both on post-rent EBITDA). On today's numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}. The street median is ₹${n0(medTp)}.`,
      `**What would change our mind:** if the H2FY27 EBITDA margin stays below ~7% (Q4FY26 7.5%) after fuel pass-through, the margin path in our model is too high and the DCF's warning is the better guide.`,
      `**Biggest swing factor:** the margin. Each 10bp of Sep-28E EBITDA margin is ~₹${n0(r5(perMargin))} a share; each 1x of EV/EBITDA ~₹${n0(r5(perTurn))}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Express parcels FY25 → FY26', v: `${n0(sa('FY25').expressShipmentsMn)} → ${n0(sa('FY26').expressShipmentsMn)} mn`, d: `Q1FY27 ${Q1.expressShipmentsMn} mn (+55%)` },
      { k: 'EBITDA margin FY23 → FY26', v: `${n1(sa('FY23').marginPct)}% → ${n1(sa('FY26').marginPct)}%`, d: `Q1FY27 ${n1(X.sq('Q1FY27').marginPct)}%` },
      { k: 'Cash and deposits (Mar-26)', v: `₹${n0(BS.companyCash)} cr`, d: `leases ₹${n0(BS.leaseTotal)} cr` },
      { k: 'EV ÷ our Sep-28E EBITDA', v: `${n1(X.evSepNow)}x`, d: `own median since Apr-2025: ${n1(EVS.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Express parcel', 'Small shipments, mostly e-commerce orders, picked up from sellers and delivered to consumers.'],
      ['PTL (part-truckload)', 'B2B freight that does not fill a whole truck; loads from many shippers share a truck through freight centres.'],
      ['Supply Chain Services (SCS)', 'Warehousing, fulfilment and in-plant logistics run for brands (3PL).'],
      ['3PL / insourcing', 'Third-party logistics: outsourcing delivery to a specialist. Insourcing: a marketplace using its own logistics arm (e.g. Ekart, Valmo).'],
      ['Gateway / sort centre', 'Large hubs where parcels are sorted, often by automated sorters, between first mile and last mile.'],
      ['Service EBITDA / adjusted EBITDA', 'Company measures: EBITDA of a service line before corporate overheads; and group EBITDA after overheads and actual rent paid, before ESOP cost and Ecom integration cost.'],
      ['Ind AS 116 / right-of-use asset', 'Accounting rule that puts leased facilities on the balance sheet; rent becomes depreciation plus interest, so reported EBITDA excludes it. We count lease liabilities as debt.'],
      ['ESOP charge', 'The non-cash cost of employee stock options, spread over their vesting period.'],
      ['Integration cost', 'One-time costs of absorbing Ecom Express (people, facilities, contracts being exited).'],
      ['EV/EBITDA', 'Enterprise value (market value plus lease liabilities, less cash and deposits) ÷ EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median multiple over the same window, on the valuation date.'],
      ['Turnaround rule', 'House rule: when earnings break up from losses, the own multiple window starts on 1 April after the first full year of recovery.'],
      ['DCF / cost of equity', 'Discounted cash flow valuation; the cost of equity is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+89%: the e-commerce boom and Spoton (PTL), acquired in 2021.',
  'pat@FY22': 'Loss of ₹1,011 cr: network built ahead of volume; IPO in May-2022 followed.',
  'ebitda@FY24': 'First positive EBITDA (₹127 cr, 1.6%).',
  'dep@FY25': 'Depreciation fell ₹230 cr on a change in useful lives (Q4FY26 presentation).',
  'pat@FY25': 'First full year of profit (₹162 cr).',
  'sales@FY26': `Includes Ecom Express from 18-Jul-2025.`,
  'ebitda@FY26': `After ₹${n0(FY26.integrationCost)} cr of Ecom integration costs and ₹${n0(FY26.esop)} cr of ESOP charge.`,
  'pat@FY26': `Includes ₹${n0(-FY26.exceptional)} cr of exceptional items (labour codes, impairment) and integration costs; ₹${n0(FY26.patExIntegrationMgmt)} cr on the company's adjusted basis.`,
  'capex@FY27E': 'From FY27E capex includes new right-of-use (lease) assets; history is cash capex only.',
  'pat@FY27E': 'No tax assumed: unrecognised deferred tax assets of ₹955 cr (carried-forward losses and unabsorbed depreciation).',
};

module.exports = { risks, glossary, statementNotes };
