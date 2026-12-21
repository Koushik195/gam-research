// Container Corporation of India report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs the street.
const X = require('./CONCOR.ctx');
const { C, D, F, A, AS, AJ, n0, n1, pc1, b, FY26, Q1, QS, BS, CF, LLF, mo, el, sa, sq, fcfAfterLeases } = X;
const CL = Q1.call, GM = C.guidanceMay26, MG = C.management, OI = C.otherIncomeFY26;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const yoy = (a, p) => pc1((a / p - 1) * 100);
const q4 = sq('Q4FY26'), q1 = sq('Q1FY27'), q0 = sq('Q1FY26');

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: `Q1FY27: volumes +8.9%, revenue +0.3%, EBITDA +${Math.round((Q1.ebitda / Q1.ebitdaQ1FY26 - 1) * 100)}%; guidance doubled to +18% after the DFC opened`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'y/y'], rows: [
      ['Revenue (₹ cr, consolidated)', n0(Q1.revenueQ1FY26), n0(q4.revenue), n0(Q1.revenue), yoy(Q1.revenue, Q1.revenueQ1FY26)],
      ['EBITDA (₹ cr)', n0(Q1.ebitdaQ1FY26), n0(q4.ebitda), n0(Q1.ebitda), yoy(Q1.ebitda, Q1.ebitdaQ1FY26)],
      ['EBITDA margin', n1(q0.marginPct) + '%', n1(q4.marginPct) + '%', n1(q1.marginPct) + '%', `${Math.round((q1.marginPct - q0.marginPct) * 100) >= 0 ? '+' : '−'}${Math.abs(Math.round((q1.marginPct - q0.marginPct) * 100))} bp`],
      { hl: true, cells: ['**Net profit (₹ cr)**', `**${n0(Q1.patQ1FY26)}**`, `**${n0(q4.pat)}**`, `**${n0(Q1.pat)}**`, `**${yoy(Q1.pat, Q1.patQ1FY26)}**`] },
      ["EXIM handling ('000 TEU)", n1(q0.eximTeuK), n1(q4.eximTeuK), n1(q1.eximTeuK), yoy(QS.eximTeu, QS.eximTeuQ1FY26)],
      ["Domestic handling ('000 TEU)", n1(q0.domTeuK), n1(q4.domTeuK), n1(q1.domTeuK), yoy(QS.domTeu, QS.domTeuQ1FY26)],
      ['EXIM revenue per TEU (₹)', n0(q0.eximRealisation), n0(q4.eximRealisation), n0(q1.eximRealisation), yoy(QS.eximRealisation, QS.eximRealisationQ1FY26)],
      ['Domestic revenue per TEU (₹)', n0(q0.domRealisation), n0(q4.domRealisation), n0(q1.domRealisation), yoy(QS.domRealisation, QS.domRealisationQ1FY26)],
      ['Land licence fee (₹ cr, standalone)', '–', n0(LLF.Q4FY26), n0(LLF.Q1FY27), '–'],
    ], source: 'Screener.in (consolidated quarterly results); MOSL 27-Jul-2026 Exhibits 2-4 (volumes, realisations; standalone); JM Financial 25-May-2026 (Q4 LLF)' } },
    { bullets: [
      rs(`**Guidance:** ${CL.fy27Guidance}. In May the CMD said "I'm a bit conservative because of the various geopolitical factors" and declined to give long-term guidance; FY26 total volume guidance had been 13% (Nov-2025) against 9.6% delivered.`),
      rs(`**DFC:** connectivity to JNPT from 20-Jun-2026; double-stack NCR-JNPT trains running; assured-transit services planned from Oct-2026 (call, Jul-2026). JNPT rail coefficient ${CL.railCoefficientJnpt}.`),
      rs(`**Share and costs:** ${CL.marketShare}. Rail freight margin ${CL.railFreightMarginPct[0]}% → ${CL.railFreightMarginPct[1]}%; empty running ${CL.emptyRunning}. Heavy rain in Mumbai and Gujarat hurt late Q1 and early Q2 (MOSL).`),
      rs(`**Domestic:** ${CL.cement}.`),
      rs(`**Capex and aspiration:** ${CL.capex}. ${CL.fy29Aspiration} (management, per MOSL); FY22-26 revenue grew ~4% a year.`),
    ] },
    { callout: '**Why it matters:** the first quarter with the DFC open (for ten days) showed volume, not money: realisations fell 7-9% and the EBITDA margin rose only because empty running fell. Guidance of +18% volume needs ~+20% in each of the next three quarters. We model +10% EXIM and +10% domestic for FY27E, well below guidance, and a margin of {{F.ebitdaMargin.0|pct}}.' },
  ],
};

