// SBI Funds Management report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in SBIFUNDS.ctx.js
// (ctx1 / ctx2). Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./SBIFUNDS.ctx');
const { C, F, V, n0, n1, price, mv, pem, HPElist, peNow, rating, ST, medAll, above, AMC, FW, SPE, fwdPeChart, shortDate, YRS, SQ, SA, epsSep28, aaum, shortName, VAR, VAR2, VAR3 } = X;
const P2 = require('./SBIFUNDS.part2'), P3 = require('./SBIFUNDS.part3'), P4 = require('./SBIFUNDS.part4'), P4b = require('./SBIFUNDS.part4b'), P5 = require('./SBIFUNDS.part5'), P6 = require('./SBIFUNDS.part6');
const S10 = require('../../data/raw/NAM-INDIA/research/company.json').shares10; // AMFI shares of the top ten (Nippon analyst-day deck, 31-Aug-2026)
const P = C.profile, sep = VAR[0], four = VAR[1], noUti = VAR[2], big = VAR[3], tgt = VAR[4], own = VAR[5];
const core = VAR2[0], mkt = VAR2[1], mosl = VAR2[2], jef = VAR2[3], emk = VAR2[4];
const sh10 = name => S10.rows.find(r => r[0] === name).slice(1);

const cover = {
  headline: 'India\'s largest fund house, priced in line with the listed AMCs: HOLD',
  lead: `SBI Funds Management runs India's largest mutual fund (QAAUM ₹${n0(P.qaaumBn)} bn, ${P.qaaumShare}% of the industry, down from 17.69% in Jun-2023), sells through SBI's ${n0(P.sbiBranches)} branches, earns a ~36 bp fee yield at an ~80% EBITDA margin and has no debt. It listed on 21-Jul-2026 through SBI's and Amundi's ₹9,795 cr offer for sale at ₹574, and closed at ₹${price} on 30-Sep-2026. **Thin own history:** with ten weeks of trading there is no usable own P/E median, so under the house rule the multiple is the listed AMCs' median one-year-forward P/E on 30-Sep-2026 (${n1(SPE.med)}x FY28E; HDFC, Nippon, UTI, ABSL, ICICI Prudential). The street values it on **P/E on FY28E (39-42x reported or core)**. We apply **${pem.base}x to Sep-28E EPS of ₹${n1(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}**, below all ${above} dated targets (median ₹${n0(medAll)}). Since listing the stock has traded at a median ${n1(HPElist.med)}x FY28E (₹${n0(own.tp)}, ${own.rating}). DCF ₹${n0(V.intrinsicTp)}; EV/EBITDA ₹${n0(mv('ev').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The widest reach, but losing share', p: `QAAUM share ${sh10('SBI').join('% → ')}% (Jun-23, Mar-26, Jun-26), mostly in low-fee passives and debt; MF QAAUM +${P.qaaumGrowth}% in the year to Jun-2026 against the industry's ~${P.industryGrowth}%. SBI branches bring ~${P.chSbiAll}% of AUM and ~${P.chSbiEquity}% of active equity; B-30 cities ${P.b30Share}%.` },
    { h: 'Yield rising on mix, costs low per rupee', p: `Fee yield ${SA.slice(-4).map(a => a.yieldBps).join(' → ')} bps (FY23-26) and ${SQ.at(-1).yieldBps} bps in Q1FY27 as equity and arbitrage replace passives and liquid funds; the 2026 expense-ratio cut was passed to distributors ("net neutral or positive", call). Opex ~${n1(SA.at(-1).opexBps)} bps of AUM. We model ${X.yld.join(' / ')} bps and EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}.` },
    { h: `EPS growth of ~${Math.round(X.epsCagr)}% a year`, p: `Average AUM +${X.AS.revenueBuild.aaumGrowthPct.join('% / +')}% in FY27-29E; EPS +{{F.epsGrowth.0|pct}}, +{{F.epsGrowth.1|pct}}, +{{F.epsGrowth.2|pct}}. Treasury income (₹${n0(C.fy26.otherIncome)} cr in FY26) normalises to a 7.5% return on a book reduced by the FY26 special dividend. Our FY28E EPS is ~${Math.round((1 - F.eps[1] / X.MO.FY28E.eps) * 100)}% below MOSL's and ~${Math.round((1 - F.eps[1] / X.EK.FY28E.eps) * 100)}% below Emkay's.` },
    { h: 'Why the gap with the street', p: `The multiple. ${pem.base}x is the AMC set's forward median; the price pays ${n1(X.peSep)}x Sep-28E. The street's 39-42x on our EPS gives ₹${n0(jef.tp)}-${n0(emk.tp)}; the big three's ${n1(big.raw)}x gives ₹${n0(big.tp)}. SBI has the leaders' scale but not their yield or share trend, so we take the median. It is a HOLD while the price is between ~₹${n0(X.buyBelow)} and ~₹${n0(X.sellAbove)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
    { k: 'Thin own history', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): AUM, yield, training and employee costs, and treasury income.',
    'Monthly and quarterly AMFI data: market share (15.12% in Jun-2026), active-equity and SIP flows, passives.',
    'The first shareholding filings after listing, and any sale by SBI or Amundi toward the 25% public float.',
    'SEBI action on expense ratios or commissions; the GST appeal; the GIFT City fund\'s liquidation.',
    'Equity markets, which drive both AUM and treasury income.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Average AUM: 2.4x in five years', unit: 'Annual average MF AUM (₹ bn); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'AAAUM', values: [...SA.map(a => a.aaumBn), ...aaum.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'MOSL (31-Aug-2026) p.38; GAM estimates' },
      { type: 'line', title: 'Fee yield up from 28.5 to 36.3 bps on mix', unit: 'Revenue ÷ average AUM (bps); FY27-29E GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Yield', values: [...SA.map(a => a.yieldBps), ...X.yld], fmt: 'n1' }], labels: 'all', min: 20, max: 40, source: 'RHP, MOSL; GAM arithmetic and estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Market share: SBI down, ICICI up', unit: 'QAAUM share of industry (%)', x: S10.head.slice(1), series: ['SBI', 'ICICI Prudential', 'HDFC', 'Nippon India'].map(n => ({ name: n, values: sh10(n), fmt: 'pct' })), labels: 'last', min: 5, max: 20, source: 'Nippon Life India AMC analyst-day deck, 31-Aug-2026, p.5 (AMFI)' },
      { type: 'column', title: 'Treasury income swings with markets', unit: 'Other income by quarter, standalone (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Other income', values: SQ.map(q => q.otherIncome), fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck; RHP (Q2-Q3FY26 not published)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: median ${n1(HPElist.med)}x, ${n1(peNow)}x on 30-Sep`, unit: 'Price ÷ FY28E EPS (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: SPE.med, text: `AMC set median: ${n1(SPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in and NSE prices (daily); GAM estimates' },
      { type: 'hbar', title: 'The multiple comes from the listed AMCs', unit: 'Price on 30-Sep-26 ÷ FY28E EPS (x)', x: ['SBIFUNDS', ...AMC].map(shortName), series: [{ name: 'P/E FY28E', values: [peNow, ...AMC.map(s => FW[s].pe)].map(v => Math.round(v * 10) / 10), fmt: 'x' }], labels: 'all', highlight: shortName('SBIFUNDS'), source: 'NSE closes; GAM published models' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'MOSL and Emkay notes; Business Today (Equirus, Jefferies) and press reports (BofA, HSBC)' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'AUM 10% lower', 'Sep-28E set median', 'Fee yield −1 bp', 'Four AMCs', 'GAM base', 'Our AMC targets', 'Core P/E', 'Since listing', 'Without UTI', 'MOSL earnings', 'Jefferies 40x core', 'Big three', 'MOSL 42x core', 'Emkay 39x'], series: [{ name: 'Target', values: [X.SC.bear.tp, VAR3[2].tp, sep.tp, VAR3[1].tp, four.tp, V.tp, tgt.tp, core.tp, own.tp, noUti.tp, VAR3[0].tp, jef.tp, big.tp, mosl.tp, emk.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.fees, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
