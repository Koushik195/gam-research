// IKS report, part 3b: ownership (extends the Part A base), governance, forecasts (two-part build, other income, interest, vs
// the street). As of 30-Sep-2026.
const X = require('./IKS.ctx');
const { C, F, A, b, n0, n1, n2, BUILD, OI, INT, ASJ, idir, mosl, legUsdGrowth, grossDebt, daTarget, YRS } = X;
const PR = C.promoter, SH = C.shareholdingJun26, G = C.governance;

const ownership = base => ({ ...base, blocks: [
  { p: `**Promoters: ${PR.groupPct}%, unchanged since listing and unpledged.** The Rakesh Jhunjhunwala family holds ${n1(PR.jhunjhunwalaFamilyPct)}% (three discretionary trusts for his children at ${PR.jhunjhunwalaTrustsPctEach}% each and Rekha Jhunjhunwala ${PR.rekhaPct}%), founder-CEO Sachin Gupta ${PR.sachinGuptaPct}% and other promoter-group members ~${PR.otherPromoterGroupPct}%. The family trusts sold 33.6 lakh shares in the IPO (11.2 lakh each) and nothing since; the 18-month lock-in on the promoters' minimum contribution ended in Jun-2026. Institutions have been buying: foreign funds ${SH.fiisDec24}% → ${SH.fiis}% and Indian funds ${SH.diisDec24}% → ${SH.diis}% between Dec-2024 and Jun-2026, as retail holders went from ${SH.publicDec24}% to ${SH.public}%. The employee trust holds ${SH.esopTrust}%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Large trades since listing (to 30-Sep-2026)', head: ['Date', 'Trade'], wide: [1], rows: C.blocks.map(x => [X.sd(x.date), x.what]), source: 'Trendlyne bulk/block deal data, Outlook Business, Business Standard' } },
  { callout: `**Supply:** the big pre-IPO overhang (ex-Aquity managers and early individual investors, ~50 sellers in the IPO) has largely cleared through the Jun-2025 block and smaller sales since; the remaining sellers are individuals such as chairman Berjis Desai (6 lakh shares in May-2026, ahead of his planned retirement). The Jhunjhunwala family has behaved as a long-term owner. No private-equity fund appears among IKS's shareholders or IPO sellers in the filings we read (we checked for ChrysCapital specifically), so there is no fund exit to wait for.` },
] });

const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Governance', title: 'Governance: a capable board with an unusual CEO arrangement and some independence questions',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance checklist', head: ['Item', 'Finding', 'View'], wide: [1, 2], rows: [
      ['Board', G.board, 'Adequate; strong US healthcare experience (Duke, Mayo Clinic, Oliver Wyman, Labcorp backgrounds)'],
      ['Chair', G.chair, 'Positive once the hand-over happens: an independent chair'],
      ['CEO', G.ceo, 'Amber: the CEO\'s pay is set and paid one level down, outside the listed company\'s direct remuneration framework'],
      ['Independence', G.advisoryFees, 'Amber: paid advisory work weakens the independence of two of four independent directors'],
      ['Promoter influence', 'Two nominee directors from Rare Enterprises (the Jhunjhunwala family office); no promoter pledge; no related-party business with promoter entities found', 'Fine'],
      ['Related parties', 'WWMG MSO (48% associate) is both a client and a borrower', 'Watch'],
      ['Auditor', `${G.auditor}; unmodified opinion on FY26`, 'Fine'],
      ['Shareholder returns', 'No dividend since listing; ESOP trust holds 2.3% of shares; Aquity managers paid partly in restricted IKS shares', 'Neutral'],
    ], source: 'AR FY26 (board report, note 32 related parties, note 13 share capital)' } },
    { callout: '**Our view:** AMBER. The family owners have been patient and the executive team is capable, but a listed company whose CEO sits outside its executive ranks, whose independent directors take consulting fees and whose outgoing chairman sold shares months before his planned retirement needs a higher bar on disclosure, not a lower one.' },
  ],
};

