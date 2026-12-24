// NSE (544937) report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in 544937.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./544937.ctx');
const { C, F, V, n0, n1, n2, mv, pem, peNow, peSep, rating, ST, medAll, medPost, minSt, maxSt, shortDate, YRS, SA, SQ, multForBuy, multForSell, epsCagr, VAR, VAR2, VAR3,
  buyBelow, sellAbove, epsSep28, price, medPe, FWD, PM, shortName, closes, RB, cashRev, futRev, optRev, LISTED, trailingPe, trailMed } = X;
const P2 = require('./544937.part2'), P3 = require('./544937.part3'), P4 = require('./544937.part4'), P4b = require('./544937.part4b'), P5 = require('./544937.part5'), P6 = require('./544937.part6');
const ALLV = [...VAR, ...VAR2, ...VAR3], fv = re => ALLV.find(v => re.test(v.name));
const mcx = fv(/MCX\)$/), amsec = fv(/Asian/), sepPeers = fv(/Sep-28E EPS instead/), opt = fv(/Options premium/), macq = fv(/Macquarie/), emkay = fv(/Emkay's 38x/);
const Q1 = C.q1fy27, P = C.profile, sh = SQ.find(q => q.q === 'Q1FY27');
const settleTotal = C.settlements.reduce((s, x) => s + x.amountCr, 0);

const cover = {
  headline: 'The toll road of Indian trading, priced in line with its peers',
  lead: `NSE runs ~${Math.round(Q1.share.cash)}% of India's cash-equity trading and ${n1(Q1.share.fut)}% of equity futures (Q1FY27), owns the Nifty indices and earns a normalised EBITDA margin of ~77% with no debt. But ~60% of revenue is index options, where SEBI's rules have handed share to BSE: NSE's share of options premium fell from 96.9% (FY24) to ${n1(Q1.share.optPremium)}% (Q1FY27). It listed on BSE on ${shortDate(LISTED)} after an offer for sale; **with five closes by 30-Sep-2026 it has a thin own history**, so we value it on **the listed market-infrastructure set's median forward P/E at the 30-Sep close (${n1(medPe)}x FY28E) → ${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)}: target {{dcf.tp|inr}} ({{dcf.upside|chg}} from the BSE close of ₹${price}). We initiate with ${rating}.** The street (₹${n0(minSt)}-${n0(maxSt)}, median ₹${n0(medAll)}) pays 35-40x; the EV/EBITDA cross-check gives ₹${n0(mv('ev').value)} and the DCF ₹${n0(mv('dcf').value)}. The HOLD is close to the SELL line: on the peers' Sep-28E EPS or with 10% less options volume it is a SELL (₹${n0(sepPeers.tp)}, ₹${n0(opt.tp)}); at MCX's ${n1(PM.MCX.pe)}x or AMSEC's 40x a BUY (₹${n0(mcx.tp)}, ₹${n0(amsec.tp)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A dominant, cash-rich franchise', p: `~${Math.round(Q1.share.cash)}% of cash turnover, ~${Math.round(Q1.share.fut)}% of futures, ${P.niftyIndices} Nifty indices with ₹${P.passiveAumLakhCr} lakh crore of passive money tracking them, ${n0(P.racks)} colocation racks (${n0(P.racksPrev)} a year earlier). FY26 normalised EBITDA margin ${n1(C.fy26.normEbitdaMargin)}%; own net cash ~₹${n0(X.ownCash0)} cr; dividend ₹${C.fy26.dps} a share.` },
    { h: 'Options share is the swing factor', p: `Options were ${Math.round(C.fy26.opt / C.fy26.revenue * 100)}% of FY26 revenue. One weekly expiry per exchange and BSE's Thursday slot took NSE's premium share to ${n1(Q1.share.optPremium)}%. We assume share keeps slipping: options revenue ₹${optRev.map(n0).join(' / ')} cr (FY27-29E).` },
    { h: `Earnings: ~${Math.round(epsCagr)}% a year once one-offs are stripped out`, p: `Reported profit is noisy (settlements of ~₹${n0(settleTotal)} cr in all, stake-sale gains, a labour-code charge). From a normalised FY26 EPS of ~₹${n2(X.normEps26)}, we forecast ₹${F.eps.map(n2).join(' / ')} (FY27-29E), ~${Math.round(epsCagr)}% a year.` },
    { h: 'Fair, not cheap', p: `${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS against a peer median of ${n1(medPe)}x on the same basis; ${n1(trailingPe)}x trailing against ${n1(trailMed)}x. A BUY needs ~${n1(multForBuy)}x Sep-28E or a price below ~₹${n0(buyBelow)}; it is a SELL above ~₹${n0(sellAbove)} (${n1(multForSell)}x).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Thin own history (listed Sep-2026)', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): NSE\'s first results as a listed company, and whether options share holds near Q1FY27\'s 68.5%.',
    'SEBI decisions on index derivatives (weekly expiries, contract sizes, position limits) and on exchange fees.',
    'Monthly market-share data for options premium, cash and futures turnover.',
    'Further settlements or orders in pending regulatory and criminal proceedings (alleged; listed in the RHP).',
    'End of the post-IPO lock-in on pre-issue shares: possible sales by large holders.',
  ],
};

const yrs = ['FY24', 'FY25', 'FY26', ...YRS];
const nonTxn = a => a.listing + a.racks + a.connectivity + a.dataFeed + a.licensing + a.clearing + a.incInv + a.othersOp;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue: options are ~60%', unit: 'Revenue by line (₹ crore); FY27E-29E GAM', x: yrs, series: [
        { name: 'Options', values: [...SA.map(a => a.opt), ...optRev].map(Math.round), fmt: 'num' },
        { name: 'Cash and futures', values: [...SA.map(a => a.cash + a.fut), ...cashRev.map((c, i) => c + futRev[i])].map(Math.round), fmt: 'num' },
        { name: 'Listing, data, colocation, clearing and other', values: [...SA.map(a => nonTxn(a) + a.otherTxn), ...RB.nonTxn.map((v, i) => v + RB.otherTxn[i])].map(Math.round), fmt: 'num' }], minLabel: 900, source: 'Abridged prospectus KPIs; GAM estimates' },
      { type: 'line', title: 'NSE\'s share of options premium: 97% to 68%', unit: 'Share of equity options premium traded in India (%)', x: ['FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Share', values: [...SA.map(a => a.optShare), Q1.share.optPremium], fmt: 'pct' }], labels: 'all', min: 50, max: 100, source: 'RHP pp.182-189' },
    ] },
    { pair: [
      { type: 'column', title: 'Cash-market turnover keeps rising', unit: 'Cash ADTV (₹ crore a day)', x: ['FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Cash ADTV', values: [...SA.map(a => a.cashAdtv), sh.cashAdtv].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Abridged prospectus; RHP' },
      { type: 'hbar', title: `SEBI settlements: ~₹${n0(settleTotal)} cr`, unit: 'Settlement amounts (₹ crore; NSE and NSE Clearing)', x: C.settlements.map(s => s.what.split(/[(:]/)[0].trim()), series: [{ name: 'Amount', values: C.settlements.map(s => Math.round(s.amountCr)), fmt: 'num' }], labels: 'all', source: 'RHP; SEBI settlement orders' },
    ] },
    { pair: [
      { type: 'hbar', title: `Forward P/E at the 30-Sep close: peer median ${n1(medPe)}x`, unit: 'Price ÷ GAM FY28E EPS (x)', x: [...FWD.map(shortName), 'NSE'], series: [{ name: 'Forward P/E', values: [...FWD.map(s => Math.round(PM[s].pe * 10) / 10), Math.round(peNow * 10) / 10], fmt: 'x' }], labels: 'all', highlight: 'NSE', lines: [{ v: medPe, axis: 'x', text: `Median ${n1(medPe)}x`, color: '#cf8f1f' }], source: 'GAM published models; BSE close' },
      { type: 'line', title: 'Five closes since listing: below the ₹1,818 first close', unit: 'BSE close (₹)', x: closes.map(c => shortDate(c[0])), series: [{ name: 'Price', values: closes.map(c => c[1]), fmt: 'inr' }], labels: 'all', min: 1740, max: 1830, source: `Screener.in (BSE); BSE bhavcopy. Our target ₹${n0(V.tp)}` },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Press summaries of broker notes (Jul-Sep 2026); post-listing median ₹${n0(medPost)}` },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'Peers on Sep-28E EPS', 'Macquarie 29.5x', 'Options volume −10%', 'GAM base', 'Emkay 38x', 'AMSEC 40x', 'MCX\'s multiple', 'Bull case'], series: [{ name: 'Target', values: [X.SC.bear.tp, sepPeers.tp, macq.tp, opt.tp, V.tp, emkay.tp, amsec.tp, mcx.tp, X.SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.options, P3.other, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
