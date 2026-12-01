// Hindustan Zinc report, part 4: Q1FY27 and momentum, earnings quality, ownership, governance, forecasts vs street.
const X = require('./HINDZINC.ctx');
const { C, D, F, A, AS, b, n0, n1, pc, pc1, ttmOI, oiRows, ST, BL, bld } = X;
const Q = C.q1fy27, G = C.guidance, Y = C.fy26;
const yoy = (a, p) => pc1((a / p - 1) * 100);
const MO = ST.find(s => s.broker === 'Motilal Oswal'), JM = ST.find(s => s.broker === 'JM Financial'), IF = ST.find(s => s.broker.startsWith('IIFL'));

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & momentum', kicker: 'Momentum', title: 'Q1FY27: record profit on price; since then zinc up, silver down',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Refined metal sold (kt)', '249', '258', yoy(258, 249)],
      ['Silver sold (t)', '145', String(Q.silverT), yoy(Q.silverT, 145)],
      ['LME zinc (US$/t)', '2,641', n0(Q.zincLme), yoy(Q.zincLme, 2641)],
      ['LBMA silver (US$/oz)', '33.7', n1(Q.silverLbma), yoy(Q.silverLbma, 33.7)],
      ['INR/USD', '85.57', String(Q.fx), yoy(Q.fx, 85.57)],
      ['Zinc COP ex-royalty (US$/t)', n0(Q.copUsdPrev), n0(Q.copUsd), yoy(Q.copUsd, Q.copUsdPrev)],
      ['Revenue (₹ cr)', n0(Q.revenuePrev), n0(Q.revenue), yoy(Q.revenue, Q.revenuePrev)],
      ['Silver revenue (₹ cr)', n0(Q.silverRevPrev), n0(Q.silverRev), yoy(Q.silverRev, Q.silverRevPrev)],
      ['EBITDA, company (₹ cr)', n0(Q.ebitdaPrev), n0(Q.ebitdaCompany), yoy(Q.ebitdaCompany, Q.ebitdaPrev)],
      { hl: true, cells: ['**Net profit (₹ cr)**', `**${n0(Q.patPrev)}**`, `**${n0(Q.pat)}**`, `**${yoy(Q.pat, Q.patPrev)}**`] },
    ], source: 'Q1FY27 deck (24-Jul-2026) pp. 32-33' } },
    { bullets: [
      `**Price did almost all of it.** The company's EBITDA bridge from Q1FY26: +₹2,826 cr from prices, +₹980 cr from the rupee, and only a small net contribution from volume and cost. Silver was ~46% of profit.`,
      `**Cost was the bonus.** Zinc COP fell to US$${Q.copUsd}/t (guidance US$975-1,000) on better grades, renewable power (22%) and by-products; it would have been higher without strong acid prices. ₹${Q.concRev} cr of old lead concentrate (9 t of silver, 6 kt of lead) was sold. Hedges cost ~₹${Q.hedgeLoss} cr; ${Q.openHedges}.`,
      `**Cash:** free cash flow before growth capex ₹${n0(Q.fcfPreGrowth)} cr; ₹${n0(Q.dividendCr)} cr of dividends paid (₹${Q.dividendPerShare} a share); net cash ₹${n0(Q.netCash)} cr at Jun-2026.`,
      '**Since then:** zinc rallied to a four-year high (US$4,037 on 9-Sep; US$3,842 three-month on 30-Sep), silver fell from US$73 (Q1 average) to below US$61 on 30-Sep. On our numbers, Q2FY27 EBITDA should be close to Q1\'s: higher zinc and volume against lower silver. A new CEO (Amarendu Prakash, ex-SAIL) took over on 1-Aug-2026.',
    ] },
    { exhibit: { type: 'table', title: 'What management guided (Apr and Jul-2026)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['FY27 production', G.fy27], ['Cost', G.cost], ['Capex', `Growth capex US$500-600 m in FY27; ₹40,000-50,000 cr over five years; ~650 ktpa smelter ~₹24,000-25,000 cr pending board approval (3QFY27)`],
      ['Dividend', G.dividend], ['Balance sheet', G.netCash], ['Brand fee', G.brandFee],
    ], source: 'Q4FY26 call (24-Apr-2026); Q1FY27 call (24-Jul-2026); AR FY26' } },
    { callout: `**Why it matters:** management guides volume and cost, not earnings; earnings are a price call. Our FY27E EBITDA of ₹{{F.ebitda.0|num}} cr is Q1's run-rate (₹${n0(Q.ebitdaCompany * 4)} cr annualised) plus ~5% more metal in Q2-Q4, with zinc higher and silver lower than in Q1.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean, cash-backed accounts; the leaks are to the parent, not in the books',
  blocks: [
    { bullets: [
      `**Cash conversion is high.** Operating cash flow was ${Math.round(A.cfoToPat[b - 1])}% of profit in FY25 and ${Math.round(A.cfoToPat[b])}% in FY26 (Screener); receivables are ₹${n0(A.receivables[b])} cr, four days of sales.`,
      `**Brand fee to Vedanta.** ₹${n0(Y.brandFee)} cr in FY26 (3% of turnover, up from 2%; ₹${n0(Y.brandFeePrev)} cr in FY25), ~₹1,300 cr guided for FY27, paid in advance and trued up after the audit; contract to 2030. It is ~5% of FY26 EBITDA and is inside our cost base.`,
      '**Related-party approvals.** SEBI flagged that related-party transactions exceeded their omnibus approvals as LME prices rose; no penalty; the company added an 80% alert to go back to the audit committee (Q1FY27 call).',
      `**Other income is treasury.** ₹${n0(Y.otherIncome)} cr in FY26 on ~₹12,500 cr of average investments; we forecast ₹${oiRows.map(r => n0(r.total)).join(' / ₹')} cr for FY27-29E (₹${n0(ttmOI)} cr in the year to Jun-26), rising as cash builds.`,
      `**Hedging.** Zinc and silver hedges cost ~₹200 cr in Q1FY27 (inside revenue); 48 kt of zinc remains hedged at US$3,162/t, which would cost ~₹300 cr over H2 at September prices. No new hedges in FY27.`,
      `**Contingencies.** Rajasthan royalty demands of ₹${n0(C.contingent.royaltyDemand)} cr and ₹${n0(C.contingent.royaltyDemand2)} cr (stayed or under challenge; ₹100 cr deposited) and ₹${n0(C.contingent.royaltyNotices)} cr of provisional notices; income-tax demands ₹${n0(C.contingent.incomeTax)} cr. Small against ₹22,000+ cr of EBITDA, but the royalty dispute could recur.`,
    ] },
    { callout: '**Accounting flag: GREEN.** Unmodified audit (S.R. Batliboi), simple accounts, cash-backed profit, small working capital. The governance issues (brand fee, related-party approvals, dividends set with the parent\'s needs in mind) are about who gets the cash, not whether the profit is real.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `Vedanta Ltd owns ${OH.categories.promoters}% (Jun-2026) and the President of India (Government) ${OH.categories.government}%. Foreign portfolio investors hold ${OH.categories.fii}%, domestic institutions ${OH.categories.dii}% and individuals and others ${OH.categories.public}% across ${n0(OH.shareholders)} shareholders. ${OH.history}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders (30-Jun-2026)', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '%']), ['Foreign portfolio investors', OH.categories.fii.toFixed(2) + '%'], ['Domestic institutions', OH.categories.dii.toFixed(2) + '%'], ['Individuals and others', OH.categories.public.toFixed(2) + '%']], source: OH.src } },
  { callout: '**Our read:** two large holders, both sellers at times. Vedanta needs Hindustan Zinc\'s dividends and has sold stock to raise cash; the Government has a disinvestment target (₹80,000 cr in FY27, 66% done by late August per press reports) and a 27.92% stake worth ~₹67,000 cr at ₹566. Its OFS was reported as imminent on 24-Aug and ruled out "at the moment" on 26-Aug. Any sale would likely be at a discount, as the Nov-2024 OFS was (₹505 floor).' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: competent operators, a parent with first call on the cash',
  blocks: [
    { p: `Management: ${C.management.map(m => `${m.name}, ${m.role}`).join('; ')}. ${C.board}` },
    { verdicts: [
      ['Audit and accounts', 'Strong', D.governance.audit, 'No red flags in the numbers.'],
      ['Board independence', 'Weak', D.governance.board, 'Three independents among nine; the Government nominees are the real check.'],
      ['Related parties', 'Weak', D.governance.relatedParty, 'Value leaks to the parent by contract.'],
      ['Capital allocation', 'Watch', 'Dividends of 31-303% of profit in FY22-26 (₹75.50 a share in FY23 with borrowing); now a ₹40,000-50,000 cr expansion', 'Minorities get the same dividend per share, but the timing suits Vedanta.'],
      ['Management change', 'Watch', 'CEO Arun Misra handed over to Amarendu Prakash (ex-SAIL Chairman) on 1-Aug-2026; CFO changed in Jun-2026', 'Continuity risk at the start of the expansion.'],
      ['Disclosure', 'Strong', 'Quarterly decks with volumes, prices, cost and sensitivities by metal; integrated annual report', 'Better than most Indian metal companies.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls and decks' },
  ],
};

const gap = (g, s) => (s ? pc((g / s - 1) * 100) : '–');
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}; above the July street on FY27 zinc, close on FY28',
  blocks: [
    { p: `Revenue and EBITDA come from the business-line build: zinc ${BL.zincKt.join(' / ')} kt at US$${BL.zincUsd.map(n0).join(' / ')}/t, lead ${BL.leadKt.join(' / ')} kt at US$${n0(BL.leadUsd[0])}, silver ${BL.silverT.join(' / ')} t at US$${BL.silverUsd.join(' / ')}/oz, INR/USD ${BL.fx[0]}, premia of ${BL.prem.zinc}% / ${BL.prem.lead}% / ${BL.prem.silver}%, royalty at ${BL.roy.zinc}% / ${BL.roy.lead}% / ${BL.roy.silver}% of LME value and a net cash cost of US$${BL.netCostUsd.join(' / ')} per tonne of zinc and lead. Capex ₹${AS.capex.map(n0).join(' / ₹')} cr, depreciation ${AS.depRateOnGrossBlock}% of gross block, other income 7% on net cash plus built items, tax ${AS.taxRate[0]}%, payout ${AS.payout[0]}%.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' }, { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'MOSL', 'JM', 'IIFL', 'GAM FY28E', 'MOSL', 'JM', 'IIFL'], rows: [
      { hl: true, cells: ['**EBITDA (₹ cr)**', '**{{F.ebitda.0|num}}**', n0(MO.ebitda.FY27E), n0(JM.ebitda.FY27E), n0(IF.ebitda.FY27E), '**{{F.ebitda.1|num}}**', n0(MO.ebitda.FY28E), n0(JM.ebitda.FY28E), n0(IF.ebitda.FY28E)] },
      ['GAM EBITDA vs broker', '', gap(F.ebitda[0], MO.ebitda.FY27E), gap(F.ebitda[0], JM.ebitda.FY27E), gap(F.ebitda[0], IF.ebitda.FY27E), '', gap(F.ebitda[1], MO.ebitda.FY28E), gap(F.ebitda[1], JM.ebitda.FY28E), gap(F.ebitda[1], IF.ebitda.FY28E)],
      ['EPS (₹)', '{{F.eps.0|n1}}', n1(MO.eps.FY27E), n1(JM.eps.FY27E), n1(IF.eps.FY27E), '{{F.eps.1|n1}}', n1(MO.eps.FY28E), n1(JM.eps.FY28E), n1(IF.eps.FY28E)],
      ['Zinc deck (US$/t)', n0(BL.zincUsd[0]), 'n.d.', '3,050', '3,000', n0(BL.zincUsd[1]), 'n.d.', '3,050', '3,000'],
    ], source: 'MOSL (24-Jul-2026), JM Financial (24-Jul-2026), IIFL (27-Jul-2026) result notes. Jefferies (26-Aug) raised FY27-29E EPS 10-11% to 16-23% above consensus after the zinc rally.' } },
    { callout: `Our FY27E is above the July notes because zinc rallied after them (our FY27E average US$${n0(BL.zincUsd[0])} vs their US$3,000-3,050): Jefferies' August upgrade points the same way. For FY28E we are within ~5% of MOSL and IIFL: higher zinc than their decks, offset by silver at US$60 and a lower net cost credit as acid prices normalise. Profit falls ~${Math.round((1 - F.pat[1] / F.pat[0]) * 100)}% in FY28E on our price deck; that is the honest shape of a price peak.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
