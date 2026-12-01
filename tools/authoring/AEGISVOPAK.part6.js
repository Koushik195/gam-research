// Aegis Vopak Terminals report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./AEGISVOPAK.ctx');
const { ruleText } = require('../../src/ratings');
const { F, BL, n0, n1, price, shares, MULT, EVL, rating, buyBelow, sellAbove, ebitdaSep, evNow, peFwdNow, atEv, medTp } = X;
const perTurn = ebitdaSep.base / shares, per05 = 0.5e3 * BL.gasRate[1] / 1e4 * 0.84, per05Sh = per05 * MULT.base / shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating}. A fine terminal franchise, priced for a plan it has not yet funded`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest third-party network of port tank terminals (1.67 mn cbm of liquids, 225,800 t of LPG, a new ammonia terminal), run with Royal Vopak, earning fees at ~75% EBITDA margins, with JNPA, Kochi and Kandla expansions under way and a US$5 bn ambition. You are also buying ~8% returns on capital today, a 13% free float that must grow, and a model in which the promoters build the assets and sell them to the company.' },
    { callout: `**What you are paying:** ${n1(evNow)}x Sep-28E EV/EBITDA and ${n1(peFwdNow)}x FY28E EPS on our numbers. The stock's own forward EV/EBITDA median since listing is ${n1(EVL.med)}x; moved by the sector it gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}). The street median target is ₹${n0(medTp)} (Jefferies ₹240, JM ₹330). The price is roughly fair if the announced projects deliver; it is not cheap enough to pay for the unannounced ones.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['LPG throughput back above 1.1 mn t a quarter as imports and pipelines normalise', 'Medium-High', 'Quarterly throughput; Kandla-Gorakhpur and Haldia-Panagarh start-up'],
      ['JNPA 318,100 cbm running at ~₹6,000/cbm by Q1FY28', 'Medium', 'Liquid revenue per quarter above ₹150 cr'],
      ['New projects announced with costs and contracts (more ports, ammonia, strategic storage)', 'Medium', 'Return on cost vs ~11% cost of capital'],
      ['A de-rating to below ~₹' + n0(buyBelow), 'n.a.', 'Our rule turns BUY there'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Hormuz disruption lasts into FY28; LPG imports stay short', 'Medium', `Each 0.5 mn t of FY28E throughput ≈ ₹${n0(per05)} cr of EBITDA (~₹${n0(per05Sh)} a share at ${MULT.base}x)`],
      ['Multiple compresses towards infrastructure peers', 'Medium', `Each 1x of EV/EBITDA ≈ ₹${n1(perTurn)} a share`],
      ['Equity issue at a discount to meet the 25% public float (by Jun-2028)', 'High (it must happen)', '~12% more shares in the market; dilution if new shares'],
      ['Related-party asset purchases at full prices', 'Medium', 'Lower returns on the US$5 bn plan'],
      ['Execution delays at JNPA, CRL-4, Kochi; lease renewal at Pipavav (concession to 2029)', 'Medium', 'Capex earns nothing while in CWIP'],
      ['Interest rises when JNPA leaves CWIP; tax holiday ends', 'Medium', 'EPS growth lags EBITDA growth'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On the rule, BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.** The stock traded below ₹${n0(buyBelow)} as recently as Jun-2026, during the worst of the LPG disruption.`,
      `**Biggest swing factors:** LPG throughput (each 0.5 mn t ≈ ₹${n0(per05Sh)} a share) and the multiple (each 1x ≈ ₹${n1(perTurn)} a share).`,
      `**What would change our view:** two quarters of throughput above 1.1 mn t with JNPA filled at the promised rate would lift our EBITDA towards the bull case ({{scen.bull.tp|inr}}); a dilutive equity issue at a discount, or capex announced without returns, would push us towards the bear case ({{scen.bear.tp|inr}}).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'EBITDA margin', v: '76.7%', d: 'Q1FY27; fees, no commodity risk' },
      { k: 'LPG throughput', v: '0.9 mn t', d: 'Q1FY27, war-hit; 3.9 mn t in FY26' },
      { k: 'ROCE', v: '~8%', d: 'FY23-26, during the build-out' },
      { k: 'EV/EBITDA Sep-28E', v: `${n1(evNow)}x`, d: `own forward median since listing ${n1(EVL.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['LPG', 'Liquefied petroleum gas (propane/butane): cooking gas and an industrial fuel; India imports more than half.'],
      ['Throughput', 'Tonnes of LPG passing through AVTL\'s tanks for customers; AVTL charges a fee per tonne.'],
      ['cbm', 'Cubic metre of tank space; liquid tanks are rented per cbm per year.'],
      ['Static capacity', 'Tonnes the LPG tanks hold at once; throughput is static capacity × the number of times the tanks turn over in a year.'],
      ['VLGC', 'Very large gas carrier (~44,000 t of LPG); cheaper freight per tonne, but only some jetties and tanks can take one.'],
      ['Cryogenic terminal', 'Refrigerated tanks that hold LPG or ammonia at very low temperature: large and cheap per tonne.'],
      ['Take-or-pay', 'A contract where the customer pays for reserved capacity whether or not it uses it.'],
      ['Build-and-transfer', 'Group companies (Aegis Logistics, Aegis Gas, Sea Lord Containers) build terminals and sell them to AVTL.'],
      ['HALPG / ATPL', 'Hindustan Aegis LPG (Haldia, 75% AVTL) and Aegis Terminal (Pipavav) Ltd (ammonia; Itochu 10%).'],
      ['Minimum public shareholding', 'SEBI rule: at least 25% of a listed company must be held by the public, within three years of listing.'],
      ['NCI / minorities', 'Non-controlling interests: the share of subsidiaries\' profit owned by other shareholders.'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt) divided by EBITDA; used for asset-heavy companies.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward figure the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple over the same window, on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of equity and debt used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY24': '+59%: Kandla liquids and new LPG capacity.',
  'pat@FY24': '₹87 cr: first year of profit.',
  'sales@FY25': '+40% (restated with HALPG).',
  'interest@FY26': '₹110 cr: IPO repaid ₹2,016 cr of debt.',
  'dep@FY26': '+41%: Mangalore, Pipavav, HALPG assets.',
  'pat@FY26': '₹310 cr after ₹31 cr of minorities.',
  'otherIncome@FY26': '₹37 cr: interest on unspent IPO money.',
  'ebitda@Q1FY27': '₹179 cr (+16%): liquids +31%, LPG volumes hit by the war.',
  'pat@Q1FY27': '₹66 cr (−7%): depreciation, interest, tax up.',
  'ebitda@FY28E': 'GAM: JNPA full year; throughput +30%.',
  'interest@FY27E': 'GAM: debt-funded capex; JNPA leaves CWIP.',
};

module.exports = { risks, glossary, statementNotes };
