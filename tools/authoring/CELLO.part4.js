// Cello World report, part 4: Q1FY27 and what management said, earnings quality, ownership, governance, our forecasts vs street.
const X = require('./CELLO.ctx');
const { C, D, F, A, AS, n0, n1, n2, pc, pc1, rs, Q1, Q1P, GU, GV, ix, sa, mosl, pl, epsSep, shares } = X;
const OW = D.ownership, ES = D.street.estimates;

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: revenue flat at ₹${n0(Q1.revenue)} cr, EBITDA −9%, profit −9%; no FY27 guidance`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY'], rows: [
      ['Revenue', n1(Q1.revenue), n1(Q1P.revenue), pc1((Q1.revenue / Q1P.revenue - 1) * 100)],
      ['Gross margin', Q1.grossMargin + '%', Q1P.grossMargin + '%', `${n0((Q1.grossMargin - Q1P.grossMargin) * 100)} bp`],
      ['EBITDA (excl. other income)', n1(Q1.ebitdaExOI), n1(X.sq('Q1FY26').ebitda), pc1((Q1.ebitdaExOI / X.sq('Q1FY26').ebitda - 1) * 100)],
      ['EBITDA margin', n1(Q1.ebitdaExOI / Q1.revenue * 100) + '%', n1(X.sq('Q1FY26').ebitda / Q1P.revenue * 100) + '%', ''],
      ['Other income', n1(Q1.otherIncome), '17.2', ''],
      ['Net profit', n1(Q1.pat), n1(Q1P.pat), pc1((Q1.pat / Q1P.pat - 1) * 100)],
      ['EPS (₹, 22.55 cr shares)', n2(Q1.eps), n2(Q1P.eps), pc1((Q1.eps / Q1P.eps - 1) * 100)],
    ], source: 'Q1FY27 investor presentation (7-Aug-2026); comparatives restated for the scheme' } },
    { p: rs(`Results were below the brokers' estimates (MOSL expected EBITDA of Rs111 cr and profit of Rs77 cr; PL Rs117 cr and Rs80 cr). Employee costs rose 12.5% while revenue was flat. Management (Gaurav Rathod, Joint MD, call of 10-Aug-2026): demand subdued by inflation and uncertainty; price rises of 7-20% have now been "absorbed"; channel inventory was cut (primary sales fell, secondary sales rose), so "the coming quarters should actually improve"; glass ramp-up slower than expected because of Chinese dumping; steel-bottle SKUs to reach 50-55 over a couple of quarters; consumerware gross margin to stay at 54-55% "and should be improving"; capex limited to maintenance plus a few steel lines; cash kept for acquisitions in adjacent categories rather than buybacks.`) },
    { callout: rs(`**Guidance withheld:** "${GU.fy27.split('(')[0].trim()}". On the Q4 call (29-May-2026) management said margins could return to ~26% (glass and steel +2-2.5 points, Cello pens +1 point) "if the demand environment also stays good". We do not model that: our EBITDA margin is ${F.ebitdaMargin.map(n1).join(' / ')}% for FY27-29E.`) },
  ],
};

