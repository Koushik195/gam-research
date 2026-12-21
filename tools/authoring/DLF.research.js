// DLF report, part B: merges DLF.part2-6.js (built on DLF.ctx.js) and adds the cover, summary, glossary and statement notes.
// Written as of 30-Sep-2026 (Q1FY27 basis). Method note for large developers: top of DLF.ctx.js.
const X = require('./DLF.ctx');
const P2 = require('./DLF.part2'), P3 = require('./DLF.part3'), P4 = require('./DLF.part4'), P5 = require('./DLF.part5'), P6 = require('./DLF.part6');
const { C, D, N, F, V, SC, n0, n1, n2, chg, price, SH, mcap, rating, buyBelow, sellAbove, ruleText, HPB, HPB_RR, PB5, MULT, SENS_PB, SENS_NAV, bvSep28, pbImplied, pbForHold, medTp, nBuy, ST, impliedLandPs, ICICI_LAND } = X;
const q1 = C.q1fy27, K = C.kpis, G = C.guidance, NB = N.now.by, navPs = N.now.navPs, f26 = C.fy26, counted = (NB.sold.v + NB.unsold.v + NB.own.v + NB.dccdl.v) / SH;
const sRR = SENS_PB[1], sL12 = SENS_PB[2], find = k => SENS_NAV.find(s => s.name.includes(k)), sIcici = find('ICICI'), sFast = find('twice'), sNil = find('nil'), sPx = find('10% lower'), sCap = find('cap rate');

