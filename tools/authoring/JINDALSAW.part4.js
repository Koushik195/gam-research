// Jindal Saw report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./JINDALSAW.ctx');
const { C, D, F, Q1, n0, n1, n2, pc, ST, epsR, epsX } = X;
const G = C.guidance, OH = D.ownership, rup = s => String(s).replace(/Rs ?/g, '₹');

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue +9% but EBITDA −42% (₹391 cr, 8.8%); profit to owners ₹104 cr',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY27', 'Q1FY26', 'Comment'], wide: [3], rows: [
      ['Revenue', n0(Q1.revenue), '4,085', '+9%; Q4FY26 ₹4,633 cr'],
      ['Operating EBITDA (excl. other income)', n0(Q1.screenerEbitda), '670', '8.8% margin (16.4%); company EBITDA incl. other income ₹421 cr (₹688 cr)'],
      ['Depreciation / interest', `${n0(Q1.dep)} / ${n0(Q1.interest)}`, '153 / 171', 'Interest down as the rupee was stable (Q4FY26 had ₹48 cr of FX cost)'],
      ['Profit before tax', '143', '374', '−62%'],
      ['Profit to owners / incl. minorities', `${n0(Q1.patOwners)} / ${n0(Q1.patTotal)}`, '424 / 415', `EPS ₹${n2(Q1.eps)}; Jindal ITF's outside holders absorbed ₹13 cr of losses`],
      ['Pipe production / pellet sales (kt, standalone)', `${Q1.pipeProdKt} / ${Q1.pelletSalesKt}`, '389 / 222', 'Pipe sales not disclosed in our sources'],
      ['Standalone: income / EBITDA / PAT', `${n0(Q1.standaloneIncome)} / ${Q1.standaloneEbitda} / ${Q1.standalonePat}`, '3,327 / 560 / 364', 'EBITDA margin 9.1% (16.8%)'],
      ['Order book (standalone) / Abu Dhabi', `US$${n0(Q1.orderBookUsdMn)} mn (${Q1.orderBookMt} Mt) / US$${Q1.uaeObUsdMn} mn`, 'US$1,305 mn / US$270 mn', 'Exports ~30% of value; Abu Dhabi shipped 34 kt (48 kt in Q4FY26)'],
      ['Net institutional debt (consolidated)', n0(Q1.netInstDebtConsol), '–', '₹2,528 cr at Mar-2026; long-term ₹536 cr'],
    ], source: 'Q1FY27 call (15-Jul-2026); results release as reported by Trade Brains (15-Jul-2026); Q1FY26 presentation; Screener.in' } },
    { exhibit: { type: 'table', title: 'What management has said (28-Apr and 15-Jul-2026)', head: ['Topic', 'Guidance', 'Our reading'], wide: [1, 2], rows: [
      ['FY27 volumes', rup(G.volumes.text), 'Revenue {{F.sales.0|num}} cr (flat)'],
      ['Margins', rup(G.margins.text), 'FY27E operating margin {{F.ebitdaMargin.0|pct}} (H1 ~9%, H2 ~11.5%)'],
      ['MENA', rup(G.mena.text), 'We assume a partial restart in FY28 only'],
      ['Seamless', rup(G.seamless.text), 'Recovery in H2FY27 is in our numbers'],
      ['Capex', rup(G.capex.text) + '; Abu Dhabi ~US$300 mn', 'Capex {{as.capex.0|num}} / {{as.capex.1|num}} / {{as.capex.2|num}} cr'],
      ['Debt', rup(G.debt.text), 'Net debt ₹{{F.treasury.2|num}} cr at FY29E on our forecast (negative = net debt)'],
      ['Utilisation', rup(G.utilisation.text), 'Fixed-cost absorption is the swing factor'],
    ], source: 'Q4FY26 call (28-Apr-2026) and Q1FY27 call (15-Jul-2026)' } },
    { callout: '**So what:** management gave no number for margins and said in April that "we are projecting the business for future is very unpredictable". Q2FY27 was guided as similar to Q1. The whole investment case rests on a second-half recovery that depends on events (shipping through Hormuz, central water funding) the company does not control.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Cash conversion is fine; Jindal ITF keeps leaving marks on reported profit',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Cash conversion', 'Operating cash flow ₹1,616 cr (FY23), ₹2,593 cr (FY24), ₹2,335 cr (FY25), ₹1,771 cr (FY26) vs operating EBITDA ₹1,676-3,444 cr: 79-106% (Screener)', 'Green'],
      ['One-offs', `FY25: ₹235 cr deferred-tax asset reversed at Jindal ITF (~₹179 cr to owners). FY26: ₹156 cr ITF write-off inside EBITDA and a ₹133.5 cr tax refund for earlier years. Before them EPS was ~₹${n1(epsX[2025])} (FY25, reported ₹${n2(epsR[2025])}) and ~₹${n1(epsX[2026])} (FY26, reported ₹${n2(epsR[2026])})`, 'Amber'],
      ['Jindal ITF', 'Negative equity (−₹749 cr); auditors\' key audit matter on going concern; carrying value depends on winning the NTPC appeal', 'Amber'],
      ['Minorities', 'Negative: outside holders of Jindal ITF absorb part of its losses, so profit to owners exceeds total profit (FY26 ₹973 cr vs ₹925 cr). We use profit to owners (JINDALSAW.patch.js)', 'Amber'],
      ['Working capital', 'Inventory 191 days, receivables 63 days (FY26); slow government payments in water projects', 'Amber'],
      ['FX', 'Finance cost includes FX on dollar exposures: ₹48 cr in Q4FY26 alone (natural hedging policy)', 'Amber'],
      ['Contingent items', 'Bank guarantees ₹2,129 cr; corporate guarantees for subsidiaries and JVs ₹339 cr; tax disputes small (₹8 cr)', 'Green'],
    ], source: 'Annual Report FY26 (notes 50-51, auditors\' report); Q4FY26 presentation and call; Screener.in' } },
    { callout: '**Accounting flag: AMBER.** The core business turns profit into cash. But three of the last eight quarters carry Jindal ITF items (DTA reversal, write-off) or tax refunds, and the subsidiary\'s balance sheet hangs on a court case. We use reported profit to owners and show EPS before one-offs where it matters.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (the P.R. Jindal family and its companies) held ${n2(OH.categories.promoters)}%, foreign institutions ${n2(OH.categories.fii)}%, domestic institutions ${n2(OH.categories.dii)}% and the public ${n2(OH.categories.public)}%, across ${(OH.shareholders / 1e5).toFixed(2)} lakh holders. ${rup(OH.history)}` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Mar-2024', 'Mar-2025', 'Dec-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoters', '63.27', '63.28', '63.25', '63.25', '63.25'], ['Foreign institutions', '14.66', '16.99', '14.09', '13.46', '13.08'], ['Domestic institutions', '2.99', '4.40', '3.50', '5.79', '8.36'], ['Public and others', '19.09', '15.33', '19.15', '17.50', '15.29'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A family board, a departed Group CEO, a related party inside Jindal ITF',
  blocks: [
    { p: `Chairperson: ${C.management.chair}. Managing Director: ${C.management.md}; joint MDs ${C.management.jmds}. ${C.management.cfoCoo}. Auditor: ${C.management.auditor}. ${C.management.groupCeoExit}.` },
    { verdicts: D.governance.points.map(([a, e0]) => [a, { 'Family board': 'Moderate', 'Group CEO exit': 'Poor', 'Jindal ITF': 'Poor', Auditor: 'Good', Disclosure: 'Poor' }[a] || 'Moderate', rup(e0), { 'Family board': 'Common in Indian groups; capital allocation sits with the family.', 'Group CEO exit': 'Operations now speak through finance and treasury heads.', 'Jindal ITF': 'Any NTPC recovery is now shared with a related party.', Auditor: 'Big-four affiliate; it has flagged ITF.', Disclosure: 'Investors cannot see DI vs SAW vs seamless economics.' }[a] || '']).concat([
      ['Balance sheet discipline', 'Good', 'Borrowings incl. leases cut from ₹6,031 cr (FY22) to ₹4,691 cr (FY26) while paying for Sathavahana; CARE AA (Stable)', 'The best part of the record.'],
      ['Pay', 'Moderate', 'MD 64.7x median employee pay; former Group CEO 101.1x (FY26)', 'Normal for the size.'],
    ]), head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: D.governance.src },
  ],
};

