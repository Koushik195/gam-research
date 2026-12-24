// VEDL report, part 2: business, history, industry, tailwind test.
const X = require('./VEDL.ctx');
const { C, D, F, SA, n0, n1, pc, HZV, LT, OPS, NDX, hzShare, shares, seg, Q1 } = X;
const F26 = SA.at(-1);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Vedanta is now: 60.71% of Hindustan Zinc, plus Gamsberg, a copper refinery and a land bank',
  blocks: [
    { p: `After the 1-May-2026 demerger, Vedanta Ltd kept the base-metals businesses that were not spun off. ${C.profile.business} Four businesses left with the demerger: aluminium (Vedanta Aluminium Metal), oil and gas, power, and iron ore and steel; Vedanta shareholders received one share of each.` },
    { exhibit: { type: 'table', title: 'What Vedanta owns and what it is worth to us (₹ crore)', head: ['Business', 'Stake', 'FY26 EBITDA', 'Q1FY27 EBITDA', 'How we value it', 'Value'], wide: [4], rows: [
      ['Hindustan Zinc (HZL): zinc, lead, silver (India)', '60.71%', n0(F26.zincEbitda), n0(X.SQ.at(-1).zincEbitda), 'Listed: 30-Sep-2026 market value', n0(HZV)],
      ['Zinc International: Gamsberg, Black Mountain (South Africa), Skorpion (Namibia)', '74% / 100%', n0(F26.ziEbitda), n0(X.SQ.at(-1).ziEbitda), `${X.MULT.zi.base}x Sep-28E EBITDA (HINDZINC multiple)`, n0(OPS.base.zi)],
      ['Copper: Silvassa refinery and rods, Fujairah rods, VCI (Saudi Arabia)', '100%', `(${-F26.cuEbitda})`, n0(X.SQ.at(-1).cuEbitda), `${X.MULT.cu.base}x Sep-28E EBITDA (HINDALCO copper multiple)`, n0(OPS.base.cu)],
      ['Others: FACOR ferrochrome, VGCB port, AvanStrate glass, Nicomet, Incab, power', 'mostly 100%', n0(F26.othEbitda), n0(X.SQ.at(-1).othEbitda), `${X.MULT.oth.base}x Sep-28E EBITDA`, n0(OPS.base.oth + OPS.base.un)],
      ['Less: net debt outside HZL (Jun-26)', '', '', '', 'Actual', `(${n0(NDX)})`],
      { hl: true, cells: ['**Look-through value**', '', `**${n0(F26.ebitda)}**`, `**${n0(X.SQ.at(-1).ebitda)}**`, `HZL = ${n1(hzShare * 100)}%`, `**${n0(LT.base)}**`] },
      ['Land bank (2,000+ acres) to be demerged into Vedanta Property Platforms', '100%', '–', '–', 'Not valued (option)', '–'],
    ], source: 'Vedanta Q1FY27 results and presentation (30-Jul-2026); GAM Research. Before the holding-company discount.' } },
    { callout: `**The one thing to understand:** HZL is ${n1(hzShare * 100)}% of what Vedanta owns. Vedanta's ₹${n0(X.mcap)} cr market value on 30-Sep-2026 was less than its HZL stake alone (₹${n0(HZV)} cr): the market gives the rest a negative value and applies a ${n1(X.now.disc)}% discount to the whole. Owning Vedanta is a bet on HZL plus a bet on that discount.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: four businesses demerged on 1-May-2026; three HZL stake sales; now a real-estate demerger',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['Date', 'Event'], wide: [1], rows: C.history, source: 'Vedanta AR FY26 (19-Jun-2026); Q1FY27 results note 4 and board outcome (30-Jul-2026); HZL shareholding via Screener.in' } },
    { p: `The demerger was a common-control transaction: the demerged businesses left at book value, with no gain. At Mar-2026 they were ₹${n0(C.demerger.heldForDistribution.assets)} cr of assets and ₹${n0(C.demerger.heldForDistribution.liabilities)} cr of liabilities held for distribution. Debt was allocated on 30-Apr-2026 balances, so FY26 interest for continuing operations is that allocation applied backwards. Q1FY27's reported profit (₹7,918 cr) still includes April's profit of the demerged businesses (₹${n0(Q1.patDisc)} cr); we remove it. On 30-Jul-2026 the board approved a further demerger of the land bank into Vedanta Property Platforms; the NCLT process takes 9-12 months, and management called a ₹30,000 cr value "more aspirational".` },
    { callout: '**Honest label on the history:** only FY26 and the quarters since Q1FY26 are comparable. Everything earlier on Screener is the old multi-business Vedanta and is not used. Vedanta\'s share price before 1-May-2026 is back-adjusted for the demerger, so its own trading history as a zinc holding company is five months long.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: zinc and silver set the earnings; copper refining earns almost nothing',
  blocks: [
    { exhibit: { type: 'table', title: 'The markets that matter', head: ['Market', 'What we see'], wide: [1], rows: [
      ['Zinc', D.industry.zinc], ['Silver', D.industry.silver], ['Copper', D.industry.copper], ['South Africa', D.industry.southAfrica],
    ], source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** our zinc and silver price views are the ones in our Hindustan Zinc report (zinc US$3,725 / 3,300 / 3,150 a tonne, silver US$64 / 60 / 60 an ounce for FY27-29E). Each US$100/t of zinc is ~₹1,000-1,050 cr of Vedanta\'s EBITDA and each US$1/oz of silver ~₹200-225 cr (management); after HZL\'s 39% minority, about 60% of that reaches Vedanta\'s shareholders.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the zinc and silver tailwind reach Vedanta\'s shareholders? About 60% of it, and only via HZL\'s payout',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Answer', 'Evidence'], wide: [2], rows: [
      ['Does a higher zinc or silver price reach the P&L?', 'Yes', `Zinc India EBITDA rose from ₹${n0(X.SQ[0].zincEbitda)} cr (Q1FY26) to ₹${n0(X.SQ.at(-1).zincEbitda)} cr (Q1FY27) as LME zinc reached US$3,466 and silver rose`],
      ['Does it reach Vedanta\'s shareholders?', 'Partly', `39.29% belongs to HZL's other shareholders (the Government of India owns 27.92% of HZL); Vedanta's cash share comes as dividends`],
      ['Does Zinc International add volume?', 'From FY28', `Gamsberg Phase 2 (first ore Aug-2026) can roughly double mined metal from ${F26.ziKt} kt; we model ${X.AS.ziBuild.kt.join(' / ')} kt`],
      ['Does copper benefit from higher copper prices?', 'Barely', 'Refining margin, not metal price: EBITDA ₹11 cr in Q1FY27 on ₹8,538 cr of revenue'],
      ['Does it keep it?', 'Partly', 'A 3% brand fee goes to Vedanta Resources (0.75% for copper), fixed to Mar-2029; dividends are set with the parent\'s debt service in mind'],
    ], source: 'Vedanta Q1FY27 results, presentation and call (30-Jul-2026); HZL shareholding (Screener.in); GAM Research' } },
    { callout: `**Verdict:** the tailwind is real but diluted twice: once by HZL's minority and once by the holding-company discount. A rising zinc price helps Vedanta about as much as it helps HZL in percentage terms only if the discount stays put.` },
  ],
};

module.exports = { business, history, industry, tailwind };
