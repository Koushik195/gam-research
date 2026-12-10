// IKS report, part 2: the business (what IKS sells, to whom, how it is paid, how it delivers) and the history (captive to listed
// company; Aquity; TruBridge). Shared inputs in IKS.ctx.js. As of 30-Sep-2026.
const X = require('./IKS.ctx');
const { C, Q1, Y26, TB, A, F, b, n0, n1, restTop10 } = X;
const Q1o = Q1.q1Fy26;

const business = {
  id: 'business', nav: 'The business', kicker: 'Business model', title: 'IKS does the paperwork of American medicine from India, on its own software, and is paid more and more for results',
  blocks: [
    { p: `**What it does.** A US doctor spends a large part of the day on work that is not treating patients: writing up the visit, coding it so an insurer will pay, chasing the claim, getting prior approval for tests, following up unpaid bills. IKS takes that work over. Its ~${n0(Math.round(C.profile.employees.jun26 / 100) * 100)} people, mostly in India (incl. ${n0(C.profile.employees.clinicalJun26)} clinically trained staff such as nurses and pharmacists), do it remotely inside the client's own systems (Epic, athenahealth, eClinicalWorks and others), using IKS's own platform of workflow software, automation and AI: virtual and AI scribes (IKS Scribble), coding (increasingly autonomous), billing, denial management and collections (revenue-cycle management, RCM), patient access and prior authorisation, care management and value-based-care support. Management calls it a "care enablement platform"; in plain terms it is tech-enabled outsourcing for US healthcare providers.` },
    { p: `**Who pays.** Large US provider organisations: multi-specialty physician groups ("physician enterprises"), health systems and academic medical centres. It had 600+ clients at Jun-26 (650+ a year earlier), ~450 of them enterprise accounts, and 85%+ of revenue comes from clients that were already clients the year before. All revenue is from the US; IKS reports one segment. The ten largest clients paid ₹${n0(Q1.top10Cr)} cr in Q1FY27 (${n1(Q1.top10Pct)}% of revenue) and the five largest ₹${n0(Q1.top5Cr)} cr (${n1(Q1.top5Pct)}%); a year earlier those shares were ${n1(Q1.top10Q1Fy26Pct)}% and ${n1(Q1.top5Q1Fy26Pct)}%. No single client crossed 10% of consolidated revenue in FY26.` },
    { p: `**How it earns.** Contracts are multi-year and mix per-person fees, per-transaction fees and, in revenue-cycle work, fees linked to what the client collects; IKS pushes "outcome-based" deals where it shares the gain it delivers (Q1 example: medical coding for Axia Women's Health, which IKS says delivered US$12 m a year of cash impact). That matters for the AI question: if IKS is paid on outcomes, automation raises its margin; if it is paid per person or per chart, automation cuts its revenue. It also explains the ₹${n0(Q1.upfrontCustomerPaymentCr)} cr upfront payment IKS made to one client in Q1FY27 as a guarantee of the economic value its contract will deliver: outcome deals can require IKS to put money at risk.` },
    { pair: [
      { type: 'column', title: `Top clients drive the growth: top 5 = ${n1(Q1.top5Pct)}% of revenue`, unit: '% of quarterly revenue', x: X.SG.quarterly.q, series: [{ name: 'Top 5 clients', values: X.SG.quarterly.top5Pct, fmt: 'pct' }, { name: 'Top 10 clients', values: X.SG.quarterly.top10Pct, fmt: 'pct' }], labels: 'all', source: 'IKS Q1FY27 presentation' },
      { type: 'column', title: 'Revenue outside the top 10 fell ~1% YoY in Q1FY27', unit: 'Quarterly revenue (₹ crore)', x: ['Top 10, Q1FY26', 'Top 10, Q1FY27', 'Others, Q1FY26', 'Others, Q1FY27'], series: [{ name: 'Revenue', values: [Q1.top10Q1Fy26Cr, Q1.top10Cr, restTop10[1], restTop10[0]], fmt: 'num' }], labels: 'all', source: 'IKS Q1FY27 presentation; GAM calculation (revenue less top-10 revenue)' },
    ] },
    { exhibit: { type: 'table', title: 'The IKS model in numbers', head: ['Item', 'Figure', 'What it tells you'], wide: [1, 2], rows: [
      ['Revenue FY26', `₹${n0(Y26.revenueCr)} cr (~US$${Y26.usdRevenueM} m), +${n1(Y26.revenueGrowthPct)}% (US$ +${Y26.usdGrowthPct}%)`, 'Mid-teens dollar growth without acquisitions'],
      ['Q1FY27 revenue', `US$${Q1.usdRevenueM} m, +${n1(Q1.usdYoYPct)}% YoY in US$, +${n1(Q1.inrYoYPct)}% in ₹`, 'Growth slowing from FY26\'s 15% to ~12%'],
      ['EBITDA margin', `FY26 ${n1(A.ebitdaMargin[b])}% (Screener basis); Q1FY27 ${n1(Q1.ebitdaPct)}% reported, ${n1(Q1.adjEbitdaPct)}% before deal costs and FX`, 'Well above Indian healthcare/BPM peers (Firstsource ~17%, Sagility ~25%, eClerx ~26%)'],
      ['Annualised adjusted EBITDA per employee', `₹${X.n1(Q1.ebitdaPerEmployeeMn * 10)} lakh (₹${X.n1(Q1.ebitdaPerEmployeeQ1Fy26Mn * 10)} lakh a year earlier)`, 'Profit is growing much faster than headcount'],
      ['People', `${n0(C.profile.employees.jun26)} (Jun-26), ${n0(C.profile.employees.mar26)} (Mar-26); ${n0(C.profile.employees.clinicalJun26)} clinical, ${C.profile.employees.techJun26} technology, ${C.profile.employees.salesJun26} sales and marketing`, 'A delivery business with a thin sales team: growth comes from existing clients'],
      ['Clients', '600+ (650+ a year earlier); ~450 enterprise; 85%+ repeat revenue', 'Fewer, bigger clients'],
      ['Market (Zinnov, quoted by IKS)', 'US$260 bn addressable; US$34 bn outsourced today, growing ~12% a year (CY23-28E)', 'Plenty of room; outsourcing is still a small share of the work'],
    ], source: 'IKS Q1FY27 presentation, AR FY26, GAM' } },
    { callout: `**Our view:** this is a high-quality service business — sticky, clinically skilled, and much more profitable than Indian peers because it sells outcomes and software-assisted work rather than seats. The weak spot is breadth: revenue from everyone outside the top ten fell from ₹${n0(restTop10[1])} cr to ₹${n0(restTop10[0])} cr in a year while the top five grew ${n0((Q1.top5Cr / Q1.top5Q1Fy26Cr - 1) * 100)}%. A business this dependent on a handful of US health systems deserves a discount for concentration, not a premium.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'Twenty years: a Jhunjhunwala-backed start-up, two US acquisitions and a listing in between',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Why it matters'], wide: [1, 2], rows: [
      ['2006', 'Founded in Mumbai by Sachin Gupta with backing from Rakesh Jhunjhunwala\'s family (Rare Enterprises)', 'Promoter family still owns ~49%; Rare\'s head of research sits on the board'],
      ['2006-2022', 'Builds the business with large US physician groups (scribing, coding, RCM)', 'Built the clinical-workforce model and the deep relationships behind today\'s top clients'],
      ['FY22', '10-for-1 split (effective 20-Dec-2021) and a bonus issue of 8.56 cr shares', 'Today\'s ~17.2 cr ₹1 shares'],
      ['FY23', 'Buyback of 38.7 lakh shares', 'Cash returned before the IPO'],
      ['Oct-2023', 'Buys Aquity Holdings (US clinical documentation and coding) with debt', 'Revenue +76% in FY24; margin from ~38% to ~29%, back to ~34% by FY26; debt repaid by FY26'],
      ['19-Dec-2024', `IPO: ₹${n0(C.ipo.sizeCr)} cr offer for sale at ₹${n0(C.ipo.issuePrice)} (no new shares), ${C.ipo.subscriptionX}x subscribed; lists at ₹${n0(C.ipo.listingOpenNse)} on NSE`, 'Gave early investors and Aquity managers an exit; the company raised nothing'],
      ['Jun-2025', '~₹500 cr block (1.75%) as the pre-IPO lock-in ends; 48% of WWMG MSO bought (US$17 m)', 'First large supply of stock; a step into owning part of a client\'s operations'],
      ['31-Jul-2025', 'Sachin Gupta steps off the board as Whole-time Director, stays Global CEO (employed by the US subsidiary); Nithya Balasubramanian becomes Whole-time Director and CFO', 'The CEO\'s pay is set and paid in the US subsidiary'],
      ['23-Apr-2026', `Agrees to buy TruBridge (Nasdaq: TBRG) for US$${TB.pricePerShare} a share, EV ~US$${TB.evUsdM} m`, 'Enters rural and community hospitals; revenue nearly doubles; ~3x leverage'],
      ['May-2026', 'Buys ARAI (knowledge graphs) and hires the ThinkDTM team', 'Small AI capability tuck-ins'],
      ['10-Jul-2026', 'TruBridge deal closes; delisted from Nasdaq', 'Consolidated from Q2FY27'],
      ['Aug-2026', 'Sells part of its Abridge stake for US$10.0 m (5-Aug agreement); Q1 call resets TruBridge to ~US$300 m revenue', 'Cash from the AI bet; first sign TruBridge is smaller than it looked'],
    ], source: 'AR FY26, RHP and IPO data (chittorgarh.com, Business Standard), deal call (24-Apr-2026), Q1FY27 call, investywise.com' } },
    { callout: `**The pattern:** IKS grows organically in the mid-teens and has now made two large acquisitions three years apart, each financed with debt and then paid down from free cash. Aquity worked: bought at a ~24% margin, lifted to IKS-like margins in about five quarters. TruBridge is the same play in a new market (hospitals, not physician groups) and at a larger scale. Our forecasts give management partial credit for repeating it.` },
  ],
};

module.exports = { business, history };
