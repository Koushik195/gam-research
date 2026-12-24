// Manipal report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./MANIPALHOS.ctx');
const { C, D, F, A, b, n0, n1, Q1, FY26, YRS, ST } = X;

const q1 = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +38%, EBITDA +26%; core growth 23% and a small margin dip',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (company presentation basis, ₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Change', 'Comment'], wide: [4], rows: [
      ['Revenue', n0(Q1.revenue), n0(Q1.revenuePrior), '+38.1%', `Sahyadri ₹${Q1.sahyadri.revenue} cr; ex-Sahyadri +23%`],
      ['EBITDA (before ESOP)', n0(Q1.ebitda), n0(Q1.ebitdaPrior), '+26.4%', `+29.7% excl. ₹15 cr one-off in Q1FY26; margin ${Q1.marginPct}% (ex-Sahyadri ${Q1.marginExSahyadriPct}% vs ${Q1.marginExSahyadriPriorPct}%)`],
      ['Finance cost', n0(Q1.financeCost), '131.6', '+123%', 'Sahyadri NCDs (repaid in Q2FY27 from the IPO)'],
      ['Depreciation', n0(Q1.dep), '140.6', '+33%', 'Sahyadri and new hospitals'],
      ['Exceptional items', String(Q1.exceptional), '−18.4', '', 'Acquisition and integration costs'],
      ['Profit after tax (before minorities)', n0(Q1.pat), '254.0', '−4.2%', `₹${Q1.patExNcd} cr excluding NCD interest (company); ₹${Q1.patOwners} cr to owners (Screener)`],
    ], source: 'Q1FY27 presentation p.8-19 (20-Aug-2026)' } },
    { p: `**What management said (21-Aug-2026):** growth was volume-led and "not one-off"; the ex-Sahyadri margin dip (26.5% → 25.0%) is 0.6pp from a one-off gain a year ago, ~0.5pp from fully staffed greenfields and the rest from slow government-scheme collections. FY27 capex ~₹2,000 cr (₹900 cr in Q1). Net debt/EBITDA 2.8x falls to ~0.9x once the NCDs are repaid in Q2. No revenue or margin guidance.` },
    { callout: '**Our read:** a strong first quarter on volumes, with margin pressure that looks temporary. The quarter still shows two risks we model: Sahyadri\'s gap, and collections from government payors (14% of revenue).' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: good cash conversion, but exceptional items every year and heavy acquisition accounting',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Evidence', 'Flag'], wide: [1], rows: [
      ['Cash conversion', 'CFO/EBITDA 96% (FY26), 87-106% FY21-26 (Screener)', 'GREEN'],
      ['Exceptional items', 'Every year: −₹180 cr FY24, +₹14 cr FY25, −₹74 cr FY26, −₹15.5 cr Q1FY27 (acquisition costs, write-offs, gains)', 'AMBER'],
      ['Acquisition accounting', `Goodwill ₹${n0(FY26.goodwill)} cr + intangibles ₹${n0(FY26.intangibles)} cr (42% of assets): impairment risk if Sahyadri disappoints`, 'AMBER'],
      ['One-offs in EBITDA', 'Q1FY26 included a ₹15 cr reversal of a pre-acquisition Medica contract (disclosed)', 'AMBER'],
      ['Receivables', 'Debtor days 24-28 (FY21-25) → 33 (FY26); scheme collections slow in Q1FY27', 'AMBER'],
      ['Several EBITDA definitions', 'RHP "EBITDA excl. exceptional" ₹2,796 cr includes other income; "adjusted EBITDA" ₹2,644 cr is before ESOP; Screener ₹2,611 cr after ESOP. We use Screener\'s', 'AMBER'],
    ], source: 'RHP; Q1FY27 presentation; Screener.in; GAM Research' } },
    { callout: '**Accounting flag: AMBER.** Nothing looks wrong, but a roll-up with exceptional items every year, three EBITDA definitions and ₹10,500 cr of acquired intangibles needs watching.' },
  ],
};

