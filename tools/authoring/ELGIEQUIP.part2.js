// Elgi Equipments report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ELGIEQUIP.ctx');
const { C, D, A, n0, n1, b, FY26, Q1, SA } = X;
const G = FY26.geo, G5 = FY26.geoFY25, rev = A.sales[b];
const sh = v => Math.round(v / rev * 100), g = k => `${G[k] >= G5[k] ? '+' : ''}${n1((G[k] / G5[k] - 1) * 100)}%`;
const HSRC = C.src, ONE = Object.fromEntries(C.oneOffs.map(o => [o.q || o.fy, o]));

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Air compressors for every kind of factory, sold in 120 countries; garage equipment on the side',
  blocks: [
    { p: `Elgi makes **air compressors**: machines that squeeze air to drive tools, valves, conveyors and process equipment in almost every factory, plus mining and construction rigs. The range runs from small piston machines through oil-lubricated and oil-free **screw compressors** (the volume core) to large oil-free and centrifugal machines, diesel **portables** (made by Rotair in Italy), dryers, filters and piping, and since FY26 vacuum pumps (under licence, now made locally). It also sells **parts** for its installed base of machines; distributors do most of the service. The smaller **automotive equipment** segment (ATS Elgi) makes car lifts, wheel aligners, tyre changers and lubrication equipment for garages. Air compressors were ₹${n0(FY26.compRev)} cr (91%) of FY26 revenue and automotive equipment ₹${n0(FY26.autoRev)} cr (9%).` },
    { exhibit: { type: 'table', title: 'Revenue by customer region, FY26 (₹ crore)', head: ['Region', 'What Elgi has there', 'FY26', 'Share', 'FY25', 'Growth'], wide: [1], rows: [
      ['India', 'Plants in Coimbatore (moving to the MK2 campus); ~22% share; dealer network; ATS Elgi', n0(G.india), sh(G.india) + '%', n0(G5.india), g('india')],
      ['Americas', 'Elgi Industrial (sells to independent distributors), Pattons and Michigan Air (owned distribution and service), Pattons Medical, Elgi Portables; Brazil', n0(G.americas), sh(G.americas) + '%', n0(G5.americas), g('americas')],
      ['Europe', 'Rotair (Italy, portable compressors), Elgi Europe sales units in Spain, UK, France, Italy, Poland, Nordics, Belgium', n0(G.europe), sh(G.europe) + '%', n0(G5.europe), g('europe')],
      ['Australia', 'Elgi Australia (to distributors), Pulford and Advanced Air (direct sales and service)', n0(G.australia), sh(G.australia) + '%', n0(G5.australia), g('australia')],
      ['Others', 'Middle East (Elgi Gulf), South-East Asia (Indonesia, Malaysia, Thailand), Africa, Brazil', n0(G.others), sh(G.others) + '%', n0(G5.others), g('others')],
      ['Other operating revenue', '', n1(G.otherOp), '1%', '–', ''],
      { hl: true, cells: ['**Consolidated revenue**', '', `**${n0(rev)}**`, '100%', n0(FY26.revenueFY25), `+${n1((rev / FY26.revenueFY25 - 1) * 100)}%`] },
    ], source: 'AR FY26 note 41(h) (revenue from external customers by region); subsidiaries from the AR list of group companies' } },
    { callout: `**So what:** India earns the profit and most of the aftermarket; the overseas units sell more equipment and carry the fixed costs of building a brand. Management does not disclose regional profit, but says Europe lost money in FY26 and North America is profitable only before tariffs. That gap is the whole investment case.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a Coimbatore garage-equipment maker to the world\'s number six in compressors',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, t, HSRC[s]?.what || 'Screener.in']), source: 'Company filings and call transcripts as cited' } },
    { p: `**Impact on the numbers.** (1) The Sep-2020 1:1 bonus doubled the share count to 31.69 cr; there have been no share changes since, and no subsidiary has outside shareholders, so consolidated profit is all owners' profit. (2) Elgi has sold surplus US property twice: the Pattons building in FY23 (₹${n1(ONE[2023].pbt)} cr exceptional gain, ₹${n0(ONE[2023].pat)} cr after tax, 23% of FY23 profit) and another US property in Q2FY26 (₹${n1(FY26.otherIncomeNote.assetSaleGain)} cr in other income, now leased back, which raised depreciation). (3) FY26 also carried a ₹${n0(FY26.wageCode)} cr labour-code charge and a ₹${n1(FY26.jvDivestLoss)} cr loss on exiting a Texas distribution JV; net of tax the FY26 one-offs added ~₹${n1(ONE[2026].pat)} cr. (4) Q1FY27 booked ₹${n1(-Q1.exceptional)} cr of restructuring cost, with more to come during the year.` },
    { callout: '**Why it matters for valuation:** FY23 reported EPS (₹11.7) overstates recurring profit by ~₹2.7 a share, and that year sits inside our valuation window. We compute the historical multiple on EPS before one-offs, which raises it (the market paid the same price for less recurring profit).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Compressors: a US$23 bn market led by two giants, growing with factory capacity',
  blocks: [
    { p: D.industry.market },
    { p: D.industry.drivers },
    { p: `${D.industry.competition} ${D.industry.risks}` },
    { callout: '**Our read:** the industry is stable and consolidated, with the majors setting prices; a challenger wins on total cost of ownership (energy efficiency, reliability) one distributor at a time. India is the fastest-growing large market and Elgi\'s home; developed markets grow ~3%, so overseas growth has to come from share gains.' },
  ],
};

const SY = yr => SA.find(a => a.fy === yr);
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Elgi?', title: 'Yes in India; partly abroad; into profit only slowly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Elgi', 'Verdict'], wide: [1], rows: [
      ['India manufacturing capex (EV, solar, semiconductors, general engineering)', `India revenue ${g('india')} in FY26 and +28% in Q1FY27 (standalone), "across all verticals"; new-age sectors small but growing fast (MD)`, '**Yes**'],
      ['US re-industrialisation', 'Americas +25% in FY26, North America +37% in Q1FY27; distributors converted from competitors; but a ~25% tariff on machines from India and Italy', '**Yes, taxed by tariffs**'],
      ['Energy efficiency (electricity is most of a compressor\'s lifetime cost)', 'Demand=Match (Sep-2025) standard on Tier 1-3 machines; "best in the world" efficiency on ~70% of industrial models (MD)', '**Yes**'],
      ['Europe', `Europe ${g('europe')} in FY26 (Rotair hit by US tariffs; core markets flat); +21% in Q1FY27 incl. currency`, '**No**'],
      ['Weaker rupee', 'Elgi is a net foreign-exchange earner; ~7 points of Q1FY27\'s 23% growth was exchange', '**Yes, not repeatable**'],
      ['Conversion into profit', `EBITDA margin ${n1(SY('FY24').opm)}% (FY24) → ${n1(SY('FY26').opm)}% (FY26) → 14.6% (Q1FY27); EPS before one-offs ${n1((X.epsCore[2026] / X.epsCore[2025] - 1) * 100)}% higher in FY26`, '**Slowly**'],
    ], source: 'AR FY26; call transcripts Feb-Aug 2026; Screener.in' } },
  ],
};

module.exports = { business, history, industry, tailwind };
