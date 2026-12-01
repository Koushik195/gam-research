// Godfrey Phillips report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry and the
// Feb-2026 tax change, tailwind test, domestic cigarettes and Marlboro, leaf exports, the associate and others, moat, Q1FY27,
// earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in
// GODFRYPHLP.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}) or computed from the model. As of 30-Sep-2026.
const X = require('./GODFRYPHLP.ctx');
const { F, V, SC, n0, n1, pc, pc1, SQ, QL, q, sa, Q1, price, mv, MULT, HX, HR, HPB, sAllWk, epsSep, rating, peFY28, peSep28, SET_FACTOR, ownDr, derate, SET, shortName, SENS, pbFmcg, BREAK, VOL, MB, divYield, CALYR } = X;
const P2 = require('./GODFRYPHLP.part2'), P2b = require('./GODFRYPHLP.part2b'), P3 = require('./GODFRYPHLP.part3'), P3b = require('./GODFRYPHLP.part3b'), P4 = require('./GODFRYPHLP.part4'), P4b = require('./GODFRYPHLP.part4b'), P4c = require('./GODFRYPHLP.part4c'), P5 = require('./GODFRYPHLP.part5'), P5b = require('./GODFRYPHLP.part5b'), P6 = require('./GODFRYPHLP.part6');
const PEAK = Math.max(...X.PX.filter(([d]) => d >= '2025-01-01').map(x => x[1])), fromPeak = (price / PEAK - 1) * 100;
const pbVal = Math.round(SENS.pb * epsSep.base / 10) * 10;

