// Sun TV report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in SUNTV.ctx.js / ctx2.js. Forecast and
// valuation figures are live tokens ({{...}}).
const X = require('./SUNTV.ctx');
const { C, F, V, A, n0, n1, pc1, SA, SQ, QL, b, price, shares, EVS, evNow, fwdEv, MULT, SRH, LEEDS, PARTS, altTp, rating, ratingFor, medTp, sectorEv, trailPe, nc, yr, mv, RP, DEALS, tpRaw, srhBreakeven } = X;
const P2 = require('./SUNTV.part2'), P3 = require('./SUNTV.part3'), P4 = require('./SUNTV.part4'), P5 = require('./SUNTV.part5'), P6 = require('./SUNTV.part6');
const rt = t => ratingFor((t / price - 1) * 100), Y = yr('FY26'), L5 = SA.map(a => a.fy);

const cover = {
  headline: 'Sun TV: the television business is shrinking, but the price values its cricket teams at a third of what one IPL team sold for in 2026',
  lead: `Sun TV Network is south India's largest broadcaster, 75% owned by Kalanithi Maran. It also makes films and owns three cricket teams, including Sunrisers Hyderabad in the IPL. Advertising has fallen three years running, the EBITDA margin has dropped from 64% to 50% since FY22, and FY26 net profit fell 15% to ₹${n0(A.pat[b])} cr. We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E: no growth after a film-led FY27E. We value it as the brokers who disclose a method do, by a sum of the parts: television and films at **${MULT.base}x** Sep-28E EBITDA (the stock's ${n1(EVS.med)}x median forward EV/EBITDA since Apr-2021, cut ${Math.abs(sectorEv).toFixed(0)}% because media peers' multiples have fallen that much), Sunrisers Hyderabad at ₹${n0(SRH.base)} cr (the 2026 sale value of Rajasthan Royals less 20%), the UK team at cost and ₹${n0(PARTS.cash)} cr of net cash. That gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** **Flag:** the rating depends on the IPL team's value. On Motilal Oswal's ₹${n0(SRH.mofsl)} cr the same method gives ₹${n0(altTp.srhMofsl)} (${rt(altTp.srhMofsl)}); on earnings alone, ₹${n0(mv('pe').value)}. The price of ₹${n0(price)} is after a 34% rise in eight trading days on a demerger report the company called a rumour. Street median target ₹${n0(medTp)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Television is in slow decline', p: `Advertising income fell from ₹${n0(yr('FY23').ad)} cr in FY23 to ₹${n0(Y.ad)} cr in FY26 and was down 2.6% in Q1FY27. Subscription is growing 3-9% on price while India lost 11 million pay-TV homes in 2025. We forecast flat broadcasting revenue.` },
    { h: 'Cash and cricket are most of the value', p: `Net cash was ₹${n0(nc[2026])} cr at March 2026, a third of the market value. Two IPL teams sold in 2026 for ₹${n0(DEALS.rr.value)} cr and ₹${n0(DEALS.rcb.value)} cr. After cash and ${MULT.base}x EBITDA for television, the price leaves about ₹${n0(Math.round((price - PARTS.perShare.cash - PARTS.perShare.core) * shares / 100) * 100)} cr for all three teams.` },
    { h: 'Governance is the reason it is cheap', p: `The Executive Chairman and his wife were paid ₹175 cr in FY26, ${RP.promoterPay.pctOfPbtFY26}% of profit before tax. Subscription income billed through promoter-group distributors jumped to ₹${n0(RP.subscriptionViaPromoterEntities.FY26)} cr. Only about 35% of profit is paid out. We flag governance RED.` },
    { h: 'A BUY that rests on one number', p: `Our target needs Sunrisers Hyderabad to be worth more than about ₹${n0(Math.round(srhBreakeven.hold / 100) * 100)} cr for a BUY. Buyers paid twice that for comparable teams; the team earns far less than that implies. On P/E the shares are worth ₹${n0(mv('pe').value)} and on DCF ₹${n0(mv('dcf').value)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'RED' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Any exchange filing on the cricket business: the company called the 30-Sep-2026 demerger report a rumour.',
    'Q2FY27 results (due by mid-November 2026): a weak comparison with the Coolie quarter; watch standalone advertising.',
    'Jailer 2 release, announced for 15 October 2026.',
    'The tender for the 2028-32 IPL media rights, and any further sale of an IPL team or stake.',
    'Dividend declarations: ₹5 a share so far in FY27.',
  ],
};

const f5 = fwdEv;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: slow growth, and flat from here on our estimates', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'EBITDA margin: 65% in FY21, 50% in FY26', unit: 'EBITDA margin (%); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 40, max: 70, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Advertising has fallen every year since FY23; subscription has grown', unit: '₹ crore', x: L5, series: [{ name: 'Advertising', values: SA.map(a => a.ad), fmt: 'num' }, { name: 'Subscription', values: SA.map(a => a.sub), fmt: 'num' }], labels: 'all', source: 'Annual reports FY23, FY25, FY26' },
      { type: 'column', title: 'Cricket income jumped with the 2023-27 IPL rights and has been flat since', unit: 'Cricket franchise income (₹ crore)', x: L5, series: [{ name: 'Cricket', values: SA.map(a => a.cricket), fmt: 'num' }], labels: 'all', source: 'Annual reports FY23, FY25, FY26' },
    ] },
    { pair: [
      { type: 'column', title: 'Net cash and investments: a third of the market value', unit: '₹ crore; FY27-29E = GAM', x: [...L5, ...F.years], series: [{ name: 'Net cash and investments', values: [...L5.map(l => nc[2000 + +l.slice(2)]), ...F.treasury], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Profit has not grown: net profit and other income', unit: '₹ crore', x: L5, series: [{ name: 'Net profit', values: L5.map(l => A.pat[A.labels.indexOf(l)]), fmt: 'num' }, { name: 'Other income', values: L5.map(l => A.otherIncome[A.labels.indexOf(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(EVS.med)}x median since Apr-2021, ${n1(evNow)}x now`, unit: '(Market value − net cash) ÷ next full-year EBITDA (x)', x: f5.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: f5.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: EVS.med, text: `Median since Apr-2021: ${n1(EVS.med)}x` }, { v: MULT.base, text: `Our core multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our target, the street, and what the IPL team does to it', unit: `₹ per share; price ₹${n0(price)}`, x: ['IPL team at full sale value', 'GAM (base)', 'Elara\'s IPL value', 'Street median', 'Motilal Oswal\'s team values', 'Teams on earnings'], series: [{ name: 'Value', values: [altTp.srhFull, V.tp, altTp.srhElara, medTp, altTp.srhMofsl, altTp.srhEarnings], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'Broker notes as cited; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.broadcasting, P3.movies, P3.cricket, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
