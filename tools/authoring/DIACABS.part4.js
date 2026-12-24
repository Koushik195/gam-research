// Diamond Power report, part 4: Q1FY27 and the outlook, earnings quality, ownership, governance, our forecasts vs guidance and the street.
const X = require('./DIACABS.ctx');
const { C, D, F, A, b, SQ, n0, n1, n2, pc } = X;
const Q1 = C.q1fy27, OH = D.ownership, PQ = OH.postQip, RP = C.relatedParties, MG = C.management, AC = C.accounting;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: 'Q1FY27: revenue +129%, a ₹370 cr depreciation catch-up, and guidance of ₹4,300-4,500 cr for FY27',
  blocks: [
    { p: `Revenue was ₹${n1(Q1.revenueCr)} cr (+${Q1.yoy.revenue}%; flat on Q4FY26's ₹696 cr). EBITDA was ₹${n1(Q1.ebitdaCoCr)} cr on the company's definition (${Q1.ebitdaCoPct}%, including other income) and ₹${Q1.ebitdaScreenerCr} cr on Screener's (11.2%, before other income of ₹${Q1.otherIncomeCr} cr); gross margin ${Q1.grossMarginPct}%. Depreciation rose to ₹${Q1.depCr} cr (₹8 cr in Q4FY26) after the fixed-asset register was rebuilt; interest was ₹${Q1.financeCostCr} cr; tax ₹${Q1.taxCr} cr. Net profit ₹${Q1.patCr} cr, EPS ₹${Q1.eps} (on the pre-QIP 52.7 cr shares). Separately, the company booked an exceptional ₹${Q1.exceptionalPriorDepCr} cr of depreciation that should have been charged in earlier years; according to the press summary of the filing it did not pass through Q1 profit (we have not read the filing itself: data gap). Net worth was −₹${Math.abs(Q1.netWorthJun26Cr)} cr at Jun-2026 and ₹${Q1.netWorthPostQipCr} cr after the QIP (company). The auditor's limited review of Q1 was unmodified; management says the qualification "stands resolved".` },
    { exhibit: { type: 'table', title: 'What management said (Q1FY27 call, 14-Aug-2026; transcript filed 21-Aug-2026)', head: ['Topic', 'Statement'], wide: [1], rows: C.guidance.map((g, i) => [['Revenue and margin', 'Product margins and potential', 'Tax and depreciation', 'Use of QIP money', 'Data centres and exports'][i], g.what.replace(/Rs/g, '₹')]), source: 'Q1FY27 call transcript (BSE)' } },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹31 cr (Q1FY26) to ₹77 cr (Q1FY27)', unit: 'EBITDA before other income (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'Quarterly EBITDA margin: 4-5% (Q2-Q4FY25) to 10-15%', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.revenue * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: two qualified audits, a ₹370 cr catch-up, and tax that will not stay at zero',
  blocks: [
    { p: 'Three things make reported profit less reliable than at the listed peers. First, depreciation: the auditor (Naresh & Co.) qualified the FY25 and FY26 accounts because depreciation on the pre-insolvency assets was charged at only 20% of the normal rate and the asset register was not reconciled; FY26 depreciation of ₹31 cr was therefore too low, and the shortfall (₹370 cr) was booked as an exceptional item in Q1FY27. Q1FY27 depreciation of ₹11.7 cr is the corrected run-rate. Second, tax: losses carried forward from the insolvency years shelter profit (FY26 tax 2.3%), the amount is not disclosed and no deferred-tax asset is booked; we assume the full rate from FY29E. Third, the company books anything relating to the period before the takeover (recoveries of old receivables, sale of shares held for the banks: ₹116.8 cr in FY26) to capital reserve, not profit: this flatters neither profit nor losses, but it means some cash inflows never appear in earnings. Cash conversion is weak: operating cash flow was ₹36 cr in FY26 against EBITDA of ₹224 cr, as receivables rose to 89 days.' },
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Item', 'Finding'], wide: [1], rows: [
      ['Auditor and opinion', AC[0].what],
      ['Key audit matter', AC[1].what],
      ['Pre-takeover items', AC[2].what],
      ['Q1FY27 exceptional item', AC[3].what],
      ['Tax', AC[4].what],
      ['Cash conversion', `Cash from operations ₹16 / 77 / 36 cr in FY24-26 vs EBITDA ₹43 / 67 / 224 cr; working capital absorbed ₹312 cr in FY26`],
      ['EBITDA definition', 'Company figures include other income (FY26 ₹231.6 cr, 12.1%); Screener\'s exclude it (₹224 cr, 11.7%). We use Screener\'s throughout.'],
    ], source: 'AR FY26 auditor\'s report, notes 48 and 50; Q1FY27 presentation; InvestyWise (13-Aug-2026); Screener.in' } },
    { callout: '**Accounting flag: RED.** Not because we suspect the numbers, but because the accounts were qualified for two years, a catch-up of nearly twice FY26 profit was needed, and profit is untaxed for an unknown period. We would move to AMBER after an unqualified FY27 audit.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 promoters held ${n2(OH.jun26.promoters)}%, FIIs ${n2(OH.jun26.fiis)}%, DIIs ${n2(OH.jun26.diis)}% and the public ${n2(OH.jun26.public)}% across ${n0(OH.jun26.holders)} holders. After the QIP (28-Jul-2026) promoters held ${n2(PQ.promoters)}%, mutual funds ${n2(PQ.mutualFunds)}%, foreign portfolio investors ${n2(PQ.fpis)}%, AIFs ${n2(PQ.aifs)}% and individuals ${n2(PQ.individuals)}%; named holders include ${PQ.named.map(([n, v]) => `${n} (${n2(v)}%)`).join(', ')}. No promoter shares are pledged. Within the promoter group, GSEC Ltd's stake fell from 32.67% to 29.68% and Monarch Infraparks' from 10.84% to 7.85% during FY26, and the group's total from 90.0% to 84.0% (AR FY26 note 16); the note gives no reason. Listing rules require 25% public ownership, which the QIP has now brought within reach (25.97% non-promoter).` },
  { exhibit: { type: 'table', title: 'Promoter group (Mar-2026)', head: ['Holder', '% of shares'], rows: OH.promoterHolders.rows.map(([n, v]) => [n, n2(v)]), source: 'AR FY26 note 16 (published 2-Sep-2026)' } },
  ...base.blocks,
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: the promoters are lender, bondholder and owner at once',
  blocks: [
    { p: `The company is controlled by two families: the Shahs of GSEC Ltd (Rakesh Shah) and of the Monarch group (Himanshu Shah), who won the insolvency process together. Both promoter companies lend to Diamond Power (GSEC ₹193.1 cr and Monarch Infraparks ₹83.5 cr outstanding at Mar-2026, at 8%; interest ₹17.3 cr in FY26), a third promoter-group company (Gomax Aviation) holds the ₹1,899 cr of resolution bonds, and GSEC sold it ₹19.2 cr of goods in FY26. Shareholders approved related-party limits of up to ₹300 cr each with GSEC and Monarch Infraparks. The chairman, ${MG[0].name}, is classed as independent but is also a director of GSEC Limited. The finance function has changed hands often: ${C.kmpChanges.split('Company secretary')[0].replace(/\s+$/, '')} The earlier fraud cases relate to the former promoters, and the company was discharged from them in May-2026.` },
    { exhibit: { type: 'table', title: 'Management and governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Leadership', MG.slice(1).map(m => `${m.name}: ${m.role}`).join('; '), 'Fair'],
      ['Execution', 'Revenue 5.6x in two years; order book 3.4x since Mar-2024; FY26 guidance history not tested (no earlier transcript read)', 'Good'],
      ['Capital allocation', 'Plant bought cheaply; QIP at ₹227 (below the ₹238.92 floor) partly repays promoter loans', 'Fair'],
      ['Related parties', 'Promoter-group loans (₹277 cr at Mar-26), bonds held by Gomax Aviation, purchases from GSEC', 'Amber'],
      ['Board', `${MG[0].name} (independent chairman) sits on the board of the promoter company GSEC; ${MG[3].name} (former Power Grid CMD) independent`, 'Amber'],
      ['Key staff turnover', 'Several CFO and company-secretary changes since FY25', 'Amber'],
      ['Promoter behaviour', 'No pledge; holding 94.9% (Mar-24) to 84.0% (Mar-26; reason not disclosed) and 74.0% after the QIP', 'Fair'],
      ['Disclosure', 'Product sales by voltage, order book and utilisation disclosed; volumes and customer revenue not', 'Fair'],
    ], source: 'AR FY26 (board profiles, related-party note, directors\' report, note 16); Q1FY27 presentation and call' } },
    { callout: '**Governance flag: AMBER.** Nothing we read shows wrongdoing by the current owners, and the related-party loans now carry 8% (12-15% earlier). But the promoters sit on every side of the balance sheet, the chairman is not independent of them in substance, and the finance team has turned over. The ₹1,899 cr bonds are owed to the promoters, which makes their present-value treatment (and any change to it) a governance question as much as an accounting one.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; below management\'s revenue guidance',
  blocks: [
    { p: `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} to ₹{{F.sales.0|num}} / ₹{{F.sales.1|num}} / ₹{{F.sales.2|num}} cr (guidance ₹4,300-4,500 cr for FY27 and ₹7,500 cr for FY28); EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr (the corrected run-rate plus new lines); other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr (mostly interest on the QIP cash); interest ₹{{F.interest.0|num}} / ₹{{F.interest.1|num}} / ₹{{F.interest.2|num}} cr; tax {{as.taxRate.0|pct}} / {{as.taxRate.1|pct}} / {{as.taxRate.2|pct}}. EPS (post-QIP 59.8 cr shares) grows ${pc((F.eps[0] / A.eps[b] - 1) * 100)} and ${pc((F.eps[1] / F.eps[0] - 1) * 100)}, then ${pc((F.eps[2] / F.eps[1] - 1) * 100)} in FY29E as the full tax rate arrives: profit before tax still rises ${pc((F.pbt[2] / F.pbt[1] - 1) * 100)}.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY24', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Interest', ref: 'fin.interest' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹, post-QIP shares)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26, FY26 pro forma; net of debt in forecasts)', ref: 'fin.treasury' },
    ], source: 'Company, Screener.in, GAM Research estimates. ROE is not shown before FY27E: reported net worth was negative.' } },
    { exhibit: { type: 'table', title: 'GAM vs guidance and the street', head: ['', 'GAM', 'Management (14-Aug-2026)', 'InCred (8-Jul-2026)'], rows: [
      ['FY27 revenue (₹ cr)', '{{F.sales.0|num}}', '4,300-4,500', 'n.d.'],
      ['FY28 revenue (₹ cr)', '{{F.sales.1|num}}', '7,500', 'n.d.'],
      ['EBITDA margin', '{{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} (before other income)', '11-13% (incl. other income)', 'n.d.'],
      ['Tax', '{{as.taxRate.0|pct}} / {{as.taxRate.1|pct}} / {{as.taxRate.2|pct}}', '"negligible" for at least two years', 'near zero for two years'],
      ['Utilisation FY28', 'not modelled separately', '~60%', '~60% by FY27-28'],
    ], source: 'Q1FY27 call; GoodReturns (9-Jul-2026) summary of InCred; n.d. = not disclosed. No consensus EPS exists (one broker).' } },
    { callout: '**Where we differ:** on revenue. We are ~7% below the bottom of the FY27 guidance and ~20% below the FY28 figure, because the order book covers about two-thirds of the FY27 guide and the FY28 step needs lines that are not yet running. Management pairs ~60% utilisation with ₹7,500 cr of FY28 revenue, against 34% / 20% and ₹1,910 cr in FY26: that needs revenue per unit of capacity to more than double (new lines, a richer voltage mix, metal prices), which we do not assume. On margin we sit inside the guided range. We cannot compare EPS with the street: InCred\'s estimates are not public.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
