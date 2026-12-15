// Eris Lifesciences report, part 2: what the company does, history & corporate actions, industry and the tailwind test.
const X = require('./ERIS.ctx');
const { C, D, n0, n1, SA, Q1, FY26 } = X;
const IND = D.industry, PR = C.profile, TG = PR.therapyGrowthQ1FY27, TM = PR.therapyMixQ1FY27;
const TH = Object.keys(TM);
const tgKey = t => ({ "Women's health": "Women's", 'Others (acute)': 'Others' }[t] || t);

const business = {
  id: 'business', nav: 'What Eris does', kicker: 'The business', title: 'Two businesses: Indian prescription brands for specialists (89% of revenue, 37% margin) and an injectables exporter (11%, under remediation)',
  blocks: [
    { p: `Eris was founded in Ahmedabad in 2007 by Amit Bakshi and three colleagues to sell branded medicines to Indian **specialist doctors**: diabetologists, cardiologists, dermatologists, gynaecologists, physicians. Its ~${n0(PR.mrs)} medical representatives promote brands in chronic therapies (${PR.chronicSharePct}% of domestic sales; ${PR.chronicSubChronicPct}% chronic and sub-chronic), where patients take a medicine for years and stick with what their doctor prescribes. Most products are **branded generics** (off-patent molecules sold under Eris's own brand); the exceptions are biologics: human insulin and glargine (bought from Biocon in 2024, made in-house at Bhopal from Aug-2026) and generic semaglutide (GLP-1, launched Mar-2026). The second business is **Swiss Parenterals**, an Ahmedabad injectables maker bought in stages in 2024-26, which sells branded and contract injectables in 70+ countries (Latin America, Africa, Asia-Pacific, the Middle East, CIS; AR FY26) and was building an EU contract-manufacturing (CDMO) business until its EU inspection failed in Apr-2026.` },
    { pair: [
      { type: 'hbar', title: 'Domestic sales by therapy, Q1FY27', unit: '% of domestic branded sales', x: TH, series: [{ name: 'Q1FY27', values: TH.map(t => TM[t]), fmt: 'pct' }], labels: 'all', highlight: 'Insulin', source: 'Q1FY27 deck p5' },
      { type: 'column', title: 'Revenue by business, FY25-26', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'DBF', values: SA.slice(-2).map(s => s.dbf), fmt: 'num' }, { name: 'International', values: SA.slice(-2).map(s => s.intl), fmt: 'num' }, { name: 'Other', values: SA.slice(-2).map(s => s.other), fmt: 'num' }], labels: 'all', source: 'Q4FY26 deck p3, p11, p14' },
    ] },
    { exhibit: { type: 'table', title: 'The two businesses', head: ['Business', 'What it sells', 'FY26 revenue', 'FY26 EBITDA', 'Q1FY27'], wide: [1], rows: [
      ['Domestic branded formulations (DBF)', 'Prescription brands in diabetes (oral, insulin, GLP-1), cardiac, derma, vitamins, women\'s health, onco-nephro, CNS; India only', `₹${n0(FY26.dbfRevenue)} cr (89%)`, `₹${n0(FY26.dbfEbitda)} cr (37%)`, `₹${n0(Q1.dbfRevenue)} cr, +${Q1.dbfGrowthPct}%; margin ${Q1.dbfMarginPct}%`],
      ['International (Swiss Parenterals)', 'Branded and contract sterile injectables for 70+ countries; EU CDMO on hold', `₹${n0(FY26.intlRevenue)} cr (11%)`, `₹${n0(FY26.intlEbitda)} cr (32%)`, `₹${n0(Q1.intlRevenue)} cr, +${Q1.intlGrowthPct}%; margin ${Q1.intlMarginPct}%`],
    ], source: 'Q4FY26 deck p3, p11, p14; Q1FY27 deck p3, p8, p10; AR FY26 letter to shareholders. "Other" revenue (₹55 cr in FY25) fell to ₹3 cr in FY26' } },
    { callout: `**So what:** Eris is a domestic specialist franchise with an unusually high margin for Indian pharma, and a biologics capability (insulin, GLP-1) that it bought rather than built. The domestic engine is what we value; Swiss Parenterals is a ₹350 cr business that cost ₹1,299 cr and is currently going backwards.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a 2007 start-up to ₹3,100 cr of revenue: fifteen years of mostly organic growth, then a buying spree financed with debt',
  blocks: [
    { p: 'Eris grew mostly organically for its first fifteen years, with smaller brand buys (Aprica Healthcare, Strides\' brands; the goodwill from them is ₹93 cr today). In FY17, the year of its IPO (an offer for sale by existing holders), revenue was ₹750 cr at a 36% EBITDA margin; borrowings rose to ₹377 cr in FY18 for those deals and were repaid by FY20 (Screener). By FY22 revenue was ₹1,347 cr with net cash. From FY23 it switched to buying: dermatology (Oaknet, Glenmark, Dr Reddy\'s brands), nephrology and oncology (Biocon), insulin (Biocon) and injectables (Swiss Parenterals). Each deal added revenue at a similar or lower margin, and the borrowing and brand amortisation that came with them absorbed the profit growth.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.date, h.event, h.impact || '–']), source: 'AR FY23, FY25, FY26 (notes 27, 35); company decks; GAM' } },
    { callout: '**Our read:** the deals gave Eris new therapies and a biologics platform it could not have built quickly itself, but at full prices: goodwill and brands are ₹4,474 cr against FY26 EBITDA of ₹1,120 cr. Management says there will be no acquisitions in FY27 and early FY28. The track record (a deal almost every year since 2022) is why we would want to see that hold.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & tailwind test', kicker: 'Industry', title: 'Industry: the covered market grows ~11%; Eris beats it in insulin, onco-nephro and vitamins but lags in oral diabetes and cardiac',
  blocks: [
    { p: `${IND.ipmGrowthFY27}. ${IND.priceControl}. ${IND.insulin}. ${IND.glp1}.` },
    { exhibit: { type: 'table', title: 'Does the market\'s growth reach Eris? IQVIA, Apr-Jun 2026 vs a year earlier', head: ['Therapy', '% of Eris domestic sales', 'Eris growth', 'Market growth', 'Reaches Eris?'], rows: TH.map(t => { const g = TG[tgKey(t)] || []; return [t, `${TM[t]}%`, g[0] != null ? `${g[0]}%` : '–', g[1] != null ? `${g[1]}%` : '–', g[0] == null ? '–' : g[0] > g[1] + 1 ? '**Yes, ahead**' : g[0] >= g[1] - 1 ? 'In line' : '**No, behind**']; }), source: `Q1FY27 deck p5 (IQVIA AMJ-26 vs AMJ-25, Eris's covered market). Eris's DBF grew ${Q1.dbfGrowthPct}% reported in Q1FY27` } },
    { pair: [
      { type: 'hbar', title: 'Eris vs its covered market, by therapy', unit: 'Growth, Apr-Jun 2026 YoY (%)', x: TH.filter(t => TG[tgKey(t)] && t !== 'GLP-1'), series: [{ name: 'Eris', values: TH.filter(t => TG[tgKey(t)] && t !== 'GLP-1').map(t => TG[tgKey(t)][0]), fmt: 'pct' }, { name: 'Market', values: TH.filter(t => TG[tgKey(t)] && t !== 'GLP-1').map(t => TG[tgKey(t)][1]), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p5 (IQVIA); GLP-1 (+166% vs +178%) left out of scale' },
      { type: 'column', title: 'Insulin: Eris grew where the market did not', unit: 'Growth, MAT Jun-2026 (%)', x: ['Eris insulin', 'Human insulin + glargine market', 'Analog market'], series: [{ name: 'Growth', values: [PR.insulin.erisGrowthPct, PR.insulin.representedGrowthPct, PR.insulin.analogsGrowthPct], fmt: 'pct' }], labels: 'all', highlight: 'Eris insulin', source: 'Q1FY27 deck p5 (IQVIA MAT Jun-26)' },
    ] },
    { exhibit: { type: 'table', title: 'Tailwind scorecard', head: ['Tailwind', 'Reaches Eris?', 'Evidence'], wide: [2], rows: [
      ['Covered-market growth (~11%)', '**Yes**', `DBF +${Q1.dbfGrowthPct}% in Q1FY27; guidance 1.3x the market`],
      ['Chronic shift and specialist prescribing', '**Yes**', `${PR.chronicSharePct}% chronic; specialist-focused field force`],
      ['Insulin (₹5,087 cr; flat in Eris\'s segment)', '**Yes, by share gain**', `Eris +${PR.insulin.erisGrowthPct}%, share ${PR.insulin.shareAtAcquisitionPct}% → ${PR.insulin.erisSharePct}%; not yet in analogs (₹2,309 cr, +9%)`],
      ['GLP-1 generics (semaglutide off patent Mar-2026)', '**Yes, early**', `₹${PR.sema.q1SalesCr} cr in Q1FY27 of an ₹${PR.sema.q1MarketCr} cr market; ~${PR.sema.rxSharePct}% of prescriptions; priced ~30% below most rivals`],
      ['Oral anti-diabetics and cardiac (35% of sales)', '**No**', `OAD +${TG.OAD[0]}% vs +${TG.OAD[1]}%; cardiac +${TG.Cardiac[0]}% vs +${TG.Cardiac[1]}%`],
      ['Price control (NLEM 17% of revenue)', 'Neutral', 'Same share as the market; NLEM prices move with WPI'],
      ['EU injectables / CDMO', '**Not this year**', 'HALMED observations Apr-2026; EU business on hold'],
    ], source: 'Q1FY27 deck p5-6; Q1FY27 and Q4FY26 calls; AR FY26 MD&A' } },
    { callout: `**Verdict:** two-thirds of the portfolio grows with or ahead of its market, and biologics (insulin, semaglutide) are adding share. The drag is the old core: oral diabetes, still Eris's largest therapy (${TM.OAD}%), grew ${TG.OAD[0]}% against a market at ${TG.OAD[1]}%. We model DBF growth of ${X.BL.growth.dbf.join(' / ')}% for FY27-29E, close to management's 1.3x-the-market guidance in FY27 and fading after.` },
  ],
};

module.exports = { business, history, industry };