const cover = {
  headline: 'A fine company with the cash to prove it; the price already pays for land that will not be built on for decades',
  lead: `DLF sells luxury homes in Gurugram and owns two-thirds of DCCDL, a large office and mall landlord. In the four years to March 2026 it sold about ₹${n0(Math.round(K.salesBookings.slice(1).reduce((s, v) => s + v, 0) / 1000) * 1000)} cr of homes, repaid all its debt and built ₹${n0(q1.netCash)} cr of net cash. The share price reflects this and more. The market has paid a median ${n2(HPB.med)} times forward book for DLF since April 2021; realty peers now trade ${n1(-PB5.f)}% below their own five-year norms. Together these give ${n2(MULT.base)} times September 2028 book, or **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Our own count of the assets gives ₹${n1(navPs)}. The rating is sensitive to one choice of window, which we flag: bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The good news is in the accounts already', p: `Net cash went from −₹${n0(-K.netCash[0])} cr to +₹${n0(q1.netCash)} cr in four years. Projects already launched should release ₹${n0(C.surplus.total[1])} cr (management's figure), and ₹${n0(C.surplus.marginTotal[1])} cr of margin has yet to reach reported profit. We count all of it.` },
    { h: 'Growth has stopped, by choice', p: `Bookings were ₹${n0(K.salesBookings[3])} cr in FY25, ₹${n0(K.salesBookings[4])} cr in FY26, and guidance is about ₹${n0(G.fy27SalesBookings)} cr for FY27. Q1FY27 brought ₹${n0(q1.salesBookings)} cr. Management targets margin, not volume. FY27E profit falls ${n0((1 - F.pat[0] / f26.pat) * 100)}% on our numbers before the big completions of FY28.` },
    { h: 'The land is worth less than its size suggests', p: `${C.land.total[3]} million sq ft has no launch date. At today's pace it takes ${NB.land.yrs} years to build. We value it at ₹${n0(NB.land.v / SH)} a share; the price implies ₹${n0(impliedLandPs)}; one broker uses ₹${ICICI_LAND}. This gap is the whole disagreement.` },
    { h: 'A SELL by rule, a HOLD on a kinder window', p: `Using only the years since April 2023, when the stock re-rated, the same method gives ₹${n0(sRR.t)} (${sRR.rating}). ${nBuy} of ${ST.length} brokers say buy, with a median target of ₹${n1(medTp)}. Nothing in our work gives a BUY unless the land is worth several times our figure.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['Book value/share (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'RED' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'RED' }, { k: 'Governance', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): bookings from the Aureva senior-living launch and any DLF City launch; net cash.',
    `FY27 bookings guidance of about ₹${n0(G.fy27SalesBookings)} cr after ₹${n0(q1.salesBookings)} cr in Q1: one large DLF City launch (₹8,000-9,000 cr) is planned for the second half.`,
    'The next Privana phase, expected early in calendar 2027, and Westpark Mumbai phase 2.',
    'Completion of The Arbour (our FY28E): the first of the large projects to reach reported revenue.',
    'Any land sale, joint venture or faster launch plan that puts a market price on land outside the pipeline. This would move our NAV most.',
    'DCCDL: leasing of the Chennai towers due in early 2028; any listing or stake sale that sets a price for the rental business.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a strong company at a price that needs the land to be worth far more than we can show',
  blocks: [
    { callout: `**What you are buying:** ₹${n0(counted)} a share of things that can be counted (cash and launched projects ₹${n0((NB.sold.v + NB.unsold.v) / SH)}, rental assets ₹${n0((NB.own.v + NB.dccdl.v) / SH)}), plus a launch plan we value at ₹${n0(NB.pipe.v / SH)} and ${C.land.total[3]} million sq ft of land we value at ₹${n0(NB.land.v / SH)}.` },
    { callout: `**What you are paying:** ₹${n0(price)}: ${n2(pbImplied)} times September 2028 book, against ${n2(MULT.base)} times from the stock's own history and its peers, and ${n0((price / navPs - 1) * 100)}% above our NAV of ₹${n1(navPs)}.` },
    { exhibit: { type: 'table', title: 'What would prove us wrong (the stock is worth more)', head: ['Trigger', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['The market keeps paying the post-2023 multiple', 'Medium to high', `Window from April 2023: ₹${n0(sRR.t)} (${sRR.rating}). Last twelve months only: ₹${n0(sL12.t)} (${sL12.rating}). The stock has held this range for three years`],
      ['Land turned into cash faster', 'Low to medium', `Building twice as fast gives a NAV of ₹${n0(sFast.t)}; land at ICICI Direct's value gives ₹${n0(sIcici.t)} (${sIcici.rating}). Needs a new city on Gurugram's scale, land sales or partners`],
      ['Peers re-rate', 'Medium', `With no sector adjustment the multiple is ${n2(HPB.med)}x and the value ₹${n0(SENS_PB[6].t)} (${SENS_PB[6].rating})`],
      ['DCCDL is listed or part-sold at a high price', 'Low', `A 7.5% cap rate adds only ₹${n0(sCap.t - X.rnd5(navPs))} a share to NAV; it would need a much lower yield to matter`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['Gurugram luxury demand weakens', 'Medium', `Prices 10% lower on unsold stock, pipeline and land take our NAV to ₹${n0(sPx.t)}. Nuvama already describes falling volumes in Gurugram`],
      ['The Dahlias sells slowly', 'Medium', 'About 35% is unsold and management expects at least three more years. It is most of the ₹16,650 cr of surplus in unsold stock'],
      ['The multiple returns to FY22-FY23 levels', 'Low to medium', `Bear case: ${n2(MULT.bear)}x, ₹${n0(SC.bear.tp)} (${chg(SC.bear.upside)})`],
      ['Launches slip on approvals', 'Medium', 'Aureva slipped out of Q1FY27; the Goa project is held by litigation. Bookings fall short of guidance but value is deferred, not lost'],
      ['Old legal cases go against the company', 'Low', '₹630 cr is already deposited against the competition penalty; a loss would mean writing that off (₹2.5 a share)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is not robust to the window.** On the years since April 2023 it is a HOLD at ₹${n0(sRR.t)}. The stock needs ${n2(pbForHold)} times September 2028 book to be a HOLD on our rule; our derived multiple is ${n2(MULT.base)}.`,
      `**What would change the rating:** on our target, the stock becomes a HOLD below ₹${n0(sellAbove)} and a BUY below ₹${n0(buyBelow)}.`,
      '**This is a view on price, not on the company.** DLF has no debt, high margins and a rental business that grows every year. An investor who owns it for the long term is not holding a weak business. Our point is narrower: at this price the return over the next year depends on the market paying more for distant land than its own history supports.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Net cash', v: `₹${n0(q1.netCash)} cr`, d: `₹${n0(q1.netCash / SH)} a share` }, { k: 'Bookings, FY26', v: `₹${n0(K.salesBookings[4])} cr`, d: `FY25 ₹${n0(K.salesBookings[3])} cr; FY27 guidance ~₹${n0(G.fy27SalesBookings)} cr` }, { k: 'Forward P/B', v: `${n2(X.nowFwd)}x`, d: `median since Apr-2021 ${n2(HPB.med)}x; our multiple ${n2(MULT.base)}x` }, { k: 'Our NAV', v: `₹${n1(navPs)}`, d: `land outside the plan ₹${n0(NB.land.v / SH)} of it` }, { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Sales bookings (pre-sales)', 'The value of homes buyers agreed to buy in a period. Not revenue: the buyer pays in stages.'], ['Collections', 'Cash received from buyers in a period.'], ['Completion accounting', 'Revenue and cost are booked only when the project is completed and handed over, often three to four years after the sale.'],
  ['Embedded margin', 'Management\'s estimate of the gross profit inside the homes sold in a period, to be booked when they are completed.'], ['Surplus cash potential', 'Management\'s estimate of the cash launched projects will release: cash held, plus money still to collect, less cost to finish, plus the same for unsold stock. Before overheads and tax.'], ['RERA account', 'A bank account required by the real-estate regulator in which buyers\' money for a project must be kept until spent on that project.'],
  ['NAV', 'Net asset value: the present value of what the projects, land and rental assets should bring in, after costs, tax and debt.'], ['P/B', 'Share price divided by book value per share. "Forward" P/B uses the book value expected at the end of the next full fiscal year.'], ['Sep-28E book', 'Half of our March 2028 and half of our March 2029 book value per share.'],
  ['Cap rate', 'Capitalisation rate: a year\'s rental profit divided by the value of the building. A lower rate means a higher value.'], ['GAV', 'Gross asset value: a valuer\'s estimate of what the buildings would sell for, before debt.'], ['DCCDL', 'DLF Cyber City Developers Ltd, the rental joint venture: DLF 66.67%, GIC 33.33%.'],
  ['Joint venture / share of profit', 'A company DLF co-owns but does not consolidate. Only DLF\'s share of its after-tax profit appears in DLF\'s accounts, on one line.'], ['msf', 'Million square feet.'], ['TOD / TDR', 'Planning rules that allow more floor area near transit lines, or let building rights be moved between plots.'],
  ['Discount rate', 'The yearly return used to turn future cash into today\'s value.'], ['EBITDA', 'Profit before interest, tax and depreciation.'], ['CCI / SEBI', 'India\'s competition regulator and its securities-market regulator.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.rental, P4.land, P4.moat, p.financials, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY26': `Completions only. Homes sold in the year: ₹${n0(K.salesBookings[4])} cr.`, 'pat@FY25': 'Includes a tax credit of ₹434 cr.', 'pat@FY26': `Includes ₹${n0(f26.jvShare)} cr of DCCDL and other JV profit; about ₹3,600 cr on a normal tax and one-off basis.`,
    'sales@Q1FY27': `Few completions. Bookings ₹${n0(q1.salesBookings)} cr; nothing launched.`, 'pat@Q1FY27': `JV share ₹${n0(q1.jvShare)} cr of this.`,
    'sales@FY27E': 'No large project completes; revenue falls though sales continue.', 'sales@FY28E': 'The Arbour completes.', 'sales@FY29E': 'Privana South and West complete.', 'pat@FY27E': 'A timing trough, not a fall in the business.',
  } };
