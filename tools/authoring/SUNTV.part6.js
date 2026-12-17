// Sun TV report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./SUNTV.ctx');
const { C, F, A, n0, n1, b, price, shares, mcap, MULT, SRH, PARTS, altTp, srhBreakeven, rating, ratingFor, buyBelow, sellAbove, trailPe, tpRaw, mv, yr, nc, RP, DEALS } = X;
const rt = t => ratingFor((t / price - 1) * 100), Y = yr('FY26');
const turn = PARTS.coreEb / shares, per1000 = 1000 / shares, adEps = Y.ad * 0.05 * 0.747 / shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a shrinking television business, a pile of cash, and a cricket team that may be worth half the share price',
  blocks: [
    { callout: `**What you are buying:** the leading broadcaster in four southern languages, earning less each year from advertising; ₹${n0(nc[2026])} cr of net cash (₹${n0(nc[2026] / shares)} a share); a film studio; and three cricket teams, one of them in the IPL. The company is controlled by one family that pays itself ₹175 cr a year and sells more than half of its subscriptions through its own distributors.` },
    { callout: `**What you are paying:** ₹${n0(price)}, which is ${n1(trailPe)}x trailing earnings, after a 34% rise in the last eight trading days of September on a demerger report the company called a rumour. Our target of {{dcf.tp|inr}} is {{dcf.upside|chg}}: ${rating}. On earnings alone (P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}) the shares are fully priced or worse. The whole of the upside is the gap between what the IPL team earns and what a buyer would pay for it.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A demerger, listing or part-sale of the cricket business', 'Unknown: the company called the 30-Sep-2026 report a rumour', `Exchange filings. At the full Rajasthan Royals value our method gives ₹${n0(altTp.srhFull)}`],
      ['Another IPL team sale at or above the 2026 prices', 'Medium', 'Press reports of stake sales; the 2028-32 media-rights tender'],
      ['Advertising stops falling', 'Low-medium', 'Standalone advertising above ₹290 cr a quarter'],
      ['A higher payout or a buyback', 'Low', `Dividends were ₹${C.fy26.dps} a share for FY26 against net cash of ₹${n0(nc[2026] / shares)} a share`],
      ['Jailer 2 does well (due 15 October 2026)', 'Medium', 'December-quarter movie income; it affects one year\'s profit, not the valuation'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The market keeps valuing the IPL team on its earnings', 'Medium-high while there is no plan to separate it', `Each ₹1,000 cr of team value is ₹${n0(per1000)} a share. On Motilal Oswal's values our method gives ₹${n0(altTp.srhMofsl)} (${rt(altTp.srhMofsl)}); on earnings, ₹${n0(altTp.srhEarnings)} (${rt(altTp.srhEarnings)})`],
      ['The price gives back the rumour-driven rise', 'Medium', 'The shares were ₹452 on 18-Sep-2026; that is a risk to the price, not to our value'],
      ['The 2028-32 IPL media rights sell for less', 'Low-medium', 'Media Partners Asia expects a flat renewal; a fall would cut both cricket income and team values'],
      ['Advertising falls faster', 'Medium', `Each 5% of advertising is about ₹${n1(adEps)} of EPS; one turn on the core multiple is ₹${n0(turn)} a share`],
      ['Cash spent on more teams or films at poor returns', 'Medium', `₹1,185 cr went on the UK team in 2025. At 80% of face value for the cash our method gives ₹${n0(altTp.cash80)}`],
      ['Related-party terms move against the company', 'Unknown', `₹${n0(RP.subscriptionViaPromoterEntities.FY26)} cr of subscription income came through promoter-group distributors in FY26`],
      ['Politics in Tamil Nadu', 'Unknown', 'The DMK, to whose first family the promoter is related, lost power in May 2026. We know of no action that affects the company'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating}, with a plain warning about what kind of BUY this is. It is not a view that the business will improve: we forecast flat earnings. It is a view that ₹${n0(price)} buys the cash (₹${n0(PARTS.perShare.cash)} a share at Sep-27E) and the television and film business at ${MULT.base}x EBITDA (₹${n0(PARTS.perShare.core)}), and leaves the cricket teams at about ₹${n0(Math.round((price - PARTS.perShare.cash - PARTS.perShare.core) * shares / 100) * 100)} cr when two IPL teams have just sold for ₹${n0(DEALS.rr.value)}-${n0(DEALS.rcb.value)} cr each. The rating holds as long as Sunrisers Hyderabad is worth more than about ₹${n0(Math.round(srhBreakeven.hold / 100) * 100)} cr; below about ₹${n0(Math.round(srhBreakeven.sell / 100) * 100)} cr it would be a SELL. A minority shareholder cannot force that value out, and the governance record gives no comfort that the promoter will. Our target offers 15% up to ₹${n0(buyBelow)}; we would move to SELL above ₹${n0(sellAbove)}. Size the position for the governance flag, not for the upside.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Subscription income', 'Fees paid by cable and DTH operators (and app users) for the channels.'],
      ['Pay-TV homes', 'Households paying a cable or DTH operator, as opposed to free satellite dishes or streaming only.'],
      ['DTH', 'Direct-to-home satellite television.'],
      ['Central pool', 'The IPL\'s media-rights and league sponsorship money, shared among the ten teams.'],
      ['Media-rights cycle', 'The five-year period for which the cricket board sells broadcast and streaming rights (2023-27; next 2028-32).'],
      ['Franchise right', 'The right to own and run a team in a league. The UK team\'s is on the balance sheet at cost and is not amortised.'],
      ['Amortisation', 'Spreading the cost of a film or programme right over the period it earns money. Sun TV charges a film\'s cost when it is released.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income). For Sun TV it is before the cost of films and programme rights.'],
      ['EV/EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA.'],
      ['Forward multiple', 'Price or enterprise value ÷ the next full fiscal year\'s EPS or EBITDA.'],
      ['Sum of the parts (SOTP)', 'Valuing each business separately and adding them up.'],
      ['Sep-28E', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['Peers\' move', 'How far similar companies\' multiple at the as-of date sits above or below its own five-year median.'],
      ['Fair-value gain', 'The rise in the market value of an investment that has not been sold.'],
      ['Related party', 'A company or person connected to the promoter or directors.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
      ['ROCE / ROE', 'Return on capital employed / return on shareholders\' equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−10%: COVID year; advertising fell.',
  'sales@FY24': '+14%: cricket income more than doubled (new IPL rights cycle) and Jailer was released.',
  'sales@FY25': '−6%: advertising fell and there was no large film.',
  'sales@FY26': '+8%: Coolie (movies ₹405 cr) and higher subscription; advertising −11%.',
  'ebitdaMargin@FY26': '50.4%: before ₹603 cr of film and programme amortisation.',
  'dep@FY26': 'Includes the cost of Coolie, amortised on release.',
  'otherIncome@FY26': `Treasury income ₹${n0(C.otherIncomeFY26.treasuryIncomeFY26)} cr; net of ₹73 cr of exceptional charges (JV impairment, labour code).`,
  'otherIncome@FY25': 'Net of ₹56 cr of exceptional charges.',
  'pat@FY26': '−15%: lower treasury income, higher amortisation, ₹73 cr of exceptional charges.',
  'sales@Q2FY26': 'Coolie released in August 2025.',
  'dep@Q2FY26': 'Coolie\'s cost amortised on release.',
  'sales@Q1FY27': `Cricket income ₹${n0(C.cricket.q1fy27.income)} cr (₹${n0(C.cricket.q1fy26.income)} cr a year earlier).`,
  'pat@Q4FY26': 'Includes the impairment of the radio joint venture.',
};
module.exports = { risks, glossary, statementNotes };
