// JSW Holdings report, part B-3: holding companies as an "industry", the tailwind test, and one chapter per block of value.
const X = require('./JSWHL.ctx');
const { C, D, n0, n1, price, sh, ps, pJsw, pUnq, pNoa, ltv, tpAt, now, derived, X0, chg, up } = X;
const H = C.holdings, L = C.loans, JS = D.street.jswSteelStreet;
const per10 = pJsw.value * 0.1 * (1 - derived.base / 100) / sh;

const industry = {
  id: 'industry', nav: 'Holding companies', kicker: 'Industry', title: 'Holding companies: why Indian holdcos trade far below their assets',
  blocks: [
    { p: 'A holding company owns shares in other companies. Its own shareholders cannot sell those shares or force a payout, so the market prices the holding company below the value of what it owns. In India the gap is widest for family holding companies that pay little out. The reasons are the same everywhere: no control for minorities, little or no dividend, tax if the shares are ever sold, related-party dealings, and thin trading.' },
    { p: 'By a circular of 20-Jun-2024 SEBI set up a special call auction to discover prices for investment companies trading far below book value. NSE named the first eight on 14-Oct-2024 (among them TVS Holdings, Kalyani Investment, Maharashtra Scooters, Pilani Investment and Nalwa Sons, itself a JSW Holdings promoter). JSW Holdings was not on the list. But holding companies re-rated across the market that autumn, and JSW Holdings rose 70% in four sessions in November 2024.' },
    { callout: '**What this means here:** the discount is not a mistake waiting to be corrected. It is the market\'s price for owning JSW Steel through a company that pays nothing out and lends its cash to the family\'s other companies. It narrows only if one of those things changes, or in a speculative burst like 2024-25.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the steel tailwind reach JSW Holdings\' shareholders? Only through the share price',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach JSW Holdings?', 'Evidence'], wide: [2], rows: [
      ['JSW Steel\'s share price', '**Yes, fully**', `Each 10% move in JSW Steel moves our target by about ₹${n0(per10)} a share`],
      ['JSW Steel\'s dividends', 'Partly', 'JSW Steel pays out little (₹7.10 a share for FY26, ~0.6% yield) and JSW Holdings passes none of it on'],
      ['Group growth through the private companies', 'In the books only', 'Their value is set once a year from their accounts; we cannot see the holdings behind them'],
      ['Higher interest rates', 'Yes, slightly', 'Loans earn the government bond yield plus 2-4%'],
    ], source: 'GAM Research; FY26 annual report; our published JSW Steel report' } },
    { callout: '**Verdict:** the steel cycle reaches this stock only through JSW Steel\'s price. Nothing in the steel tailwind changes the discount, which is what decides our rating.' },
  ],
};

const jsw = {
  id: 'jswsteel', nav: 'The JSW Steel stake', kicker: 'Holding 1', title: `The JSW Steel stake: ${Math.round(pJsw.value / ltv * 100)}% of the value, and we rate JSW Steel HOLD`,
  blocks: [
    { p: `JSW Holdings owns 18,14,02,230 JSW Steel shares (${H.quoted[0].pct}%), unchanged since at least March 2021. At the 30-Sep-2026 close of ₹${n1(X0.JSWSTEEL)} they are worth ₹${n0(pJsw.value)} cr, or ₹${n0(ps(pJsw.value))} for each JSW Holdings share: ${n1(ps(pJsw.value) / price)} times the share price on their own. JFE Steel (15%) and the Jindal family companies hold most of the rest of JSW Steel.` },
    { p: `**Our JSW Steel view.** We initiated on JSW Steel at HOLD with a ₹${JS.our} target (bull ₹${JS.ourBull}, bear ₹${JS.ourBear}): the best-placed grower in Indian steel, priced for a steel spread near its high. Brokers' median target is about ₹1,400. Our base case here takes the market price, as our house rule does for listed stakes; the bull case uses our ₹${JS.our} target.` },
    { exhibit: { type: 'table', title: 'JSW Holdings value at different JSW Steel prices (discount 73%)', head: ['JSW Steel price', '₹880 (our bear)', `₹${n1(X0.JSWSTEEL)} (30-Sep)`, '₹1,320 (our target)', '₹1,400 (street median)', '₹1,480 (our bull)'], rows: [
      ['JSW Holdings value (₹)', ...[880, X0.JSWSTEEL, 1320, 1400, 1480].map(js => n0(tpAt({ js })))], ['vs price', ...[880, X0.JSWSTEEL, 1320, 1400, 1480].map(js => chg(up(tpAt({ js }))))],
    ], source: 'GAM Research; other holdings at base values' } },
    { callout: `**Pledges against the stake.** At March 2026 50.44 lakh of these shares (2.8%) were pledged for loans taken by group companies, for a fee of 0.5% a year. The 2026 AGM asked for approval to pledge up to 10 crore (55%). If a borrower defaulted, the lender could sell JSW Holdings' shares; the agreements require the borrower to buy back an equal number within three days. Shareholders of JSW Holdings carry that risk for the family's companies.` },
  ],
};

const U = H.unquotedEquity;
const privates = {
  id: 'privates', nav: 'Private holdings and loans', kicker: 'Holding 2', title: `Private holdings and loans: ₹${n0(pUnq.value + pNoa.value)} cr we cannot check against a market price`,
  blocks: [
    { exhibit: { type: 'table', title: 'The private holdings at fair value (₹ crore)', head: ['Company (promoter group)', 'Mar-25', 'Mar-26', 'Change'], rows: [
      ...U.map(u => [u.name, n0(u.mar25), n0(u.mar26), chg((u.mar26 / u.mar25 - 1) * 100)]), [H.preference.name, n0(H.preference.mar25), n0(H.preference.mar26), chg((H.preference.mar26 / H.preference.mar25 - 1) * 100)],
      ['Associates: Sun Investments, Jindal Coated Steel (equity method)', n0(H.associates.equityMethodMar25), n0(H.associates.equityMethodMar26), chg((H.associates.equityMethodMar26 / H.associates.equityMethodMar25 - 1) * 100)],
      { hl: true, cells: ['**Total, with funds**', `**${n0(C.marchBooks['2025-03-31'].inv - C.marchBooks['2025-03-31'].quoted)}**`, `**${n0(pUnq.value)}**`, ''] },
    ], source: 'FY26 annual report, note 8 and consolidated note 8' } },
    { p: `These are investment companies of the promoter group. The values move with the listed shares they hold: in FY26 the total rose 4.5% while JSW Steel rose 5.6%. We hold them at the March 2026 value because nothing later was public. **This is a gap:** between March and September 2026 JSW Steel rose 12% and JSW Infrastructure 48%. If the private holdings rose 10%, our target would be ₹${n0(tpAt({ nq: pUnq.value * 1.1 }) - tpAt())} higher.` },
    { p: `**Loans.** ₹${n0(L.mar26)} cr was lent to five group companies at March 2026: Adarsh Advisory Services ₹435 cr, JSW Investments ₹310 cr, JSW Projects ₹255 cr, Everbest Consultancy ₹178 cr and South West Mining ₹163 cr. All are unsecured and no loss allowance has been booked. FY26 interest was ₹${n1(C.revenue.FY26.interest)} cr. The 2026 AGM asked for approval to lend up to ₹2,000 cr until the next AGM.` },
    { callout: '**Our view:** we take the audited values and do not add a further haircut, because the history of the discount was measured the same way. The discount already prices this opacity.' },
  ],
};
module.exports = { industry, tailwind, jsw, privates };
