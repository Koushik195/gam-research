// Tejas report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./TEJASNET.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, price, MULT, EVS, EVB, ALT, rating, buyBelow, sellAbove, sector, pc1, tpAt, salesSep, evSep, shares, DCFALT } = X;
const perPp = MULT.base * salesSep.base * 0.01 / shares; // ₹ a share per 1% of Sep-28E revenue at the target multiple

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: real technology, a broken P&L and a stretched balance sheet; ${rating} on the house rule`,
  blocks: [
    { callout: '**What you are buying:** India\'s main home-grown telecom-equipment designer, Tata-controlled, with a 4G/5G radio stack proven on BSNL\'s ~100,000 sites, competitive optical and broadband products, first international 5G wins and an LoI for ₹1,537 cr more BSNL work. You are also buying a company that lost ₹909 cr in FY26 and ₹202 cr in Q1FY27, whose fixed costs need ~₹3,500 cr of revenue it has never earned without BSNL, whose net debt (₹4,277 cr) exceeds its net worth, and whose next order from its one big customer took a year to move from APO to LoI.' },
    { callout: `**What you are paying:** ~${n1(evSep)}x Sep-28E revenue on our numbers (₹${n0(price)} a share). The house rule (${n2(EVS.med)}x own median × the ${pc1(sector)} sector move = ${MULT.base}x Sep-28E revenue, less net debt) gives {{dcf.tp|inr}}. The post-break window gives ~₹${n0(tpAt(ALT.postBreak))}; a trough-adjusted history ~₹${n0(tpAt(ALT.troughAdj))}; the profitable cable makers' EV/Sales ₹${n0(X.mv('peer').value)}; the DCF is negative (₹${n0(X.mv('dcf').value)}). ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['TCS PO for the add-on and fast deliveries from inventory', 'High', 'PO date; Q3-Q4FY27 revenue; inventory falling below ₹2,000 cr'],
      ['BSNL collections and the AMC start', 'Medium', `Net receivables below ₹1,500 cr; AMC POs by circle. Every 1% of Sep-28E revenue is worth ~₹${n1(perPp)} a share at ${MULT.base}x`],
      ['International 5G scales (NEC, Europe, South America)', 'Medium', 'International share of the order book above 25%; repeat POs'],
      ['Equity from Tata or a strategic investor at or above market', 'Medium', 'Board approvals; it would remove the funding overhang'],
      ['The share price itself', '–', `On a {{dcf.tp|inr}} target the rule gives BUY below ~₹${n0(buyBelow)}, HOLD up to ~₹${n0(sellAbove)} and SELL above`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Add-on PO slips again or is cut', 'Medium', 'FY27E revenue −₹800 cr; inventory stays on the balance sheet; write-down risk (₹170-181 cr provisions in each of FY25-26)'],
      ['BSNL acceptance and collections drag', 'Medium', '₹2,800 cr of TCS receivables; working capital and debt stay high; interest ~₹85-100 cr a quarter'],
      ['Equity raise below the market price', 'Medium-high', `Net worth falls to ₹{{F.netWorth.2|num}} cr by FY29E in our base; a raise dilutes holders if priced low`],
      ['Component costs (memory, chips) and lead times', 'Medium', 'Management is renegotiating prices; margins on fixed-price international deals at risk'],
      ['Concentration and policy', 'Medium', 'BSNL and government programmes (BharatNet, D2M) drive large orders; policy or budget changes move revenue by thousands of crores'],
      ['Technology race', 'Medium', 'R&D of ~₹600 cr a year vs global vendors; 5G-Advanced/6G and 1.6T optics need continued spend'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target, because that is what the house rule gives: the market's own long-run EV/Sales for Tejas, moved by the sector. We are uncomfortable with how much of that value depends on the multiple: the cash flows we can forecast do not support it, and net debt magnifies every turn. Our bear case is {{scen.bear.tp|inr}}. We would become more positive on a TCS PO plus visible collections and an equity infusion that fixes the balance sheet; more negative on another quarter of rising working capital.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['RAN', 'Radio access network: the radios and basebands at mobile towers'],
      ['Massive MIMO (32TR/64TR)', '5G radios with many antennas that serve several users at once; "TR" counts transmit/receive chains'],
      ['DWDM / OTN', 'Optical systems that carry many wavelengths (channels) on one fibre; capacity per channel 100G to 1.6T'],
      ['DCI', 'Data-centre interconnect: high-capacity optical links between data centres'],
      ['GPON / FTTx', 'Passive optical network equipment for fibre-to-the-home or -building broadband'],
      ['BharatNet', 'India\'s programme to bring fibre broadband to villages; Phase III includes IP/MPLS routers'],
      ['APO / LoI / PO', 'Advance purchase order / letter of intent / purchase order: successive steps before a binding order'],
      ['AMC', 'Annual maintenance contract'],
      ['PLI', 'Production-linked incentive: a government payment on incremental domestic manufacturing'],
      ['D2M', 'Direct-to-mobile broadcasting: TV and radio signals received on phones without the internet'],
      ['EV/Sales', 'Enterprise value (market value plus net debt) ÷ revenue; Sep-28E = half FY28E plus half FY29E'],
      ['Trough rule', 'House rule: leave out years whose earnings (here revenue) were below half the best of the previous three'],
      ['Regime break', 'A lasting change in a company\'s business or how the market values it, which makes its long-run median multiple a poor guide'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '−57%; loss ₹237 cr.',
  'sales@FY24': '+169%: first BSNL 4G deliveries (Q4FY24 ₹1,327 cr).',
  'sales@FY25': '+261%: BSNL 100,000 sites; ₹7,329 cr from TCS; PLI ₹468 cr in other operating revenue.',
  'pat@FY25': '₹447 cr record profit; PLI ₹468 cr.',
  'sales@FY26': '−88%: BSNL supplies over, add-on PO delayed.',
  'ebitdaMargin@FY26': '−62%: gross loss after ₹279 cr of inventory and warranty provisions; R&D ₹609 cr gross.',
  'pat@FY26': '−₹909 cr after a ~₹445 cr deferred-tax credit.',
  'cfo@FY26': '+₹135 cr: ₹1,556 cr of receivables collected.',
  'sales@FY27E': 'Non-BSNL ₹1,790 cr + BSNL add-on ₹800 cr.',
  'ebitdaMargin@FY28E': 'First positive EBITDA year in our model.',
  'pat@FY27E': 'Pre-tax loss (no deferred-tax credit modelled).',
  'sales@Q1FY26': '−87% YoY: the first quarter after BSNL.',
  'pat@Q2FY26': '₹190 cr of inventory and warranty provisions.',
  'sales@Q1FY27': '+99% YoY: half international (5G radios).',
};

module.exports = { risks, glossary, statementNotes };
