// JK Lakshmi Cement report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JKLAKSHMI.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, OWN_12M, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, nd27, sectorMv, k, pc1, half, atMult, ND } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const holdAt = Math.round((buyBelow / price - 1) * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ordinary cement assets at a low price, with a debt-funded build-out ahead; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** an 18 MTPA grey cement maker in Rajasthan, Gujarat, Haryana and Chhattisgarh, growing to 22.6 MTPA by Mar-2028 and aiming at 30 MTPA by FY30; EBITDA of ~₹1,000 cr that has not grown in seven years; no moat; net debt of 1.3x EBITDA about to double; EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers, against ₹33.2 in FY26.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA, against an own forward EV/EBITDA median of ${n1(OWN.med)}x since Apr-2021. Listed cement peers trade ${pc1(sectorMv)} against their five-year medians; applying that gives ${MULT.base}x, and after deducting the net debt we expect at Sep-27E (₹${n0(nd27)} cr, twice today's) the value is {{dcf.tp|inr}} ({{dcf.upside|chg}}). The stock is cheap because the market doubts the build-out, not because it has missed the numbers.` },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The low multiple of the last 12 months is the new normal for a small, leveraged regional player', 'Medium', `On the 12-month window (${n1(OWN_12M)}x → ${half(OWN_12M * k)}x) the value is ~₹${n0(atMult(half(OWN_12M * k)))}`],
      ['New supply in the North (17-19 MT a year) and slower demand: price cuts in the non-trade segment first', 'Medium-High', `Each 1% on cement prices ≈ ₹${perK(48 * volSep / 10)} a share; our bear case gives {{scen.bear.tp|inr}}`],
      ['West Asia: imported coal, petcoke and packing stay high beyond Q2FY27', 'Medium', `Each ₹50/t ≈ ₹${n0(50 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(50 * volSep / 10)} a share)`],
      ['Capex runs over, or Kutch and Nagaur land spending starts early', 'Medium', `Each ₹300 cr of extra net debt ≈ ₹${n0(300 / shares)} a share; leverage would pass the 2.75x ceiling`],
      ['Durg line 2 is late or ramps slowly into a crowded East', 'Medium', 'FY29E volume (+1.6 MT) and the EBITDA per tonne recovery both depend on it'],
      ['The ₹130 cr Assam claim is not recovered', 'Medium', `~₹${n0(130 / shares)} a share before tax`],
      ['Clinker shortage caps volume before Mar-2028', 'Low-Medium', 'Clinker utilisation 95% in Q1FY27; growth needs blending and bought-in clinker'],
    ], source: 'GAM Research; AR FY26; Q4FY26 and Q1FY27 calls' } },
    { exhibit: { type: 'table', title: 'What would confirm the case', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA per tonne back above ₹800 for a full year', 'Medium', `FY24 was ₹877; Q1FY27 ₹${n0(Q1.ebitdaPerT)}; our FY28E is ₹${n0(bld[1].ept)}`],
      ['Net debt stays under 2.5x EBITDA through the build', 'Medium', `We forecast ${n1(-F.treasury[1] / F.ebitda[1])}x at Mar-28E; MOFSL sees 2.3x`],
      ['Durg line 2 on time and on budget', 'Medium-High', 'Brownfield, equipment ordered (Q1FY27 call); ₹400 cr of ₹3,000 cr spent by Jun-2026'],
      ['The sector re-rates back towards its five-year medians', 'Medium', `Without the sector move, ${half(OWN.med)}x gives ~₹${n0(atMult(half(OWN.med)))} on our EBITDA`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would stay buyers below ~₹${n0(buyBelow)}** (${holdAt}% above the price) and turn sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a multiple call, not an earnings call.** Our EBITDA is the street's; our ${MULT.base}x is below the street's 9-10x; the upside comes from a price of ${n1(fwdEvNow)}x. Each 1x on the multiple is ~₹${n0(ebSep / shares)} a share; each ₹100 cr of Sep-28E EBITDA ~₹${perK(100)}.`,
      `**Size it as a cyclical with leverage.** The range between our bear and bull cases ({{scen.bear.tp|inr}} to {{scen.bull.tp|inr}}) is wide because net debt of ₹${n0(nd27)} cr sits between EBITDA and the equity.`,
      `**What would change our mind:** two more quarters near ₹700 a tonne after Q2FY27, net debt heading past 2.75x EBITDA, or a write-off of the Assam claim.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Cement capacity', v: '18.0 MTPA', d: '22.6 MTPA by Mar-2028; 30 MTPA FY30 plan' },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: 'Q1FY27, Screener basis; FY26 ₹749' },
      { k: 'Net debt ÷ EBITDA', v: '1.38x', d: `Jun-2026 (company); ~${n1(-F.treasury[1] / F.ebitda[1])}x by Mar-28E (GAM)` },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x; our ${MULT.base}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MTPA / MT', 'Million tonnes per year (capacity) / million tonnes.'],
      ['Clinker', 'The intermediate product made by burning limestone in a kiln; ground with gypsum and fly ash or slag to make cement.'],
      ['Blended cement', 'Cement in which part of the clinker is replaced by fly ash or slag: cheaper to make per tonne.'],
      ['Grinding unit', 'A cement mill near the market that grinds clinker shipped from a distant kiln; cuts freight on finished cement.'],
      ['Integrated plant', 'A plant with its own limestone mine, kiln and cement mill.'],
      ['Brownfield / greenfield', 'Expansion at an existing site / a new plant on a new site.'],
      ['Trade / non-trade', 'Bags sold through dealers to individual home-builders / bulk sales to builders and projects (lower prices).'],
      ['Realisation', 'Net sales per tonne after discounts and taxes.'],
      ['Lead distance', 'Average distance cement travels from plant to customer.'],
      ['RMC / AAC blocks', 'Ready-mix concrete, delivered to site in trucks / lightweight aerated concrete blocks used for walls.'],
      ['Petcoke', 'Petroleum coke, a refinery by-product used as kiln fuel, often imported.'],
      ['kcal', 'Kilocalorie: fuel cost is quoted per unit of heat so different fuels can be compared.'],
      ['WHR', 'Waste-heat recovery: makes power from kiln exhaust heat.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold. We use Screener\'s basis (before other income).'],
      ['EV/EBITDA', 'Market value plus net debt (and minorities, if any), divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Appointed date / effective date', 'The date from which a merger is accounted for / the date it legally takes effect.'],
      ['Proxy adviser', 'A firm that advises institutional investors how to vote at shareholder meetings.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '20%: low fuel costs and firm prices after the Covid lockdown.',
  'ebitda@FY23': 'Fuel price spike: EBITDA −12% on revenue +19%.',
  'ebitdaMargin@FY23': 'Margin 13%, the low of the period.',
  'ebitda@FY24': '+25%: fuel eased; Udaipur line 2 added volume. Record ₹1,052 cr.',
  'pat@FY24': '₹488 cr to owners on Screener\'s series: the high so far.',
  'sales@FY25': '−9%: revenue per tonne fell ~10% on weak prices; volume +1%. Restated for the UCWL merger.',
  'ebitda@FY25': '−18%: ₹712 a tonne.',
  'pat@FY25': '−43%; includes ₹35 cr of merger costs.',
  'sales@FY26': '+9%: volume +10% (Surat line 2 from Sep-2025).',
  'pat@FY26': '₹412 cr; ₹19 cr Labour Code charge; ₹6.50/share dividend; 5.5% more shares after the merger.',
  'cfo@FY26': 'Record ₹1,082 cr, helped by lower inventories.',
  'ebitda@Q1FY27': 'Volume +8% but EBITDA −17%: fuel, fly ash, gypsum, packing.',
  'sales@FY27E': 'GAM: volume +7%, cement realisation +3%; non-cement ₹790 cr.',
  'ebitda@FY28E': 'GAM: ₹785/t as fuel normalises; clinker lines full until Durg line 2.',
  'capex@FY27E': 'GAM: ~₹1,500 cr guided (Durg line 2).',
  'capex@FY28E': 'GAM: ~₹2,000 cr guided (Durg, north-east).',
  'pat@FY29E': 'GAM: Durg line 2 volume, but finance cost ₹355 cr.',
};

module.exports = { risks, glossary, statementNotes };
