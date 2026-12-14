// SAGILITY report, part 3b: ownership (extends the Part A base), governance, forecasts (US$ build, below-EBITDA build, vs the
// street). As of 30-Sep-2026.
const X = require('./SAGILITY.ctx');
const { C, D, F, n0, n1, n2, BUILD, OI, INT, ASJ, UB, YRS, mosl, emkay, grossAvg, daTarget, amort, epsCagrFwd } = X;
const PR = C.promoter, SH = C.shareholdingJun26, G = C.governance;

const ownership = base => ({ ...base, blocks: [
  { p: `**Promoter: ${PR.name}, ${PR.pctMar26}% at Jun-2026.** Its ultimate owner is EQT AB (the AR FY26 names EQT as ultimate holding company): Baring Private Equity Asia, which bought the business from HGS, is now BPEA EQT. Sagility B.V. sold 15% in the IPO (no money to the company), 15.02% through an OFS in May-2025 at a ₹38 floor and up to 16.4% through blocks in Nov-2025 at a ₹46.4 floor, taking it from ~97% before listing to ${PR.pctMar26}% in a year. The buyers were mainly Indian funds: DIIs went from 7.25% at Dec-2024 to ${SH.diis}% at Jun-2026, FIIs to ${SH.fiis}%, and the number of shareholders from ~2.97 lakh to ${n0(SH.shareholders)}. ${PR.encumbrance}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Promoter selldowns since listing (to 30-Sep-2026)', head: ['Date', 'Trade'], wide: [1], rows: [['5-7 Nov 2024', 'IPO: 70.2 cr shares (15.0%) at ₹30, a pure offer for sale by Sagility B.V.'], ...C.selldowns.map(x => [X.sd(x.date), x.what.replace(/->/g, '→')])], source: 'Exchange filings; Business Standard; Screener.in shareholding' } },
  { callout: `**Supply:** a private-equity owner with ${PR.pctMar26}% left and a stake indirectly encumbered to its lenders will keep selling; each block so far has been priced at a discount to the market and absorbed by Indian funds. The overhang is the main reason we would not pay a premium multiple even if earnings deliver: ~${n0(PR.pctMar26 - 26)} pts of the company could come to market before the promoter reaches a typical 26% "control" level. Management\'s SARs are funded by the same seller.` },
] });

const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Governance', title: 'Governance: a professional board and clean audit, run for a private-equity owner on its way out',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance checklist', head: ['Item', 'Finding', 'View'], wide: [1, 2], rows: [
      ['Board', G.board, 'Adequate; strong US healthcare and payer experience among the independents'],
      ['Chair', 'Martin Cole (non-executive, non-independent), since 24-Jun-2024', 'Fine'],
      ['CEO and pay', `Ramesh Gopalan, MD & Group CEO; pay ${G.ceoPayRatio}`, 'Amber: a large part of the incentive is tied to the promoter\'s exit'],
      ['CFO turnover', G.cfo, 'Amber: three people in the CFO role within three months, in the first full year after listing'],
      ['Promoter', `${PR.name}, ultimate owner EQT AB; ${PR.encumbrance}`, 'Amber: encumbered selling shareholder'],
      ['Related parties', 'Promoter bonds (8%, ₹567 cr at Mar-26) repaid on schedule; SARs funded by Sagility B.V.; no other material dealings found', 'Fine; goes away in Jan-2027'],
      ['Auditor', `${G.auditor} (KPMG network); unmodified opinion on FY26`, 'Fine'],
      ['Shareholder returns', `${C.dividends}`, 'Neutral; should rise once debt-free'],
    ], source: 'AR FY26 (board report, Annexure A, notes 18 and 36); Emkay (encumbrance)' } },
    { callout: '**Our view:** AMBER. Nothing in the accounts or disclosures worries us, and the board was built to listed-company standards before the IPO. The amber is about incentives and turnover: an owner whose goal is to exit, management paid partly by that owner, an indirectly encumbered stake, and a CFO change months after listing. None of it is unusual for a private-equity-backed company; all of it argues for a discount, not a premium.' },
  ],
};