const OW = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `${OW.basis} Promoter and promoter group: 72.08% after the offer (61.84% promoters, 10.24% promoter group). The promoters are mainly Temasek (three Singapore vehicles) and the Pai family; TPG and four other investors held 16% after the OFS; IPO buyers ~12%.` },
  { exhibit: { type: 'table', title: 'Who owns Manipal (at allotment, Aug-2026)', head: ['Holder', 'Stake'], wide: [0], rows: OW.holders, source: `RHP pre-offer table and OFS sizes (Axis Capital IPO note p.2); ${OW._holdersNote}` } },
  { callout: `**Overhang:** ${OW.anchors}. Temasek and TPG are financial investors; future sell-downs are likely over time (none announced by ${X.ASOF_TXT}).` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: an experienced professional team; investor-controlled board',
  blocks: [
    { p: `${C.board.md}; ${C.board.cfo}; ${C.board.coo}. Non-executive directors: ${C.board.nonExec}. Independent directors: ${C.board.independents}.` },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Assessment', 'Flag'], wide: [1], rows: [
      ['Management', 'Long-tenured professional team (CEO 8+ years, CFO 10+ years at Manipal); track record of integrating Columbia Asia', 'GREEN'],
      ['Board', 'Investor-nominee majority; three independents only since 18-Feb-2026', 'AMBER'],
      ['Related parties', C.governanceFacts[0].fact + '. The RHP says: "' + C.governanceFacts[0].wording + '"', 'AMBER'],
      ['O&M arrangements', 'Hospitals run under agreements with trusts (HCMCT, EIHF, KMMMT) and the Kasturba Manipal arrangement; values not extracted (gap)', 'AMBER'],
      ['Disclosure', 'First call and deck were detailed (regions, Sahyadri, one-offs); no hospital-level EBITDA; no Q3FY26 result (unlisted)', 'GREEN'],
      ['Shareholder exits', 'OFS by promoters and investors at listing; further sales likely', 'AMBER'],
    ], source: 'RHP; Axis Capital IPO note; Q1FY27 presentation and call; GAM Research' } },
    { callout: '**Governance flag: AMBER** (matches the cover). No allegation or regulatory action was found; the AMBER reflects a new board, the DBS/Temasek link in the use of proceeds and the O&M arrangements with related trusts, which we could not quantify.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: revenue ~18% and EBITDA ~19% a year to FY29E, in line with the street\'s ranges',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore)', head: ['', 'FY26', ...YRS], rows: [
      ['Revenue', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'], ['growth', `${n1(A.salesGrowth[b])}%`, '{{F.salesGrowth.0|pct}}', '{{F.salesGrowth.1|pct}}', '{{F.salesGrowth.2|pct}}'],
      ['EBITDA (post-Ind AS, after ESOP)', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'], ['margin', `${n1(A.ebitdaMargin[b])}%`, '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Finance cost', n0(A.interest[b]), '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'],
      ['Net profit (owners)', n0(A.pat[b]), '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'], ['EPS (₹, 131.5 cr shares)', n1(A.eps[b]), '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}'],
      ['Capex', n0(A.capex[b]), '{{F.capex.0|num}}', '{{F.capex.1|num}}', '{{F.capex.2|num}}'], ['Net cash (negative = net debt incl. leases)', '−1,865 (pro forma)', '{{F.treasury.0|num}}', '{{F.treasury.1|num}}', '{{F.treasury.2|num}}'],
      ['ROE', `${n1(A.roe[b])}%`, '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}'],
    ], source: 'GAM Research; FY26 Screener (EPS pro forma)' } },
    { exhibit: { type: 'table', title: 'What the street says (growth rates only; no broker estimates published in the summaries)', head: ['Broker', 'Revenue growth', 'EBITDA growth', 'Ours'], rows: [
      ['Jefferies', '17% a year FY26-29E', '19% a year FY26-29E', `${Math.round(X.salesCagrFwd)}% / ${Math.round(X.ebitdaCagrFwd)}% FY26-29E`], ['Goldman Sachs', '>20% a year FY26-29E', '–', ''], ['UBS', '19% a year FY26-30E', '20% a year FY26-30E', ''], ['JPMorgan', '15% a year to FY29E', '–', ''],
    ], source: 'Business Today and stockgro.club, 10-Sep-2026. No consensus EPS dated by 30-Sep-2026 was found.' } },
    { callout: '**Where we could be wrong:** FY27E growth of ~25% includes a full year of Sahyadri (in FY26 for six months). Organic growth of 23% in Q1 will slow as the Bengaluru greenfields lap their openings; our FY28-29E growth (14-16%) assumes it does.' },
  ],
};

module.exports = { q1, quality, ownership, governance, forecasts };
