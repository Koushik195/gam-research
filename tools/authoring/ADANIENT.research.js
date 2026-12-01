// Adani Enterprises report, part B: cover, the story in charts, and the merge of part2-6. Shared inputs in
// ADANIENT.ctx.js (model, valuation derivations, street); forecast and valuation figures are live tokens or model values.
const X = require('./ADANIENT.ctx');
const { F, V, SA, SQ, QL, n0, n1, pc, price, shares, seg, sep, E, MULT, rating, medTp, streetMult, dcfTp, mv, VAL, sotpAt, aptTxnMult, ST, FM, mktEvE, K } = X;
const P2 = require('./ADANIENT.part2'), P3 = require('./ADANIENT.part3'), P4 = require('./ADANIENT.part4'), P5 = require('./ADANIENT.part5'), P6 = require('./ADANIENT.part6');
const FYE = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], H = ['FY24', 'FY25', 'FY26'].map(X.yr);
const fc = k => seg(k).adjEbitda.map(Math.round);
const rest = [...H.map(a => a.resEbitda), ...[0, 1, 2].map(i => Math.round(seg('cu').adjEbitda[i] + seg('road').adjEbitda[i] + seg('oth').adjEbitda[i]))];
const atTxn = sotpAt({ apt: aptTxnMult });

