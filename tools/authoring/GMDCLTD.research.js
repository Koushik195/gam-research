// GMDC report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// lignite volumes and prices, new projects, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in GMDCLTD.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./GMDCLTD.ctx');
const { C, SG, F, A, b, V, n0, n1, n2, pc, pc1, price, mv, MULT, OWN, POST, evMove, ebitdaSep, ncSep, rating, bld, evSeries, AS, evNowFy28, evNowFy27, impliedMult, NUV, tre0, shares, evAt } = X;
const P2 = require('./GMDCLTD.part2'), P3 = require('./GMDCLTD.part3'), P4 = require('./GMDCLTD.part4'), P5 = require('./GMDCLTD.part5'), P6 = require('./GMDCLTD.part6');
const SA = SG.annual, Q = SG.quarterly, LP = C.listPrices, Q1 = C.q1fy27;
const nc = `${ncSep >= 0 ? 'plus' : 'less'} ₹${n0(Math.abs(ncSep))} cr of net ${ncSep >= 0 ? 'cash' : 'debt'}`;
const lpUp = Math.round((LP[LP.length - 1].price / LP[1].price - 1) * 100);

const cover = {
  headline: 'A coal-price windfall and a rare-earth story, priced as if both were permanent',
  lead: `GMDC is Gujarat's state lignite miner: 7.9 MT sold in FY26 to textile, ceramic and chemical factories at prices that follow imported coal. FY26 EBITDA was ₹${n0(A.ebitda[b])} cr, a third of the FY23 peak. FY27 will be much better: lignite prices rose ~50-60% between April and mid-September 2026 and Q1 volume grew 22%, so we forecast EBITDA of ₹{{F.ebitda.0|num}} / ₹{{F.ebitda.1|num}} / ₹{{F.ebitda.2|num}} cr and EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E. But the share price (₹${n1(price)}) already pays ${n1(impliedMult)}x that Sep-28E EBITDA, against 5-6x for NMDC and Coal India, because it also carries a rare-earth story with no capex number, no timeline and no earnings before FY30. The only covering broker (Nuvama, Reduce, ₹${NUV.tp}) uses 6x FY28E EV/EBITDA. Our multiple is derived, not picked: the stock's own one-year-forward EV/EBITDA median since Apr-2021 with trough years left out (${n1(OWN.med)}x), moved by the mining and steel peers' ${pc1(evMove)} against their five-year medians, gives **${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr ${nc} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'FY27 earnings will jump, on price', p: `One lignite grade's list price went from ₹${n0(LP[1].price)} a tonne in March to ₹${n0(LP[LP.length - 1].price)} on 17-Sep-2026 (+${lpUp}%) as imported coal, gas and diesel all rose after the West Asia supply shock. CARE expects FY27 realisation up 30-40%. We model lignite at ₹${n0(AS.build.ligniteReal[0])} a tonne (+34%) on ${AS.build.ligniteMt[0]} MT (+18%): EBITDA more than doubles.` },
    { h: 'Costs rise with prices, and prices have reversed before', p: `In Q1FY27 lignite prices were ~17% higher than the FY26 average, yet the EBITDA margin fell to ${n1(Q1.ebitdaMargin)}% because diesel-linked overburden costs rose 50% and royalty 46%. After the FY23 spike EBITDA fell 54% in a year. We let prices ease 10% in FY28E and 5% in FY29E; EBITDA is then flat to slightly up only because volumes and Odisha coal grow.` },
    { h: 'The cash will be spent', p: `Net cash is ₹${n0(tre0)} cr (₹${n0(tre0 / shares)} a share), but the plan is over ₹8,750 cr of capex in four years: new lignite mines to replace ones that are running out, coal in Odisha and critical minerals. We phase ₹${n0(AS.capex.reduce((s, x) => s + x, 0))} cr over FY27-29E; net cash turns to net debt during FY29E and free cash flow is negative throughout.` },
    { h: 'Valuation asks for the windfall and the story together', p: `At ₹${n1(price)} the stock trades at ${n1(evNowFy27)}x FY27E and ${n1(evNowFy28)}x FY28E EV/EBITDA on our raised numbers. Since the rare-earth re-rating began in September 2025 it has traded at a median ${n1(POST.med)}x forward EBITDA; before that, in the last non-trough year, ~1-2x. The rule-based ${MULT.base}x sits between the two regimes and still leaves the price ${Math.round((price / V.tp - 1) * 100)}% above our target.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Fortnightly lignite price notices: do the September prices hold as imported coal moves?',
    'Q2FY27 results (due by mid-November 2026): the first quarter with most of the price rises, and the diesel bill.',
    'Baitarani West coal: first production is expected from Q4FY27.',
    'Rare earths: pilot results with BARC technology, the IREL and NMDC MoUs, any capex number or mining lease.',
    'New lignite mines (Lakhpat, Valia) and Akrimota plant availability; the first decisions of the new Managing Director.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fyAll = [...SA.map(a => a.fy), ...F.years];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Lignite sold: ${n1(SA[3].qty)} MT in FY26, ${AS.build.ligniteMt[2]} MT in FY29E`, unit: 'Lignite despatch (million tonnes)', x: fyAll, series: [{ name: 'Lignite', values: [...SA.map(a => a.qty), ...AS.build.ligniteMt], fmt: 'n1' }], labels: 'all', source: 'Nuvama (FY23-25), AR FY26; GAM estimates' },
      { type: 'line', title: `List price of one lignite grade: +${lpUp}% between March and mid-September 2026`, unit: '₹ per tonne (basic price, one grade)', x: LP.map(p => p.from.slice(2)), series: [{ name: 'Basic price', values: LP.map(p => p.price), fmt: 'num' }], labels: 'all', source: 'GMDC price notices; x-axis = effective date (yy-mm-dd)' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne of lignite: ₹1,759 at the FY23 peak, ₹562 in FY26', unit: 'Company EBITDA ÷ lignite tonnes (₹)', x: fyAll, series: [{ name: 'EBITDA/t', values: [...SA.map(a => a.ebitdaPerT), ...bld.map(r => Math.round(r.ebitda / r.mt * 10))], fmt: 'num' }], labels: 'all', source: 'Screener.in EBITDA; volumes as above; GAM estimates' },
      { type: 'column', title: 'By quarter: Q1FY27 back to ₹793 a tonne, below Q1FY26', unit: 'Company EBITDA ÷ lignite tonnes (₹)', x: Q.map(q => q.q), series: [{ name: 'EBITDA/t', values: Q.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in quarterly EBITDA; volumes from CARE, Nuvama and press reports' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA: more than double in FY27E, then flat as prices ease', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Capex: from ₹25 cr (FY23) to ₹2,000 cr (FY29E)', unit: 'Capex (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (plan: over ₹8,750 cr in four years, CARE)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA (trough years left out): ~1x in 2021-22, ${n1(POST.med)}x since Sep-2025`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; net cash from annual reports and CARE; realised EBITDA, GAM estimates for FY27-28E. Weeks whose forward year was a trough (FY24-26) are not shown.' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the only broker target and the price', unit: '₹ per share', x: ['GAM bear', `Nuvama (Feb-2026)`, 'GAM (base)', 'Share price', 'GAM bull'], series: [{ name: '₹', values: [X.SC.bear.tp, NUV.tp, V.tp, Math.round(price), X.SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', source: 'Business Today (18-Feb-2026) on Nuvama; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.lignite, P3.projects, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
