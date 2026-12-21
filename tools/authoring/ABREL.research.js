// ABREL report, part B: merges ABREL.part2-6.js (built on ABREL.ctx.js) and adds the cover, summary, glossary and statement notes.
// Written as of 30-Sep-2026 (Q1FY27 basis). Method note: top of ABREL.ctx.js (large-developer form, with a structural break at 1-Apr-2025).
const X = require('./ABREL.ctx');
const P2 = require('./ABREL.part2'), P3 = require('./ABREL.part3'), P4 = require('./ABREL.part4'), P5 = require('./ABREL.part5'), P6 = require('./ABREL.part6');
const { C, D, N, F, V, SC, n0, n1, n2, chg, price, SH, mcap, rating, buyBelow, sellAbove, ruleText, HPB, PBW, MULT, SENS_PB, SENS_NAV, bvSep28, pbImplied, pbForBuy, nowFwd, medTp, nBuy, ST, OB, rnd5, byFy } = X;
const q1 = C.q1fy27, K = C.kpis, G = C.guidance, NB = N.now.by, navPs = N.now.navPs, f26 = C.fy26, PS = C.paperSale, SU = C.surplus;
const counted = (NB.launched.v + NB.rental.v + NB.debt.v) / SH, future = (NB.worli.v + NB.other.v + NB.office.v) / SH;
const sOld = SENS_PB[1], sL12 = SENS_PB.find(s => s.name.startsWith('Last twelve')), sNoF = SENS_PB.find(s => s.name.startsWith('No sector')), find = k => SENS_NAV.find(s => s.name.includes(k)), sNoTower = find('Without the planned'), sOnly = find('Only what'), sLand = find('Nomura'), sPx = find('10% lower'), sR = find('10.7%');
const gainAfterTax = OB.paperGain[0] * (1 - OB.gainTaxRate / 100) + OB.paperProfitQ1[0], fy26pb = byFy.find(r => r[0] === 'FY26')[1];