const cover = {
  headline: 'Real assets, unreal price: the parts are worth far less than ₹2,903 unless airports earn 35x EBITDA',
  lead: `Adani Enterprises is the Adani Group's incubator: airports (Mumbai, Navi Mumbai and six more), solar and wind manufacturing (ANIL), mine operation, coal trading, a new copper smelter, toll roads, data centres (a joint venture) and a PVC plant under construction. EBITDA has grown 5.6x since FY21 and Q1FY27 was a record (₹5,642 cr, +49%), but heavy depreciation, interest and minorities leave little for shareholders: we forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street values AEL on a **sum of the parts** and so do we, with each business priced like its listed peers trade today: **airports and roads ${MULT.apt.base}x, ANIL ${MULT.anil.base}x, copper ${MULT.cu.base}x Sep-28E EBITDA, mining services and coal trading ${MULT.ms.base}x (the only broker anchor)**, data centres, Jaiprakash and the other businesses at book, less net debt, leases and minorities: **{{dcf.tp|inr}} ({{dcf.upside|chg}}). We initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. The four brokers we could date (median ₹${n0(medTp)}) need airports at ~35x and ANIL at ~20x.`,
  arguments: [
    { h: 'Airports: the crown jewel, priced at a premium already', p: `FY26 EBITDA ₹5,394 cr (+55%), Q1FY27 ₹1,633 cr (+49%) with Navi Mumbai ramping. We forecast ₹${n0(seg('apt').adjEbitda[0])} cr in FY27E and ₹${n0(seg('apt').adjEbitda[2])} cr in FY29E. Listed transport infrastructure has traded at a median ${n1(VAL.D.tr.level)}x forward EBITDA since 2021 and sits ${pc(VAL.D.tr.move)} against its own history now: hence ${MULT.apt.base}x. Even at the ~US$18 bn pre-money value of the Sep-2026 airport round (~${n1(aptTxnMult)}x our Sep-28E EBITDA) the whole of AEL is worth ~₹${n0(atTxn)}.` },
    { h: 'The rest earns little yet', p: `ANIL's margin is falling as module prices drop (Q1FY27 EBITDA −20%); coal trading volumes fell 21% in FY26 and 35% in Q1FY27; copper made its first real profit in Q1FY27 (₹749 cr) at ~52% utilisation; Carmichael lost money in FY26. Listed solar and wind makers trade ~${Math.abs(Math.round(VAL.D.anil.move))}% below their own multiple history; non-ferrous metals at ~6x.` },
    { h: 'Cash out, equity in', p: `Free cash flow was −₹25,002 cr (FY25) and −₹30,993 cr (FY26); ₹39,930 cr of new equity came in eight months (rights Dec-2025 at ₹1,800, QIP Jul-2026 at ₹2,883) and ₹9,825 cr for 5.54% of the airports. With ~₹40,000 cr of capex a year, net debt including shareholder loans rises from ₹74,893 cr (Mar-26) to ~₹${n0(Math.round(X.B.mar28 / 100) * 100)} cr by Mar-28E on our bridge.` },
    { h: 'What you pay', p: `At ₹${n0(price)} the market values AEL at ~${n1(mktEvE)}x Sep-28E EBITDA (incl. other income) and ${n1(price / sep(F.eps))}x Sep-28E EPS. AEL's own forward P/E median since 2021 is ${n1(FM.median)}x (P/E value ₹${n0(mv('pe').value)}); our DCF gives ₹${n0(dcfTp)}. Every method we trust says the stock is ahead of its businesses; we would buy below ₹${n0(X.buyBelow)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): Navi Mumbai\'s first full quarter of international traffic; copper utilisation; ANIL margins after the new module line.',
    'Airport listing or further stake sales: management says the business is ready around FY27-28; IFR reported a listing by introduction in H2-2027. A listed price would re-mark half our SOTP.',
    'The remaining tranches of the ₹9,825 cr airport raise (to Jul-2027) and any new investors at a higher value.',
    'ANIL: 10 GW module and cell lines in H2FY27; module prices and ALMM-II enforcement.',
    'PVC commissioning, and the second payment for Jaiprakash Associates (₹6,026 cr, two years after NCLT approval).',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'EBITDA by business: airports become the biggest part, coal trading shrinks', unit: 'Company-definition EBITDA (₹ crore)', x: FYE, series: [{ name: 'Airports', values: [...H.map(a => a.aptEbitda), ...fc('apt')], fmt: 'num' }, { name: 'ANIL', values: [...H.map(a => a.anilEbitda), ...fc('anil')], fmt: 'num' }, { name: 'Mining services', values: [...H.map(a => a.msEbitda), ...fc('ms')], fmt: 'num' }, { name: 'IRM (coal trading)', values: [...H.map(a => a.irmEbitda), ...fc('irm')], fmt: 'num' }, { name: 'Copper, roads, others, other income', values: rest, fmt: 'num', color: '#8a8f98' }], minLabel: 1500, source: 'Results presentations (FY24-26); GAM estimates. Copper and roads EBITDA were not disclosed before FY27, so FY24-26 show them in the residual.' },
      { type: 'line', title: 'Quarterly EBITDA: airports climb, ANIL and IRM fade', unit: '₹ crore', x: QL, series: [{ name: 'Airports', values: SQ.map(q => q.aptEbitda), fmt: 'num' }, { name: 'ANIL', values: SQ.map(q => q.anilEbitda), fmt: 'num' }, { name: 'IRM', values: SQ.map(q => q.irmEbitda), fmt: 'num' }, { name: 'Mining services', values: SQ.map(q => q.msEbitda), fmt: 'num' }], labels: 'last', source: 'Quarterly presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit before exceptional items is small; the reported profit came from asset sales', unit: '₹ crore', x: ['FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'PBT before exceptional items', values: [5640, 6533, 4309, 1295], fmt: 'num' }, { name: 'Exceptional items', values: [-715, 3946, 9215, -2644], fmt: 'num' }], labels: 'all', source: 'Results presentations: profit before tax and exceptional items, and the exceptional items themselves (FY25-26: AWL and cement gains; Q1FY27: OFAC)' },
      { type: 'column', title: 'Free cash flow: deeply negative while the incubator builds', unit: '₹ crore', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Free cash flow', values: [-10260, 2972, -11934, -25002, -30993], fmt: 'num' }], labels: 'all', source: 'Screener.in (cash from operations less capex)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our multiples vs Motilal Oswal\'s (Sep-28E EV/EBITDA)', unit: 'EV/EBITDA (x)', x: ['Airports: GAM', 'Airports: MOSL', 'ANIL: GAM', 'ANIL: MOSL', 'Copper: GAM', 'Copper: MOSL', 'Roads: GAM', 'Roads: MOSL'], series: [{ name: 'Multiple', values: [MULT.apt.base, VAL.STREET.apt, MULT.anil.base, VAL.STREET.anil, MULT.cu.base, VAL.STREET.cu, MULT.road.base, VAL.STREET.road], fmt: 'x' }], labels: 'all', source: 'GAM (peer-derived, ADANIENT.val.js); Motilal Oswal initiation (27-Aug-2026). Mining services and IRM: 12x in both.' },
      { type: 'column', title: 'Where the target comes from (₹ per share)', unit: '₹ per share', x: ['Airports (ours)', 'ANIL', 'Mining svcs + IRM', 'Copper + roads', 'Book-value parts', 'Net debt, leases, JAL dues'], series: [{ name: '₹/share', values: [(X.val(/^Airports/) + X.val(/outside shareholders/)) / shares, X.val(/^New energy/) / shares, (X.val(/^Mining services/) + X.val(/^Integrated/)) / shares, (X.val(/^Copper/) + X.val(/^Roads/)) / shares, (X.DC + X.OTH + X.val(/^Add: PVC/) + X.val(/^Jaiprakash Associates/)) / shares, X.netClaims / shares].map(Math.round), fmt: 'num' }], labels: 'all', source: 'GAM Research SOTP' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports, Jul-Sep 2026 (median ₹${n0(medTp)}), GAM Research` },
      { type: 'line', title: 'AEL\'s own forward P/E: very high, and it has never needed to be justified by earnings', unit: 'Price ÷ next-year EPS (x)', x: FM.series.map(s => s[0]), series: [{ name: 'Forward P/E', values: FM.series.map(s => Math.round(s[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: Math.round(FM.median * 10) / 10, text: `Median since Apr-2021: ${n1(FM.median)}x` }], source: 'Screener.in prices and EPS (reported, incl. one-off gains); GAM forecasts for FY27E' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.airports, P3.anil, P3.mining, P3.others, P4.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, P5.valuation, P6.derivation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
