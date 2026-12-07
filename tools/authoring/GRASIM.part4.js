// Grasim report, part 4: Q1FY27, earnings quality, ownership, governance, our forecasts.
const X = require('./GRASIM.ctx');
const { C, D, F, AS, n0, n1, QS, Q1, ST, LT } = X;
const q = C.q1fy27, CT = D.ownership.categories, OH = D.ownership;

const quarter = {
  id: 'quarter', nav: 'Q1FY27', kicker: 'Latest quarter', title: 'Q1FY27: standalone EBITDA doubled; fibre and chemicals up, new-business losses halved',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Q4FY26'], rows: [
      ['Standalone revenue', n0(q.standalone.revenue), '9,223', '+28%', '11,774'],
      ['Standalone EBITDA (company, incl. other income)', '1,094', '528', '+107%', '659'],
      ['Operating profit (Screener, before other income)', n0(Q1.saEbitda), n0(QS[0].saEbitda), `+${Math.round((Q1.saEbitda / QS[0].saEbitda - 1) * 100)}%`, n0(QS[3].saEbitda)],
      ['Cellulosic fibres EBITDA', n0(q.vsf.ebitda), '322', '+96%', '588'],
      ['Chemicals EBITDA', n0(q.chemicals.ebitda), '422', '+16%', '304'],
      ['Paints revenue', n0(q.paints.revenue), '~1,013', '+64%', '~1,420'],
      ['B2B revenue', n0(q.b2b.revenue), '~1,456', '+75%', 'n.d.'],
      ['New businesses EBITDA (residual)', n0(Q1.nbEbitda), n0(QS[0].nbEbitda), '', n0(QS[3].nbEbitda)],
      ['Standalone net profit', n0(q.standalone.pat), '(118)', '', '(164)'],
      ['Consolidated profit to owners (adjusted)', n0(q.consolidated.adjPatOwners), '1,442', '+49%', '1,980'],
    ], source: 'Q1FY27 results and presentation (12-Aug-2026); new-business EBITDA is our residual' } },
    { p: 'What we learned on the call (12-Aug-2026): paints raised prices 8.8% in Q1 and narrowed its discount to the industry, but management says share gains and the guided revenue stay the priority; advertising was lower than in Q4 (IPL, T20 World Cup) and will rise again in the festive quarters. Pivot is on track for EBITDA break-even by the exit of FY27. Standalone capex for FY27 is ₹3,157 cr (₹375 cr spent in Q1). A 0.25% royalty on standalone revenue to Birla Group Holdings applies from June. Net debt rose to ₹9,899 cr on the ABCL investment, before the August UltraTech dividend.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: standalone profit is mostly a dividend; the start-ups are a residual',
  blocks: [
    { verdicts: [
      ['Dividend-driven profit', 'Amber', `FY26 standalone PBT ₹444 cr included ₹1,281 cr of UltraTech dividend; FY27E profit (₹${n0(F.pat[0])} cr) carries ₹3,968 cr.`, 'Standalone EPS is not a guide to value; we do not use it.'],
      ['New-business disclosure', 'Amber', 'Paints and B2B revenue shown only from Q1FY27; no EBITDA by business. Our loss estimates are a residual that also holds corporate costs.', 'Losses could be larger in paints and smaller in B2B than the combined line suggests.'],
      ['Exceptional items', 'Green', 'FY26 ₹130 cr: Vilayat equipment impairment (₹48 cr), labour codes (₹34 cr), JV provisions (₹48 cr); none in Q1FY27.', 'Small and explained.'],
      ['Fair-value swings', 'Green', 'Hindalco, Vi, ABFRL and ABLBL marked through OCI (₹1,290 cr OCI in FY26), not through profit.', 'Profit is not flattered by market moves.'],
      ['Consolidated vs standalone', 'Info', 'Consolidated profit to owners ₹4,966 cr (FY26) is UltraTech and ABCL earnings less minorities; standalone ₹348 cr.', 'We value the parts, not either profit line.'],
    ], head: ['Item', 'Flag', 'Evidence', 'So what'], title: 'Accounting checks', source: 'AR FY26 notes 3.2, 3.11; Q1FY27 results' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Aditya Birla promoter group owned ${CT.promoters}% at Jun-2026 (Birla Group Holdings 23.18%, IGH Holdings 6.64%, Pilani Investment 4.46%, Hindalco 4.29%, overseas group companies ~4.6%), up from 42.75% in Dec-2023. Foreign investors held ${CT.fii}%, Indian institutions ${CT.dii}%, retail and others ${n1(CT.public + CT.others)}% across ${(CT.shareholders / 1e5).toFixed(1)} lakh shareholders. ${OH.note}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding', head: ['Holder', 'Stake'], wide: [0], rows: [...OH.named.map(([h, p]) => [h, p.toFixed(2) + '% (Mar-26)']), ['Promoter group, total (Jun-26)', CT.promoters + '%'], ['Foreign investors (Jun-26)', CT.fii + '%'], ['Domestic institutions (Jun-26)', CT.dii + '%'], ['Retail and others (Jun-26)', n1(CT.public + CT.others) + '%']], source: OH.src } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a professional group flagship whose cash serves the group first',
  blocks: [
    { p: `Chairman Kumar Mangalam Birla; Managing Director Himanshu Kapania (also heads Birla Opus); CFO Hemant Kadel; Birla Opus CEO Sachin Sahay; Birla Pivot CEO Sandeep Komaravelly. The board has an independent majority and the auditors' opinions are clean (AR FY26).` },
    { verdicts: D.governance.map(([a, e, v]) => [a, v === 'GREEN' ? 'Good' : 'Watch', e, v === 'GREEN' ? 'No concern.' : 'A reason the discount persists.']), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26; Q1FY27 results and call' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: standalone EBITDA ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr in FY27-29E`,
  blocks: [
    { p: `We forecast the standalone company by segment: fibre, chemicals, textiles + insulators and the new businesses (revenue and EBITDA margin each, with a negative line for chemicals sold to the fibre plants), less the 0.25% promoter royalty (₹${AS.unallocated.map(n0).join(' / ')} cr). Capex ₹${AS.capex.map(n0).join(' / ')} cr; depreciation ${AS.depRateOnGrossBlock}% of gross block; other income ₹${AS.otherIncome.map(n0).join(' / ')} cr, built from dividends (UltraTech ₹240 a share in FY27E, then 35% of our UltraTech EPS; Hindalco ₹5) and ~₹400 cr of treasury and other income; finance cost ₹${AS.interest.map(n0).join(' / ')} cr; tax ${AS.taxRate.join(' / ')}%; dividend ₹10 a share. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'Standalone P&L and cash flow summary (₹ crore)', from: 'FY23', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income (dividends)', ref: 'fin.otherIncome' }, { name: 'Profit before tax', ref: 'fin.pbt' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (standalone EBITDA incl. dividends where stated, ₹ crore)', head: ['Source', 'FY27E', 'FY28E', 'Basis'], rows: [
      ['MOSL (12-Aug-2026)', '₹2,920 cr', '₹3,220 cr', 'Standalone EBITDA (basis not stated)'],
      ['MOSL (9-Jul-2026)', '₹2,710 cr', '₹3,360 cr', 'Standalone EBITDA'],
      ['Choice (12-Aug-2026)', '₹2,750 cr', '₹3,870 cr', 'Standalone EBITDA'],
      { hl: true, cells: ['**GAM (Screener basis, before other income)**', `**₹${n0(F.ebitda[0])} cr**`, `**₹${n0(F.ebitda[1])} cr**`, 'After royalty'] },
      ['GAM: fibre + chemicals EBITDA', `₹${n0(X.segE('vsf')[0] + X.segE('chem')[0])} cr`, `₹${n0(X.segE('vsf')[1] + X.segE('chem')[1])} cr`, 'MOSL (9-Jul): VSF ₹2,600 / 2,240 cr, chemicals ₹1,360 / 1,450 cr'],
    ], source: 'Broker notes as cited in the street table; GAM Research.' } },
    { callout: `**Where we differ:** our FY27E standalone EBITDA (₹${n0(F.ebitda[0])} cr) is above MOSL and Choice (₹2,710-2,920 cr) because we assume Q1's fibre and chemicals margins fade only gradually; our FY28E (₹${n0(F.ebitda[1])} cr) is in their range. Look-through, Grasim's share of UltraTech and ABCL profit on our published models plus standalone profit ex-UltraTech dividend gives ~₹${n0(LT.total)} cr (EPS ~₹${n0(LT.eps)}) on Sep-28E, vs ₹4,966 cr consolidated profit to owners in FY26.` },
  ],
};

module.exports = { quarter, quality, ownership, governance, forecasts };
