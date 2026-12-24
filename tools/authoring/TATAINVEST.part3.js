// Tata Investment report, part B-3: holding companies as an "industry", the tailwind test, one chapter per block of value.
const X = require('./TATAINVEST.ctx');
const { C, n0, n1, n2, price, sh, ps, pTitan, pTrent, pTcpl, pTcap, pOthT, pNonT, pRest, ltv, listed, tataListed, tpAt, now, derived, CL, chg, up, tgtDelta, TGT, amcPe, amcExtra, AC, TS, tsPct, tsAt, tsExtra, tsNeed, mvJun, mvMar, HD } = X;
const per10 = listed * 0.1 * (1 - derived.base / 100) / sh, U = C.unquotedMar26, Q1 = C.q1fy27.standalone;
const q1Explained = (mvJun - mvMar), q1Gap = Q1.fvOci - q1Explained;

const industry = {
  id: 'industry', nav: 'Holding companies', kicker: 'Industry', title: 'Holding companies: most Indian holdcos trade far below their assets; this one stopped doing so in 2024',
  blocks: [
    { p: 'A holding company owns shares in other companies. Its own shareholders cannot sell those shares or force a payout, so the market usually prices it below what it owns: no control for minorities, only part of the dividends passed on, tax if the shares are ever sold, and the risk that cash serves the group rather than the shareholders. In our library Bajaj Holdings trades about 50% below its holdings, JSW Holdings about 68%, TVS Holdings about 76% and Bombay Burmah about 85%.' },
    { p: 'Tata Investment used to look like them: 61-67% below its total equity per share in 2021-22. Then, from the RBI\'s September 2022 decision that Tata Sons must list, the market began to treat it as a listed way into Tata Sons. By March 2024 the discount had closed, and it has stayed between a small premium and a 16% discount since (with one spike to a 47% premium at the September 2025 deadline).' },
    { callout: '**What this means here:** the gap between this stock and other holdcos is not about the portfolio, which is liquid, diversified and well run. It is about one story, the Tata Sons listing. Our rule does not decide whether that story is right; it uses the stock\'s own history, which contains both regimes.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do tailwinds reach shareholders? Market gains do, fully; the Tata Sons listing barely does',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach Tata Investment?', 'Evidence'], wide: [2], rows: [
      ['Share prices of the holdings', '**Yes, fully**', `Each 10% move in the listed book moves our target by about ₹${n0(per10)} a share`],
      ['Dividends from the holdings', 'Yes; 40% passed on', `FY26: ₹${n0(C.fy26.standalone.dividend)} cr received, ₹${n0(C.dividends.fy26Total)} cr paid out`],
      ['Tata Sons listing', '**Barely**', `326 shares, about ${n2(tsPct * 100)}% of Tata Sons. At ₹10.5 lakh crore for Tata Sons (middle of a reported ₹9-12 lakh crore range) they are worth about ₹${n0(tsAt(10.5))} cr, ${n1(tsAt(10.5) / ltv * 100)}% of the value`],
      ['Growth of mutual funds (Tata AMC)', 'Partly', `32.09% of Tata Asset Management: ₹${n0(AC.profitShareFY26)} cr of FY26 profit; carried at ₹${n0(AC.netWorthShare)} cr`],
    ], source: 'GAM Research; FY26 annual report; Business Today (18-Sep-2026) for the Tata Sons range' } },
    { callout: '**Verdict:** the Tata Sons listing is the reason the stock re-rated, but the stake is too small to move the value. If Tata Sons lists, Tata Investment\'s 326 shares get a market price; they do not become a large asset.' },
  ],
};

