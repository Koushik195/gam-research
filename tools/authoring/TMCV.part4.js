// Tata Motors Ltd (TMCV) report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./TMCV.ctx');
const { C, D, F, A, n0, n1, rup, b, shortDate, withEps } = X;
const Q = C.q1fy27, BR = Q.bridge;
const yoy = (a, p) => X.pc1((a / p - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: volume +26%, commodities −340bp, profit before exceptionals +26%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone incl. Tata Cummins, ₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Wholesales (units)', n0(Q.wholesalesPrior), n0(Q.wholesales), yoy(Q.wholesales, Q.wholesalesPrior)],
      ['Revenue', n0(Q.revenuePrior), n0(Q.revenue), yoy(Q.revenue, Q.revenuePrior)],
      ['EBITDA (company basis)', n0(Q.ebitdaCoPrior), n0(Q.ebitdaCo), yoy(Q.ebitdaCo, Q.ebitdaCoPrior)],
      ['EBITDA margin (company basis)', `${Q.ebitdaCoPctPrior}%`, `${Q.ebitdaCoPct}%`, '−60bp'],
      ['Profit before exceptional items and tax', n0(Q.pbtBeiPrior), n0(Q.pbtBei), yoy(Q.pbtBei, Q.pbtBeiPrior)],
      { hl: true, cells: ['**Net profit (after ₹100 cr exceptional)**', `**${n0(Q.patPrior)}**`, `**${n0(Q.pat)}**`, `**${yoy(Q.pat, Q.patPrior)}**`] },
      ['Free cash flow', n0(Q.fcfPrior), n0(Q.fcf), 'swing ~₹2.9K cr'],
      ['Consolidated PAT (incl. ₹1,135 cr Tata Capital fair-value gain)', '1,397', n0(Q.cons.pat), ''],
    ], source: 'Q1FY27 investor presentation (pp7-10, 21-22) and call (12-Aug-2026)' } },
    { exhibit: { type: 'table', title: 'PBT bridge, Q1FY26 to Q1FY27 (₹ crore)', head: ['Q1FY26 PBT (bei)', 'Volume, mix', 'Realisation', 'Variable costs', 'Other costs', 'FX & others', 'Q1FY27 PBT (bei)'], rows: [[n0(Q.pbtBeiPrior), `+${BR.volumeMix}`, `+${BR.realisation}`, `${BR.variableCost}`, `+${BR.otherCost}`, `${BR.fxOther}`, n0(Q.pbtBei)]], source: 'Q1FY27 presentation p8' } },
    { bullets: Q.callPoints.map(rup) },
    { exhibit: { type: 'table', title: 'What management said (May to Aug-2026)', head: ['When', 'Topic', 'What was said', 'Outcome so far'], wide: [2, 3], rows: C.guidance.map(g => [shortDate(g.date), g.item, rup(g.said), rup(g.outcome || '–')]), source: 'Calls (13-May, 12-Aug-2026); Investor Day via JM Financial (24-Jun-2026); Emkay (14-May-2026)' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: strong cash, clean operations, but a re-presented history and big one-offs',
  blocks: [
    { bullets: [
      `**Cash backs profit.** Operating cash flow was ₹${n0(A.cfo[b])} cr in FY26 against reported profit of ₹${n0(A.pat[b])} cr (₹5,859 cr before exceptional items): suppliers fund working capital (payables ~19% of revenue) and the Indonesia advance helped Q1FY27.`,
      '**Exceptional items are large.** ₹3,700 cr in FY26: ₹2,355 cr impairment of subsidiaries and associates (₹2,313 cr TMF Holdings), ₹962 cr stamp duty on the demerger\'s land transfers, ₹363 cr new Labour Codes, ₹18 cr pension. Most are one-off by nature; the impairment follows Tata Capital\'s share price.',
      '**Consolidated profit swings with Tata Capital.** TMF Holdings marks its Tata Capital shares to market through profit: −₹2,026 cr in Q2FY26, +₹295 cr Q3, −₹685 cr Q4, +₹1,135 cr Q1FY27. We use standalone earnings, as the company and most brokers do.',
      '**History is re-presented.** FY25 and earlier quarters are "as if demerged" figures; FY25 is nine months. Q1FY25 numbers in the company\'s pro forma are derived.',
      `**Grant income** (PLI and other incentives, ₹319 cr in FY26) is in the company's EBITDA but in Screener's other income; our margins are on Screener's basis.`,
      `**Contingencies.** ${rup(C.accounting.contingent)}.`,
    ] },
    { callout: '**Accounting flag: AMBER.** Unqualified audit (BSR & Co. LLP) and simple operations, but a short, re-presented history, ₹3.7K cr of exceptionals in the first full year and a very large guarantee for the Iveco facility mean investors must read the notes.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `Tata Sons and Tata Industries own ${CT.promoters}% (Jun-2026), unpledged; the rest is held by foreign portfolio investors (${CT.fii}%), Indian institutions (${CT.dii}%, incl. LIC 4.65% at Mar-26), the government (${CT.government}%) and ${n0(OH.shareholders)} retail and other holders (${CT.public}%). The register is the old Tata Motors register (1:1 demerger), so many holders did not choose a pure CV stock; retail holders fell from 6.1 mn (Dec-25) to 5.5 mn (Jun-26) as some sold.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Largest shareholders', head: ['Holder', 'Stake'], wide: [0], rows: OH.named.map(([h, p]) => [h, p + '%']), source: rup(OH.src) } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a Tata company with a seasoned CV team; the test is Iveco',
  blocks: [
    { verdicts: [
      ['Audit and accounts', 'Strong', D.governance.auditor + '; standalone and consolidated statements with clear segment and bridge disclosures.', 'No accounting red flags; history short.'],
      ['Board and promoter', 'Strong', `Chairman ${C.management.chairman}; Tata Sons 40.1%, unpledged.`, 'Aligned, long-term owner.'],
      ['Management', 'Strong', `${C.management.mdCeo} (ran the CV business before the demerger); CFO ${C.management.cfo}.`, 'Delivered the margin turnaround and the demerger.'],
      ['Credit', 'Strong', C.management.ratings, 'S&P sees the Iveco deal as rating-neutral (AR FY26).'],
      ['Related parties', 'Watch', rup(D.governance.relatedParty), 'Routine, but the guarantee is large.'],
      ['Capital allocation', 'Watch', rup(D.governance.capitalAllocation), 'The biggest decision in the company\'s history, made in its first year.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q1FY27 presentation' },
  ],
};

const st = nm => withEps.find(s => s.broker.startsWith(nm));
const jm = st('JM'), mo = st('Motilal');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} → ₹${n1(F.eps[2])}, in line with the street; growth slows after FY27`,
  blocks: [
    { p: 'We forecast wholesales (domestic + exports, built separately) × revenue per vehicle, an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (Screener basis, before grants), capex of ₹2,600 / 2,900 / 3,100 cr with depreciation at 5.4% of gross block, other income of 3.5% on Screener treasury plus ~₹650-700 cr of grants and dividends, tax of 25% and a 25% payout. No exceptional items and no Iveco. Every assumption and our reasoning is in the Excel model\'s Assumptions sheet.' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore; FY25 = nine months)', from: 'FY25', rowsRef: [
      { name: 'Wholesales (vehicles)', ref: 'kpi.units' }, { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' }, { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (standalone; estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'Street FY27E', 'GAM FY28E', 'Street FY28E'], rows: [
      ['EPS (₹), JM Financial (12-Aug-26)', '{{F.eps.0|n1}}', n1(jm.eps.FY27E), '{{F.eps.1|n1}}', n1(jm.eps.FY28E)],
      ['EPS (₹), Motilal Oswal (12-Aug-26)', '{{F.eps.0|n1}}', n1(mo.eps.FY27E), '{{F.eps.1|n1}}', n1(mo.eps.FY28E)],
      ['EBITDA (₹ cr), JM / MOSL', '{{F.ebitda.0|num}}', `${n0(jm.ebitda.FY27E)} / ${n0(mo.ebitda.FY27E)}`, '{{F.ebitda.1|num}}', `${n0(jm.ebitda.FY28E)} / ${n0(mo.ebitda.FY28E)}`],
      ['Revenue (₹ cr), JM / MOSL', '{{F.sales.0|num}}', '87,251 / 87,581', '{{F.sales.1|num}}', '96,451 / 96,767'],
      ['EPS (₹), ICICI Securities (consolidated, 13-Aug-26)', '{{F.eps.0|n1}}', '22.5', '{{F.eps.1|n1}}', '23.2'],
    ], source: 'JM Financial and Motilal Oswal Q1FY27 notes (12-Aug-2026); ICICI Direct (13-Aug-2026)' } },
    { callout: 'Our EPS is within ~3% of JM and MOSL in both years; our FY28E revenue is a little lower (we assume flat H2FY27 domestic volume and slower FY28 growth) but our margin is similar. The real disagreement with the street is the multiple, not the earnings.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