const cover = {
  headline: 'The factories are sold and the debt is gone. What is left is Worli land, a home builder that has stopped growing, and a share price down 30% in a year',
  lead: `Aditya Birla Real Estate, the old Century Textiles, sold its paper business to ITC on 1 August 2026 for ₹${n0(PS.price)} cr. It is now only a property company: about ₹${n0(K.bookings[5])} cr of homes sold a year under the Birla Estates name, two leased office buildings, and mill land at Worli in central Mumbai that it has owned for a century. Net debt of ₹${n0(q1.netDebt)} cr in June is now about nil. Since the sale was signed in March 2025 the market has paid a median ${n2(HPB.med)} times forward book; realty peers trade ${n1(-PBW.f)}% below their own medians of the same period. Together these give ${n2(MULT.base)} times September 2028 book, or **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The rating is not firm, and we say why: our own count of the assets gives ₹${n0(navPs)}, and the usual five-year window gives ₹${n0(sOld.t)}, both a ${sOld.rating}. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A clean property company at last', p: `Cement was demerged to UltraTech, textiles closed, paper is sold. About ₹${n0(PS.received)} cr had come in by mid-August, and management calls net debt "virtually zero". Projects already launched should release ₹${n0(SU.surplus[1])} cr more (management's figure, before overheads and tax).` },
    { h: 'Worli is most of the value', p: `₹${n0(8924)} cr of homes are launched there and ₹${n0(NB.worli.gdv)} cr are still to come, on land held at old cost, plus a planned 1.3 million sq ft office tower. Worli land not yet launched and the tower are ₹${n0((NB.worli.v + NB.office.v) / SH)} of our ₹${n0(navPs)} NAV. Neither earns anything before FY28.` },
    { h: 'Growth has stopped for now', p: `Bookings were ₹${n0(K.bookings[4])} cr in FY25 and ₹${n0(K.bookings[5])} cr in FY26. Q1FY27 brought ₹${n0(q1.bookings)} cr, down ${-q1.yoy.bookings}%, with nothing launched. Few new projects were signed in FY26. ₹${n0(G.fy27Launches)} cr of launches are planned for the rest of FY27, mostly in the second half.` },
    { h: `A ${rating} by rule, a ${sOld.rating} on the assets`, p: `The stock's forward P/B has fallen from a median ${n1(fy26pb)} times in FY26 to ${n1(nowFwd)} times, the lowest since the sale was signed. The rule says it should recover to ${n2(MULT.base)}. Our NAV, with no premium, is only ${n0((navPs / price - 1) * 100)}% above the price. All ${ST.length} brokers say buy (median ₹${n0(medTp)}).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['Book value/share (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'RED' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'AMBER' }, { k: 'Governance', v: 'GREEN' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the reported gain and tax on the paper sale, net debt after it, and bookings in a quarter with few launches.',
    'Birla Niyaara tower C: RERA registration and launch, which management hoped for early in Q3FY27 at about ₹1,00,000-1,20,000 a sq ft.',
    `New land and partnership deals: management guides ₹${n0(G.bdFy27[0])}-${n0(G.bdFy27[1])} cr of new project value in FY27. This is what brokers are watching most.`,
    `The other FY27 launches (about ₹${n0(G.fy27Launches)} cr in all), bunched in Q3 and Q4.`,
    'Approvals and a start on the Worli office tower, hoped for before March 2027; any private-equity partner would put a price on it.',
    'Handover of Niyaara phase 1 (management: ready in Q3FY28): the first large profit to reach the accounts.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: good land and a clean balance sheet, at a price that is cheap on the market\'s recent habits and fair on the assets',
  blocks: [
    { callout: `**What you are buying:** ₹${n0(counted)} a share that can be counted today (launched projects ₹${n0(NB.launched.v / SH)}, two leased offices ₹${n0(NB.rental.v / SH)}, less debt), plus ₹${n0(future)} of future: Worli land not yet launched ₹${n0(NB.worli.v / SH)}, other projects ₹${n0(NB.other.v / SH)}, and an office tower not yet approved ₹${n0(NB.office.v / SH)}.` },
    { callout: `**What you are paying:** ₹${n0(price)}: ${n2(pbImplied)} times September 2028 book, against ${n2(MULT.base)} times from the stock's own 18-month history and its peers, and ${n0((1 - price / navPs) * 100)}% below our NAV of ₹${n0(navPs)}.` },
    { exhibit: { type: 'table', title: 'What would prove us wrong (the stock is worth less than our target)', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The multiple does not recover', 'Medium to high', `Our window began near the top of a sector boom. Last twelve months only: ₹${n0(sL12.t)}. Five-year window: ₹${n0(sOld.t)} (${sOld.rating}). The stock has de-rated for 18 months without a pause`],
      ['The office tower is delayed or costs more', 'Medium', `It has no approval, no cost estimate from the company and no tenant. Without it our NAV is ₹${n0(sNoTower.t)} (${sNoTower.rating})`],
      ['Few new projects are signed again', 'Medium', 'FY26 saw few additions. Bookings then depend on Worli alone after FY28, and overheads of about ₹600 cr a year keep running'],
      ['Mumbai luxury demand weakens', 'Medium', `Four Niyaara bookings were cancelled in Q1FY27. Prices 10% lower on unsold stock and pipeline take our NAV to ₹${n0(sPx.t)} (${sPx.rating})`],
      ['The cash is spent on expensive land', 'Low to medium', 'About ₹3,400 cr arrives at once. Management says it turns deals down on price; the risk is that pressure to grow changes that'],
      ['Our estimate of the paper gain is wrong', 'Low', `We assume ₹${n0(OB.paperGain[0])} cr before tax (₹${n0(X.gainPs)} a share after). The company had not published it. A lower gain lowers book but not asset value`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make it better', head: ['Trigger', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['Tower C launches well above ₹1,00,000 a sq ft', 'Medium', 'It would mark up the value of all the remaining Worli land. Worli margin of 40% after overheads adds about ₹40 a share to NAV'],
      ['₹10,000-15,000 cr of new projects signed in FY27', 'Medium', 'Our NAV gives nothing for projects not yet signed. Emkay and Nomura pay a 20-23% premium to NAV for this'],
      ['Other land is monetised', 'Low to medium', `Talegaon, Kalyan and other parcels are not in our NAV. At Nomura's ₹183 a share NAV is ₹${n0(sLand.t)} (${sLand.rating})`],
      ['Sector multiples recover', 'Medium', `With no sector adjustment the value is ₹${n0(sNoF.t)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is not robust.** It needs ${n2(pbForBuy)} times September 2028 book to stay a BUY; the rule gives ${n2(MULT.base)}, the last twelve months ${n2(sL12.m)} and the five-year window ${n2(sOld.m)}. Our NAV at no premium is a ${SENS_NAV[0].rating}. A cautious reader should treat fair value as a range of ₹${n0(navPs)} to ₹${n0(V.tp)}, in which the low end is still above the price.`,
      `**What would change the rating:** on our target, the stock becomes a HOLD above ₹${n0(buyBelow)} and a SELL above ₹${n0(sellAbove)}.`,
      `**The floor.** What can be counted today is ₹${n0(counted)} a share (${sOnly ? 'our NAV row with no pipeline and no tower: ₹' + n0(sOnly.t) : ''}). The rest depends on launches and approvals over the next three years. This is not a stock with asset cover at today's price; it is a stock where the future is priced at less than we think it is worth.`,
      '**Reported earnings will not help.** FY27 will show a large profit that is mostly the paper gain; the first real property profit comes in FY28. Watch bookings, new projects signed and net debt.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net debt', v: 'about nil', d: `₹${n0(q1.netDebt)} cr in June, before ₹${n0(PS.price)} cr from ITC` }, { k: 'Bookings, FY26', v: `₹${n0(K.bookings[5])} cr`, d: `FY25 ₹${n0(K.bookings[4])} cr; Q1FY27 ₹${n0(q1.bookings)} cr` }, { k: 'Forward P/B', v: `${n2(nowFwd)}x`, d: `median since Apr-2025 ${n2(HPB.med)}x; our multiple ${n2(MULT.base)}x` }, { k: 'Our NAV', v: `₹${n0(navPs)}`, d: `₹${n0(counted)} countable today` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Bookings (pre-sales)', 'The value of homes buyers agreed to buy in a period. Not revenue: the buyer pays in stages.'], ['Collections', 'Cash received from buyers in a period.'], ['Completed-contract method', 'Revenue and cost are booked only when the project is finished and handed over, often three to four years after the sale.'],
  ['GDV', 'Gross development value: the total sales value of a project at planned prices.'], ['Surplus cash flow potential', 'Management\'s estimate of the cash launched projects will release: money still to collect plus unsold stock, less cost to finish. Before overheads and tax.'], ['RERA account', 'A bank account required by the real-estate regulator in which buyers\' money for a project must be kept until spent on that project.'],
  ['NAV', 'Net asset value: the present value of what the projects, land and rental assets should bring in, after costs, tax and debt.'], ['P/B', 'Share price divided by book value per share. "Forward" P/B uses the book value expected at the end of the next full fiscal year.'], ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value per share.'],
  ['Cap rate', 'Capitalisation rate: a year\'s rental profit divided by the value of the building. A lower rate means a higher value.'], ['Discontinued operations', 'A business sold or being sold. Its profit is shown on one line below the profit of the continuing business.'], ['Joint development / profit share', 'The landowner supplies land and the developer builds and sells; they share revenue or profit.'],
  ['Redevelopment', 'Rebuilding an old housing society: existing residents get new flats free and the developer sells the extra flats.'], ['msf', 'Million square feet.'], ['Discount rate', 'The yearly return used to turn future cash into today\'s value.'], ['EBITDA', 'Profit before interest, tax and depreciation.'], ['Structural break', 'A date after which the company is a different business, so older valuation history is not comparable.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.worliCh, P3.growth, P4.rental, P4.moat, p.financials, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY24': 'Continuing operations only from here (restated); FY23 and earlier include paper and textiles.', 'sales@FY26': `Few completions. Homes sold in the year: ₹${n0(K.bookings[5])} cr.`, 'pat@FY26': `After ₹${n0(f26.patDisc)} cr of profit from paper and textiles; continuing operations lost ₹${n0(-f26.patCont)} cr.`, 'pat@FY19': 'Mostly a one-off item that Screener shows in other income, in the year the cement business left the company; not checked at source.',
    'sales@Q1FY27': `Bookings ₹${n0(q1.bookings)} cr; nothing launched.`, 'pat@Q1FY27': `After ₹${n0(q1.patDisc)} cr of paper profit.`,
    'otherIncome@FY27E': `Includes our estimate of the gain on the paper sale, ₹${n0(OB.paperGain[0])} cr before tax.`, 'pat@FY27E': `About ₹${n0(gainAfterTax)} cr is the paper gain and Q1 paper profit; a loss of about ₹${n0(gainAfterTax - F.pat[0])} cr without them.`, 'sales@FY28E': 'Niyaara phase 1 begins to be handed over (35% booked).', 'sales@FY29E': 'Rest of Niyaara phase 1.',
  } };
