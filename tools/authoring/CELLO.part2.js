// Cello World report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CELLO.ctx');
const { C, D, SA, sa, n0, n1, pc, rs, Q1, CAP, A, ix } = X;
const SC = C.scheme, QP = C.qip, L = C.listing, CH = Q1.channels;
const share = (k, fy) => sa(fy)[k] / sa(fy).revenue * 100;

const business = {
  id: 'business', nav: 'What Cello does', kicker: 'The business', title: 'Three businesses under one family brand: household plastics, glass and steel (69%), pens (16%) and plastic furniture (15%)',
  blocks: [
    { p: `Cello World is the listed company of the Rathod family's Cello group (Mumbai; the brand dates from 1962). It makes and sells everyday household products at affordable to premium price points: 20,000+ SKUs, ~2,000 new SKUs in FY26. ${n1(share('consumerware', 'FY26'))}% of FY26 revenue (₹${n0(sa('FY26').consumerware)} cr) was **consumerware** (Cello and Puro bottles and flasks, casseroles and lunch boxes, storage, kitchen tools, Kleeno cleaning aids, steelware, small appliances, and glass and opal tableware); ${n1(share('writing', 'FY26'))}% (₹${n0(sa('FY26').writing)} cr) **writing instruments and stationery** (Unomax since 2019 and, from Q4FY26, Cello pens again); and ${n1(share('furniture', 'FY26'))}% (₹${n0(sa('FY26').furniture)} cr) **moulded furniture and allied products** (plastic chairs and tables, coolers, extrusion sheets).` },
    { p: `It sells through 5,000+ distributors into general trade (${CH.generalTrade}% of Q1FY27 sales), online and quick commerce (${CH.online}%, up from 10.4% a year earlier), exports (${CH.exports}%) and modern trade (${CH.modernTrade}%). ${CAP.inHouseShare.split(';')[0]}; the rest is bought in (until FY26 that included most steel bottles, imported from China).` },
    { exhibit: { type: 'table', title: 'Cello at a glance (FY26 unless stated)', head: ['Item', 'Figure', 'Source'], wide: [1], rows: [
      ['Revenue', `₹${n0(C.fy26.revenue)} cr (+${n1(A.salesGrowth[ix('FY26')])}%)`, 'Q1FY27 presentation'],
      ['Gross margin', `${C.fy26.grossMargin}% (consumerware ${sa('FY26').gmConsumerware}%, writing ${sa('FY26').gmWriting}%, furniture ${sa('FY26').gmFurniture}%)`, 'Q1FY27 presentation'],
      ['EBITDA excl. other income', `₹${n0(C.fy26.ebitdaExOI)} cr (${n1(C.fy26.ebitdaExOI / C.fy26.revenue * 100)}%)`, 'Company; GAM'],
      ['Net profit / EPS', `₹${n1(C.fy26.pat)} cr / ₹${C.fy26.eps} (22.55 cr shares)`, 'AR FY26'],
      ['Plants', '14: Daman (8), Haridwar (2), Baddi, Chennai, Kolkata, Falna (Rajasthan: glass and steel)', 'Q1FY27 presentation'],
      ['In-house share of revenue', '77%', 'Q1FY27 presentation'],
      ['Net cash (Mar-26)', `₹${n0(X.netCash26)} cr`, 'Screener; GAM'],
      ['Employees and A&P', 'Ad and promotion ~2.5-3% of revenue', 'Q1FY27 call'],
    ], source: 'Company filings; GAM Research' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a 1962 plastics works to a listed group: IPO (2023), QIP (2024), the Cello pen brand back (2025) and the Wim Plast merger (2026)',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1962', 'Ghisulal Rathod associated with Cello Plastic Industrial Works (CPIW); the Cello brand begins', 'CPIW, a promoter partnership, still owns the Cello trademark'],
      ['2009-15', 'The Cello writing-instruments business sold to BIC (BIC Cello)', 'The group left pens for several years'],
      ['2017-19', 'Glassware and opalware launched (2017); Cello World Pvt Ltd set up to consolidate the consumer businesses (2018); pens relaunched as Unomax (2019)', 'Group restructuring completed FY21 (first consolidated year)'],
      [`Nov-2023`, `IPO: offer for sale only at ₹${L.issuePrice} (about ₹1,900 cr); listed 6-Nov-2023 at ₹${L.listingOpenNse} on NSE (+28%), closed day one at ₹${L.listingCloseNse}`, 'No new money for the company'],
      ['Mar-2024', 'Falna (Rajasthan) glassware furnace commissioned (~20,000 TPA)', 'Capex ~₹300 cr in FY24-25; depreciation up; glass sales grew but without profit in FY26'],
      [`Jul-2024`, `QIP: ${(QP.shares / 1e5).toFixed(2)} lakh shares at ₹${QP.price} (₹${n0(QP.amountCr)} cr); promoters 78.06% → 75.00% (minimum public shareholding)`, 'Repaid ₹361 cr of promoter and family loans; net cash since'],
      ['2025', 'Cello trademark for writing instruments and stationery brought back from BIC by CPIW and assigned/licensed to Cello World; BIC Cello\'s plant assets went to a separate buyer', 'Writing revenue +52% in Q1FY27; no purchase price paid by Cello World (Q3FY26 call)'],
      [`May-2026`, `Wim Plast scheme effective 27-May-2026 (appointed date 1-Apr-2025): Wim Plast's manufacturing business demerged into a 100% subsidiary and the rest merged into Cello World; ${(SC.sharesTotal / 1e5).toFixed(2)} lakh new Cello shares (55 + 31 for every 100 Wim Plast shares) for Wim Plast's minority holders`, 'Minority interest removed; FY25-26 restated (pooling); shares 22.09 → 22.55 cr (+2.1%); EPS restated to ₹16.16 (FY25) and ₹14.70 (FY26)'],
      ['Mar / Aug-2026', 'Press reports of a promoter stake sale (CNBC-TV18 via Angel One, 25-Mar-2026; Mint on Bain Capital, early Aug-2026); the company called the August report speculative after an NSE query on 5-Aug-2026', 'None so far; see Governance'],
    ], source: 'Q1FY27 presentation (journey page); AR FY26 notes on the QIP and the scheme; IPO listing reports (5paisa, 6-Nov-2023); Q3FY26 call; press as cited' } },
    { callout: `**Why the scheme matters for valuation:** before it, outside shareholders' share of subsidiaries' profit (mainly Wim Plast's ~45% minority) was ₹14-25 cr a year in FY21-24 (Screener). The company now owns all of it and issued 2.1% more shares. Restated EPS is the right base for history and forecasts; Screener still divides FY26 profit by the old 22.09 cr shares (EPS ₹15.01), so we correct it (CELLO.patch.js). The ${(SC.sharesTotal / 1e5).toFixed(2)} lakh shares were not yet credited on 10-Aug-2026 ("technical glitches", CFO) and were in issue by 30-Sep-2026.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A ~US$3.4 bn consumerware market growing ~10%, with branded players taking share; writing instruments grow ~5%',
  blocks: [
    { p: rs(`${D.industry.consumerware}. ${D.industry.writing}. Imports matter: ${D.industry.imports}. Channels are shifting: ${D.industry.channels}. These market figures come from third-party reports quoted in Cello's FY26 annual report; treat them as approximate.`) },
    { exhibit: { type: 'table', title: 'Who Cello competes with', head: ['Category', 'Main rivals', 'Listed peers in our set'], wide: [1], rows: [
      ['Plasticware, bottles, flasks', 'Milton (Hamilton Housewares), Tupperware, Signoraware, Borosil, unbranded and imports', 'Borosil'],
      ['Glass and opal tableware', 'La Opala, Borosil, Chinese imports', 'La Opala RG, Borosil'],
      ['Cookware and kitchen appliances (small for Cello)', 'TTK Prestige, Hawkins, Stove Kraft, Butterfly', 'Hawkins Cookers (TTK Prestige and Stove Kraft excluded as distorted)'],
      ['Writing instruments', 'DOMS, Linc, Flair, Kokuyo Camlin, BIC', 'DOMS, Flair, Linc'],
      ['Moulded furniture', 'Nilkamal, Supreme Industries, regional makers', 'Nilkamal'],
    ], source: 'Cello presentations and calls; company websites; GAM Research' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the "branded consumerware" tailwind reach Cello? Partly: the category grew, Cello\'s share did not obviously rise',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach Cello?', 'Evidence'], wide: [2], rows: [
      ['Shift from unbranded to branded (43% → 54% of consumerware)', 'Yes, slowly', `Consumerware revenue grew from ₹${n0(sa('FY23').consumerware)} cr (FY23) to ₹${n0(sa('FY26').consumerware)} cr (FY26), ~${n1((Math.pow(sa('FY26').consumerware / sa('FY23').consumerware, 1 / 3) - 1) * 100)}% a year, close to the ~10% market rate: no clear share gain`],
      ['Import substitution in glass and steel', 'Not yet', 'Chinese glass keeps the Falna plant at ~60%; steel-bottle imports stopped, which cost Cello sales before its own lines were ready'],
      ['E-commerce and quick commerce', 'Yes', `Online ${Q1.channels.online}% of Q1FY27 sales (10.4% a year earlier), with general-trade-level profitability (Q1 call)`],
      ['School and office stationery', 'Yes, via the brand buy-back', 'Writing +52% in Q1FY27 on the Cello pen brand; Unomax alone had been flat'],
      ['Consumer spending recovery', 'Uncertain', '"Discretionary spending remained subdued" (Q1FY27 presentation); kitchen appliance makers grew faster in the same quarter (Nuvama on the call)'],
    ], source: 'AR FY26 MD&A; Q1FY27 presentation and call; GAM Research' } },
    { callout: '**Verdict:** the category tailwind is real but modest (~10% a year), and Cello has been riding it rather than beating it. The FY27-29E upside in our numbers comes mostly from Cello\'s own fixes (plant utilisation, steel SKUs, pen margins), not from the market.' },
  ],
};

module.exports = { business, history, industry, tailwind };
