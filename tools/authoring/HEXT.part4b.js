// HEXT report, part 4b: scenarios, DCF detail and peers (tail of the valuation chapter), risks and honest summary, glossary,
// statement notes (explain every big change). As of 30-Sep-2026.
const X = require('./HEXT.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, n0, n1, n2, pc1, price, MX, epsSep28, peMult, usdGrowth, ebitM, OI, rating, buyBelow, sellAbove, PEERS, OWN, PG, shortName, Q2, fwdNow } = X;
const pctOf = (v, base) => `${v >= 0 ? '+' : ''}${n1(v)}%`;

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2 pts and EBIT margin +0.7 pt a year vs base; multiple ${MX.MULT.pe.bull}x (Hexaware's 75th-percentile forward P/E since Aug-2025, ${n1(MX.HB.p75)}x, × ${(1 + MX.FW.pe / 100).toFixed(3)}).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `US$ revenue +${usdGrowth.map(n1).join('% / +')}% (CY26-28E); INR/US$ ₹95.0 (H2CY26) → ₹97.8; EBIT margin ${ebitM.map(n1).join('% / ')}%; hedge losses ₹76 / 39 / 0 cr; ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −2.5 pts and EBIT margin −1 pt a year vs base; multiple ${MX.MULT.pe.bear}x (25th percentile, ${n1(MX.HB.p25)}x, × ${(1 + MX.FW.pe / 100).toFixed(3)}).`],
  ], source: 'GAM Research. The bull multiple is high because Aug-Dec 2025 prices (₹664-799) sit on our CY26E EPS.' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of CY27-41E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Dec-26E (cash less leases and earn-outs)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Dec-26)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward nine months, rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. Ke 12.5% (rf 6.5%, beta 1.0, ERP 6%), terminal growth 5%; EBITDA margin fades to 15.5%, capex to 1.3% of revenue.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Listed IT-services peers (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'Revenue YoY, Jun-26 qtr', 'P/E (x)', 'P/E vs own median since Aug-25', 'EV/EBITDA (x)', 'ROE'], rows: [
    ['**Hexaware (CY25)**', n0(OWN.mcapCr), n0(OWN.revenue), n1(OWN.ebitdaMargin) + '%', pctOf(PG.HEXT.yoy), n1(OWN.pe), '–', n1(OWN.evEbitda), n1(OWN.roe) + '%'],
    ...PEERS.map(p => { const r = MX.FW.rows.find(x => x.s === p.symbol); return [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), n1(p.ebitdaMargin) + '%', pctOf(PG[p.symbol].yoy), n1(p.pe), r ? pc1(r.move) : '–', n1(p.evEbitda), n1(p.roe) + '%']; }),
  ], source: 'Screener.in, trailing multiples at the NSE close on 30-Sep-2026 (consolidated; peers FY26 to March). Hexaware: our calculation on the last four quarters, market value on 61.0 cr shares, EV incl. leases and earn-outs. Coforge and Persistent growth includes acquisitions.' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a decent business at a fair price; ${rating} at ${n1(fwdNow)}x CY27E`,
  blocks: [
    { callout: `**What you are buying:** a US$1.5 bn IT-services firm that has compounded dollar revenue 7-8% a year with ROE of 21-24%, no debt, low attrition (${Q2.itAttritionPct}%), real automation and AI capability, and a payout of 50-70% (₹8.50 already paid for CY26, a ~1.7% yield for half a year).` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our CY26E and ${n1(fwdNow)}x CY27E EPS, for EPS growth of ${n1(F.epsGrowth[0])}% / ${n1(F.epsGrowth[1])}% / ${n1(F.epsGrowth[2])}% (CY26-28E). The stock is already 30% below its ₹708 IPO price, which is why the street sees value; but the IT sector as a whole has de-rated, and Hexaware's own forward P/E (${n1(MX.chart.at(-1)[1])}x now) is ${n0((1 - MX.chart.at(-1)[1] / MX.HB.med) * 100)}% below its post-IPO median (${n1(MX.HB.med)}x), a smaller fall than the sector's ${n1(Math.abs(MX.FW.pe))}%.` },
    { callout: '**What would change our mind:** evidence that the consolidation wins are converting (two quarters of 3%+ QoQ dollar growth), outcome-priced AI deals of US$10 m+, and a credible first plan from the new CEO. Against: another guidance cut, more down-selects at top clients, or a disorderly Carlyle sell-down.' },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The four delayed ramps start in Q3-Q4CY26; CY26 lands at 6-7% CC', 'Medium', 'Q3CY26 results (late Oct-2026)'],
      ['Financial Services returns to growth after the GSE cut', 'Medium', 'Vertical growth; top-5 client share'],
      ['New CEO keeps the AI strategy and adds large-deal muscle (EXL background in healthcare and insurance)', 'Medium', 'First guidance for CY27 (Feb-2027)'],
      ['Hedge losses end sooner (rupee stable or stronger)', 'Medium', 'The FX line in other income'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['AI deflation accelerates: renewals at 10-15% lower prices', 'Medium', 'US$ growth 3-5%; bear case {{scen.bear.tp|inr}}'],
      ['CEO transition: client relationships and deal momentum slip', 'Medium', 'CY27 guidance below the street; multiple compresses'],
      ['Carlyle block sales (74.3%, fully pledged)', 'High over 2-3 years', 'Supply at a discount; a forced sale in a crash'],
      ['Another top-client down-select (top 5 = 25% of revenue)', 'Low-medium', 'A 30% cut at a top-5 client costs ~1.5% of revenue'],
      ['Acquisition write-downs (goodwill ₹3,771 cr, 56% of equity)', 'Low-medium', 'Non-cash, but signals weak deals'],
      ['ESOP dilution (18.7 m options, 3.1%)', 'Medium', 'Diluted EPS ~2-3% below basic (CY25: ₹22.16 vs ₹22.51)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**Biggest swing factor:** US$ growth. Each 1 pt of CY27-28E growth is ~1.5% of Sep-28E EPS (~₹${n0(Math.round(0.015 * epsSep28 * peMult / 5) * 5)} a share at ${peMult}x); each 1 pt of EBIT margin is ~${Math.round(F.sales[2] * 0.01 * 0.745 / F.pat[2] * 100)}% of CY28E EPS (~₹${n0(Math.round(F.sales[2] * 0.01 * 0.745 / F.shares * peMult / 5) * 5)} a share).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'US$ growth, Q2CY26 YoY', v: `+${Q2.usdYoYPct}%`, d: `CY26 guide 6-7% CC; GAM +${n1(usdGrowth[0])}%` },
      { k: 'EBIT margin, Q2CY26', v: `${Q2.ebitPct}%`, d: 'CY25 normalised 14.3%' },
      { k: 'Other income CY26E', v: `₹${n0(OI[0].total)} cr`, d: 'hedge losses' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(price / epsSep28)}x`, d: `own median since Aug-25 ${n1(MX.HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CY26, Q2CY26', 'Hexaware reports January-December: CY26 = calendar 2026; Q2CY26 = April-June 2026. Our engine labels Indian fiscal quarters (Q2CY26 = "Q1FY27").'],
      ['Constant currency (CC) growth', 'Revenue growth with exchange rates held at last year\'s levels.'],
      ['Vendor consolidation / down-select', 'A client cutting its number of IT suppliers; the winners take over the losers\' work.'],
      ['Rebadging', 'Taking over a client\'s own IT staff onto Hexaware\'s payroll along with the work.'],
      ['AI deflation / productivity pass-through', 'Giving clients part of the efficiency gain from AI as lower prices, usually at renewal.'],
      ['Tokenomics / outcome pricing', 'Charging per transaction, per outcome or per AI token used, instead of per person-hour.'],
      ['Zero License', 'Hexaware\'s offer to replace a client\'s bought software (SaaS) with AI-built code it owns.'],
      ['GCC', 'Global capability centre: a company\'s own offshore technology centre (SMC Squared builds and runs them).'],
      ['GSE', 'US government-sponsored enterprise, e.g. a mortgage agency; one is a large Hexaware client that cut its vendors.'],
      ['Earn-out (contingent consideration)', 'Part of an acquisition price paid later if targets are met; when targets are missed, the liability is written back as a gain.'],
      ['EBIT margin', 'Operating profit after depreciation, before other income, as % of revenue; Hexaware guides 13-14% for CY26.'],
      ['Offer for sale (OFS)', 'An IPO in which existing owners sell shares; the company receives no money.'],
      ['Pledge / encumbrance', 'Shares given as security for a loan; the lender can sell them if the loan is not serviced.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = ¼ CY27E + ¾ CY28E, the 12-month-forward earnings in Sep-2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own median over the same window to 30-Sep-2026; applied to Hexaware\'s own median (PLAYBOOK 7c).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@Dec15': 'CY15 +21%: ~15% growth in US dollars (implied) plus a ~5% weaker rupee (~₹61 → ~₹64 per US$); the first full year under CEO Srikrishna.',
  'pat@Dec15': 'CY15 +23%: in line with revenue (+21%); margins held at ~17%.',
  'sales@Dec19': 'CY19 +20%: ~17% growth in US dollars (implied) plus a ~3% weaker rupee; the peak of the Baring-era growth run.',
  'pat@Dec21': 'CY21 +20%: recovery after the Covid dip in CY20; other income ₹67 cr vs ₹35 cr.',
  'sales@Q2FY25': 'Q3CY24: the YoY flag compares with Jul-Sep 2020 (Q2FY21), the last quarter of the old listing; four years apart, not a growth rate.',
  'sales@Q3FY25': 'Q4CY24 +21% YoY: growth incl. the Softcrylic acquisition (2024) and a weaker rupee.',
  'sales@Dec20': 'CY20 +12%: Covid year; the old listing ended on 9-Nov-2020 (Baring delisting).',
  'pat@Dec20': 'CY20 −3%: the only profit decline in a decade (Covid).',
  'sales@Dec22': 'CY22 +28%: post-Covid demand plus a weaker rupee; Carlyle\'s first full year as owner.',
  'ebitdaMargin@Dec22': 'CY22 −250 bp to 13.3%: wage inflation and attrition after Covid.',
  'otherIncome@Dec22': 'CY22 ₹179 cr: exchange gains as the rupee fell.',
  'ebitdaMargin@Dec23': 'CY23 +180 bp: utilisation and pricing recovered.',
  'eps@Dec23': 'Restated for the May-2024 split (Screener ₹33.22 on ₹2 shares, halved).',
  'sales@Dec24': 'CY24 +15%: US$ +13.8% incl. the Softcrylic acquisition.',
  'sales@Dec25': 'CY25 +12%: US$ +7.6% (CC +7.1%); rupee ~₹87.4 vs ~₹83.8.',
  'ebitdaMargin@Dec25': 'CY25 14.3% after one-offs (impairment of acquired intangibles ~₹129 cr, ECL, severance, customer provisions, ERP costs); company-adjusted EBITDA 17.1% also excludes ESOP cost and adds back other one-offs.',
  'otherIncome@Dec25': 'CY25 ₹277 cr = ₹382 cr earn-out write-back (Softcrylic) + ₹6 cr other income (FX −₹64 cr) − ₹111 cr Labour Codes charge (exceptional).',
  'pat@Dec25': 'CY25 +16% reported; the earn-out write-back roughly offset the one-off costs and the Labour Codes charge.',
  'otherIncome@Q1FY26': 'Q2CY25: includes the ₹159 cr Softcrylic earn-out write-back.',
  'opm@Q1FY26': 'Q2CY25: one-offs (severance US$3.8 m, customer provisions US$9.1 m, impairment US$4.6 m).',
  'otherIncome@Q3FY26': 'Q4CY25: ~₹223 cr earn-out write-back less the ₹111 cr Labour Codes charge.',
  'opm@Q3FY26': 'Q4CY25: impairment of acquired intangibles (~3.7% of revenue) and ECL (~1.1%).',
  'otherIncome@Q4FY26': 'Q1CY26: includes a ₹26 cr SMC Squared earn-out reversal; −₹5 cr before it.',
  'otherIncome@Q1FY27': 'Q2CY26: −₹50 cr after ~US$8 m of hedge and translation losses.',
  'sales@CY26E': 'GAM: US$ +5.6% (H1 reported + H2 at Q3 +2.0%, Q4 +0.7% QoQ); rupee ~₹94.5 vs ~₹87.4.',
  'otherIncome@CY26E': 'GAM: H1 reported (−₹28 cr) + H2 interest ₹26 cr − hedge losses ₹76 cr + ₹3 cr other.',
  'pat@CY26E': 'GAM: +3%; hedge losses and lower margin offset revenue growth; no earn-out write-backs.',
  'sales@CY27E': 'GAM: US$ +6.7%; rupee +2%.',
  'otherIncome@CY27E': 'GAM: hedge losses fall to ~₹39 cr; interest on a growing cash pile.',
};

module.exports = { valuationTail, risks, glossary, statementNotes };
