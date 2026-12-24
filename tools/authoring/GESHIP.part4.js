// GE Shipping report, part 4: our forecasts, the street, and the valuation derivation (P/B, house rule). The factor table,
// regime-break check, sensitivities, NAV cross-check, how firm, scenarios and the DCF are in part4a.
const X = require('./GESHIP.ctx');
const { streetBlocks } = require('./valuation-blend');
const { C, D, F, A, AS, b, n0, n1, n2, pc1, rup, ASOF_TXT, price, mv, epsSep28, ebSep28, peMult, evMult, pbMult, bvSep28, ncSep28, HPB, HPE, HEV, byFy, PB5, PE5, TROUGH, FM, rating, ST, medTp, NOM, shortDate, k, PATCH } = X;
const yrs = ['FY26', ...F.years], last = i => (i === 0 ? null : i - 1);
const col = (act, fc, f = n0) => [f(act), ...fc.map(f)];
const OIb = F.otherIncome.map((v, i) => v - AS.otherIncome[i]);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n0(F.eps[0])} in FY27E at the peak, then ₹${n0(F.eps[1])} and ₹${n0(F.eps[2])} as rates ease`,
  blocks: [
    { p: `We do not try to call freight rates quarter by quarter. Our base case keeps FY27E close to what Q1 has shown (Q1FY27 operating revenue ₹${n0(C.q1fy27.lines.opRev)} cr in the company's format, ₹2,005 cr on Screener, and profit ₹${n0(C.q1fy27.lines.pat)} cr; 46-61% of Q2 shipping days already fixed by the Q1 call) and then assumes rates fall as the order book delivers: revenue ${AS.revenueGrowth.map(v => (v > 0 ? '+' : '') + v).join(' / ')}% and EBITDA margin ${AS.ebitdaMargin.join(' / ')}% in FY27-29E. FY29E revenue of ₹${n0(F.sales[2])} cr is still above FY26 (₹${n0(A.sales[b])} cr): we assume a normal market, not a slump; the bear case covers a slump.` },
    { exhibit: { type: 'table', title: 'Forecast summary (consolidated, ₹ crore)', head: ['', ...yrs], rows: [
      ['Revenue from operations', ...col(A.sales[b], F.sales)],
      ['Growth', ...col(A.salesGrowth[b], F.salesGrowth, v => pc1(v))],
      ['EBITDA', ...col(A.ebitda[b], F.ebitda)],
      ['EBITDA margin', ...col(A.ebitdaMargin[b], F.ebitdaMargin, v => `${n1(v)}%`)],
      ['Depreciation', ...col(A.dep[b], F.dep)],
      ['Other income (incl. ship-sale gains)', ...col(A.otherIncome[b], F.otherIncome)],
      ['Interest', ...col(A.interest[b], F.interest)],
      ['Tax', ...col(A.pbt[b] - A.pat[b], F.tax)],
      { hl: true, cells: ['**Profit after tax**', ...col(A.pat[b], F.pat).map(v => `**${v}**`)] },
      ['EPS (₹)', n1(A.eps[b]), ...F.eps.map(n1)],
      ['Dividend + buyback per share (₹)', n1(A.dps[b]), ...F.dps.map(n1)],
      ['Book value per share (₹)', n0(A.bvps[b]), ...F.bvps.map(n0)],
      ['Net cash incl. investments', n0(-A.netDebt[b]), ...F.treasury.map(n0)],
      ['ROE', `${n1(A.roe[b])}%`, ...F.roe.map(v => `${n1(v)}%`)],
    ], source: `Screener.in (FY26, consolidated); GAM estimates. FY26 EPS is restated to ₹${n2(A.eps[b])} on the ${n2(PATCH.SHARES)} cr shares left after the buyback to 30-Sep (reported ₹206.11 on ${n2(PATCH.SHARES_AR)} cr); our model holds shares at that level. Net cash here is Screener cash + investments − borrowings (₹6,816 cr at Mar-26); the company reports its own net cash on a slightly different definition: ₹6,967 cr at Mar-26 (Q4FY26 deck) and ₹8,056 cr at Jun-26. FY26 dividend ₹35.5 is Screener's figure; the company declared ₹35.10.` } },
    { exhibit: { type: 'table', title: 'Other income build (₹ crore)', head: ['', ...F.years], rows: [
      [`Interest on net cash at ${AS.treasuryYield[0]}% of the opening balance`, ...OIb.map(n0)],
      ['Gains on selling ships (assumed)', ...AS.otherIncome.map(n0)],
      { hl: true, cells: ['**Other income**', ...F.otherIncome.map(v => `**${n0(v)}**`)] },
    ], source: `GAM estimates. FY25-26 ship-sale gains were ₹490 cr and ₹441 cr, Q1FY27 ₹${n0(C.q1fy27.lines.shipSaleGain)} cr.` } },
    { callout: `**Two things to read with care.** (1) FY27E "dividend" per share (₹${n1(F.dps[0])}) includes the ₹${n1(PATCH.BUYBACK_CR)} cr spent on the buyback to 30-Sep (~₹${n1(PATCH.BUYBACK_CR / PATCH.SHARES)} a share), because our model has one line for cash returned; the ordinary dividend we expect is ~₹${n0((F.dividends[0] - PATCH.BUYBACK_CR) / PATCH.SHARES)}. The rest of the buyback (at least ₹675 cr in total must be spent under SEBI rules, up to ₹900 cr) is not modelled; spending it would cut net cash by ₹400-640 cr and the share count by ~2-3%, leaving book per share and our target almost unchanged. (2) We found no broker EPS forecasts dated on or before ${ASOF_TXT}, so there is no "GAM vs street" earnings comparison; Nomura's note was reported without its EPS.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view & critiques', kicker: 'Street view', title: `The street: one dated view, Nomura Buy ₹${n0(medTp)} on net asset value; the critics say these are peak earnings`,
  blocks: [
    { p: rup(D.street.method) },
    { exhibit: { type: 'table', title: 'What the bears say, and our view', head: ['Critique', 'Our view'], wide: [0, 1], rows: D.critiques.map((c, i) => [rup(c), [
      `Agree. Our FY28-29E EPS (₹${n0(F.eps[1])} / ₹${n0(F.eps[2])}) are a quarter to a third below FY27E; we value book, not peak EPS.`,
      `Partly. The cash is a cushion and a call option on cheap ships; we show a sensitivity that values it at 100% (₹${n0(X.EXCASH.v)}).`,
      `Agree on P/E. On P/B the stock is at ${n2(X.pbImplied)}x our Sep-28E book vs a median ${n2(HPB.med)}x since Apr-2021.`,
    ][i] || '–']), source: 'Press and broker commentary to 30-Sep-2026; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}, ${rating}; valuing the cash at face gives ~₹${n0(X.EXCASH.v)}, still no BUY`,
  blocks: [
    ...streetBlocks('GESHIP', {
      rating, noOurEps: true,
      streetIntro: `The street values GE Shipping on **net asset value**: Nomura (28-Sep-2026) at 0.75x Sep-28E ex-cash NAV plus net cash, and management reports a NAV range every quarter. We cannot rebuild a NAV history (ship valuations are published only as a quarterly range, and broker valuations are not in our data), so we use the house rule on the closest yardstick we can measure every week since 2021: **price-to-book**, rolled to Sep-28E book (half FY28E, half FY29E). NAV is a cross-check below, as in our realty reports.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.verified ? '' : ' *'}`, s.rating, s.tp, s.method, rup(s.multiple), s.on, rup(s.thesis)]),
      ourThesis: `P/B on the house rule: ${pbMult}x Sep-28E book; NAV as a cross-check`,
      streetSource: D.street.sources.join('; ') + '. * = press report, not verified against the note.',
      derivationTitle: `Our multiple: ${pbMult}x Sep-28E book (₹${n0(bvSep28)}) = ₹${n0(pbMult * bvSep28)}, rounded to {{dcf.tp|inr}}`,
      derivationIntro: 'House rule (PLAYBOOK 4 and 7c): the company\'s own median one-year-forward multiple since Apr-2021, adjusted only by how far the sector has moved against its own five-year median; P/B rounded to 0.05x. No uplift, no blend.',
      derivation: [
        ['1. Trough and turnaround checks', `Forward EPS never fell below half the prior three-year peak (${TROUGH.filter(t => t.y >= 'FY22').map(t => `${t.y} ${Math.round(t.ratio * 100)}%`).join(', ')}); a profit every year since FY20: no trough years, no turnaround. Book rose every year.`, 'Full window since Apr-2021'],
        ['2. Own forward P/B since Apr-2021', `Median ${n2(HPB.med)}x (${HPB.n} weekly points; 25th-75th percentile ${n2(HPB.p25)}-${n2(HPB.p75)}x), price ÷ next year-end book. Yearly medians: ${byFy.map(r => `${r.fy} ${n2(r.pb)}x`).join(', ')}.`, `${n2(HPB.med)}x`],
        ['3. Peer set (thin-peer rule)', 'No listed Indian shipowner with a usable history except SCI, whose book is not like for like (FY23 SCILAL demerger) and which is state-controlled. We use the 13-name infrastructure-asset set (ports, container rail, power) that our ADANIPORTS and INDIGO reports use: long-lived, debt-funded physical assets. SCI is a sensitivity row.', 'Set of 13'],
        ['4. Sector P/B factor (13 names, five years, exact book)', `The set trades a median ${Math.abs(PB5.f).toFixed(2)}% below its own five-year median P/B (P/E ${pc1(PE5.pe)}, EV/EBITDA ${pc1(PE5.ev)}); GE Shipping excluded (own move ${pc1(X.OWNPB5.move)})`, `${n2(HPB.med)}x × ${k(PB5.f).toFixed(4)} = ${n2(HPB.med * k(PB5.f))}x → **${pbMult}x**`],
        ['5. Book, Sep-28E', `Half FY28E + half FY29E book per share; no minorities (all subsidiaries wholly owned); ₹${n0(ncSep28)} a share of it is net cash`, `₹${n0(bvSep28)} × ${pbMult}x = ₹${n0(pbMult * bvSep28)} → **{{dcf.tp|inr}}**`],
        ['6. Regime break (1-Dec decision)', `GE Shipping's median since the FY23 earnings step-up is ${n2(X.HPB_POST.med)}x (before it ${n2(X.HPB_PRE.med)}x), but the set has fallen ${Math.abs(X.PBPOST.f).toFixed(1)}% against its post-Apr-2023 medians, so the same rule gives ${X.SENS[1].m}x`, 'Same target; flagged'],
      ],
      derivationSource: `Screener.in (weekly prices; published book values; peers at the ${ASOF_TXT} close); GAM Research (GESHIP.mult.js)`,
      crossNote: `**What the cross-checks tell us.** P/E at ${peMult}x Sep-28E EPS (₹${n1(epsSep28)}) gives only ₹${n0(mv('pe').value)}: the market has paid ~${n1(FM.median)}x forward earnings since 2021 (median ${n1(HPE.med)}x) because it knows the earnings are cyclical, and our Sep-28E EPS is below today's. EV/EBITDA at ${evMult}x (own median ${n2(HEV.med)}x less the sector move) on ₹${n0(ebSep28)} cr, plus net cash, gives ₹${n0(mv('ev').value)}; the DCF ₹${n0(mv('dcf').value)}. The EV-based methods count the cash at 100%, which is why they sit above P/B: the gap between the methods is mostly the question of what the cash is worth (next table).`,
    }),
    ...require('./GESHIP.part4a').blocks,
  ],
};

module.exports = { forecasts, street, valuation };