const recDays = y => (y === 'FY26' ? BS.receivables / FY26.revenue : BS.receivablesMar25 / C.fy25.revenue) * 365;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean cash conversion, but the land fee is estimated and a fifth of pre-tax profit is interest income',
  blocks: [
    { bullets: [
      rs(`**The land licence fee is the company's own estimate.** Booked at ₹${n0(LLF.FY26)} cr in FY26 after netting ~₹39 cr of past provisions (FY24: ₹${n0(LLF.FY24writeBack)} cr written back). The auditors' remark repeats every year; no right-of-use asset is recognised for railway land. Write-backs flatter some years (FY24, FY26, Q4FY26 at ₹${n0(LLF.Q4FY26)} cr), so we use the ~₹450 cr Q1FY27 run-rate.`),
      rs(`**Other income is a fifth of pre-tax profit:** ₹${n0(FY26.otherIncomeInclJv)} cr in FY26 (bank deposits ₹${n1(OI.bankDeposits)} cr, tax-free bonds ₹${n1(OI.taxFreeBonds)} cr, employee loans ₹${n1(OI.employeeLoans)} cr, rent ₹${n1(OI.rent)} cr, JV share ₹${n1(OI.jvShare)} cr). FY25's ₹${n0(C.fy25.otherIncomeInclJv)} cr included ~₹${OI.taxRefundInterestFY25} cr of interest on tax refunds, a one-off.`),
      rs(`**One-offs:** FY25 had a ₹${n1(C.fy25.exceptional)} cr exceptional item; FY20-21 had large exceptional write-offs. FY26 had none.`),
      `**Receivables are rising from a low base:** ₹${n0(BS.receivables)} cr at Mar-26 (${Math.round(recDays('FY26'))} days of revenue) vs ₹${n0(BS.receivablesMar25)} cr (${Math.round(recDays('FY25'))} days) a year earlier; the auditors' remarks mention ₹24-29 cr of long-outstanding receivables without a provision.`,
      `**Cash conversion is good.** Operating cash ₹${n0(CF.FY26.cfo)} cr in FY26 vs EBITDA ₹${n0(A.ebitda[b])} cr (${Math.round(CF.FY26.cfo / A.ebitda[b] * 100)}%, after ₹${n0(CF.FY26.taxPaid)} cr of tax); after capex and lease payments ₹${n0(fcfAfterLeases('FY26'))} cr. Effective tax ${n1(FY26.tax / (FY26.pat + FY26.tax) * 100)}% (statutory 25.17%).`,
    ] },
    { callout: '**Accounting flag: AMBER** (matches the cover). The accounts are simple and cash-backed, but the largest discretionary cost line, the land licence fee, is an estimate the auditors flag every year, with write-backs that move individual quarters, and contingent claims that include higher fee demands have risen to ₹2,345 cr.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: rs(`${OH.promoters}. Domestic institutions own ${OH.categories.dii}%, foreign investors ${OH.categories.fii}% and the public ${OH.categories.public}% (Jun-2026). ${OH.trend} Named institutional holders at Jun-2026 were not available to us.`) },
  ...base.blocks,
  { callout: rs(`**Our read:** foreign investors' holding has fallen for ten straight quarters as the strategic-sale case faded and earnings stalled; domestic funds have bought. The government needs to keep 51% to keep CONCOR a CPSE; a 2-3% sale (reported Jul-2026, unconfirmed) would add supply of ~₹${n0(X.mcap * 0.025)} cr at today's price (our arithmetic).`) },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Clean and conservative, but the parent is also the supplier, the landlord and the board',
  blocks: [
    { p: rs(`${MG.cmd}. ${MG.board} Auditors: ${MG.auditors}. ${D.governance.summary}`) },
    { verdicts: [
      ['Audit and accounts', 'Moderate', 'CAG-appointed auditors; recurring remark on the land licence fee and the absence of a right-of-use asset for railway land.', 'Accounts are simple; one big estimate.'],
      ['Board', 'Moderate', 'All directors appointed by the Ministry of Railways; three independent directors left between Jan and Apr-2026, one joined in Aug-2026.', 'Little independent check on a government parent.'],
      ['Related parties', 'Weak', `Indian Railways supplied ₹${n0(5429)} cr of services in FY26 (haulage ₹${n0(C.related.railFreightFY26)} cr, land fee ₹${n0(C.related.llfToRailwaysFY26)} cr): ~74% of standalone operating costs, at tariffs it sets.`, 'Margins depend on the parent\'s tariff and land policy.'],
      ['Management', 'Moderate', 'Railway-service officers rotate as CMD and directors; new CMD from 1-Aug-2026.', 'Competent operators; strategy follows ministry priorities.'],
      ['Capital allocation', 'Moderate', `Capex ~₹1,000 cr a year; dividend payout ${C.fy26.payoutStandalonePct}% (CPSE guideline); ₹${n0(X.cashMar26)} cr held in bank deposits.`, 'Conservative; idle cash dilutes ROE.'],
      ['Minority alignment', 'Moderate', 'Strategic sale approved in 2019, shelved by 2024; a small stake sale reported as planned in Jul-2026.', 'Policy, not shareholders, decides the big events.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (company information, related parties note 41, LLF note 51); Informist (25-Jul-2024); Indian Infrastructure (3-Jul-2026)' },
    { callout: '**Governance flag: AMBER** (matches the cover). No pledge, no promoter selling, conservative balance sheet. AMBER because the controlling shareholder is also the main supplier and landlord, sets both tariffs, appoints the whole board, and has moved the stock with policy (land fee, strategic sale) more than the business has.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, close to Elara and below MOSL',
  blocks: [
    { p: `Revenue comes from the volume × realisation build (EXIM handling +${AJ.build.eximVolGrowth.join('% / +')}%, domestic +${AJ.build.domVolGrowth.join('% / +')}%; revenue per TEU EXIM ${AJ.build.eximRealGrowth.join('% / ')}%, domestic ${AJ.build.domRealGrowth.join('% / ')}%): {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}. EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (FY26 ${n1(sa('FY26').marginPct)}%, Q1FY27 ${n1(sq('Q1FY27').marginPct)}%). Capex including new right-of-use assets ₹{{F.capex.0|num}} / {{F.capex.1|num}} / {{F.capex.2|num}} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block (₹{{F.dep.0|num}} cr in FY27E vs ₹${n0(Q1.dep)} cr in Q1). Finance cost (lease interest) ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / {{F.otherIncome.1|num}} / {{F.otherIncome.2|num}} cr (deposits at lower rates, bonds, employee loans, rent, JV share; TTM to Jun-2026 ₹355 cr); tax ${AS.taxRate[0]}%; payout ${AS.payout[0]}%. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (incl. JV share)', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Dividend per share (₹)', ref: 'fin.dps', fmt: 'n1' }, { name: 'Capex (incl. new leases from FY27E)', ref: 'fin.capex' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates. Historical capex is cash capex only; FY27-29E adds ~₹150 cr a year of new right-of-use assets.' } },
    { exhibit: { type: 'table', title: 'GAM vs the brokers standing on 30-Sep-2026', head: ['', 'GAM FY27E', 'MOSL FY27E', 'Elara FY27E', 'GAM FY28E', 'MOSL FY28E', 'Elara FY28E'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(mo.revenue.FY27E), n0(el.revenue.FY27E), '{{F.sales.1|num}}', n0(mo.revenue.FY28E), n0(el.revenue.FY28E)],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}}', mo.ebitdaMarginPct.FY27E + '%', el.ebitdaMarginPct.FY27E + '%', '{{F.ebitdaMargin.1|pct}}', mo.ebitdaMarginPct.FY28E + '%', el.ebitdaMarginPct.FY28E + '%'],
      { hl: true, cells: ['**EPS (₹)**', '**{{F.eps.0|n1}}**', `**${n1(mo.eps.FY27E)}**`, `**${n1(el.eps.FY27E)}**`, '**{{F.eps.1|n1}}**', `**${n1(mo.eps.FY28E)}**`, `**${n1(el.eps.FY28E)}**`] },
    ], source: 'MOSL 1QFY27 update (27-Jul-2026, standalone); Elara (26-May-2026, standalone). JM Financial (25-May-2026) did not publish estimates in its flash note. No dated consensus on or before 30-Sep-2026 was found.' } },
    { callout: `Our FY27E is close to both brokers. For FY28E MOSL expects revenue of ₹${n0(mo.revenue.FY28E)} cr (+${n1((mo.revenue.FY28E / mo.revenue.FY27E - 1) * 100)}%) on the DFC ramp-up; we have ₹{{F.sales.1|num}} cr and Elara ₹${n0(el.revenue.FY28E)} cr. Our FY28E EBITDA is ${pc1((F.ebitda[1] / mo.ebitda.FY28E - 1) * 100)} vs MOSL's, which explains most of the gap between its ₹${mo.tp} and our target. EPS compounds ~${Math.round(X.epsCagr)}% a year over FY26-29E.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
