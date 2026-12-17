// ABLBL report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./ABLBL.ctx');
const { C, D, F, A, AS, n0, n1, pc, pc1, b, Q1, BS, CF, mo, hs, sq, fcfAfterLeases } = X;
const GV = C.governance, OH = D.ownership;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const [q1a, q4, q1] = [sq('Q1FY26'), sq('Q4FY26'), sq('Q1FY27')];
const m = q => n1(q.ebitda / q.revenue * 100) + '%';
const QC = Q1.consolidated;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: revenue +${n1((QC.revenue / QC.revenueLY - 1) * 100)}%, EBITDA +${Math.round((QC.ebitdaCo / QC.ebitdaCoLY - 1) * 100)}%, PAT +${Math.round((QC.pat / QC.patLY - 1) * 100)}% (consolidated); management says retail can grow in 'early double digits'`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue (standalone)', n0(q1a.revenue), n0(q4.revenue), n0(q1.revenue), yoy(q1.revenue, q1a.revenue)],
      ['EBITDA (Screener basis, standalone)', n0(q1a.ebitda), n0(q4.ebitda), n0(q1.ebitda), yoy(q1.ebitda, q1a.ebitda)],
      ['EBITDA margin', m(q1a), m(q4), m(q1), ''],
      { hl: true, cells: ['**Net profit (standalone)**', `**${n0(q1a.pat)}**`, `**${n0(q4.pat)}**`, `**${n0(q1.pat)}**`, `**${yoy(q1.pat, q1a.pat)}**`] },
      ['Revenue (consolidated)', n0(QC.revenueLY), n0(q4.revenueCo), n0(QC.revenue), yoy(QC.revenue, QC.revenueLY)],
      ['EBITDA (company, incl. other income)', n0(QC.ebitdaCoLY), '375', n0(QC.ebitdaCo), yoy(QC.ebitdaCo, QC.ebitdaCoLY)],
      ['Net profit (consolidated)', n0(QC.patLY), '55', n0(QC.pat), yoy(QC.pat, QC.patLY)],
      ['Retail like-for-like growth', 'n/a', '6%', `${Q1.ltl.overall}%`, ''],
    ], source: 'Screener.in standalone quarterly results; Q4FY26 presentation (slide 10) and Q1FY27 presentation (slides 9, 25)' } },
    { bullets: [
      `**Growth:** third straight double-digit quarter; retail +10% with LTL ${Q1.ltl.overall}% (Lifestyle ${Q1.ltl.lifestyle}%, Emerging ${Q1.ltl.emerging}%), e-commerce +23%, wholesale +5% as 10-15 days of primary billing moved into Q2 with a later festive season ('secondary continues to remain strong').`,
      `**Margins:** ${Q1.grossMarginNote} Operating leverage on staff and rent offset it: company EBITDA margin ${QC.marginPct}% (+~50 bp). Depreciation rose ~18% with the store build-out (MOSL).`,
      `**Costs:** management expects 3-4% cost inflation in H2 (raw material, logistics, minimum wages), to be offset by small price increases and productivity: 'we don't feel a material change in margin' (Q1 call).`,
      `**Stores:** more than 65 openings in Q1 and 14 net additions (3,348 to 3,362; MOSL counts 68 gross and 16 net), with closures elevated as usual early in the year. FY27 target: more than 300 gross and 150-200 net additions, area +5-6%.`,
      rs(`**Priorities:** ${C.guidance[0].text.replace(/^Priorities: /, '')} Working capital to be released in FY27. Dividend policy 15-25% of profit; debt-free 'in the next three years' is an ambition 'not something that we are chasing' (Q4 call).`),
    ] },
    { callout: '**Why it matters:** Q1 is the seasonally weakest quarter, and it still grew 11% with margins up. The open questions are gross margin through H2 (3-4% cost inflation, small price increases) and whether the back-loaded store openings arrive. Momentum flag: GREEN.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean audit, but leases, one-offs and a standalone/consolidated gap make reported profit harder to read',
  blocks: [
    { bullets: [
      `**Ind AS 116.** Store rent on capitalised leases (₹${n0(C.leasesFY26.leasePayments)} cr of lease payments in FY26) is replaced by depreciation (₹${n0(C.depFY26.rou)} cr) and interest (₹${n0(C.financeCostFY26.leases)} cr), so EBITDA overstates cash profit. Rent on short or revenue-linked leases (₹${n0(C.fy26.standalone.rent)} cr) is still in costs.`,
      `**One-offs in both audited years.** FY25: ₹${n0(-C.fy25.standalone.exceptional)} cr (restructuring of a business unit: impairment of goodwill, right-of-use assets and franchisee rights, plus inventory provisions). FY26: ₹${n0(-C.fy26.standalone.exceptional)} cr Labour Code gratuity charge. FY26 also carried ₹${n0(C.fy26.standalone.legalProfessional)} cr of legal and professional fees (₹97.8 cr in FY25) and a ₹${n0(C.fy26.standalone.fxLoss)} cr foreign-exchange loss. Screener nets the exceptional item into other income.`,
      `**Standalone vs consolidated.** Screener has only two annual columns on either basis and a basis swap would not reach the Excel model, so our model uses standalone figures. FY26 standalone PAT ₹${n0(C.fy26.standalone.pat)} cr vs consolidated ₹${n0(C.fy26.consolidated.pat)} cr (ABGL's PBT ₹40.8 cr); in FY25 and Q1FY27 standalone was the higher number. Brokers' EPS are consolidated.`,
      `**Other income is half notional.** FY26 ₹${n1(C.otherIncomeFY26.total)} cr, of which ₹${n1(C.otherIncomeFY26.amortisedCostInterest)} cr is the unwinding of discounted rent deposits (matched by notional costs); bank interest and fund gains only ₹${n1(C.otherIncomeFY26.bankInterest + C.otherIncomeFY26.fundGains)} cr.`,
      `**Cash conversion.** Operating cash ₹${n0(CF.FY26.cfo)} cr vs Screener EBITDA ₹${n0(A.ebitda[b])} cr (${Math.round(CF.FY26.cfo / A.ebitda[b] * 100)}%), but after capex, leases and interest only ₹${n0(fcfAfterLeases('FY26'))} cr (FY25 ₹${n0(fcfAfterLeases('FY25'))} cr). Inventory rose ₹212 cr in FY26.`,
      rs(`**Contingent liability.** ${GV.gstDemand.text}`),
    ] },
    { callout: `**Accounting flag: AMBER.** Unmodified audit (${GV.auditor.split(' (')[0]}); nothing suggests aggressive accounting. AMBER because profit is small relative to EBITDA and sensitive to lease accounting, both audited years carry one-offs, the model's standalone basis differs from the consolidated figures the market quotes, and a ₹272 cr inherited GST demand is not provided for.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Aditya Birla group owns ${OH.pattern.promoters}% (Jun-2026) through ${OH.promoterEntities.slice(0, 5).map(e => `${e.name} (${e.pct}%)`).join(', ')} and family members (${OH.promoterSrc}). Domestic institutions own ${OH.pattern.dii}%, foreign investors ${OH.pattern.fii}% and the public ${OH.pattern.public}%; ${n0(OH.pattern.shareholders)} shareholders. ${OH.note} Pledges: ${OH.pledge.split(' (')[0].toLowerCase()}.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.promoterEntities.map(e => [e.name + ' (promoter, Mar-2026)', e.pct.toFixed(2) + '%']), ['Promoter group total (Jun-2026)', OH.pattern.promoters + '%'], ['Foreign portfolio investors (Jun-2026)', OH.pattern.fii + '%'], ['Domestic institutions (Jun-2026)', OH.pattern.dii + '%'], ['Public and others (Jun-2026)', (OH.pattern.public + OH.pattern.others).toFixed(2) + '%']], source: 'AR FY26 note 20 (promoter entities at 31-Mar-2026); BSE shareholding pattern for Jun-2026 via Screener.in. Named non-promoter holders were not available to us.' } },
  { callout: '**Our read:** the shareholder base mirrors ABFRL\'s on the record date. In the first year foreign funds sold roughly half their holding and domestic funds bought it; the promoter stake has not changed. Below 50%, the group controls ABLBL through the board and management, not a majority.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A professional group board and clean audit, but shared management with ABFRL and an inherited tax dispute',
  blocks: [
    { p: rs(`${C.management.map(x => `${x.name}: ${x.role}`).join('; ')}. ${GV.board}. Auditor: ${GV.auditor}. ${GV.kmpPay}.`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', GV.auditor + '.', 'Low accounting risk; lease and standalone/consolidated reading are the judgement areas.'],
      ['Board', 'Moderate', 'Six independent directors named in AR FY26 note 45, alongside two promoter-family non-executive directors (Aryaman and Ananyashree Birla).', 'Meets the rules; group control through the board.'],
      ['Management', 'Moderate', 'MD Ashish Dikshit is also MD of ABFRL; Deputy MD & CEO Vishak Kumar runs the business day to day.', 'Shared leadership with a sister listed company; conflicts managed by disclosure.'],
      ['Related parties', 'Moderate', rs(GV.relatedParty), 'Material flows with ABFRL entities after the split; worth tracking.'],
      ['Inherited liabilities', 'Moderate', rs('ABFRL GST demand Rs308 cr, ~Rs272 cr attributable to the demerged division and reimbursable by ABLBL if upheld; writ filed 30-Apr-2026; not provided (AR FY26 note 44).'), 'A one-off risk of ~₹2.2 a share; management says remote.'],
      ['Capital allocation', 'Moderate', `First dividend ₹${C.dividend.fy26PerShare} a share in year one; policy 15-25% of profit; bank debt down from ₹${n0(C.balanceMar25.bankDebt)} cr to ₹${n0(BS.bankDebt)} cr; ESOP trust bought ₹27 cr of shares.`, 'Sensible; the debt-free ambition depends on working capital.'],
      ['Disclosure', 'Moderate', 'Quarterly segment, channel, LTL and store data; no brand-level revenue; Q2-Q3 segment tables not in our sources.', 'Enough to track both segments; the brand mix is not visible.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (Directors\' Report, notes 20, 44, 45); AR FY25; Q4FY26 call' },
    { callout: '**Governance flag: AMBER** (matches the cover). Nothing in the audit or the accounts worries us. AMBER for leadership shared with ABFRL, sizeable related-party flows with the former parent, and the inherited GST demand.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: standalone EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; revenue a little ahead of MOSL, EPS within 5% of its figures',
  blocks: [
    { p: `Revenue from the segment build: {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin (Screener basis) {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}. Capex incl. new leases ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block (₹{{F.dep.0|num}} cr in FY27E; the engine cannot retire expired leases, so FY29E depreciation is on the high side); finance cost ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr; tax ${AS.taxRate[0]}%; payout ${AS.payout[0]}%. The engine's share count is ${n1(F.shares)} cr (from Screener's rounded FY26 EPS) against 122.05 cr in issue, which lowers per-share values by ~0.6%. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore, standalone)', from: 'FY25', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Finance cost', values: [...A.interest, ...F.interest] },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹; FY26 as declared)', values: [null, C.dividend.fy26PerShare, ...F.dps], fmt: 'n1' }, { name: 'Capex incl. new leases', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM (standalone) vs brokers (consolidated), estimates standing on 30-Sep-2026', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM FY28E', 'MOSL FY28E', 'HSIE FY28E', 'GAM FY29E', 'MOSL FY29E'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(mo.estimates.salesBn[0] * 100), '{{F.sales.1|num}}', n0(mo.estimates.salesBn[1] * 100), n0(hs.estimates.revenueMn[1] / 10), '{{F.sales.2|num}}', n0(mo.estimates.salesBn[2] * 100)],
      ['EBITDA, post-Ind AS (₹ cr)', '{{F.ebitda.0|num}}', n0(mo.estimates.ebitdaBn[0] * 100), '{{F.ebitda.1|num}}', n0(mo.estimates.ebitdaBn[1] * 100), `${n0(hs.estimates.preIndAsEbitdaMn[1] / 10)} (pre-Ind AS)`, '{{F.ebitda.2|num}}', n0(mo.estimates.ebitdaBn[2] * 100)],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${n1(mo.estimates.eps[0])}**`, '**{{F.eps.1|n1}}**', `**${n1(mo.estimates.eps[1])}**`, `**${n1(hs.estimates.eps[1])}**`, '**{{F.eps.2|n1}}**', `**${n1(mo.estimates.eps[2])}**`] },
    ], source: 'MOSL 1QFY27 update (3-Aug-2026); HSIE Results Daily (4-Aug-2026; EPS basis not stated). No dated consensus on or before 30-Sep-2026 was found.' } },
    { callout: `Our standalone EPS is ${F.eps.map((v, i) => pc((v / mo.estimates.eps[i] - 1) * 100)).join(' / ')} vs MOSL's consolidated adjusted EPS for FY27-29E: revenue is a little higher, but our depreciation runs high in FY29E because the engine keeps expired leases in gross block. HSIE is far higher (₹${n1(hs.estimates.eps[1])} for FY28E) on ~12% revenue growth. EPS compounds ~${Math.round(X.epsCagr)}% a year over FY26-29E on our numbers, off a low FY26 base that included a ₹49 cr one-off.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
