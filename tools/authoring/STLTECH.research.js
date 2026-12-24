// Sterlite Technologies report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in
// STLTECH.ctx.js / ctx2.js; forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./STLTECH.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, SA, SQ, QL, n0, n1, n2, pc, pc1, price, mv, EVB, sector, MULT, ALT, epsSep, ebSep, rating, latest, medTp, tpAt, DCFX, PRYS, ADJ } = X;
const P2 = require('./STLTECH.part2'), P3 = require('./STLTECH.part3'), P4 = require('./STLTECH.part4'), P5 = require('./STLTECH.part5'), P6 = require('./STLTECH.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };
const post = tpAt(ALT.postQ1);

const cover = {
  headline: 'The AI fibre order book is real; the price already pays a multiple STL has never sustained',
  lead: `Sterlite Technologies (STL) makes glass preforms, optical fibre, fibre cable and data-centre connectivity, and since the April-2025 demerger of its services business it is a pure optical company with a small IT arm. After three loss-or-breakeven years it turned in 2026: a US$1.1 bn multi-year hyperscaler contract lifted the order book from ₹7,309 cr (Mar-26) to ₹18,618 cr (Jun-26), Q1FY27 revenue rose 87% to ₹1,910 cr at a 20.2% operating margin, and the stock went from ~₹90 in January 2026 to ₹${n0(price)}. Management guides a 23% margin for FY27 and an ambition of ₹20,000 cr revenue by FY29. We forecast revenue of ₹{{F.sales.0|num}} / ₹{{F.sales.1|num}} / ₹{{F.sales.2|num}} cr and EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E on 56.07 cr fully diluted shares. The street values STL on EV/EBITDA; the house rule (own forward EV/EBITDA median since 1-Apr-2026, the first year after the turnaround, ${n1(EVB.med)}x, moved by the cable and telecom peers' ${pc1(sector)} over the same window) gives **${MULT.base}x** Sep-28E EBITDA of ₹${n0(ebSep.base)} cr plus ₹${n0(ADJ)} cr of new equity cash: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} Flag: the rule's value is far below every broker (₹1,100-1,400). The value we would underwrite is ~₹${n0(post)} (${ALT.postQ1}x, the multiple the market has paid since the Q1 results): still ${pc((post / price - 1) * 100)} and still SELL. The price implies ${n1(ALT.current)}x Sep-28E EBITDA.`,
  arguments: [
    { h: 'The order book and the customers have changed', p: 'Data-centre and cloud customers were 1% of FY26 revenue and 21% of Q1FY27; the Americas went from 39% to 54%. The ₹18,618 cr order book is 3.9x FY26 revenue and includes the US$1.1 bn FY27-29 hyperscaler contract. STL is one of a handful of makers outside China that run the whole chain (preform to connectivity) at scale, with a US plant.' },
    { h: 'But the margin is a price cycle as much as a franchise', p: `The optical business earned 16.2% (FY24), 12.4% (FY25) and 13.5% (FY26) segment margins on the same plants before reaching 21.8% in Q1FY27, as fibre prices recovered from the 2022-24 glut. We model optical margins of 23% / 24.5% / 24% and group operating margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, below management's 27% FY29 ambition. A price reset (the bear case) cuts Sep-28E EPS to ₹${n2(epsSep.bear)}.` },
    { h: 'Dilution, a US lawsuit and promoter warrants', p: `Shares rise 15% to 56.07 cr (₹1,500 cr QIP at ₹583 in Jul-2026; 4.53 cr promoter warrants at ₹110, allotted Mar-2026). A US jury awarded Prysmian US$101 mn (~₹${n0(PRYS)} cr, ~₹${DCFX.prysmian} a share) against STL's US arm in a trade-secret case; it is on appeal, ~₹391 cr of cash is restricted and no provision is disclosed. FY26 managerial pay exceeded approved limits by ₹11 cr.` },
    { h: `Valuation: ${rating} on the rule and on every window since the break`, p: `At ₹${n0(price)} the stock trades at ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS. EV/EBITDA at ${MULT.base}x gives ₹${n0(mv('sotp').value)}; P/E (${X.peMULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}) ₹${n0(mv('pe').value)}; the DCF ₹${n0(mv('dcf').value)} (₹${DCFX.withCash} with the new cash). Only Nuvama's 15x reaches ₹${n0(tpAt(15))} on our EBITDA; Nuvama's ₹1,100 at its 15x needs ~₹${n0(X.nuvEb)} cr of Mar-28E EBITDA, ${pc((X.nuvEb / F.ebitda[1] - 1) * 100)} vs our FY28E.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the executable book for Q2 was ₹2,228 cr, against ₹1,910 cr of Q1 revenue; whether the margin holds at 20%+ as guided.',
    'First hyperscaler deliveries from Q3FY27 (ICRA, 6-Jul-2026) and the connectivity attach rate (16% in Q1; 20%+ from Q2, 25% by Q4 guided).',
    'Use of the ₹1,500 cr QIP (75% to debt) and the ₹374 cr due on promoter warrants (by Sep-2027).',
    'The Fourth Circuit appeal in Prysmian v. Sterlite Technologies Inc. (US$101.25 mn award).',
    'Capacity additions under the ₹3,000 cr FY27-29 plan and any new multi-year contracts.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STR = latest.slice().sort((a, c) => a.tp - c.tp);
const evX = X.evD.map(x => x[0]), evV = X.evD.map(x => x[1]);
const mix = X.SG.mix.customer;
const ob = SQ.filter(q => q.orderBook);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Optical networking is 95% of revenue; Digital is small', unit: 'Revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Optical Networking', values: SA.map(a => a.onbRev), fmt: 'num' }, { name: 'Digital & Technology', values: SA.map(a => a.digRev), fmt: 'num' }], minLabel: 200, source: 'AR FY25 and AR FY26 segment notes (continuing operations)' },
      { type: 'column', title: 'Data-centre and cloud: 1% of FY26 revenue, 21% of Q1FY27', unit: '% of revenue', x: ['FY26', 'Q1FY27'], series: [{ name: 'Data centre & cloud', values: [mix.FY26.dcCloud, mix.Q1FY27.dcCloud], fmt: 'pct0' }, { name: 'Large enterprise', values: [mix.FY26.enterprise, mix.Q1FY27.enterprise], fmt: 'pct0' }, { name: 'Telecom & citizen networks', values: [mix.FY26.telecomCitizen, mix.Q1FY27.telecomCitizen], fmt: 'pct0' }], labels: 'all', source: X.SG.mix.src },
    ] },
    { pair: [
      { type: 'column', title: `Revenue by quarter: ₹${n0(SQ[0].rev)} cr in Q1FY25, ₹${n0(SQ.at(-1).rev)} cr in Q1FY27`, unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in (continuing operations)' },
      { type: 'line', title: `Operating margin by quarter: ${n1(SQ[0].opm)}% to ${n1(SQ.at(-1).opm)}%`, unit: 'EBITDA margin excl. other income (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Order book: ₹4,378 cr (Mar-25) to ₹18,618 cr (Jun-26)', unit: '₹ crore', x: ob.map(q => q.q), series: [{ name: 'Order book', values: ob.map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Q4FY26 call (29-Apr-2026); Q1FY27 presentation (24-Jul-2026)' },
      { type: 'column', title: `EPS: losses in FY24-25, ₹{{F.eps.2|n1}} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (FY26 pro forma on 56.07 cr diluted shares); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since the demerger: ~4x to ~17x; median since Apr-26 ${n1(EVB.med)}x`, unit: 'EV ÷ next full-year operating EBITDA (x)', x: evX, series: [{ name: 'Forward EV/EBITDA', values: evV, fmt: 'x', thin: true }], labels: 'last', lines: [{ v: EVB.med, text: `Median since Apr-26 ${n1(EVB.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; EV on diluted shares and dated net debt; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (brokers standing on 30-Sep)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STR.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STR.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Press reports of broker notes (5-Sep and 21-Sep-2026); median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.orders, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