const col = s => `${s.broker} (${s.date.slice(8, 10)}-${s.date.slice(5, 7)})`;
const withEps = ST.filter(s => s.eps);
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}, well below the street',
  blocks: [
    { p: 'Revenue {{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}; operating EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr; other income ₹{{F.otherIncome.0|num}} / ₹{{F.otherIncome.1|num}} / ₹{{F.otherIncome.2|num}} cr; interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; tax and minorities {{as.taxRate.0|pct}} / {{as.taxRate.1|pct}} / {{as.taxRate.2|pct}} of PBT; capex ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr (Abu Dhabi included).' },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit (to owners)', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in, GAM Research estimates. The engine holds working capital at FY26\'s share of revenue, so growth absorbs cash.' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates we could verify, standing on 30-Sep-2026)', head: ['', 'GAM', ...withEps.map(col)], rows: [
      ['EPS FY27E (₹)', '{{F.eps.0|n2}}', ...withEps.map(s => n1(s.eps.FY27E))],
      ['EPS FY28E (₹)', '{{F.eps.1|n2}}', ...withEps.map(s => n1(s.eps.FY28E))],
      ['EBITDA FY28E (₹ cr)', '{{F.ebitda.1|num}}', ...withEps.map(s => (s.ebitda ? n0(s.ebitda.FY28E) : 'n.d.'))],
      { hl: true, cells: ['**GAM vs broker, FY28E EPS**', '', ...withEps.map(s => `**${pc((F.eps[1] / s.eps.FY28E - 1) * 100)}**`)] },
    ], source: 'Arihant Capital Q4FY26 update (28-Apr-2026); Sushil Finance initiation (16-Dec-2025, before the MENA conflict). Elara\'s estimates were not in the summary we could read.' } },
    { callout: '**Where we differ.** Arihant models FY28E EBITDA of ₹3,664 cr (16.9% margin), i.e. a full return to FY24-25. We model ₹{{F.ebitda.1|num}} cr ({{F.ebitdaMargin.1|pct}}): exports restart only partly, and Indian DI stays over-supplied. Every 1pp of margin on FY28-29E revenue is worth ~₹200 cr of EBITDA and ~₹19 a share at our multiple.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
