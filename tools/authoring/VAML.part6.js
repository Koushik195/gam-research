// VAML report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./VAML.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, price, shares, MULT, OWN, now, rating, buyBelow, sellAbove, medTp, tpAt, ownSep, medMult, impliedNow, usdT } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong asset at a cyclical high, fairly priced; ${rating} at {{dcf.tp|inr}}`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest aluminium producer (2.46 Mt in FY26, ~2.9 Mtpa from FY28), a 5 Mtpa alumina refinery, 51% of BALCO and three captive mines about to start; a balance sheet that went from 1.3x to 0.9x net debt/EBITDA in one quarter; and a ~5% dividend yield.' },
    { callout: `**What you are paying:** ₹${n1(price)}, ${n1(price / F.eps[1])}x our FY28E EPS and ${n2(now.m)}x FY28E EV/EBITDA on the owners' basis (own median since listing ${n2(OWN.med)}x), in a year when LME is US$300-500/t above where we think it settles. The market already prices in less than the windfall: on our Sep-28E numbers the price implies ${n2(impliedNow)}x, against our ${MULT.base}x.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The full US$175-200/t cost cut arrives in FY28', 'Medium', 'Kuraloi and Sijimali output; Lanjigarh at 5 Mtpa; quarterly hot-metal cost'],
      ['LME holds above US$3,200 into 2027', 'Low-Medium', 'EGA and Alba restarts; Indonesian ramp-ups; China\'s 45 Mt cap'],
      ['A clear capital-allocation framework (leverage cap, payout, 3 Mtpa funding)', 'Medium', 'Board announcement on the 3 Mtpa smelter "in a quarter or so"'],
      ['A lower price', '–', `At ~₹${n0(buyBelow)} or less the rule would make it a BUY on our target`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['LME falls to ~US$2,700 as Gulf supply returns', 'Medium', 'Bear case {{scen.bear.tp|inr}}; each US$100/t ≈ ₹2,000 cr of EBITDA (company)'],
      ['Mine approvals slip again', 'Medium', 'Cost stays near US$1,700/t; FY28E EBITDA ~₹2,500 cr lower'],
      ['The 3 Mtpa smelter starts before the mines run', 'Medium', '~US$7.5 bn at BALCO\'s cost per tonne; dividends or the balance sheet give way'],
      ['Related-party flows rise (brand fee, loans, guarantees to the group)', 'Medium', 'Cash leaves before shareholders see it'],
      ['The BALCO debentures (₹22,180 cr) turn out to be a claim on VAML', 'Low', 'Up to ~₹57 a share of debt or dilution if not cancelled'],
      ['Rupee strengthens', 'Low', '₹1 on the dollar ≈ ₹700 cr of EBITDA'],
    ], source: 'GAM Research; company sensitivities (30-Jul-2026)' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule would move us to BUY below ~₹${n0(buyBelow)}** and to SELL above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a multiple call, not an earnings call.** Our EPS is close to the street's. Each 1x of EV/EBITDA is ~₹${n0(ownSep / shares)} a share; at the street's median ${medMult}x our numbers give ₹${n0(tpAt(medMult))}, about the street median target of ₹${n0(medTp)}.`,
      `**What would change our multiple:** a longer trading history (the own median will be recomputed as it grows), a re-rating of the non-ferrous peers, or proof that EBITDA/t holds above ~US$${n0(usdT[1])} at US$3,000 LME.`,
    ] },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
    ['LME', 'London Metal Exchange price of primary aluminium, the global benchmark (US$ per tonne); 3M = the three-month contract'],
    ['Premium', 'What buyers pay above LME for delivery in a region and for value-added shapes'],
    ['Hot-metal cost (CoP)', 'Cost of producing a tonne of molten aluminium: alumina, power, carbon and other inputs, before casting'],
    ['Alumina', 'Aluminium oxide refined from bauxite; ~2 tonnes make 1 tonne of aluminium'],
    ['Value-added products (VAP)', 'Billets, wire rods, alloys and rolled products sold at a premium to ingots'],
    ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation: operating profit before capital costs'],
    ['EV/EBITDA', 'Enterprise value (market value plus net debt) divided by EBITDA'],
    ['Owners\' basis', 'Counting BALCO at VAML\'s 51%: EBITDA and net debt less the Government of India\'s 49% share'],
    ['Sep-28E', 'The 12 months the market will look at in September 2027: half of FY28E plus half of FY29E'],
    ['Sum of the parts (SOTP)', 'Valuing each part of a company separately and adding them up'],
    ['Demerger', 'Splitting a company into separately listed companies; shareholders get shares in each'],
    ['CCD', 'Compulsorily convertible debenture: a debt instrument that must convert into shares'],
    ['Common-control pooling', 'Accounting for a deal between group companies at book values, restating past periods as if combined'],
    ['Brand fee', 'A royalty paid to the promoter group for using the Vedanta name: 3% of revenue'],
    ['Sector move', 'How far the peer group\'s valuation multiple is above or below its own median, used to adjust our multiple'],
  ], source: 'GAM Research' } }],
};

const statementNotes = {
  'sales@FY26': '₹66,891 cr: first (re-presented) year of the demerged business; LME US$2,775.',
  'ebitda@FY26': '₹25,163 cr (Screener); company ₹25,502 cr: Vedanta Aluminium ₹18,381 cr, BALCO ₹7,121 cr.',
  'otherIncome@FY26': '₹693 cr: other income ₹987 cr less ₹294 cr of exceptional items (CWIP write-off, labour codes).',
  'pat@FY26': '₹11,819 cr after ₹2,334 cr of BALCO minorities (₹14,153 cr before).',
  'ebitda@FY27E': 'War-lifted LME (Q1 US$3,571); BALCO potline adds ~250 kt.',
  'ebitda@FY28E': 'LME US$3,000 offsets +180 kt and half the cost cut.',
  'pat@Q3FY26': 'Derived: FY26 less the other three quarters (Screener omits the quarter).',
  'sales@Q3FY26': 'Derived: FY26 less the other three quarters.',
  'otherIncome@Q4FY26': 'Includes −₹261 cr of exceptional items (CWIP write-off).',
  'ebitda@Q1FY27': 'Record: LME US$3,571, premium US$416/t, hot-metal cost US$1,698/t.',
  'pat@Q1FY27': '₹5,629 cr to owners after ₹968 cr of minorities; first quarter as a listed company.',
};

module.exports = { risks, glossary, statementNotes };
