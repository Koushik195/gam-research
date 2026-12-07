// JSW Cement report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./JSWCEMENT.ctx');
const { C, D, F, SG, n0, n1, bld, MULT } = X;
const QC = C.q1fy27, CALL = QC.call;
const sq = q => SG.quarterly.find(r => r.q === q);
const Q3 = ['Q1FY26', 'Q4FY26', 'Q1FY27'];

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27 and what we know of FY27', kicker: 'Latest quarter', title: `Q1FY27: volume +15%, operating EBITDA ₹${n0(QC.opEbitda)} cr (−7.5%), ₹${n0(QC.opEbitdaPerT)}/t as the North started; ex-North ₹${n0(QC.exNorthPerT)}/t`,
  blocks: [
    { p: `In the Jun-2026 quarter JSW Cement sold ${n1(sq('Q1FY27').totalMt)} MT (+15%): cement ${n1(sq('Q1FY27').cementMt)} MT (+26.5%; +8% without the North), GGBS ${n1(sq('Q1FY27').ggbsMt)} MT (+2.6%). Revenue rose 21.6% to ₹${n0(QC.revenue)} cr; cement realisation was ₹${n0(sq('Q1FY27').cementNsr)}/t (+6% QoQ). Operating EBITDA fell 7.5% to ₹${n0(QC.opEbitda)} cr (₹${n0(QC.opEbitdaPerT)}/t): fuel rose to ₹${QC.fuelCostPerMcal}/Mcal, packing costs rose with the West Asia war, and the North lost ~₹40 cr including ₹${QC.northMarketing} cr of marketing. Without the North, EBITDA rose 4% to ₹${n0(QC.exNorthEbitda)} cr (₹${n0(QC.exNorthPerT)}/t). Other income of ₹${n0(QC.otherIncome)} cr included ~₹${QC.jswOneGain} cr from JSW One; profit was ₹${n0(QC.pat)} cr (₹${n0(QC.patOwners)} cr to owners after Shiva's minorities). Net debt ₹${n0(QC.netDebt)} cr, ${QC.netDebtToEbitda}x TTM EBITDA.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated)', head: ['', ...Q3], rows: [
      ['Total volume (MT)', ...Q3.map(q => n1(sq(q).totalMt))],
      ['Cement / GGBS (MT)', ...Q3.map(q => `${n1(sq(q).cementMt)} / ${n1(sq(q).ggbsMt)}`)],
      ['Cement / GGBS realisation (₹/t)', ...Q3.map(q => `${n0(sq(q).cementNsr)} / ${n0(sq(q).ggbsNsr)}`)],
      ['Revenue (₹ cr)', ...Q3.map(q => n0(sq(q).revenue))],
      ['Operating EBITDA (₹ cr)', ...Q3.map(q => n0(sq(q).opEbitda))],
      ['Operating EBITDA per tonne (₹)', ...Q3.map(q => n0(sq(q).opEbitdaPerT))],
    ], source: 'Q1FY27 results presentation (13-Aug-2026); Q4FY26 presentation' } },
    { exhibit: { type: 'table', title: 'What management said on 14-Aug-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Demand and guidance', CALL.demand], ['Prices', CALL.prices], ['Costs', CALL.costs], ['North (Nagaur)', CALL.north], ['Capex and debt', CALL.capex], ['RMC', CALL.rmc], ['Other', CALL.other],
    ], source: 'Q1FY27 earnings call (14-Aug-2026, transcript filed 19-Aug-2026); Q4FY26 call (21-May-2026)' } },
    { callout: `**What happened after the call (to 30-Sep):** ${D.industry.afterQ1} We assume Q2FY27 per-tonne costs stay near Q1 and H2 improves as the North breaks even and fuel eases: FY27E operating EBITDA ₹${n0(bld[0].ebitda)} cr on ${n1(bld[0].vol)} MT (₹${n0(bld[0].ept)}/t). Q2FY27 results are due by mid-November 2026.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, but five years of non-cash CCPS charges, one-off gains and a tax write-back make reported profit hard to read',
  blocks: [
    { p: 'The accounts are audited by Deloitte Haskins & Sells LLP (from FY26). Six things to watch: (1) **CCPS**: the ₹1,600 cr of preference shares issued in Jun-2021 were carried as a liability at fair value, so profit carried fair-value charges every year (~₹134 cr FY23, ~₹137 cr FY24, ₹150.5 cr FY25) and ₹1,466 cr in Q1FY26 on conversion; none remain; (2) **one-off gains** in other income: ₹53.6 cr on the Algebra Endeavour securities sold to Nuvoco (FY26) and ~₹55 cr from JSW One\'s net worth turning positive (Q1FY27); (3) **tax**: a ₹211 cr deferred-tax write-back in Q4FY26 on moving to the new regime (Q4FY26 PAT ₹362 cr); (4) **minorities**: Shiva Cement\'s losses are partly borne by its 34% minority (₹42 cr in FY26), so profit to owners is above total profit; we use the owners\' figure; (5) **incentives**: ₹11 cr of expected credit loss on government incentives in FY26 and the West Bengal revocation of incentive schemes; the Rajasthan incentive\'s accounting is still open; (6) **related parties**: slag, clinker, power and port services come from group companies (see governance).' },
    { exhibit: { type: 'table', title: 'From reported to recurring profit (FY26, ₹ crore)', head: ['', '₹ crore', 'Note'], wide: [2], rows: [
      ['Reported profit after tax (total)', '(799)', 'Q4FY26 presentation'],
      ['Add: CCPS fair-value charge on conversion', '1,466', 'Exceptional, non-cash'],
      { hl: true, cells: ['**Company adjusted PAT**', '**668**', 'As defined by the company'] },
      ['Add back: Labour Code and ECL on incentives', '38', 'Exceptional items the company leaves inside adjusted PAT'],
      ['Less: deferred-tax write-back (Q4FY26)', '(211)', 'One-off'],
      ['Less: gain on Algebra Endeavour securities', '(54)', 'One-off, in other income'],
      { hl: true, cells: ['**Recurring PAT (GAM, before minorities)**', '**~441**', 'EPS ~₹3.2 on 136.3 cr shares'] },
    ], source: 'Q4FY26 presentation p.29-31; AR FY26 notes 29 and 39; GAM' } },
    { callout: '**Our approach:** forecasts carry no exceptional items, no CCPS charges and no fair-value gains beyond the JSW One gain already booked in Q1FY27. Our FY27E EPS (₹{{F.eps.0|n1}}) is therefore well above FY26\'s recurring ~₹3.2. Because the stock listed in Aug-2025, its own valuation history uses our forecast EPS and EBITDA, not reported history, so the one-offs do not touch the derived multiples.' },
  ],
};

const OH = D.ownership, CT = OH.categories;
const ownership = base => ({ ...base, blocks: [
  { p: `The JSW group (promoter and promoter group) owned ${CT.promoters}% at Jun-2026, mostly through Adarsh Advisory Services (63.90% at Mar-26). Domestic institutions held ${CT.dii}% and foreign investors ${CT.fii}%; retail and others ${n1(CT.public + CT.others)}% across ${(CT.shareholders / 1e5).toFixed(1)} lakh shareholders. ${OH.note.split('. ').slice(1).join('. ')}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h + ' (Mar-26)', p.toFixed(2) + '%']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', n1(CT.public + CT.others) + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a JSW group company run by professionals, with related parties at the heart of the business model',
  blocks: [
    { p: D.governance.board },
    { verdicts: [
      ['Execution', 'Good', 'Nagaur built and commissioned (Mar-2026) within the IPO timeline; grinding units added on time; CRISIL and India Ratings upgrades to AA-.', 'Delivers capacity.'],
      ['Capital allocation', 'Watch', 'ROCE 5-11% (Screener) since FY23; ₹7,500 cr plan from 24.1 to 43.5 MTPA; Shiva Cement still loss-making nine years after purchase.', 'Growth first, returns later.'],
      ['Balance sheet discipline', 'Watch', 'Board ceiling: net debt below 3x EBITDA; 2.95x at Jun-26; ~3.4-3.6x on our numbers through FY28E.', 'Little room for a weak year.'],
      ['Related parties', 'Watch', D.governance.relatedParty, 'Arm\'s-length on paper; the slag price reset is the one to watch.'],
      ['Minority shareholders', 'Moderate', 'Free float ~28%; pre-IPO investors exited in the OFS; the UAE JV has a financial investor who may need an exit in 2-3 years (Q4FY26 call).', 'Group decides; small float.'],
      ['Disclosure', 'Good', 'Quarterly volumes and realisations for cement and GGBS, costs per tonne, North-only EBITDA in Q1FY27; no GGBS margin.', 'Enough for a volume model.'],
      ['Dividends', 'Low', '₹0.50 a share for FY26 (₹68 cr, ~10% of adjusted PAT).', 'Cash goes to capex.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q4FY26 and Q1FY27 calls' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[0])} in FY27E, ₹${n1(F.eps[1])} in FY28E, ₹${n1(F.eps[2])} in FY29E`,
  blocks: [
    { p: `We build revenue from cement and GGBS volumes × realisations plus clinker, RMC and other revenue, and EBITDA from total volume × operating EBITDA per tonne. Capex ₹${X.AS.capex.map(n0).join(' / ')} cr; depreciation at ${X.AS.depRateOnGrossBlock}% of gross block; other income (incl. the Fujairah JV share) ₹${X.AS.otherIncome.map(n0).join(' / ')} cr; finance cost ₹${X.AS.interest.map(n0).join(' / ')} cr; tax ${X.AS.taxRate.join(' / ')}% (new regime); dividends 10% of profit. Minorities' share of Shiva Cement's losses (~₹30-40 cr a year) is not added back: conservative by ~5% of EPS. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit to owners', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: D.street.estHead, rows: D.street.estRows.map(r => r.map(c => c.replace('@GAM_EB27', n0(bld[0].ebitda)).replace('@GAM_EB28', n0(bld[1].ebitda)).replace('@GAM_EPS27', n1(F.eps[0])).replace('@GAM_EPS28', n1(F.eps[1])).replace('@GAM_MULT', MULT.base + 'x Sep-28E'))), source: 'PL and BOBCAPS own PDFs; Kotak Securities via Kotak Neo; Motilal Oswal via Whalesbook (no estimates published there); GAM Research. EBITDA definitions differ slightly (BOBCAPS FY26 EBITDA ₹1,312 cr vs ₹1,240 cr operating).' } },
    { callout: D.street.estCallout.replace('@EB28', n0(bld[1].ebitda)).replace('@MULT', MULT.base + 'x') },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
