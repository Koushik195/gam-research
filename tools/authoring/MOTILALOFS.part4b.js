// MOFSL report, part 4b: our forecasts vs the street (estimates standing on 30-Sep-2026).
const X = require('./MOTILALOFS.ctx');
const { F, AS, A, b, n0, n1, n2, YRS, BU, SA, D, opCagr, epsCagr } = X;
const B = AS.build, E = D.street.estimates[0], sh = X.sh;
const pcs = (a, z) => { const v = (a / z - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const core = BU.opPat.map(v => v / sh);

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: operating PAT +${Math.round(opCagr)}% a year to ₹${n0(BU.opPat[2])} cr in FY29E, a little above ICICI Securities and below UBS's +22%`,
  blocks: [
    { p: `We build profit by segment (chapter "Two profits"): Asset & PWM ₹${B.segPat.apwm.map(n0).join(' / ')} cr (+${Math.round((B.segPat.apwm[2] / SA.at(-1).apwm) ** (1 / 3) * 100 - 100)}% a year), Wealth Management ₹${B.segPat.wm.join(' / ')} cr, Capital Markets ₹${B.segPat.cm.join(' / ')} cr and housing finance ₹${B.segPat.hfc.join(' / ')} cr (FY27-29E). Operating PAT is ₹${BU.opPat.map(n0).join(' / ')} cr against ₹${n0(SA.at(-1).opPat)} cr in FY26. Add treasury at ${B.treasury.postTaxReturnPct}% a year (FY27E includes Q1's actual ₹${n0(B.treasury.q1Pat)} cr): reported net profit ₹${F.pat.map(n0).join(' / ')} cr and EPS ₹${F.eps.map(n2).join(' / ')}. FY27E EPS doubles from FY26's treasury-depressed ₹${n2(A.eps[b])}; FY28E is flat on our assumption that the treasury earns only its normal return.` },
    { exhibit: { type: 'table', title: `GAM vs ${E.broker} (${X.shortDate(E.date)}), the broker whose estimates we found`, head: ['', `GAM ${YRS[0]}`, `I-Sec ${YRS[0]}`, 'GAM vs I-Sec', `GAM ${YRS[1]}`, `I-Sec ${YRS[1]}`, 'GAM vs I-Sec'], rows: [
      ['Core (operating) PAT (₹ cr)', n0(BU.opPat[0]), n0(E.FY27E.corePat), pcs(BU.opPat[0], E.FY27E.corePat), n0(BU.opPat[1]), n0(E.FY28E.corePat), pcs(BU.opPat[1], E.FY28E.corePat)],
      ['Core EPS (₹)', n1(core[0]), n1(E.FY27E.coreEps), pcs(core[0], E.FY27E.coreEps), n1(core[1]), n1(E.FY28E.coreEps), pcs(core[1], E.FY28E.coreEps)],
      ['Reported EPS (₹, incl. treasury)', n1(F.eps[0]), 'n.a.', '–', n1(F.eps[1]), 'n.a.', '–'],
    ], source: `${D.street._estimatesNote} GAM Research (core EPS = operating PAT ÷ ${n1(sh)} cr shares)` } },
    { pair: [
      { type: 'column', title: `Operating PAT: +${Math.round(opCagr)}% a year FY26-29E`, unit: 'Operating PAT, company basis (₹ crore); FY27-29E GAM', x: [...SA.slice(1).map(a => a.fy), ...YRS], series: [{ name: 'Operating PAT', values: [...SA.slice(1).map(a => a.opPat), ...BU.opPat], fmt: 'num' }], labels: 'all', source: 'Company decks FY21-FY26; GAM estimates' },
      { type: 'column', title: 'Reported EPS swings with the treasury', unit: 'EPS (₹, Screener); FY27-29E GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...A.eps.slice(b - 4, b + 1), ...F.eps].map(e => Math.round(e * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Where we differ.** Our operating PAT is ${pcs(BU.opPat[0], E.FY27E.corePat)} / ${pcs(BU.opPat[1], E.FY28E.corePat)} against ICICI Securities' core PAT (the summaries round to ₹ bn, and part of the gap may be definitional, e.g. how housing finance and inter-company items are treated). UBS expects earnings to grow ~22% a year FY26-29E (Business Today summary); we have +${Math.round(opCagr)}% for operating PAT, because we take Wealth Management (broking) ~7% below FY26 in FY27E after its 7% fall in Q1FY27 and see Capital Markets fees normalising from a strong FY26. The upside to our numbers is faster AMC flows once more funds pass three years; the downside is a market fall, which hits AMC fees, broking and the treasury at once. Reported EPS (+${Math.round(epsCagr)}% a year from FY26's low base) is not a forecast we would rely on.` },
  ],
};
module.exports = { forecasts };
