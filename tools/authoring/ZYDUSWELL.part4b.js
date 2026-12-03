// Zydus Wellness report, part 4b: management and governance (the parent, related parties, dividends) and our forecasts
// against the street, with the revenue, other-income, finance-cost and tax builds.
const X = require('./ZYDUSWELL.ctx3');
const { C, D, F, A, AS, n0, n1, n2, FY26, BS, YRS, b, LINES, LBL, build, buildE, BL, ccLfl27, netDebt, termDebt, intTerm, intBuild, IB, OIB, oiBuild, OIN, ttmOi, epsBase, epsAdj, epsCagrFwd, adjCagrFwd, mosl, ar, skn, moslRepEps, AMORT, SHARES } = X;
const RP = C.relatedParty, MG = C.management, DV = C.dividends;
const e = (o, k) => (o && o[k] != null ? o[k] : null), cell = v => (v == null ? '–' : typeof v === 'number' ? (Math.abs(v) >= 100 ? n0(v) : n1(v)) : v);
const moslM = { FY27E: mosl.ebitda.FY27E / mosl.sales.FY27E * 100, FY28E: mosl.ebitda.FY28E / mosl.sales.FY28E * 100 };

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance flag: GREEN', title: 'Management and governance: a pharma parent with 57.6%, a professional CEO of eleven years, small related-party dealings; the question is capital allocation, not conduct',
  blocks: [
    { p: `Zydus Wellness is a subsidiary of Zydus Lifesciences, the listed pharma company controlled by the Patel family, which owns ${RP.holding.split(';')[0].replace('Zydus Lifesciences ', '')} directly; the family trust owns another 12.01%. Dr Sharvil Patel, managing director of the parent, is the non-executive chairman. The business is run by ${MG.ceo.replace(', CEO and whole-time director since May-2015', ', chief executive since May 2015')}, with ${MG.cfo} as CFO. The board has seven members, four of them independent. Day-to-day dealings with the group are small: in FY26 the company bought ₹${n1(RP.fy26.servicesBoughtFromParent)} cr of services from the parent and traded ₹5-7 cr of goods with Zydus Healthcare, a sister company, which also sells the Cuticolor hair colour with it. The group has acted as a banker: Zydus Healthcare lent ₹${n0(RP.fy25.icdTakenFromZydusHealthcare)} cr in FY25 (₹${n0(RP.fy25.icdRepaid)} cr was repaid that year and the last ₹${n0(RP.fy26.icdRepaidToZydusHealthcare)} cr in FY26). One transaction deserves a note: in FY25 the company sold the "Equals Two" brand to the parent and booked a ₹${n1(RP.fy25.brandSoldToParent)} cr gain as an exceptional item.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'What we found', 'View'], wide: [1], rows: [
      ['Ownership and control', 'Zydus Lifesciences 57.59%, Zydus Family Trust 12.01%; no pledge; no change in three years', 'Stable'],
      ['Board', MG.board, 'Adequate; chairman and two directors also sit on the parent\'s board'],
      ['Management', `${MG.ceo}; CEO pay ${MG.ceoPayRatio}x the median employee, +${MG.ceoPayRisePct}% in FY26 (median +${MG.medianPayRisePct}%)`, 'Experienced; pay modest'],
      ['Related parties', `Services from the parent ₹${n1(RP.fy26.servicesBoughtFromParent)} cr; goods bought from and sold to Zydus Healthcare ₹${n1(RP.fy26.goodsFromZydusHealthcare)} cr and ₹${n1(RP.fy26.salesToZydusHealthcare)} cr; inter-corporate loans from the group repaid; a brand sold to the parent in FY25`, 'Small (under 0.5% of revenue); watch brand transfers'],
      ['Capital allocation', 'Three acquisitions for ₹7,860 cr; returns on equity of 3-7% since; a fully debt-funded overseas deal in a business new to the group', 'The weak spot'],
      ['Dividends', `₹1.0-1.2 a share for five years (${DV.fy26.split(';')[0].split('(')[1].replace(')', '')}); the parent received ₹${n0(RP.fy26.dividendToParent)} cr`, 'Token; cash goes to debt'],
      ['Audit and disclosure', `${RP.auditor}; clean opinion; goodwill impairment is the key audit matter. One segment, no brand or Comfort Click detail`, 'Accounts fine; disclosure thin'],
      ['Debt', 'No credit rating obtained; loan covenants met; three-year euro loan in a UK subsidiary', 'Depends on the parent\'s standing'],
      ['ESG', MG.esg, 'Strong score'],
    ], source: 'AR FY26 (Board\'s report, corporate governance report, notes 23, 36, 40, 43); Q1FY27 presentation' } },
    { callout: '**Our read.** We have no concerns about conduct: related-party flows are tiny, there is no pledge and the accounts are clean. The parent is also a source of strength when ₹3,000 cr of bank debt has to be refinanced. What minority shareholders should weigh is the record of capital allocation under this owner: revenue is nearly eight times FY18\'s and EPS is lower, because each acquisition was paid for with shares, cash or debt at a price that left little return. Governance flag: GREEN; capital-allocation record: poor so far, with Comfort Click still to be proven.' },
  ],
};

const SR = [
  ['Motilal Oswal (3-Feb-26; EBITDA "retained" 4-Aug-26)', mosl, 'adjusted, before brand amortisation'],
  ['Anand Rathi (4-Feb-26)', ar, 'reported; tax 10.5% / 20%'],
  ['Sharekhan (11-Nov-25)', skn, 'reported'],
];
const fRow = (label, vals) => [label, ...vals.map(cell)];
const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: `Our forecasts: revenue ₹${n0(F.sales[1])} cr and EPS ₹${n1(F.eps[1])} in FY28E; in line with Motilal Oswal once its EPS is put on our basis, below older notes that assumed fatter margins and less tax`,
  blocks: [
    { p: `We forecast revenue of ₹${F.sales.map(n0).join(' / ')} cr for FY27-29E (+${F.salesGrowth.map(g => Math.round(g)).join('% / +')}%), EBITDA margins of ${F.ebitdaMargin.map(n1).join('% / ')}% and EPS of ₹${F.eps.map(n1).join(' / ')} (₹${n1(epsBase[2026])} before exceptional items in FY26): ${Math.round(epsCagrFwd)}% a year. On the company's adjusted basis (before brand amortisation) EPS is ₹${[2027, 2028, 2029].map(y => n1(epsAdj[y])).join(' / ')}. FY27E is flattered by twelve months of Comfort Click against seven, and held back by a full year of amortisation (~₹${n0(AMORT)} cr against ₹${n0(FY26.brandAmortisation)} cr), a 26.5% tax rate (14.4%) and a summer that started badly.` },
    { exhibit: { type: 'table', title: 'The revenue and EBITDA build (₹ crore)', head: ['', 'FY26', ...YRS, 'Basis'], wide: [5], rows: [
      ['Core business: revenue', n0(BL.base.core), ...build.core.map(n0), `+${BL.growth.core.join('% / +')}%. Q1FY27 ~+6%; Q2-Q3 ~+13% (little summer weight, GST-hit base); Q4 +10%; a normal summer in FY28E`],
      ['Comfort Click: revenue', n0(BL.base.comfortClick), ...build.comfortClick.map(n0), `Twelve months vs seven; +${n1(ccLfl27)}% on the ₹${n0(BL.fy26.comfortClickProForma)} cr full-year FY26 base, then +${BL.growth.comfortClick[1]}% / +${BL.growth.comfortClick[2]}%`],
      { hl: true, cells: ['**Revenue**', `**${n0(A.sales[b])}**`, ...F.sales.map(v => `**${n0(v)}**`), 'Sum of the two lines = model revenue (checked in ZYDUSWELL.ctx.js)'] },
      ['Core business: EBITDA (margin)', `~${n0(BL.fy26.coreEbitda)} (12.2%)`, ...buildE.core.map((v, i) => `${n0(v)} (${BL.marginPct.core[i]}%)`), 'GAM estimate for FY26; target of 16-18% not assumed'],
      ['Comfort Click: EBITDA (margin)', `~${n0(BL.fy26.comfortClickEbitda)} (14.5%)`, ...buildE.comfortClick.map((v, i) => `${n0(v)} (${BL.marginPct.comfortClick[i]}%)`), 'Profit before tax ₹167.4 cr on ₹1,186 cr in FY26; guidance 14%+'],
      { hl: true, cells: ['**EBITDA (margin)**', `**${n0(A.ebitda[b])}** (12.9%)`, ...F.ebitda.map((v, i) => `**${n0(v)}** (${n1(F.ebitdaMargin[i])}%)`), ''] },
    ], source: 'AR FY26 note 45B; company growth disclosures; GAM estimates' } },
    { exhibit: { type: 'table', title: 'From EBITDA to EPS: every line built (₹ crore)', head: ['', 'FY26', ...YRS, 'How it is built'], wide: [5], rows: [
      ['Depreciation and amortisation', `(${n0(FY26.dep)})`, ...F.dep.map(v => `(${n0(v)})`), `Brand amortisation ~₹${n0(AMORT)} cr a year (Q1FY27 ₹49.0 cr) + depreciation ₹36-43 cr`],
      ['Other income', n1(FY26.otherIncome), ...F.otherIncome.map(n1), `Gross cash ₹${OIB.grossCash} cr × ${OIB.yieldPct}% + ₹${OIB.other} cr other = ₹${n1(oiBuild)} cr. FY26: interest ₹${OIN.fy26.interest} cr + fund gains ₹${OIN.fy26.liquidFundGains} cr + other ₹${OIN.fy26.other} cr; twelve months to Jun-26 ₹${n1(ttmOi)} cr; Q1FY27 ₹3.8 cr. No treasury yield: the company is in net debt`],
      ['Finance cost', `(${n1(FY26.financeCost)})`, ...F.interest.map(v => `(${n0(v)})`), `${IB.termRatePct}% × average term debt (₹${termDebt.map(n0).join(' → ')} cr) = ₹${intTerm.map(n0).join(' / ')} cr, + working-capital loans ₹${IB.workingCapital} cr + leases and other ₹${IB.leasesAndOther} cr. Q1FY27 ₹26.3 cr`],
      ['Profit before tax (FY26 before exceptional items)', n0(FY26.pbtBefore), ...F.pbt.map(n0), ''],
      ['Tax rate', '14.4%', ...AS.taxRate.map(t => `${t}%`), 'CFO: ~25%, plus the UK thin-capitalisation disallowance while the loan is large (Q1FY27 26.6%)'],
      { hl: true, cells: ['**Net profit (FY26 before exceptional items)**', `**${n0(FY26.patBefore)}**`, ...F.pat.map(v => `**${n0(v)}**`), 'No minorities'] },
      ['EPS (₹)', n2(epsBase[2026]), ...F.eps.map(n2), `${n1(SHARES)} cr shares; no issue assumed`],
      ['Adjusted EPS (₹), before brand amortisation', n2(epsAdj[2026]), ...[2027, 2028, 2029].map(y => n2(epsAdj[y])), 'Company and Motilal Oswal basis'],
      ['Dividend per share (₹)', '1.20', ...F.dps.map(n2), `Payout ${AS.payout.join('% / ')}%`],
      ['Net debt at year-end', n0(netDebt[0]), ...netDebt.slice(1).map(n0), 'Incl. leases and the Comfort Click deferred consideration'],
    ], source: 'AR FY26 notes 31 and 34; Q1FY27 results; GAM estimates (builds checked against the engine in ZYDUSWELL.ctx.js)' } },
    { exhibit: { type: 'table', title: 'GAM against the street (₹ crore; EPS in ₹)', head: ['', 'Revenue FY27E', 'Revenue FY28E', 'EBITDA margin FY27E', 'EBITDA margin FY28E', 'EPS FY27E', 'EPS FY28E', 'EPS basis'], rows: [
      ...SR.map(([nm, s, basis]) => [nm, cell(e(s.sales, 'FY27E')), cell(e(s.sales, 'FY28E')), s === mosl ? `${n1(moslM.FY27E)}%` : s === skn ? `${s.opm.FY27E}%` : '–', s === mosl ? `${n1(moslM.FY28E)}%` : s === skn ? `${s.opm.FY28E}%` : s === ar ? '16.9%' : '–', cell(e(s.eps, 'FY27E')), cell(e(s.eps, 'FY28E')), basis]),
      ['Motilal Oswal on our basis (less ₹5.4 of amortisation)', '', '', '', '', n1(moslRepEps.FY27E), n1(moslRepEps.FY28E), 'reported'],
      { hl: true, cells: ['**GAM**', `**${n0(F.sales[0])}**`, `**${n0(F.sales[1])}**`, `**${n1(F.ebitdaMargin[0])}%**`, `**${n1(F.ebitdaMargin[1])}%**`, `**${n1(F.eps[0])}**`, `**${n1(F.eps[1])}**`, 'reported, before exceptional items'] },
      ['GAM, adjusted basis', '', '', '', '', n1(epsAdj[2027]), n1(epsAdj[2028]), 'before brand amortisation'],
    ], source: 'Motilal Oswal (3-Feb-2026 note; estimates retained on 4-Aug-2026), Anand Rathi (4-Feb-2026), Sharekhan (11-Nov-2025); GAM. No consensus data service was available' } },
    { callout: `**Where we differ.** Revenue: we are within 1-2% of Motilal Oswal for FY27E and ~2% below for FY28E. Margins: we are ~0.6-0.7 points below it (${n1(F.ebitdaMargin[1])}% against ${n1(moslM.FY28E)}% in FY28E) and well below Anand Rathi and Sharekhan (16-17%), whose notes pre-date two weak summer quarters. EPS: on Motilal Oswal's adjusted basis our ₹${n1(epsAdj[2027])} / ${n1(epsAdj[2028])} compares with its ₹${mosl.eps.FY27E} / ${mosl.eps.FY28E}; on the reported basis our ₹${n1(F.eps[1])} for FY28E compares with ~₹${n1(moslRepEps.FY28E)} (Motilal Oswal, adjusted back), ₹${skn.eps.FY28E} (Sharekhan) and ₹${ar.eps.FY28E} (Anand Rathi, which assumed a 20% tax rate; at 26% it would be ~₹${n1(ar.eps.FY28E * 0.74 / 0.8)}). The spread in street EPS is mostly a spread in definitions.` },
  ],
};

module.exports = { governance, forecasts };
