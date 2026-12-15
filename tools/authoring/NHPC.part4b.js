// NHPC report, part 4b: honest summary and risks, how we would act, glossary, statement notes.
const X = require('./NHPC.ctx');
const { F, n0, n1, n2, price, eps, rating, buyBelow, sellAbove, SENSV, PESENS, medTp, pbImplied, pbMult, bvSep28, AS, EPS26ADJ, SH, HPB, HPB_RR, RE, CX, CAP, INC, REP, proj } = X;
const ruleText = 'House rule: BUY at +15% or more to the 12-month target, HOLD between −5% and +15%, SELL below −5%.';
const pt = F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / SH; // 1 pt of FY28E EBITDA margin, Rs per share after tax and minorities
const dry = INC.FY26.secondary * 0.75 / SH, disallow = 5700 * 0.1 * 0.75 / SH; // secondary-energy incentive; 10% of Subansiri's fixed charge
const pbStep = 0.05 * bvSep28, SUB = proj('Subansiri Lower');

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the growth is real and close, but the price already pays for it; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's largest hydro generator (${n0(CAP.installedMw.total)} MW) with returns guaranteed by CERC once its plants run, and a wave of plants (Subansiri's last units, Pakal Dul, Kiru, Rangit-IV) that takes regulated equity from ₹${n0(RE.FY26)} cr to ~₹${n0(RE.FY28)} cr by FY28. Against that: a group that earned ~6% on equity before one-offs in FY26, a 20-year record of late and over-budget projects, a ₹${n0(SUB.costLatestCr)} cr Subansiri bill that CERC has yet to approve, and profits that move with the rain.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n1(price / eps[1])}x our FY28E EPS and ${n2(pbImplied)}x our Sep-28E book, almost exactly our ${pbMult}x. The street median target (₹${n0(medTp)}) needs ${n2(medTp / bvSep28)}x, a multiple NHPC has held only since the 2023 re-rating (median ${n2(HPB_RR.med)}x) while the power sector has since de-rated. Our {{dcf.tp|inr}} needs only NHPC's own five-year history, adjusted for the sector.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['CERC final orders on Parbati-II and Subansiri allowing most of the claimed cost', 'Medium', 'Orders and the share of revenue booked (80% now)'],
      ['Subansiri units 5-8 by Mar-2027, Pakal Dul and Kiru by Q1FY28', 'Medium', 'Unit-by-unit commissioning dates'],
      ['Profit to owners growing with revenue', 'Medium', 'Quarterly profit vs the Q1FY27 pattern (revenue +18%, profit +3%)'],
      ['New projects on the 16.5% storage and pumped-storage return', 'Medium', 'Dibang progress; Kamala, Etalin and pumped-storage awards'],
      ['A normal or wet monsoon', 'Medium', `Secondary-energy incentive (₹${n0(INC.FY26.secondary)} cr in FY26)`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['CERC disallows part of Subansiri\'s cost', 'Medium', `Each 10% disallowed cuts its fixed charge by ~₹570 cr a year (~₹${n2(disallow)} of EPS) and may force a write-down`],
      ['Commissioning slips again', 'Medium', 'Interest and depreciation run on while tariffs wait; a year\'s slip on Pakal Dul and Kiru defers ~₹0.5 of FY28E EPS'],
      ['Dry year, floods or silt', 'Medium', `Secondary energy (~₹${n2(dry)} of EPS) goes in a dry year; floods have shut Teesta-V for 33 months and cut Parbati-II's output by half`],
      ['More government stake sales', 'Medium', `${X.PROF.goiStakePct.Jun26}% held; selling down to 51% would put ~10% of the company on the market`],
      ['Bond yields rise', 'Medium', 'The stock trades as a bond proxy with growth; the 2023-24 re-rating came with a PSU rally'],
      ['Margin below our path', 'Medium', `Each 1 pt of FY28E EBITDA margin is ~₹${n2(pt)} of EPS`],
      ['Upside risk: the post-2023 multiples hold', 'Medium', `The post-2023 window with that window's sector move gives ₹${n0(SENSV[1].v)}; the street median's ${n2(medTp / bvSep28)}x gives ₹${n0(medTp)} (a BUY at +15%)`],
    ], source: 'GAM Research. Subansiri fixed charge ~₹5,700 cr a year at full commissioning (our estimate); after tax at 25%.' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n2(price)} on 30-Sep-2026, near the top of the HOLD band.`,
      `**Close to the line:** each 0.05x of multiple is ~₹${n1(pbStep)} a share; ${n2(pbMult - 0.05)}x would make it a SELL at this price, ${n2(X.pbForBuy)}x a BUY. The flagged sensitivities stay HOLD except the post-2023 P/E (${PESENS[1].m}, ₹${n0(PESENS[1].v)}), which rests on the depressed-earnings multiples of 2024.`,
      '**What would change our mind:** CERC orders that allow most of Subansiri\'s cost, plus Pakal Dul and Kiru running by mid-2027, would lift FY28E EPS towards ₹4.8 and our book; a further de-rating of the power sector or another round of delays would push us to SELL.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Regulated equity', v: `₹${n0(RE.FY28)} cr`, d: `FY28 plan; ₹${n0(RE.FY26)} cr in FY26` },
      { k: 'EPS before one-offs, FY26', v: `₹${n2(EPS26ADJ)}`, d: `reported ₹${n2(REP[2026])}` },
      { k: 'Subansiri Lower cost', v: `₹${n0(SUB.costLatestCr)} cr`, d: `₹${n0(SUB.costOrigCr)} cr in 2002` },
      { k: 'Our multiple', v: `${pbMult}x`, d: `own median ${n2(HPB.med)}x; street 1.8-2.0x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CERC', 'Central Electricity Regulatory Commission: sets tariffs for central generators in five-year periods (now 2024-29).'],
      ['Annual fixed charge (AFC)', 'The yearly amount CERC allows a plant to recover: return on equity, interest, depreciation, operating costs and working capital.'],
      ['Regulated equity', 'The equity part (up to 30%) of a plant\'s approved cost, on which the tariff pays a fixed post-tax return.'],
      ['PAF / normative PAF', 'Plant availability factor: share of the time a plant was ready to run; the capacity charge is paid in full at or above the norm.'],
      ['Design energy', 'The output CERC expects from a hydro plant in a normal year; the energy charge is set on it.'],
      ['Secondary energy', 'Generation above design energy; paid at a fixed incentive rate, so it rises in wet years and disappears in dry ones.'],
      ['Run-of-river / storage', 'Run-of-river plants use the river\'s flow with little storage (15.5% return); storage plants hold water in a reservoir (16.5%).'],
      ['Pumped storage', 'A plant that pumps water uphill when power is cheap and generates when it is dear; a large battery.'],
      ['Regulatory deferral account', 'Costs or income CERC rules let NHPC recover from, or return to, customers later; shown below profit before tax.'],
      ['Capital work in progress (CWIP)', 'Money spent on plants not yet commissioned; it earns no tariff until they run.'],
      ['Minorities', 'The partners\' share of profit in subsidiaries NHPC does not fully own (NHDC, Chenab Valley, Ratle).'],
      ['Offer for sale (OFS)', 'The government selling part of its stake through the stock exchange.'],
      ['Sep-28E book', 'Half of Mar-28E plus half of Mar-29E book value per share: the book the market will look at in September 2027.'],
      ['Sector factor', 'How far the listed power peers trade above or below their own five-year median multiple; applied to NHPC\'s own median.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY18': '−10%: generation fell to 24,298 MU from 28,024 MU in FY17 (weak hydrology).',
  'sales@FY19': '+16%: generation back to 26,331 MU.',
  'sales@FY20': '+11%: record generation of 30,236 MU.',
  'sales@FY23': '+16%: generation 30,063 MU, the second-best year.',
  'sales@FY26': '+12%: Parbati-II (Apr-2025), three Subansiri units and Karnisar solar; includes ₹489 cr of interest from beneficiary states (one-off).',
  'sales@FY27E': 'Subansiri all year (80% of claimed tariff), Teesta-V back from Jul-2026, Rangit-IV.',
  'sales@FY28E': 'Subansiri at its final tariff (90-95% of the claim), Pakal Dul and Kiru from Q1FY28.',
  'ebitdaMargin@FY20': 'Screener shows other expenses at 32% of revenue (21% in FY19); the company\'s split is not in our files.',
  'ebitdaMargin@FY22': 'Screener shows other expenses at 36% of revenue (26% in FY21); profit still rose on a tax credit and ₹325 cr of exceptional gains.',
  'ebitdaMargin@FY26': '45% on the company\'s lines (Screener 35%, restated in NHPC.patch.js), after ₹822 cr of Subansiri transmission charges recovered through regulatory-deferral income, and higher insurance costs.',
  'ebitdaMargin@FY28E': 'New plants (~85-90% margin) become ~45% of revenue.',
  'dep@FY26': '+66%: Parbati-II, the first Subansiri units and Karnisar solar capitalised.',
  'dep@FY27E': 'Engine workaround: one rate on gross block books ~₹470 cr more than our plant-by-plant phasing in FY27E and ~₹450 cr less in FY28E (forecasts chapter).',
  'interest@FY25': 'Includes ₹797 cr of interest on arbitration awards (one-off).',
  'interest@FY27E': 'Interest on Parbati-II, Subansiri and Karnisar no longer capitalised (Q1FY27 ₹606 cr vs ₹261 cr).',
  'otherIncome@FY26': 'Includes ₹983 cr of net regulatory-deferral income and ₹442 cr of insurance claims (Screener showed ₹3,196 cr before our restatement).',
  'otherIncome@FY28E': 'Regulatory-deferral income on Subansiri ends after full commissioning.',
  'pat@FY25': '−16%: ₹797 cr of arbitration interest and a ₹383 cr pay provision, partly offset by ₹634 cr of earlier-year sales and Teesta-V insurance.',
  'pat@FY26': '+25% reported; −16% before one-offs (a ~₹900 cr deferred-tax gain on the regime switch and ₹489 cr of interest from states).',
  'pat@FY27E': 'Below FY26 reported because FY26 had one-offs; ~−11% on FY26 before one-offs, of which ~₹350 cr is our depreciation-timing workaround.',
  'pat@FY28E': 'Full year of Subansiri, Pakal Dul and Kiru; the Chenab partner takes 41.84% of the last two.',
  'eps@FY26': `₹${n2(REP[2026])} reported; ₹${n2(EPS26ADJ)} before one-offs (our P/E basis).`,
  'sales@Q1FY26': '+19% YoY: Parbati-II\'s first quarter.',
  'sales@Q4FY26': '+20% YoY: Parbati-II\'s ₹200 cr shortfall-in-generation claim and the first Subansiri units.',
  'sales@Q1FY27': '+18% YoY: Subansiri (1,316 MU) and Parbati-II; generation 9,486 MU vs 8,813 MU.',
  'pat@Q3FY26': 'Lean season; ₹822 cr of Subansiri transmission charges in expenses (offset in other income); interest and depreciation on new plants.',
  'pat@Q4FY26': 'Includes the deferred-tax gain on the move to the new tax regime (Q4 tax a credit of ₹1,823 cr incl. MAT credit).',
};

module.exports = { risks, glossary, statementNotes };
