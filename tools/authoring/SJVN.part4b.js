// SJVN report, part 4b: honest summary and risks, how we would act, glossary, statement notes.
const X = require('./SJVN.ctx');
const { F, n0, n1, n2, price, eps, rating, buyBelow, sellAbove, SENSV, PESENS, medTp, pbImplied, pbMult, bvSep28, AS, EPS26ADJ, SH, HPB, HPB_RR, HPB_PRE, INC, REP, C, CAP, mv } = X;
const ruleText = 'House rule: BUY at +15% or more to the 12-month target, HOLD between −5% and +15%, SELL below −5%.';
const pt = F.sales[1] * 0.01 * (1 - AS.taxRate[1] / 100) / SH; // 1 pt of FY28E EBITDA margin, Rs per share after tax
const dry = INC.FY26.secondary * 0.75 / SH, pbStep = 0.05 * bvSep28, hp = C.hpDispute.booked / SH;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: earnings should recover from a low base, but SJVN has disappointed for five years and the ${rating} rests on SJVN's own, unstable, trading history`,
  blocks: [
    { callout: `**What you are buying:** two cheap, well-run Sutlej hydro plants with CERC-protected returns; a new 1,320 MW coal plant that should earn its regulated return once it runs at the norm; ~2.3 GW of low-return solar; and a hydro pipeline (Arun-3, Sunni Dam, Luhri-I) that starts earning in 2029-30, if Himachal lets it. Against that: EPS has fallen for five years (₹4.19 in FY21, ~₹${n2(EPS26ADJ)} before one-offs in FY26), group ROE was 4.5% in FY26, debt is 2.3x equity and rising, and every project has come in late and over budget.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n1(price / eps[1])}x our FY28E EPS and ${n2(pbImplied)}x our Sep-28E book. Our {{dcf.tp|inr}} needs ${pbMult}x, the house rule's answer (SJVN's median since Apr-2021, ${n2(HPB.med)}x, less the sector's de-rating). Be clear what that median is: ${n2(HPB_PRE.med)}x before Jul-2023 and ${n2(HPB_RR.med)}x after, during a rally that took the stock to ~4x book. If the market prices SJVN on its returns, as before 2023, it is worth well under today's price; the DCF gives ₹${n0(mv('dcf').value)}.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Buxar at or near 85% availability, with a CERC order allowing most of its cost', 'Medium', 'Quarterly Buxar output; the tariff order; Bihar collections'],
      ['Solar on time and without curtailment', 'Medium', 'GUVNL 700 MW (Dec-2026), Bikaner reactor (Oct-2026), SGEL\'s 855 MW'],
      ['The HP High Court or a settlement keeps Luhri-I, Sunni Dam and Dhaulasidh with SJVN', 'Medium', 'Court hearings; any revised implementation agreement'],
      ['NJHPS 2024-29 tariff order and a normal monsoon in 2027', 'Medium', `Secondary-energy and availability incentives (₹${n0(INC.FY26.total)} cr in FY26)`],
      ['A credible new business plan in place of 25 GW by 2030', 'Medium', 'Capex and capacity guidance vs delivery'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another weak water year', 'Medium', `Secondary energy (~₹${n2(dry)} of EPS) and part of the availability incentive go; a FY27-like year cuts ~₹0.55 of EPS`],
      ['Buxar stuck below its norm or its cost cut by CERC', 'Medium', 'Each 5 pts of availability is ~₹160 cr of fixed charge a year (~₹0.3 of EPS)'],
      ['Himachal takes back the three projects', 'Low-Medium', `₹${n0(C.hpDispute.booked)} cr (~₹${n1(hp)} a share) at risk if not compensated at book; growth after 2029 shrinks`],
      ['More impairments (solar, wind, Naitwar Mori)', 'Medium', '₹236 cr in FY26 and ₹143 cr in FY25'],
      ['Arun-3 slips again (geology, Nepal)', 'Medium', 'Interest keeps being capitalised but the return is deferred; cost already 1.7x'],
      ['Exchange losses on foreign loans', 'Medium', '₹341 cr in FY26; not in our forecasts'],
      ['More government stake sales', 'Medium', 'GoI at 55.00%; selling to 51% would put ~4% of the company on the market'],
      ['Margin below our path', 'Medium', `Each 1 pt of FY28E EBITDA margin is ~₹${n2(pt)} of EPS`],
      ['Upside risk: the post-2023 multiples come back', 'Low-Medium', `The post-2023 window with that window's sector move gives ₹${n0(SENSV[1].v)}; the street median gives ₹${n0(medTp)}`],
    ], source: 'GAM Research; Buxar fixed charge ~₹2,700 cr a year for both units at the norm (our estimate); after tax at 25-27%.' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n2(price)} on 30-Sep-2026, just inside the BUY band.`,
      `**Low conviction:** each 0.05x of multiple is ~₹${n1(pbStep)} a share; ${n2(X.pbForBuy)}x or less would make it a HOLD. The pre-2023 window gives ${SENSV[2].m} (₹${n0(SENSV[2].v)}, a SELL); the post-2023 window ${SENSV[1].m} (₹${n0(SENSV[1].v)}). The rating depends on which SJVN the market believes in, and we flag that for the method review.`,
      '**What would change our mind:** two quarters of Buxar near its norm with Bihar paying, solar on schedule and a settlement in Himachal would support the street\'s higher earnings; another dry year, a Buxar tariff cut or new impairments would take us to HOLD or SELL.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Capacity', v: `${n0(CAP.Sep26)} MW`, d: `${n0(CAP.Mar21)} MW in Mar-21; 25,000 MW "by 2030"` },
      { k: 'EPS before one-offs, FY26', v: `₹${n2(EPS26ADJ)}`, d: `reported ₹${n2(REP[2026])}; ₹4.19 in FY21` },
      { k: 'Group debt, Mar-26', v: `₹${n0(C.debt.Mar26)} cr`, d: `2.3x equity; ₹${n0(-F.treasury[2])} cr net by Mar-29E` },
      { k: 'Our multiple', v: `${pbMult}x`, d: `own median ${n2(HPB.med)}x; ${n2(HPB_PRE.med)}x pre-2023` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CERC', 'Central Electricity Regulatory Commission: sets tariffs for central generators in five-year periods (now 2024-29).'],
      ['Annual fixed charge', 'The yearly amount CERC allows a plant to recover: return on equity, interest, depreciation, O&M and working capital.'],
      ['Regulated equity', 'The equity part (up to 30%) of a plant\'s approved cost, on which the tariff pays 15.5% after tax.'],
      ['Design energy', 'The output a hydro plant is expected to produce in a normal year; the energy charge is paid on units up to it.'],
      ['Secondary energy', 'Hydro output above design energy, paid at a lower rate: a wet-year bonus.'],
      ['PAF / NAPAF', 'Plant availability factor and its normative level; the capacity charge is earned in proportion, with an incentive above the norm.'],
      ['True-up', 'CERC\'s later correction of a tariff to actual costs; can bring arrears (FY26: ₹671 cr) or refunds.'],
      ['Regulatory deferral account', 'Costs CERC rules let SJVN recover later through tariffs (pay revision, exchange differences), carried as an asset.'],
      ['CUF', 'Capacity utilisation factor: a solar plant\'s output as a share of its maximum.'],
      ['Run-of-river', 'A hydro plant with little storage, so output follows river flow (snow-melt and monsoon).'],
      ['SGEL / STPL', 'SJVN Green Energy Ltd (renewables) and SJVN Thermal Pvt Ltd (Buxar).'],
      ['REIA', 'Renewable Energy Implementing Agency: SJVN runs auctions for the government and earns fees.'],
      ['Forward P/B', 'Price ÷ book value per share at the end of the next fiscal year.'],
      ['Sector factor', 'How far the power peers trade below (or above) their own five-year median multiple; applied to SJVN\'s own median.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY16': 'Not itemised in the data we hold (before our FY21-26 window); for a two-plant hydro company, water and tariff true-ups drive most year-to-year moves.',
  'sales@FY18': '−17%: depreciation roughly halved (₹680 cr to ₹365 cr), consistent with the end of Nathpa Jhakri\'s 12-year accelerated-depreciation period under CERC rules (COD May-2004); tariffs recover depreciation, so revenue fell with it.',
  'sales@FY19': 'Not itemised in the data we hold (before our FY21-26 window); for a two-plant hydro company, water and tariff true-ups drive most year-to-year moves.',
  'sales@FY23': '+22%: standalone revenue ₹2,935 cr (₹2,422 cr in FY22) on better water and incentives.',
  'sales@FY25': '+19%: standalone ₹2,897 cr (+14%; NJHPS availability 101.4%) plus the first full year of SGEL\'s solar (689 MU) and Naitwar Mori.',
  'ebitdaMargin@FY18': 'Revenue fell with the lower depreciation recovered in the tariff, while operating costs did not.',
  'dep@FY18': '−46%: consistent with the end of Nathpa Jhakri\'s 12-year accelerated-depreciation period (see revenue).',
  'otherIncome@FY16': 'Not itemised in the data we hold (before our FY21-26 window); for a two-plant hydro company, water and tariff true-ups drive most year-to-year moves.',
  'otherIncome@FY20': 'Not itemised in the data we hold (before our FY21-26 window); for a two-plant hydro company, water and tariff true-ups drive most year-to-year moves.',
  'otherIncome@FY22': '−54%: FY21 included items the data we hold do not itemise; FY22\'s ₹195 cr (standalone ₹204 cr) is close to interest on the ₹1,300-2,900 cr of cash.',
  'otherIncome@FY23': '+59%: standalone ₹363 cr (₹204 cr) on more cash (₹3,731 cr at Mar-23) and higher deposit rates.',
  'interest@FY16': 'Borrowings were flat at ₹2,150-2,650 cr in FY15-FY21, so swings in finance cost then came mostly from items other than debt (exchange differences on the foreign loans and their regulatory treatment), which the data we hold do not itemise.',
  'interest@FY17': 'Borrowings were flat at ₹2,150-2,650 cr in FY15-FY21, so swings in finance cost then came mostly from items other than debt (exchange differences on the foreign loans and their regulatory treatment), which the data we hold do not itemise.',
  'interest@FY18': 'Borrowings were flat at ₹2,150-2,650 cr in FY15-FY21, so swings in finance cost then came mostly from items other than debt (exchange differences on the foreign loans and their regulatory treatment), which the data we hold do not itemise.',
  'interest@FY19': 'Borrowings were flat at ₹2,150-2,650 cr in FY15-FY21, so swings in finance cost then came mostly from items other than debt (exchange differences on the foreign loans and their regulatory treatment), which the data we hold do not itemise.',
  'interest@FY21': 'Borrowings were flat at ₹2,150-2,650 cr in FY15-FY21, so swings in finance cost then came mostly from items other than debt (exchange differences on the foreign loans and their regulatory treatment), which the data we hold do not itemise.',
  'interest@FY22': '+438%: borrowings tripled to ₹6,906 cr (₹2,174 cr) for Buxar, Arun-3 and solar; FY21 was unusually low.',
  'interest@FY23': '+99%: borrowings doubled again to ₹14,059 cr; most interest on projects under construction is still capitalised.',
  'interest@FY25': '+54%: Naitwar Mori and the first solar plants stopped capitalising interest; ₹103 cr of exchange losses on foreign loans.',
  'pat@FY16': 'Not itemised in the data we hold (before our FY21-26 window); for a two-plant hydro company, water and tariff true-ups drive most year-to-year moves.',
  'pat@FY18': '−21%: lower revenue as depreciation recovered in the tariff fell (see revenue).',
  'pat@FY23': '+37%: standalone profit ₹1,363 cr (₹978 cr) on 22% higher revenue and ₹160 cr more other income.',
  'sales@Q2FY25': '+17% YoY: better water than FY24 and output from the solar plants and Naitwar Mori commissioned Dec-2023 to Feb-2024.',
  'sales@Q3FY25': '+24% YoY: as Q2; the low-flow winter quarter.',
  'sales@Q3FY26': '+61% YoY: Buxar Unit-1 from 14-Nov-2025 and Bikaner (Dec-2025).',
  'sales@FY24': '−12%: standalone revenue ₹2,534 cr; an exceptional gain of ₹112 cr sits below the revenue line.',
  'sales@FY26': '+47%: Buxar Unit-1 (₹521 cr from Nov-2025), Bikaner and ₹671 cr of 2019-24 tariff true-ups (one-off).',
  'sales@FY27E': 'Buxar Unit-1 all year, Unit-2 from 12-Sep-2026, Bikaner all year; old hydro ~8% lower in a weak-water year.',
  'sales@FY28E': 'Both Buxar units all year, 850 MW GUVNL solar, Dhaulasidh, SGEL\'s new plants.',
  'ebitdaMargin@FY24': '71.5%: lower revenue on a similar cost base.',
  'ebitdaMargin@FY27E': 'Buxar\'s fuel (about half its revenue) brings the group margin down from the hydro years.',
  'dep@FY24': '+41%: Naitwar Mori and three solar plants capitalised (Dec-2023 to Feb-2024).',
  'dep@FY26': '+54%: Buxar Unit-1 and Bikaner, plus ₹236 cr of impairments.',
  'interest@FY26': '+75%: Buxar and Bikaner expensed, and ₹341 cr of exchange losses on foreign loans (₹103 cr in FY25).',
  'interest@FY27E': 'Buxar Unit-2 and the GUVNL solar stop capitalising interest; no exchange losses assumed.',
  'otherIncome@FY26': 'Deposit interest fell as cash was spent on projects (₹138 cr vs ₹214 cr).',
  'pat@FY22': '−40%: tax rose from 11% of PBT (FY21) to 27%; revenue −3%.',
  'pat@FY24': '−33%: weaker hydrology, higher interest and depreciation on new plants.',
  'pat@FY26': '−22% reported; −64% before one-offs (true-ups +₹502 cr, impairments −₹177 cr after tax), with a 42% group tax rate.',
  'pat@FY27E': 'Weak water, but Buxar and Bikaner earn and tax falls to the 25.17% regime for SJVN.',
  'pat@FY28E': 'Full years of both Buxar units and ~1 GW of new solar.',
  'eps@FY26': `₹${n2(REP[2026])} reported; ₹${n2(EPS26ADJ)} before one-offs (our P/E basis).`,
  'sales@Q4FY26': '+197% YoY: ₹671 cr of earlier-year true-ups and Buxar Unit-1.',
  'pat@Q4FY26': 'A loss despite ₹671 cr of true-ups: ₹236 cr of impairments, finance cost of ₹522 cr incl. exchange losses, and a deferred-tax charge.',
  'sales@Q1FY27': '+52% YoY: Buxar Unit-1 and Bikaner; hydro output −41% in a weak snow-melt season.',
  'pat@Q1FY27': '−1% YoY: hydro shortfall and higher interest and depreciation offset Buxar.',
};

module.exports = { risks, glossary, statementNotes };