const STREET = { sales: Object.values(D.street.estimates.Emkay.salesM).map(v => v / 10), ebitda: Object.values(D.street.estimates.Emkay.ebitdaM).map(v => v / 10), pat: Object.values(D.street.estimates.Emkay.patM).map(v => v / 10), eps: [emkay.eps.FY27E, emkay.eps.FY28E, emkay.eps.FY29E] };
const MO = D.street.estimates['Motilal Oswal'];
const gap = (a, s) => { const v = Math.round((a / s - 1) * 100); return v === 0 ? '0%' : `${v > 0 ? '+' : '−'}${Math.abs(v)}%`; };
const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} (FY27-29E): below the street for FY27E on hedge losses, in line with Emkay after`,
  blocks: [
    { p: `**How we build it.** Revenue in dollars: Q1FY27 US$${UB.q1Fy27UsdM} m, then +${UB.ssQoQPct}% a quarter in steady state plus US$${UB.seasonalUsdM[0] + UB.seasonalUsdM[1]} m of seasonal open-enrolment work in Q3-Q4 = US$${n0(BUILD[0].usd)} m in FY27E (+${n1(BUILD[0].usdGrowth)}%), then +${UB.growthPct[1]}% and +${UB.growthPct[2]}%. Rupee ₹95.3 in Q2 and ₹95.8 in H2 FY27, then ₹96.9 and ₹98.35 (FY28-29E; a 1.1-1.5% yearly depreciation). Adjusted EBITDA margin ${BUILD.map(r => n1(r.adjPct)).join('% / ')}%; less earn-outs, promoter-funded SARs and our estimate for the new ESOS = EBITDA of ₹${BUILD.map(r => n0(r.ebitda)).join(' / ')} cr (${F.ebitdaMargin.map(n1).join('% / ')}%). D&A ₹${F.dep.join(' / ')} cr (incl. ~₹${n0(amort[0])} cr of acquired-intangible amortisation), finance cost falls to leases only after Jan-2027, tax ${ASJ.taxRate.join('% / ')}%. EPS grows ${n0(epsCagrFwd)}% a year FY26-29E.` },
    { exhibit: { type: 'table', title: 'Revenue and EBITDA build', head: ['', ...YRS], rows: [
      ['US$ revenue (m)', ...BUILD.map(r => n1(r.usd))], ['US$ growth', ...BUILD.map(r => `+${n1(r.usdGrowth)}%`)], ['Rupee per US$ (effective)', ...BUILD.map(r => n2(r.fx))],
      ['Revenue (₹ cr)', ...BUILD.map(r => n0(r.sales))], ['Adjusted EBITDA (₹ cr)', ...BUILD.map(r => n0(r.adj))], ['Adjusted EBITDA margin', ...BUILD.map(r => `${n1(r.adjPct)}%`)],
      ['Less: earn-outs, SARs, new ESOS (₹ cr)', ...BUILD.map(r => n1(r.earnouts + r.sar + r.esos))],
      { hl: true, cells: ['**EBITDA (engine; FX in other income)**', ...BUILD.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'GAM estimates; Q1FY27 presentation (Q1 actuals, earn-out and SAR schedule). SAGILITY.ctx.js checks that this build equals the model.' } },
    { exhibit: { type: 'table', title: 'Below EBITDA: other income and finance cost, built from parts (₹ crore)', head: ['', ...YRS], rows: [
      ['Interest and fund income (FY27E: Q1 ₹14.3 cr + 4.5% on average gross cash for nine months)', ...OI.map(o => n1(o.treas))], ['Average gross cash (engine path)', ...grossAvg.map(n0)],
      ['Interest on security deposits', ...OI.map(o => n1(o.dep))], ['FX / hedge result', ...OI.map(o => n1(o.fx))], ['Exceptional item (Screener nets it here)', ...OI.map(o => n1(o.exc))],
      { hl: true, cells: ['**Other income**', ...F.otherIncome.map(v => `**${n1(v)}**`)] },
      ['8% promoter bonds (₹567 cr; repaid Jul-2026 and Jan-2027)', ...INT.map(r => n1(r.ncb))], ['Lease interest', ...INT.map(r => n1(r.lease))],
      { hl: true, cells: ['**Finance cost**', ...F.interest.map(v => `**${n1(v)}**`)] },
      ['D&A (engine) vs our bottom-up', ...F.dep.map((d, i) => `${n0(d)} vs ${daTarget[i]}`)],
    ], source: 'AR FY26 note 28 (FY26 other income ₹98 cr: FX ₹70 cr, deposits ₹13 cr, funds ₹7 cr, security deposits ₹5 cr); AR borrowings note; Q1FY27 presentation; GAM. SAGILITY.ctx.js checks these parts against the model.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore)', head: ['', ...YRS.map(y => `GAM ${y}`), ...YRS.map(y => `Emkay ${y}`), 'Gap FY28E', 'Gap FY29E'], rows: [
      ['Revenue', ...F.sales.map(n0), ...STREET.sales.map(n0), gap(F.sales[1], STREET.sales[1]), gap(F.sales[2], STREET.sales[2])],
      ['EBITDA', ...F.ebitda.map(n0), ...STREET.ebitda.map(n0), gap(F.ebitda[1], STREET.ebitda[1]), gap(F.ebitda[2], STREET.ebitda[2])],
      ['EBITDA margin', ...F.ebitdaMargin.map(v => `${n1(v)}%`), ...STREET.ebitda.map((e, i) => `${n1(e / STREET.sales[i] * 100)}%`), '', ''],
      ['Net profit', ...F.pat.map(n0), ...STREET.pat.map(n0), gap(F.pat[1], STREET.pat[1]), gap(F.pat[2], STREET.pat[2])],
      { hl: true, cells: ['**EPS (₹)**', ...F.eps.map(v => `**${n2(v)}**`), ...STREET.eps.map(v => n2(v)), `**${gap(F.eps[1], STREET.eps[1])}**`, `**${gap(F.eps[2], STREET.eps[2])}**`] },
    ], source: `Emkay initiation (20-Sep-2026; EPS before exceptional items; EBITDA on the company's adjusted basis). Motilal Oswal (28-Sep-2026): revenue ₹${n0(MO.salesM.FY27E / 10)} / ${n0(MO.salesM.FY28E / 10)} cr, PAT ₹${n0(MO.patM.FY27E / 10)} / ${n0(MO.patM.FY28E / 10)} cr, EPS ₹${mosl.eps.FY27E} / ${mosl.eps.FY28E} (FY27-28E). Bloomberg consensus EPS ₹2.4 / 2.9 / 3.4 (per Emkay).` } },
    { p: `**Where we differ.** Our revenue is within ~1% of Emkay's and slightly below Motilal Oswal's (₹${n0(MO.salesM.FY28E / 10)} cr for FY28E). Our FY27E EPS is ${gap(F.eps[0], emkay.eps.FY27E)} vs Emkay and ${gap(F.eps[0], mosl.eps.FY27E)} vs Motilal Oswal, because we put the FX hedge losses management warned about into FY27E (₹113 cr pre-tax ≈ ₹${n2(113 * 0.75 / F.shares)} a share); that is most of the gap. From FY28E we are in line with Emkay (${gap(F.eps[1], emkay.eps.FY28E)} / ${gap(F.eps[2], emkay.eps.FY29E)}) and ${gap(F.eps[1], mosl.eps.FY28E)} vs Motilal Oswal: our adjusted EBITDA is a little higher (₹${n0(BUILD[1].adj)} cr vs Emkay's ₹${n0(STREET.ebitda[1])} cr for FY28E) and we earn interest on a cash pile that reaches ~₹${n0(X.grossEnd[2])} cr by Mar-29E, offset by a cost for the new ESOS (₹35-55 cr a year from FY28E) that brokers have not yet modelled. Note that our EBITDA line is after earn-outs and share-based pay while the brokers' is the company's adjusted figure, so the EBITDA rows above understate our number on a like-for-like basis.` },
  ],
};

module.exports = { ownership, governance, forecasts, STREET };
