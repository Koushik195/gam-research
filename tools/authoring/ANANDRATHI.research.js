// Anand Rathi Wealth report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in ANANDRATHI.ctx.js (ctx1 / ctx2).
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./ANANDRATHI.ctx');
const { C, V, A, b, n0, n1, n2, pc, Q1, FY26, price, mv, pem, FM, HPE24, HPE12, HPEpre, peNow, peSep, rating, ST, medAll, sectorPe, drPe, BASE, AMC, CM, fwdPeChart, shortDate, YRS, SA, epsSep28, shortName, VAR, VAR2, multForBuy, multForSell, MO, CB, patPreEsop, patPreCagr } = X;
const P2 = require('./ANANDRATHI.part2'), P3 = require('./ANANDRATHI.part3'), P4 = require('./ANANDRATHI.part4'), P4b = require('./ANANDRATHI.part4b'), P5 = require('./ANANDRATHI.part5'), P6 = require('./ANANDRATHI.part6');
const P = C.profile, w24 = VAR[3], l12 = VAR[4], wealth = VAR[5], noMove = VAR[11], pre = VAR2[0], mkt = VAR2[1], mo50 = VAR2[2];
const SETS = ['ANANDRATHI', ...BASE, ...AMC, ...CM];

const cover = {
  headline: 'A fast-growing, capital-light wealth manager priced at ~70x FY28E earnings; even the post-re-rating multiple says SELL',
  lead: `Anand Rathi Wealth advises ${n0(P.families)} wealthy Indian families (mostly with ₹5-50 cr) on AUM of ₹${n0(P.aumCr)} cr (+${Math.round((P.aumCr / P.aumPrevCr - 1) * 100)}% YoY, Jun-2026). It earns a ~1% yearly trail on mutual funds (43% of FY26 revenue) and an up-front margin on Nifty-linked structured products, mostly issued by the group NBFC (56%). Revenue from operations rose ${Math.round((Q1.revOps / Q1.revOpsPrev - 1) * 100)}% in Q1FY27 and the company's adjusted profit ${Math.round((Q1.patAdj / Q1.patPrev - 1) * 100)}%; reported profit also carries fair-value gains on a group stake and, from FY26, a ₹388 cr ESOP grant to its two top executives that cuts FY27E reported EPS. On 30-Sep-2026 it traded at ${n1(peNow)}x FY28E EPS against a median of ${n1(FM.median)}x since Jun-2022. The street (MOSL) values it on **P/E on FY28E (50x)**. The house rule gives **${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from ₹${n0(price)}), ${rating}**, below MOSL's SELL at ₹1,700 (street median incl. Bernstein's stale note ₹${n0(medAll)}). **Flag: regime break.** The stock re-rated from ~${n1(HPEpre.med)}x forward before Apr-2024 to ${n1(HPE24.med)}x since; on the post-re-rating window the target is ₹${n0(w24.tp)} (still SELL), the value we would underwrite. P/B ₹${n0(mv('pb').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A disciplined franchise that keeps its clients', p: `AUM lost to client attrition was ${P.attritionPctAum}% (Q1FY27); families ${n0(P.familiesPrev)} → ${n0(P.families)} and RMs ${P.rmsPrev} → ${P.rms} in a year; net flows ₹${n0(FY26.netFlows)} cr in FY26. ROE ${n1(A.roe[b])}% with almost no capital needs. FY26 adjusted profit ₹${FY26.patAdj} cr beat the ₹375 cr guidance; FY27 guidance ₹460 cr.` },
    { h: 'Half the revenue rests on group-issued structured products', p: `Other-products revenue ₹${FY26.ofpRev} cr in FY26 on ₹${n0(FY26.rptPurchasesSpCr)} cr of structured products bought from related parties; Q1FY27 primary issuance ₹${n0(Q1.mldPrimary)} cr, ₹${n0(Q1.mldPrimaryGroup)} cr of it from group companies. The yield on these products fell from 2.4% (FY23) to 1.8% (FY26).` },
    { h: 'Reported EPS dips, then compounds', p: `Reported EPS ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} (FY27-29E) after an ESOP charge of ₹${CB.esopCharge.join(' / ')} cr; profit before ESOP ₹${patPreEsop.map(n0).join(' / ')} cr (+${Math.round(patPreCagr)}% a year). MOSL's FY28E EPS is ₹${MO.FY28E.eps} (ours ₹{{F.eps.1|n2}}). We forecast no fair-value gains.` },
    { h: 'The multiple carries the call', p: `${pem.base}x is the ${n1(FM.median)}x median lifted by the set's +${Math.round(sectorPe)}%. A HOLD needs ${n1(multForSell)}x Sep-28E and a BUY ${n1(multForBuy)}x; the price pays ${n1(peSep)}x. MOSL's 50x gives ₹${n0(mo50.tp)}; the company's own pre-ESOP basis ₹${n0(pre.tp)}; only the last 12 months' ~${Math.round(HPE12.med)}x (₹${n0(l12.tp)}) or the market multiple (₹${n0(mkt.tp)}) gives a HOLD.` },
  ],
  keyRows: [['Revenue from operations (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (Q1 came nine days after the quarter end): net flows, structured-product issuance and progress against the ₹460 cr adjusted-profit guidance.',
    'The first ESOP 2025 tranche vests on 12-Jan-2027 (2,48,000 options before the bonus); the charge runs ~₹15 cr a month until then.',
    'Fair-value revaluation of the ARGFL stake every six months: it moves reported profit, not ours.',
    'Promoter holding: any further sale by the promoter group after the 29-May-2026 sale.',
    'New businesses: the AMC licence application, UK operations and GIFT City.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'AUM: 4.5x since FY21', unit: 'Closing AUM (₹ \'000 crore)', x: [...SA.map(a => a.fy), 'Q1FY27'], series: [{ name: 'AUM', values: [...SA.map(a => Math.round(a.aum / 100) / 10), Math.round(P.aumCr / 100) / 10], fmt: 'n1' }], labels: 'all', source: 'Company decks FY21-Q1FY27' },
      { type: 'column', title: 'Revenue: structured products overtook mutual funds', unit: 'Revenue from operations (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Mutual funds', values: SA.map(a => Math.round(a.mfRev)), fmt: 'num' }, { name: 'Other financial products', values: SA.map(a => Math.round(a.ofpRev)), fmt: 'num' }], labels: 'all', source: 'Company decks FY21-FY26' },
    ] },
    { pair: [
      { type: 'line', title: 'Yields: MF steady, structured products down', unit: 'Revenue ÷ average AUM (%); GAM arithmetic', x: SA.slice(1).map(a => a.fy), series: [{ name: 'Mutual funds', values: SA.slice(1).map(a => a.mfYield), fmt: 'n2' }, { name: 'Other products', values: SA.slice(1).map(a => a.ofpYield), fmt: 'n2' }], labels: 'all', min: 0, max: 3, source: 'Company decks; GAM arithmetic' },
      { type: 'column', title: 'Profit before and after the ESOP charge', unit: '₹ crore; FY27-29E GAM', x: ['FY26', ...YRS], series: [{ name: 'Reported (our basis)', values: [Math.round(A.pat[b]), ...X.F.pat.map(Math.round)], fmt: 'num' }, { name: 'Before ESOP, no fair-value gains', values: [Math.round(FY26.patAdj), ...patPreEsop.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~${Math.round(HPEpre.med)}x before Apr-2024, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: FM.median, text: `Median: ${n1(FM.median)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (bonus-adjusted); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Anand Rathi re-rated more than its set', unit: 'Trailing P/E on 30-Sep-26 vs median since 14-Jun-2022 (%)', x: SETS.map(shortName), series: [{ name: 'Move', values: SETS.map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Anand Rathi Wealth', source: 'Screener.in; GAM Research (broking and wealth set = base; AMC and capital-market sets = sensitivities)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (third-party views on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'MOSL 10-Jul-2026; Bernstein 24-Jul-2025 (press summary, stale)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'No sector move', 'GAM base', 'MOSL 50x', 'Pre-ESOP EPS', 'Since Apr-2024', 'Market multiple', 'Last 12 months'], series: [{ name: 'Target', values: [X.SC.bear.tp, noMove.tp, V.tp, mo50.tp, pre.tp, w24.tp, mkt.tp, l12.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.mf, P3.sp, P3.recon, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
