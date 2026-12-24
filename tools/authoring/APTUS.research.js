// Aptus report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in APTUS.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./APTUS.ctx');
const { F, V, C, n0, n1, n2, pc, price, pbMult, bvSep28, PBL, PB12, fwdPb, fwdPbNow, trailPb, rating, ST, Q1, mv, P, HFC, shortName, facL, SENS, CONS } = X;
const P2 = require('./APTUS.part2'), P3 = require('./APTUS.part3'), P4 = require('./APTUS.part4'), P5 = require('./APTUS.part5'), P6 = require('./APTUS.part6');
const ke = V.ke;

const cover = {
  headline: `One of India's most profitable lenders at the bottom of its valuation range: ~20% ROE on 1.6x debt to equity, at ${n1(fwdPbNow)}x forward book. We initiate at ${rating}; asset quality is the thing to watch.`,
  lead: `Aptus Value Housing Finance lends ₹9-10 lakh at a time to self-employed, low-income families in small-town South India, secured on their homes: ₹${n0(Q1.aum)} cr of AUM in Jun-2026, ~70% in the housing-finance company and ~30% in its small-business NBFC. It earns a ~17% yield, a ~9% spread and a 7.9% return on assets, and with borrowings only 1.6x equity it still makes a ~20% ROE. Its private-equity backer, WestBridge, sold out in 2025; the stock has since fallen ~30% as growth slowed to ~21% and bad loans crept up (gross NPA ${Q1.gnpa}%). The street values Aptus on **P/B on FY28E book (2.6-2.7x)**. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E and ROE of ~20% ({{F.roe.0|pct}} in FY27E). Applying **${pbMult}x to Sep-28E book of ₹${n1(bvSep28)}** (its own ${PBL.med}x median forward P/B since listing, adjusted for the ${pc(facL)} move in housing-finance multiples over the same years) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** Justified P/B (₹${n0(mv('jpb').value)}) and residual income (₹${n0(mv('ri').value)}) agree; at ₹${n0(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct}}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. Flag: on the last 12 months alone the multiple would be ${SENS[1].mult}x (₹${n0(SENS[1].tp)}).`,
  arguments: [
    { h: 'Exceptional economics, built on underwriting informal incomes', p: 'A 17% portfolio yield, an 8.0% cost of borrowing, opex of 2.7% of AUM and credit cost of ~0.5% give a pre-tax ROA of ~10% (FY26). ROE has risen every year from 14.5% (FY21) to 20.1% (FY26). Few Indian lenders of any size earn this.' },
    { h: 'Growth slowed by choice and is recovering', p: `AUM growth fell from ~30% to 21% after Aptus stopped lending below ₹7 lakh (Jul-2025) and cut rates on some tickets. Disbursements rose ${Q1.disbGrowth}% in Q1FY27 and 25% in July; 33 branches opened in Q1. Guidance is 22-24% for FY27; we model {{F.aumGrowth.0|pct}}.` },
    { h: 'Asset quality is drifting the wrong way', p: `Gross NPA rose from 1.19% to ${Q1.gnpa}% in five quarters and 30+ DPD to ${Q1.dpd30}%, driven by the small-business NBFC (collection efficiency ${Q1.ceNbfc}%, credit cost ${Q1.creditCostNbfc}% in Q1). Provision cover is thin (25% of Stage 3). We model credit cost of {{F.creditCost.0|n2}}% in FY27, near the top of the guided range; the bear case adds 35bp.` },
    { h: `Valuation: ${n1(fwdPbNow)}x forward book against a ${PBL.med}x median`, p: `The stock trades at ${n1(trailPb)}x trailing book and ~9x forward earnings, below Aavas, Home First and Aadhar on P/E despite the highest ROE in the group. Our ${pbMult}x Sep-28E book is below every broker's multiple and gives {{dcf.tp|inr}}; the street median target is ₹${CONS.medianTp}. The risk is that the five-year de-rating is permanent.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on AUM)', 'nim', 'pct'], ['Credit cost (% of AUM)', 'creditCost', 'n2'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first separate HFC and NBFC asset-quality data; whether June\'s NBFC collection slip reversed as management said.',
    'AUM growth against the 22-24% guidance as the 60-70 new branches (33 opened in Q1) start lending.',
    'Detail on the new NBFC lending products, promised with Q2.',
    'The assignment margin: management expects it to fall from 23% to 12-15% of off-book AUM.',
    'Any capital return: Aptus has 71% CRAR and pays out ~25%.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QK = C.quarterlyKpis;
const hfcPb = [...HFC, 'APTUS'].map(s => P[s]).sort((a, c) => c.roe - a.roe);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'AUM: ₹4,068 cr to ₹13,107 cr in five years, ~20% a year ahead', unit: 'AUM at March (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Andhra Pradesh and Tamil Nadu are three-quarters of the book', unit: 'AUM by state, Mar-2026 (₹ crore)', x: X.SG.states.map(s => s.state), series: [{ name: 'AUM', values: X.SG.states.map(s => s.FY26), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation p14' },
    ] },
    { pair: [
      { type: 'line', title: 'ROE up every year to ~20%, well above a 13% cost of equity', unit: 'Return on average equity (%); red line = our cost of equity', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, lines: [{ v: ke, text: `Cost of equity ${n1(ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'line', title: 'But bad loans have crept up for five quarters', unit: 'Gross and net NPA (% of loans), quarter-end', x: QK.map(q => q.q), series: [{ name: 'Gross NPA', values: QK.map(q => q.gnpa), fmt: 'n2' }, { name: 'Net NPA', values: QK.map(q => q.nnpa), fmt: 'n2' }], labels: 'all', min: 0, max: 2.5, source: 'Emkay (2-Aug-2026); Q1FY27 call' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Highest ROE among housing-finance companies', unit: 'ROE FY26 (%)', x: hfcPb.map(p => shortName(p.symbol)), series: [{ name: 'ROE', values: hfcPb.map(p => Math.round(p.roe * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Aptus Value Housing', source: 'Screener.in (FY26 profit ÷ average net worth)' },
      { type: 'hbar', title: 'Yet cheaper than its affordable peers on earnings', unit: 'Trailing P/E at the 30-Sep-2026 close (x)', x: hfcPb.map(p => shortName(p.symbol)), series: [{ name: 'P/E', values: hfcPb.map(p => Math.round(p.pe * 10) / 10), fmt: 'x' }], labels: 'all', highlight: 'Aptus Value Housing', source: 'Screener.in (scaled to the NSE close), GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${PBL.max}x after listing, ${n1(fwdPbNow)}x now`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult.toFixed(1)}x`, x: fwdPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: PBL.med, text: `Median since listing: ${PBL.med}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker.replace(/ (Global|Capital|Direct)$/, '')), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports (May to Aug-2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
