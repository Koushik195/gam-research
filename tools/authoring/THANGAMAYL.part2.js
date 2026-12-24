// Thangamayil Jewellery report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./THANGAMAYL.ctx');
const { C, D, F, build, kgPath, n0, n1, sa, P, shortName, FY26, BS } = X;
const B = C.business, I = D.industry;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const real26 = FY26.revenue * 1e7 / (FY26.goldKg * 1000); // revenue per gram of gold sold (all products), FY26

const business = {
  id: 'business', nav: 'What Thangamayil does', kicker: 'The business', title: 'A Madurai jeweller with 66 company-owned stores, moving into Chennai on customers\' money and gold loans',
  blocks: [
    { p: rs(`${B.what} ${B.model}`) },
    { p: rs(B.positioning) },
    { exhibit: { type: 'table', title: 'From grams to revenue: our build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Gold jewellery sold (kg)', n0(FY26.goldKg), ...kgPath.map(n0), `+${build.map(r => r.g).join('% / +')}%: ~10 new stores a year (nine in Chennai in FY27) on a 66-store base; FY27 volumes held back by the 15% duty (ICRA: industry volumes to contract)`],
      ['Price per gram (growth)', `₹${n0(real26)} revenue per gram`, ...build.map(r => `+${r.r}%`), 'FY27E: Q1FY27 ₹14,031/g was +52% y/y; after July\'s ~15% correction we assume H2FY27 near the H2FY26 level (~₹12,900/g), so ~+16% for the year; then +6% / +4.5% (mix and modest gold inflation). We do not forecast the gold price'],
      { hl: true, cells: ['**Revenue (= model, ₹ cr)**', `**${n0(sa('FY26').revenue)}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'AR FY26 KPI pages (grams); BOBCAPS 21-Sep-2026 (realisation); GAM estimates (assumptions.json "build", checked against the model in THANGAMAYL.ctx.js). Revenue per gram includes silver, diamond and platinum sales.' } },
    { callout: `**So what:** Thangamayil is a working-capital business. Nearly every rupee of growth needs stock: inventory was ₹${n0(BS.inventories)} cr at Mar-26 against ₹${n0(BS.netWorth)} cr of equity, funded by customer advances (₹${n0(BS.customerAdvances)} cr), gold metal loans (₹${n0(BS.goldMetalLoan)} cr) and cash credit. Its profit per rupee of sales is thin (FY26 EBITDA ${n1(sa('FY26').marginPct)}% on Screener's basis), so returns depend on turning that stock over ~3x a year and on the gold price.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a 1947 Madurai shop to a 2010 IPO, a bonus, a ₹508 cr rights issue and a record FY26',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h.year, rs(h.event), h.src]), source: 'Company filings, ICRA and press as cited' } },
    { callout: `**Impact on the numbers:** (1) The Jul-2023 1:1 bonus doubled the share count; Screener's EPS history is restated for it. (2) The Feb-Mar 2025 rights issue (2 for 15 at ₹1,400) raised ₹507.8 cr and lifted shares from 2.74 cr to 3.11 cr: FY25 EPS (₹${n1(sa('FY25').eps)}) is on a partly enlarged base, FY26 on the full one. (3) Gold-price gains on inventory run through gross profit, not exceptional items: FY21 (Covid) and FY26 benefited, Q2FY25 (an operating loss) did not. (4) Ind AS 116 puts store rents below EBITDA (FY26 lease interest ₹${n1(FY26.fcBreak.leases)} cr).` },
  ],
};

const IND = ['THANGAMAYL', 'TITAN', 'KALYANKJIL', 'SENCO', 'PCJEWELLER'];
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'India\'s largest gold-buying state, still fragmented, and in a year of record prices and a 15% duty',
  blocks: [
    { p: rs(I.size) },
    { p: rs(I.demand2026) },
    { p: rs(I.competition) },
    { exhibit: { type: 'table', title: 'Listed jewellers: size, margin and valuation', head: ['Company', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'Trailing P/E (30-Sep-2026)'], rows: IND.map(s => [s === 'THANGAMAYL' ? '**Thangamayil**' : shortName(s), P[s]?.revenue != null ? n0(P[s].revenue) : '–', P[s]?.ebitdaMargin != null ? P[s].ebitdaMargin + '%' : '–', P[s]?.pe != null && P[s].pe > 0 ? n1(P[s].pe) + 'x' : '–']), source: 'Screener.in (Thangamayil standalone; others as in their GAM reports); P/E at the NSE close on 30-Sep-2026' } },
    { callout: '**So what:** organised jewellers have taken share for a decade, helped by hallmarking and tighter rules, and FY26 was exceptional for all of them because of the gold price. Thangamayil is small next to Titan and Kalyan, with similar margins to Kalyan, and it is entering Chennai just as Kalyan launches a Tamil Nadu value brand aimed at regional chains.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the gold boom reach Thangamayil? In value, yes; in grams, only partly; and it can reverse',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Thangamayil?', 'Evidence'], wide: [2], rows: [
      ['Gold price (+58% in FY26)', 'Yes, in revenue and margin', `Revenue +73% on gold volume +${FY26.goldVolumeGrowthPct}%; gross margin ${FY26.grossMarginFY25Pct}% to ${FY26.grossMarginPct}% (AR FY26). ~${FY26.hedgedPct}% of inventory is hedged, so the gain is partly the unhedged slice and the lag.`],
      ['Shift from unorganised to organised', 'Yes', `Same-store sales +${FY26.sssPct}% in value (FY26); customers ${FY26.customersLakhFY25} lakh to ${FY26.customersLakh} lakh; hallmarking and PAN rules favour chains (ICRA).`],
      ['Urbanisation and Chennai', 'Starting', `Urban share of retail sales ${FY26.urbanShareFY25Pct}% to ${FY26.urbanSharePct}%; Chennai revenue ₹${n0(FY26.chennaiRevenueCr)} cr in FY26; nine more Chennai stores planned in FY27.`],
      ['Studded and non-gold mix', 'Slowly', `Non-gold sales ₹${n0(FY26.nonGoldCrFY25)} cr to ₹${n0(FY26.nonGoldCr)} cr; studded ~10% of sales in Q1FY27 (BOBCAPS).`],
      ['Import duty rise to 15% (May-2026)', 'No: a headwind', rs(C.guidance.duty) + ' ICRA expects industry volumes to "contract materially" in FY27.'],
      ['Savings schemes', 'Yes, but regulated', `Advances ₹${n0(BS.customerAdvancesMar25)} cr to ₹${n0(BS.customerAdvances)} cr in FY26; customers' scheme gold ${BS.schemeGoldKgMar25} kg to ${BS.schemeGoldKg} kg.`],
    ], source: 'AR FY26; ICRA 29-Jun-2026; BOBCAPS 21-Sep-2026' } },
    { callout: '**Verdict:** the structural tailwinds (formalisation, urban Tamil Nadu, schemes) reach Thangamayil, and its grams have grown ~9% a year FY23-26 (4-12% in single years). The cyclical one, the gold price, did most of FY26\'s profit jump and is not something we can forecast: we assume H2FY27 prices near H2FY26 and let margins drift back towards the company\'s own ~6% target.' },
  ],
};

module.exports = { business, history, industry, tailwind };