const STREET = { sales: [6004, 7746, 8842], ebitda: [1700, 2246, 2617], pat: [821, 1123, 1382], eps: [idir.eps.FY27E, idir.eps.FY28E, idir.eps.FY29E] };
const gap = (a, s) => { const v = Math.round((a / s - 1) * 100); return v === 0 ? '0%' : `${v > 0 ? '+' : '−'}${Math.abs(v)}%`; };
const forecasts = {
  id: 'forecasts', nav: 'Forecasts', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${n1(F.eps[1])} in FY28E and ₹${n1(F.eps[2])} in FY29E, above the street on faster debt repayment and a lower tax rate`,
  blocks: [
    { p: `**How we build it.** Two parts. Legacy IKS: US$${n0(BUILD[0].legUsd)} m in FY27E (+${n1(legUsdGrowth[0])}%; Q1 US$97 m then +2.75% a quarter), then +12% and +11.5%, at an effective rupee rate below spot because of hedging (₹92.8 for Q2-Q4 FY27, then the house rate less 1.5%); margin ${ASJ.usdBuild.legacyMarginPct.join('% / ')}%. TruBridge: US$${BUILD.map(r => r.tbUsd).join(' / ')} m (from 10-Jul-2026; flat on management's reset, +4% in FY29E) at spot, margin ${ASJ.usdBuild.truBridgeMarginPct.join('% / ')}%. Below EBITDA: D&A ₹${daTarget.map(n0).join(' / ')} cr (legacy plus ~US$26 m a year of TruBridge D&A and purchase-price amortisation), interest ₹${F.interest.join(' / ')} cr on a debt path we derive from our cash flows, tax ${ASJ.taxRate.join('% / ')}%, no dividend.` },
    { exhibit: { type: 'table', title: 'GAM vs the street (₹ crore)', head: ['', ...YRS.map(y => `GAM ${y}`), ...YRS.map(y => `ICICI Direct ${y}`), 'Gap FY28E', 'Gap FY29E'], rows: [
      ['Revenue', ...F.sales.map(n0), ...STREET.sales.map(n0), gap(F.sales[1], STREET.sales[1]), gap(F.sales[2], STREET.sales[2])],
      ['EBITDA', ...F.ebitda.map(n0), ...STREET.ebitda.map(n0), gap(F.ebitda[1], STREET.ebitda[1]), gap(F.ebitda[2], STREET.ebitda[2])],
      ['EBITDA margin', ...F.ebitdaMargin.map(v => `${n1(v)}%`), ...STREET.ebitda.map((e, i) => `${n1(e / STREET.sales[i] * 100)}%`), '', ''],
      ['Net profit', ...F.pat.map(n0), ...STREET.pat.map(n0), gap(F.pat[1], STREET.pat[1]), gap(F.pat[2], STREET.pat[2])],
      { hl: true, cells: ['**EPS (₹)**', ...F.eps.map(v => `**${n1(v)}**`), ...STREET.eps.map(v => n1(v)), `**${gap(F.eps[1], STREET.eps[1])}**`, `**${gap(F.eps[2], STREET.eps[2])}**`] },
    ], source: `ICICI Direct (7-Sep-2026; finance cost ₹313 / 360 / 360 cr, D&A ₹300 / 387 / 424 cr). Motilal Oswal (6-Aug-2026, IKS without TruBridge): EPS ₹${mosl.eps.FY27E} / ${mosl.eps.FY28E} for FY27-28E, vs our standalone ₹${ASJ.standalone.eps.FY27E} / ${ASJ.standalone.eps.FY28E}.` } },
    { p: `**Why we are above ICICI Direct on EPS although our revenue is ~${Math.abs(Math.round((F.sales[1] / STREET.sales[1] - 1) * 100))}% lower.** Our EBITDA is about the same (higher legacy margin, smaller TruBridge after the reset). The gap is below EBITDA: we repay debt faster from free cash (interest ₹${F.interest[1]} / ${F.interest[2]} cr vs ₹360 / 360 cr) and use a 24% tax rate (ICICI Direct implies ~26%). If interest and tax were at the street's levels, our FY29E EPS would be ~₹${n0(F.eps[2] - ((360 - F.interest[2]) * 0.76 + (F.pbt[2] * 0.02)) / F.shares)}.` },
    { exhibit: { type: 'table', title: 'Below EBITDA: other income and interest, built from parts (₹ crore)', head: ['', ...YRS], rows: [
      ['Interest income on gross cash (FY27E: Q1 ₹5.7 cr + 4% on ~₹450 cr for nine months)', ...OI.map(o => n1(o.interest))], ['Unwinding of deposits, miscellaneous', ...OI.map(o => n1(o.misc))],
      { hl: true, cells: ['**Other income**', ...F.otherIncome.map(v => `**${n1(v)}**`)] },
      ['Average gross borrowings (from our cash flows)', ...INT.map(r => n0(r.avg))], ['Rate (SOFR + margin, stepping down)', ...INT.map(r => `${r.rate}%`)],
      ['Loan interest (FY27E from 10-Jul) + Q1 legacy', ...INT.map(r => n0(r.loan + r.q1))], ['Lease interest + amortised facility fees', ...INT.map(r => n0(r.lease + r.fees))],
      { hl: true, cells: ['**Finance cost**', ...F.interest.map(v => `**${n0(v)}**`)] },
      ['Gross borrowings at year-end (excl. leases)', ...grossDebt.map(n0)],
    ], source: 'AR FY26 note 25 (FY26 other income ₹17.2 cr: interest ₹15.5 cr); Q1FY27 presentation; deal call (debt terms); GAM. IKS.ctx.js checks that these parts equal the model.' } },
    { callout: `**Three engine notes (no acquisition line in our model).** (1) TruBridge's ~₹5,300 cr enterprise value is in FY27E "capex" (net of the working capital the model would otherwise add on TruBridge's revenue), so FY27E free cash flow is −₹${n0(-F.fcf[0])} cr. (2) The model depreciates FY27E capex from mid-year, so FY27E D&A is ₹${n0(F.dep[0])} cr against ~₹${n0(daTarget[0])} cr for a 10-July consolidation: FY27E EPS (₹${n1(F.eps[0])}) is ~₹2.8 higher than it should be. FY28E-29E D&A is right, and the target uses only FY28E-29E. (3) The model also treats TruBridge's first full year as growth needing working capital (~₹215 cr in FY28E), so our net debt from FY28E is slightly too high (conservative).` },
  ],
};

module.exports = { ownership, governance, forecasts, STREET };