const cfoPat = A.cfo.slice(ix('FY22'), ix('FY26') + 1).reduce((s, x) => s + x, 0) / A.pat.slice(ix('FY22'), ix('FY26') + 1).reduce((s, x) => s + x, 0) * 100;
const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit, no big one-offs; profit converts to cash slowly because of working capital',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit opinion', `Unmodified (true and fair) on the FY26 consolidated accounts; ${GV.auditor}. Key audit matter: inventory spread across factories, warehouses and depots`, 'GREEN'],
      ['One-offs', 'FY26 exceptional charge ₹7.4 cr (labour-code gratuity and leave liability); FY24 +₹4 cr; nothing else material', 'GREEN'],
      ['Restatement', 'FY25-26 restated for the Wim Plast scheme (pooling of interests, appointed date 1-Apr-2025); EPS on 22.55 cr shares incl. shares pending issuance', 'GREEN (disclosed)'],
      ['Cash conversion', `Operating cash ${n0(cfoPat)}% of net profit over FY22-26 (Screener); receivable days 118 in FY26 vs 94 in FY23`, 'AMBER'],
      ['Other income', `₹${n1(C.fy26.otherIncome)} cr in FY26 (${n1(C.fy26.otherIncome / C.fy26.pbt * 100)}% of PBT), mostly treasury income on ~₹700 cr of net cash`, 'GREEN'],
      ['Contingent liabilities', 'GST/sales-tax claims ₹33.1 cr (₹2.2 cr a year earlier), consumer and metrology cases ₹3.8 cr, income tax ₹1.8 cr, trademark disputes ₹0.3 cr (AR FY26 note 38); no provision expected by the company', 'AMBER (small)'],
      ['Related-party trade', 'Sales to and purchases from promoter firms ₹4.0 cr and ₹2.0 cr; rent to promoter entities ₹25.5 cr (see Governance)', 'AMBER'],
    ], source: 'AR FY26 (independent auditors\' report; notes 38, 41); Screener.in' } },
    { callout: '**Accounting flag: GREEN** (matches the cover). The accounts are audited by Deloitte without qualification and profit has few one-offs; the restatement is a mechanical result of the scheme. Watch receivables and the rise in disputed GST claims.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Rathod family owns ${OW.categories.promoter}% (Jun-2026): Gaurav Rathod 21.48%, Pankaj Rathod 10.75%, Pradeep Rathod 10.26%, two family trusts 8.83% each and other family members. Domestic institutions own ${OW.categories.dii}% (mutual funds ${OW.categories.mutualFunds}%, insurers ${OW.categories.insurance}%; the rest are the pre-IPO private-equity funds), foreign investors ${OW.categories.fii}% (down from 7.7% in Sep-2024) and the public ${OW.categories.public}%. Nothing is pledged.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Holders above 1% (Jun-2026)', head: ['Holder', 'Type', 'Stake'], wide: [0], rows: [...OW.named.map(h => [h.name, h.type, h.pct.toFixed(2) + '%']), ['Foreign portfolio investors (all)', '', OW.categories.fii + '%'], ['Domestic institutions (all)', '', OW.categories.dii + '%'], ['Public and others', '', OW.categories.public + '%']], source: 'Shareholding pattern for the quarter ended 30-Jun-2026 (exchange filing, via Trendlyne); Screener.in' } },
  { callout: '**Our read:** a 75% family stake aligns the owners with minority holders, but two things add supply risk. First, ICICI Venture\'s India Advantage funds and Tata Capital Growth Fund (pre-IPO investors) still hold ~6.8%. Second, the press has twice reported (Mar-2026, Aug-2026) that the promoters were exploring a sale of a controlling stake; the company called the August report speculative and said on the Q1 call "we have nothing at present". These are press reports, not disclosures; a sale to a private-equity buyer would trigger an open offer.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. Clean audit, no pledge, modest pay; but the Cello brand and several premises belong to promoter entities',
  blocks: [
    { p: rs(`Management: Pradeep Rathod (Chairman and MD), Pankaj Rathod and Gaurav Rathod (Joint MDs), CFO Atul Parolia. Board of eight: three executive promoters, one ICICI Venture nominee and five independent directors (Q1FY27 presentation). Auditor: ${GV.auditor}.`) },
    { verdicts: [
      ['Audit and accounts', 'Strong', 'Unmodified opinion; Deloitte since 2023.', 'Low accounting risk.'],
      ['Pay', 'Strong', 'Pradeep Rathod ₹1.40 cr and Pankaj Rathod ₹1.20 cr in FY26, unchanged from FY25 (AR FY26 note 41).', 'Modest for a ₹330 cr-profit company.'],
      ['Brand ownership', 'Weak', 'The Cello trademark is owned by Cello Plastic Industrial Works (CPIW), a promoter partnership; CPIW also bought the pen brand back from BIC and passed it to Cello World (Q3FY26 call). Royalty expense ₹2.0 cr in FY26.', 'Minority holders depend on the terms of a related-party brand arrangement.'],
      ['Related-party rent', 'Moderate', 'Rent of ₹25.5 cr in FY26 to promoter entities (Cello Household Appliances Pvt Ltd ₹14.2 cr, Cello Home Products ₹6.6 cr, Vardhaman Realtors ₹3.7 cr and others); CSR ₹6.3 cr through Cello Foundation.', '~5% of EBITDA flows to promoter landlords; disclosed and approved.'],
      ['Promoter loans (past)', 'Moderate', '₹361 cr of loans from the promoters and relatives repaid in FY25 from the QIP proceeds.', 'Repaid; no promoter debt left.'],
      ['Stake-sale reports', 'Watch', 'Press reports (Mar-2026; Aug-2026, Bain Capital per Mint) of a possible controlling-stake sale; the company called the August report speculative after an NSE query (5-Aug-2026). These are allegations in the press, not facts.', 'A change of control could change strategy and governance either way.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (notes 41.1-41.2, Board\'s report); Q3FY26 and Q1FY27 calls; Sahi news (6-Aug-2026); Angel One (25-Mar-2026)' },
    { callout: '**Governance flag: AMBER** (matches the cover). The audit, pay and pledge record are clean. AMBER because the company\'s main brand is owned by a promoter firm, promoter entities collect ₹25 cr a year of rent, and the controlling family\'s intentions are the subject of repeated press reports.' },
  ],
};

const SH = (s, y) => ES[s][y];
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: `Our forecasts: EPS ₹${F.eps.map(n1).join(' / ')} for FY27-29E; FY28E in line with PL, ~10% below MOSL`,
  blocks: [
    { exhibit: { type: 'table', title: 'GAM vs street (₹ crore; EPS ₹)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'PL FY27E', 'GAM FY28E', 'MOSL FY28E', 'PL FY28E', 'GAM FY29E'], rows: [
      ['Revenue', n0(F.sales[0]), n0(SH('mosl', 'FY27E').sales), n0(SH('pl', 'FY27E').sales), n0(F.sales[1]), n0(SH('mosl', 'FY28E').sales), n0(SH('pl', 'FY28E').sales), n0(F.sales[2])],
      ['EBITDA', n0(F.ebitda[0]), n0(SH('mosl', 'FY27E').ebitda), n0(SH('pl', 'FY27E').ebitda), n0(F.ebitda[1]), n0(SH('mosl', 'FY28E').ebitda), n0(SH('pl', 'FY28E').ebitda), n0(F.ebitda[2])],
      ['EBITDA margin', n1(F.ebitdaMargin[0]) + '%', '20.2%', '20.2%', n1(F.ebitdaMargin[1]) + '%', '23.3%', '21.5%', n1(F.ebitdaMargin[2]) + '%'],
      ['Net profit', n0(F.pat[0]), n0(SH('mosl', 'FY27E').pat), n0(SH('pl', 'FY27E').pat), n0(F.pat[1]), n0(SH('mosl', 'FY28E').pat), n0(SH('pl', 'FY28E').pat), n0(F.pat[2])],
      ['EPS', n2(F.eps[0]), n2(SH('mosl', 'FY27E').eps), n2(SH('pl', 'FY27E').eps), n2(F.eps[1]), n2(SH('mosl', 'FY28E').eps), n2(SH('pl', 'FY28E').eps), n2(F.eps[2])],
    ], source: 'MOSL and PL Q1FY27 notes (10-Aug-2026); GAM Research. MOSL EPS is on 221 mn shares (pre-scheme): ₹20.5 FY28E is ₹20.1 on 22.55 cr shares. PL uses 226 mn shares from FY27E.' } },
    { p: `Our FY27E revenue is ~1.5% below both brokers (consumerware +${AS0p(0)}% after a −8% Q1); in FY28E it sits between PL and MOSL. Our FY28E EBITDA margin (${n1(F.ebitdaMargin[1])}%) is below PL's 21.5% and well below MOSL's 23.3%, because we give the new plants only part of the margin recovery management describes. Other income (₹{{F.otherIncome.1|num}} cr in FY28E) is treasury income on growing net cash (₹{{F.treasury.1|num}} cr at FY28E). Sep-28E EPS (half FY28E, half FY29E) is ₹${n2(epsSep.base)}; EPS grows ${n1(X.epsCagr)}% a year FY26-29E on ${n1(X.revCagr)}% revenue growth.` },
    { exhibit: { type: 'table', title: 'Key assumptions', head: ['Driver', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [4], rows: [
      ['Consumerware growth', ...X.BL.growth.consumerware.map(v => v + '%'), 'Steel and glass plants fill; H1FY27 weak'],
      ['Writing instruments growth', ...X.BL.growth.writing.map(v => v + '%'), 'Cello pens annualise in FY27'],
      ['Furniture growth', ...X.BL.growth.furniture.map(v => v + '%'), 'Flat category'],
      ['EBITDA margin', ...F.ebitdaMargin.map(v => n1(v) + '%'), 'Part of the 3-3.5 points management describes'],
      ['Capex (₹ cr)', ...AS.capex.map(n0), 'Maintenance plus steel lines'],
      ['Tax rate', ...AS.taxRate.map(v => v + '%'), 'New regime'],
    ], source: 'assumptions.json; GAM Research' } },
  ],
};
function AS0p(i) { return X.BL.growth.consumerware[i]; }

module.exports = { guidance, quality, ownership, governance, forecasts };
