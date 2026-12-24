// VAML report, part 2: what the company does, history and the demerger, industry, tailwind test.
const X = require('./VAML.ctx');
const { C, D, SA, SQ, QL, F, n0, n1, price, shares, Q1, FY26, BLD, usdT } = X;
const yrs = SA.map(a => a.fy);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'One product, two smelters, one refinery: VAML turns bauxite and coal into aluminium',
  blocks: [
    { p: 'VAML is a single-product company. It mines or buys bauxite, refines it into alumina at Lanjigarh (Odisha; 5 Mtpa after the expansion, 2.9 Mt produced in FY26), and smelts alumina into aluminium with its own coal-fired power at two sites: Jharsuguda (Odisha; 1.86 Mt in FY26, the largest smelter complex in India) and BALCO (Korba, Chhattisgarh; 0.6 Mt plus a new 435 ktpa potline). About 60% of the metal leaves as value-added products (billets, wire rods, primary foundry alloys, rolled products: 389 kt in Q1FY27), the rest as ingots. It sells at the LME price plus a regional premium in India and abroad (customers in 60+ countries).' },
    { exhibit: { type: 'table', title: 'The assets', head: ['Asset', 'What it is', 'FY26 output', 'Q1FY27'], wide: [1], rows: [
      ['Jharsuguda smelter (100%)', 'Aluminium smelter with captive power', '1,857 kt', '464 kt'],
      ['BALCO, Korba (51%; Government of India 49%)', 'Smelter with captive power; new 525 kA potline (435 ktpa)', '599 kt', '168 kt (24 kt from the new line)'],
      ['Lanjigarh refinery (100%)', 'Alumina refinery, 2 to 5 Mtpa', '2,916 kt alumina', '826 kt'],
      ['Mines', 'Jamkhani coal (operating); Kuraloi and Ghogharpalli coal, Sijimali bauxite (starting FY27)', 'Captive alumina ~70-72%', 'Domestic bauxite 46% of feed'],
    ], source: 'Vedanta Q4FY26 presentation (29-Apr-2026); VAML Q1FY27 presentation and call (30-Jul-2026)' } },
    { p: `How it makes money: EBITDA per tonne = realised price (LME + premium ± hedges) − hot-metal cost (alumina ~US$780/t of metal, power ~US$465, carbon and other ~US$450) − conversion. In Q1FY27 that was US$3,635 − 1,698 − 133 = US$1,804/t. Every US$100/t of LME is ~₹2,000 cr of EBITDA a year and every rupee on the dollar ~₹700 cr (company sensitivities). Revenue in FY26 was ₹${n0(FY26.revenue)} cr and EBITDA ₹${n0(FY26.ebitda)} cr; at ₹${n1(price)} the market value is ₹${n0(price * shares)} cr.` },
    { callout: '**So what:** there is nothing to analyse except metal volume, LME, premiums and cost per tonne. Two things are company-specific and worth paying for: VAML\'s scale (nearly twice Hindalco\'s smelting volume) and its coming raw-material integration. Everything else is the aluminium price.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Born on 1-May-2026: a carve-out with Vedanta\'s debt and a BALCO stake bought for convertible debentures',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['Date', 'Event'], wide: [1], rows: C.history, source: 'Vedanta AR FY26 (19-Jun-2026); statutory listing advertisement (9-Jun-2026); Q1FY27 results notes (30-Jul-2026)' } },
    { p: `The demerger split Vedanta Ltd into five listed companies (Vedanta Ltd with zinc and copper, Vedanta Aluminium Metal, Vedanta Power, Vedanta Oil & Gas and Vedanta Iron & Steel). Each Vedanta shareholder received one VAML share per Vedanta share on the 1-May-2026 record date: ${n0(C.demerger.shares * 1e7)} shares, of which 2,98,632 are held in abeyance. Two steps matter for the numbers. **Debt:** finance costs and borrowings were allocated on 30-Apr-2026 balances, so ~US$3.5 bn of Vedanta's ~US$5.5 bn of net debt came to aluminium (1.3x EBITDA), plus ₹8,689 cr of listed debentures; FY26 interest is that allocation applied backwards, not VAML's own history. **BALCO:** a day before the demerger, VAML bought Vedanta's 51% of BALCO for ₹22,180 cr, paid in 0.1% compulsorily convertible debentures. The accounts treat it as a common-control pooling from 1-Apr-2025. The Jun-26 debt (₹35.6K cr) and share count (391.04 cr) exclude those debentures; the results do not say how they were settled, so we flag it.` },
    { callout: '**Honest label on the history:** nothing before FY26 is VAML\'s own accounts. FY23-FY25 in this report are Vedanta\'s aluminium segment (revenue, EBITDA, volumes, costs); the FY26 P&L and the Mar-26 balance sheet are carve-out figures re-presented by VAML. The stock has traded only since 15-Jun-2026 (discovered at ₹522, lower circuit at ₹495.90 on day one, ₹412.90 on 30-Sep).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Aluminium: a war-time price spike on top of a market that was already tight',
  blocks: [
    { p: D.industry.aluminium },
    { p: D.industry.alumina + ' ' + D.industry.india },
    { pair: [
      { type: 'line', title: 'LME aluminium: US$2,200 (FY24) to US$3,571 (Q1FY27)', unit: 'US$ per tonne (average)', x: [...yrs, ...QL.slice(-1)], series: [{ name: 'LME', values: [...SA.map(a => a.lme), SQ.at(-1).lme], fmt: 'num' }], labels: 'all', lines: [{ v: 3160, text: '30-Sep-2026 3M: US$3,160' }], source: 'Vedanta and VAML presentations; LME 3M close from our Hindalco report' },
      { type: 'line', title: 'VAML hot-metal cost: down US$626/t since FY23', unit: 'US$ per tonne', x: [...yrs, ...QL.slice(-1)], series: [{ name: 'Hot-metal cost', values: [...SA.map(a => a.cop), SQ.at(-1).cop], fmt: 'num' }], labels: 'all', lines: [{ v: 1525, text: 'Target after a US$175-200 cut' }], source: 'Vedanta and VAML presentations; management target (30-Jul-2026)' },
    ] },
    { callout: '**Our view:** the price is the war\'s gift, not VAML\'s. LME has already given back most of the spike (US$3,160 3M on 30-Sep vs a US$3,571 Q1 average) and the Gulf smelters are restarting. We use US$3,000 for FY28-29 (as in our Hindalco report); Emkay uses US$3,100, Nuvama US$3,000, Citi US$3,400. China\'s 45 Mt cap and slow Indonesian ramp-ups are the reasons the floor may be higher than in past cycles.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the aluminium tailwind reach VAML? Yes, fully: most of its volume is unhedged and sold at LME plus premium',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Answer', 'Evidence'], wide: [2], rows: [
      ['Does a higher LME reach the P&L?', 'Yes, almost one for one', `EBITDA/t rose US$587 between FY26 and Q1FY27 as LME rose US$796, despite a US$352/t hedging loss in Q1; only ~28% of the rest of FY27 is hedged (US$3,062/t)`],
      ['Do premiums reach it?', 'Yes', 'Q1FY27 premium US$416/t (60% value-added products)'],
      ['Does it have volume to sell into the upturn?', 'Some', `+${n0(BLD.kt[1] - SA.at(-1).kt)} kt by FY28E from BALCO's new potline (2.46 Mt to ${n0(BLD.kt[1] / 1000 * 1000)} kt); nothing big after that until a 3 Mtpa smelter is approved`],
      ['Does it keep it?', 'Partly', `3% of revenue goes to the Vedanta group as a brand fee (~₹${n0(X.fees[0])} cr in FY27E); BALCO\'s 49% minority; dividends sized for Vedanta Resources' needs`],
      ['Does cost inflation offset it?', 'Partly', 'War added US$50-100/t to H1FY27 cost (carbon, furnace oil, caustic); imported coal and alumina exposure falls as mines start'],
    ], source: 'VAML Q1FY27 presentation and call (30-Jul-2026); GAM Research' } },
    { callout: `**Verdict:** the tailwind reaches VAML in full, both ways. That is why we model FY27E EBITDA/t of US$${n0(usdT[0])} but only US$${n0(usdT[1])} in FY28E: lower LME takes back more than the cost programme gives.` },
  ],
};

module.exports = { business, history, industry, tailwind };