const cover = {
  headline: `A 3.5x EPS story meets a tax reset: at ${MULT.base}x Sep-28E EPS (its own five-year median after the FMCG de-rating) Godfrey is worth {{dcf.tp|inr}}; even its post-2024 multiple gives only ₹${n0(pbVal)}. ${rating}`,
  lead: `Godfrey Phillips is India's second-largest cigarette maker (~19% of legal volume; Four Square, Red & White, Stellar, Cavanders) and makes Marlboro for Philip Morris, which owns 25.1% of it. Between FY22 and FY26 EPS rose from ₹28 to ₹98 (post-bonus) as volumes doubled, leaf exports quadrupled and its 24.8% share of Philip Morris India Trading went from nil to ₹283 cr. On 1-Feb-2026 the cigarette tax was reset (40% GST on the retail price plus a new specific excise, ~35% more tax): in Q1FY27 Godfrey held volume (−2%) but its realisation per stick fell ~8%, the cigarette segment result 54% and profit 44%. At ₹${n0(price)} (${Math.abs(Math.round(fromPeak))}% below its 2025 high) the stock trades at ${n1(peSep28)}x our Sep-28E EPS of ₹${n1(epsSep.base)}. No broker note was standing on 30-Sep-2026, so we value it on **P/E**, the street's method for cigarette businesses. Godfrey's own one-year-forward P/E since Apr-2021 has a median of only ${n1(HX.med)}x: it was a ~7x stock in 2021-23 and a 25-45x stock in 2024-26. Times the FMCG sector factor (${SET_FACTOR}%; the cigarette peer set is too thin) that is **${MULT.base}x, {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The post-break window (since Apr-2024, ${n1(HPB.med)}x × the sector's ${pc1(pbFmcg)} same-window move = ${SENS.pb}x) gives ₹${n0(pbVal)}, still a SELL. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The tax hit Godfrey harder than ITC', p: `Q1FY27: excise ₹2,614 cr vs ₹327 cr; net revenue −19%; EBITDA −46%; cigarette segment result −54% (ITC's cigarette EBIT −35%). Godfrey "phased" its price increases to protect volume (−2% vs ITC −5%). We assume realisation per stick recovers through FY27 and rises 7% in FY28E: EBITDA ₹{{F.ebitda.0|num}} cr in FY27E and ₹{{F.ebitda.1|num}} cr in FY28E vs ₹1,585 cr in FY26.` },
    { h: 'A fifth of profit belongs to Philip Morris\'s arrangement', p: `Godfrey sells the Marlboro it makes to Philip Morris India Trading (Godfrey 24.8%), buys some back, pays PMI a royalty and sells PMI affiliates two-thirds of its leaf exports. Its share of the trading company's profit was ₹283 cr in FY26 (19% of profit) but ₹28 cr in Q1FY27 (−56%). Exports fell 42% in Q1. The growth engines of FY22-26 are partly outside Godfrey's control.` },
    { h: 'Good business, awkward owners', p: `ROCE ~30% (FY26), net cash, a ₹50 dividend and CRISIL AA+. But the founding family has fought over the 2014 trust deed since K K Modi died in 2019 (Samir Modi left the board in Sep-2024), Godfrey holds ₹759 cr of shares in the family's holding company, and cash conversion is weak (operating cash flow 57% of EBITDA in FY26).` },
    { h: 'The price assumes the boom resumes', p: `${n1(peFY28)}x FY28E EPS for a company whose EPS falls ~35% in FY27E and only returns to the FY26 level in FY29E (our estimates), against ITC at ${n1(X.P.ITC.pe)}x and VST at ${n1(X.P.VSTIND.pe)}x trailing. Godfrey is the only name in its peer group trading above its five-year P/E median (${pc1(ownDr)}); the FMCG set is ${Math.abs(SET_FACTOR)}% below its own. Dividend yield ~${n1(divYield)}%. We would buy below ~₹${n0(X.buyBelow)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter with the May price increases in full; watch realisation per stick, volume against Q2FY26\'s 1,985 million a month, and the associate\'s share.',
    'Further cigarette price rounds by ITC and Godfrey, and evidence on illicit trade after the Feb-2026 tax change.',
    'Union Budget FY28 (Feb-2027) and GST Council decisions on tobacco: another increase would reset the recovery.',
    'Leaf exports: whether the Q1FY27 fall (−42%) reverses with the new crop; Philip Morris affiliates are the main buyers.',
    'The Modi family dispute over the 2014 trust deed and any change in the promoter holding (KKMIFS 29.85%) or in Philip Morris\'s 25.1%.',
  ],
};

const sortedPeers = [...SET].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Domestic volume: +23-27% a quarter in FY26, +6% in Q4, then −2% in Q1FY27', unit: 'Million sticks a month (company)', x: QL, series: [{ name: 'Volume', values: SQ.map(z => z.volume), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations' },
      { type: 'column', title: 'The tax change in one quarter: excise up 8x, net revenue down 19%', unit: '₹ crore, consolidated', x: ['Q1FY26', 'Q1FY27'], series: [{ name: 'Excise duty', values: [q('Q1FY26').excise, q('Q1FY27').excise], fmt: 'num' }, { name: 'Revenue net of excise', values: [q('Q1FY26').revenue, q('Q1FY27').revenue], fmt: 'num' }], labels: 'all', source: 'Q1FY27 results and deck' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹338 cr (Q1FY26) to ₹182 cr (Q1FY27)', unit: 'EBITDA (₹ crore)', x: QL, series: [{ name: 'EBITDA', values: SQ.map(z => z.ebitda), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations; Screener.in' },
      { type: 'column', title: 'The Marlboro associate: from nil to ₹283 cr, then ₹28 cr in Q1FY27', unit: 'Share of Philip Morris India Trading\'s profit (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Associate share', values: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.max(0, MB.associate.share[f])), fmt: 'num' }], labels: 'all', source: 'AR FY23-FY26 consolidated P&L' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~7x in 2021-23, 25-45x in 2024-26; median ${n1(HX.med)}x since Apr-21`, unit: 'Price ÷ next full-year EPS from continuing operations (x)', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HX.med, text: `Median ${n1(HX.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (post-bonus); EPS before 24Seven losses FY22-26; GAM FY27-28E' },
      { type: 'hbar', title: `FMCG de-rated ${Math.abs(SET_FACTOR)}%; Godfrey ${pc1(ownDr)}`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'VST Industries', 'Godfrey Phillips'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => Math.round(derate[s] * 10) / 10), Math.round(derate.VSTIND * 10) / 10, Math.round(ownDr * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Godfrey Phillips', source: 'Screener.in P/E series; asof-peers.js' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹98 in FY26, ~₹{{F.eps.0|num}} in FY27E, back to ~₹{{F.eps.2|num}} by FY29E', unit: 'EPS (₹, post-bonus); FY27-29E = GAM', x: 'fin.labels', from: 'FY21', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM Research' },
      { type: 'hbar', title: 'Target, sensitivities and cross-checks vs the price', unit: '₹ per share', x: ['Bear case', 'GAM target (P/E)', 'EV/EBITDA', 'DCF', 'Post-2024 multiple', 'Bull case', 'CMP'], series: [{ name: 'Value', values: [SC.bear.tp, V.tp, Math.round(mv('ev').value), Math.round(mv('dcf').value), pbVal, SC.bull.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'GAM target (P/E)', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2b.industry, P2b.tailwind, P3.cigarettes, P3b.leaf, P3b.associate, P4.moat, p.financials, p.unitEcon, P4.quarter, p.capital, P4b.quality, p.balance, P4b.ownership(p.ownershipBase), P4b.governance, P4c.forecasts, P5.street, { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.valuationMore] }, P5b.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
  _unused: { HR, peFY28, BREAK, VOL, sa, n0, pc, F, Q1, CALYR },
};