const tgtRows = Object.entries(TGT).map(([k, v]) => { const h = HD.find(x => x.sym === k); return [h.name.replace(/ Limited| Company| Products/g, ''), n0(h.shares * CL[k] / 1e7), n0(CL[k]), n0(v), n0(h.shares * (v - CL[k]) / 1e7)]; });
const stakes = {
  id: 'stakes', nav: 'The Tata holdings', kicker: 'Holding 1', title: `The listed Tata holdings: ${Math.round(tataListed / ltv * 100)}% of the value, and we are cautious on most of them`,
  blocks: [
    { p: `**Titan** (₹${n0(pTitan.value)} cr, ${Math.round(pTitan.value / ltv * 100)}% of the value), **Tata Consumer** (₹${n0(pTcpl.value)} cr), **Trent** (₹${n0(pTrent.value)} cr) and **Tata Capital** (₹${n0(pTcap.value)} cr) are two-thirds of the listed book. The rest of the Tata book (₹${n0(pOthT.value)} cr) is Indian Hotels, Voltas, Tata Chemicals, Tata Steel, the two Tata Motors companies, Tata Elxsi, Tata Power and TCS. Tata Capital is new to the listed list: it was unquoted until its October 2025 listing, carried at ₹2,300 cr in March 2025.` },
    { exhibit: { type: 'table', title: 'The Tata holdings we cover: market value against our published targets', head: ['Holding', 'Value, 30-Sep (₹ cr)', 'Close (₹)', 'Our target (₹)', 'Change at target (₹ cr)'], rows: [...tgtRows, { hl: true, cells: ['**Total**', '', '', '', `**${n0(tgtDelta)}**`] }], source: 'GAM Research published reports (Titan, Trent, Indian Hotels, Tata Chemicals SELL; Tata Consumer, Tata Steel HOLD; Voltas BUY); NSE closes' } },
    { exhibit: { type: 'table', title: `Value at different prices for the listed book (discount ${derived.base}%)`, head: ['Case', 'Listed book (₹ cr)', 'Value (₹)', 'vs price'], rows: [
      ['30-Sep-2026 closes', n0(listed), n0(tpAt()), chg(up(tpAt()))],
      ['Our targets for the seven Tata stocks we cover', n0(listed + tgtDelta), n0(tpAt({ x: tgtDelta })), chg(up(tpAt({ x: tgtDelta })))],
      ['All listed holdings 10% higher', n0(listed * 1.1), n0(tpAt({ f: 1.1 })), chg(up(tpAt({ f: 1.1 })))],
      ['All listed holdings 10% lower', n0(listed * 0.9), n0(tpAt({ f: 0.9 })), chg(up(tpAt({ f: 0.9 })))],
    ], source: 'GAM Research; unlisted and other assets at base values' } },
    { callout: `**Our house rule values listed shares at market.** If you share our views on the Tata stocks we cover (four of seven SELL), Tata Investment is worth less again: ₹${n0(tpAt({ x: tgtDelta }))}.` },
  ],
};

const others = {
  id: 'unlisted', nav: 'Unlisted and hidden assets', kicker: 'Holding 2', title: `Unlisted and "hidden" assets: Tata AMC is worth more than the books say; Tata Sons is too small to matter`,
  blocks: [
    { exhibit: { type: 'table', title: 'Unlisted holdings and associates (₹ crore, 31-Mar-2026)', head: ['Holding', 'Carried at', 'Basis', 'Comment'], wide: [3], rows: [
      ['National Stock Exchange (50 lakh shares)', n0(U.nse.fv), 'Fair value (₹1,800 a share)', 'The largest unlisted line'],
      ['Tata Autocomp Systems', n0(U.tataAutocomp.fv), 'Fair value', 'Down from ₹242 cr'],
      ['Tata Sons (326 shares)', n2(U.tataSons.fv), 'Fair value as reported (unchanged)', `About ${n2(tsPct * 100)}% of Tata Sons (our arithmetic on a public share count)`],
      ['Tata Asset Management (32.09%)', `${n0(AC.cost)} (cost); ${n0(AC.netWorthShare)} (equity value)`, 'Associate', `₹${n0(AC.profitShareFY26)} cr share of FY26 profit`],
      ['Other unlisted, venture funds, InvITs', '~250', 'Fair value', 'Voltbek, Tata Industries, IiAS, 3one4 funds, Cube Highways'],
    ], source: 'FY26 annual report (note 7.5.1; Form AOC-1)' } },
    { p: `**Tata AMC.** Our look-through value carries it at its equity value (₹${n0(AC.netWorthShare)} cr), as the consolidated accounts do. Listed AMCs (HDFC AMC, Nippon, UTI, Aditya Birla Sun Life) traded at a median ${n1(amcPe)}x trailing earnings on 30-Sep-2026; on that multiple the stake is worth about ₹${n0(AC.profitShareFY26 * amcPe)} cr, ₹${n0(amcExtra)} cr more. We show it as a sensitivity, not in the base, because the discount history was measured with Tata AMC at equity value too.` },
    { p: `**Tata Sons.** On 12-Sep-2026 the RBI rejected Tata Sons\' application to surrender its registration, and on 17-Sep its board approved a plan to list. That is the event the stock has traded on since 2022. But for the 326 shares to close the gap between our base value and the price, each Tata Sons share would have to be worth about ₹${n0(tsNeed)} cr, which would put all of Tata Sons near ₹${n0(tsNeed * C.tataSons.totalShares / 1e5)} lakh crore, several times the ₹9-12 lakh crore range reported. At ₹10.5 lakh crore the stake adds about ₹${n0(tsExtra)} cr before the discount.` },
    { p: `**A gap we cannot close.** In Q1FY27 the shares Tata Investment holds rose ₹${n0(Q1.fvOci)} cr in value before tax. The March holdings explain only ₹${n0(q1Explained)} cr at 30-Jun closes, leaving about ₹${n0(q1Gap)} cr. The filing does not split it. It could be shares bought during the quarter or a higher value for unlisted holdings; we cannot tell. Our base keeps it, inside the June total equity, and holds it flat to 30-Sep.` },
  ],
};
module.exports = { industry, tailwind, stakes, others };
