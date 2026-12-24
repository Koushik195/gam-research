// Sterlite Technologies report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./STLTECH.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, pc, pc1, price, MULT, EVB, ALT, rating, buyBelow, sellAbove, medTp, epsSep, ebSep, sector, tpAt, DCFX, PRYS, sep } = X;
const tpPerPp = pp => MULT.base * sep(F.sales) * pp / 100 / F.shares; // EV/EBITDA value of 1pp of Sep-28E margin
const post = tpAt(ALT.postQ1);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real turnaround, priced past it; ${rating} on the rule and on the value we would underwrite`,
  blocks: [
    { callout: '**What you are buying:** one of the few integrated optical-fibre makers outside China, now selling to US hyperscalers, with an ₹18,618 cr order book, a ₹3,000 cr plan to add ~50% capacity, net cash after the QIP and an AA rating. You are also buying a company that lost money in FY24-25 on the same plants, whose margins follow a global commodity price, which faces a US$101 mn US judgement on appeal, and whose promoter took warrants at ₹110 in March-2026, when the stock was ~₹186; it is now ~4.9x that.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS; ${n1(ALT.current)}x Sep-28E EBITDA. The house rule (${n1(EVB.med)}x own median since the turnaround × the ${pc1(sector)} sector move = ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr) gives {{dcf.tp|inr}}. The post-results window gives ~₹${n0(post)}, the DCF ₹${DCFX.engine} (₹${DCFX.withCash} with the new cash) and the bull case {{scen.bull.tp|inr}}. Only the brokers (median ₹${n0(medTp)}) are above the price. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Optical margins hold at 23-25% through FY28 and connectivity reaches a 25% attach rate', 'Medium', `Q2-Q4FY27 segment margins; each 1pp of Sep-28E EBITDA margin is worth ~₹${n0(tpPerPp(1))} a share at ${MULT.base}x`],
      ['More multi-year hyperscaler contracts at higher prices', 'Medium', 'Order inflow and the order book after Q2FY27'],
      ['Capacity arrives early and on budget', 'Medium', 'Commissioning under the ₹3,000 cr plan; capex vs ~₹1,000 cr a year'],
      ['Prysmian judgement reversed on appeal', 'Low-medium', `Worth ~₹${DCFX.prysmian} a share and the release of ~₹391 cr of restricted cash`],
      ['The share price itself', '–', `On a {{dcf.tp|inr}} target the rule gives BUY below ~₹${n0(buyBelow)}, HOLD up to ~₹${n0(sellAbove)} and SELL above`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Fibre price cycle turns (new capacity at Corning, Prysmian, Chinese makers; AI capex pause)', 'Medium', `Bear case: optical growth −12pp and margin −5pp, Sep-28E EPS ₹${n2(epsSep.bear)}, target {{scen.bear.tp|inr}}`],
      ['US trade policy changes (tariffs on Indian cable, or softer rules on Chinese supply)', 'Low-medium', 'The Americas were 54% of Q1FY27 revenue'],
      ['Customer concentration', 'Medium', 'The US$1.1 bn contract is with one hyperscaler; its schedule drives FY27-29'],
      ['Prysmian award upheld', 'Medium', `~₹${n0(PRYS)} cr (~₹${DCFX.prysmian} a share); no provision disclosed`],
      ['Execution on a ₹3,000 cr capex plan', 'Medium', 'FY19-22 capex earned poor returns (ROCE 3% in FY24-25)'],
      ['Raw-material costs (germanium, helium, polymers)', 'Medium', 'Rising, per management; preform is made in-house, so energy and gases matter'],
      ['Further dilution', 'Low-medium', 'Warrants convert by Sep-2027; another raise if Lakshya capex grows'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target. The rule's value is far below the brokers', so we say plainly what we would underwrite: ~₹${n0(post)}, the multiple the market has paid since the Q1 results with the same peer move, ${pc((post / price - 1) * 100)} from here and also SELL. The case for owning STL is that FY28-29 EBITDA turns out far above our ₹{{F.ebitda.1|num}} / ₹{{F.ebitda.2|num}} cr, i.e. that Lakshya is delivered. That is possible, but it is the price of the stock today, not an upside to it.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['Preform', 'The glass rod from which optical fibre is drawn; STL makes its own'],
      ['OF / OFC', 'Optical fibre (the glass strand) / optical fibre cable (fibres bundled and protected)'],
      ['fkm', 'Fibre-kilometre: one km of one fibre; capacity is quoted in fkm'],
      ['Connectivity / attach rate', 'Pre-terminated cable assemblies and connectors sold with cable; attach rate = connectivity revenue as a share of optical revenue'],
      ['MPO / MMC', 'Multi-fibre connectors and miniature multi-fibre assemblies used inside data centres'],
      ['Hyperscaler', 'A very large cloud and data-centre operator'],
      ['ONB', 'Optical Networking Business: STL\'s fibre, cable and connectivity segment'],
      ['Lakshya', 'Management\'s FY29 ambition: ₹20,000 cr of revenue and a 27%+ EBITDA margin (3-Sep-2026)'],
      ['QIP', 'Qualified institutions placement: a share sale to institutions; STL raised ₹1,500 cr at ₹583.01 on 3-Jul-2026'],
      ['Warrant', 'A right to buy a new share at a fixed price; the promoter holds 4.53 cr at ₹110 (25% paid)'],
      ['Demerger', 'Splitting a business into a separately listed company; STL\'s services business became STL Networks in 2025'],
      ['Forward EV/EBITDA / Sep-28E', 'Enterprise value ÷ next full fiscal year\'s EBITDA; Sep-28E = half FY28E plus half FY29E'],
      ['Turnaround window', 'House rule: after losses, the own-multiple window starts on 1 April after the first full year of profit'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': 'Includes the services business (demerged in 2025).',
  'sales@FY23': '₹6,925 cr incl. the services business; not comparable with FY24.',
  'sales@FY24': 'Continuing operations only (restated for the demerger).',
  'pat@FY24': 'Loss: interest ₹293 cr and depreciation ₹314 cr on a 12% margin.',
  'pat@FY25': 'Loss of ₹123 cr; fibre glut, ONB margin 12.4%.',
  'sales@FY26': '+19%: North America 25% to 39% of revenue.',
  'pat@FY26': '₹56 cr incl. ₹16 cr exceptional gain (impairment reversal less labour-code charges).',
  'eps@FY26': 'Pro forma on 56.07 cr fully diluted shares (QIP, warrants, options); reported basic EPS ₹1.15.',
  'sales@FY27E': 'Optical revenue doubles: Q1FY27 ₹1,842 cr plus hyperscaler deliveries from Q3.',
  'ebitdaMargin@FY27E': 'Optical margin 23% (Q1FY27 21.8%; company guide 23% incl. other income).',
  'ebitdaMargin@FY29E': 'Optical margin 24%, below the 27%+ Lakshya ambition.',
  'pat@Q1FY25': 'Loss: operating margin 7.3%.',
  'sales@Q4FY26': '+37%: order book ₹7,309 cr at Mar-2026.',
  'sales@Q1FY27': '+87%: optical ₹1,842 cr; data centre & cloud 21% of revenue.',
  'pat@Q1FY27': '₹197 cr, 3.5x the whole of FY26.',
};

module.exports = { risks, glossary, statementNotes };
