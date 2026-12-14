// NETWEB report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./NETWEB.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, pc1, price, eps, epsSep28, peMult, HB, FW, SENSV, rating, buyBelow, sellAbove, EPS26, EPS26REP, Q1, FY26, CUS, AS, MULT, medTp, REV, peNow } = X;
const t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t;
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real Indian AI-hardware franchise at a price that assumes FY27's one-off orders become the run-rate; ${rating} at ${n1(peNow)}x Sep-28E`,
  blocks: [
    { callout: `**What you are buying:** India's leading home-grown builder of supercomputers, private clouds and GPU servers: revenue ₹${n0(FY26.revenueCr)} cr in FY26 (+90%), Q1FY27 +${n0(Q1.yoyPct)}%, EBITDA margin 13-15%, a ₹2,507 cr order book, government and data-sovereignty tailwinds, and founders with two decades of credentials.` },
    { callout: `**What you are paying:** ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(peNow)}x Sep-28E). FY27E EPS nearly doubles on ₹1,625 cr of strategic orders that management says not to annualise; FY28E is flat in our base case. The house rule gives ${peMult}x (own ${n1(HB.med)}x median, less the IT sector's ${Math.abs(FW.pe).toFixed(1)}% de-rating), and even the stock's own median with no sector factor gives only ~₹${n0(SENSV[7].v)}.` },
    { callout: `**Where we differ from the street:** on FY28-29 earnings more than on the method. The street's median target is ₹${n0(medTp)}; ICICI Securities and IIFL (Buy) assume large AI orders keep coming at a rising scale; MNCL (Hold ₹4,100) shares our flat FY28. If the IndiaAI Mission's next rounds and enterprise AI factories deliver another ₹2,000-3,000 cr a year of large orders, our numbers are too low; that is the bull case ({{scen.bull.tp|inr}}), and it only reaches today's price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A second strategic order of ₹1,000 cr+ (IndiaAI round, sovereign or enterprise AI factory) announced for FY28 delivery', 'Medium', 'Exchange filings; order book ex-strategic'],
      ['Organic growth above 35% with the cash cycle inside 90-110 days', 'Medium', 'Quarterly organic revenue; net debt'],
      ['Margin at the top of 13-14% with AI above 50% of revenue', 'Medium', 'Gross margin vs overheads'],
      ['Meaningful export or global-OEM business (Grace/GB200 platforms abroad)', 'Low', 'Exports above 5% of revenue'],
      ['A price fall to below ~₹' + n0(buyBelow), '–', 'BUY level on our target'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Strategic orders do not repeat; government AI budgets pause after the first IndiaAI tranches', 'Medium', 'FY28 revenue falls; bear case {{scen.bear.tp|inr}}'],
      ['NVIDIA allocation or memory shortages delay deliveries further (cycle already 16-20 weeks)', 'Medium', 'Revenue slips between quarters; inventory and interest rise'],
      ['Global OEMs (Dell, HPE, Supermicro) or GPU clouds win the large tenders on price', 'Medium', 'Lower win rates and margins in AI systems'],
      ['Working capital keeps rising; more equity needed', 'Medium', 'Further dilution after the 4.4% QIP'],
      ['Concentration: one customer delays acceptance or payment', `Medium (top-5 ${CUS.top5Pct.Q1FY27}% of Q1)`, 'Receivables and cash flow'],
      ['Margin slips below 13% as GPU pass-through rises', 'Medium', `Each 1 pt is ~₹${n1(ptPat / F.shares)} of FY28E EPS`],
      ['The stock re-rates down towards the sector', 'Medium', `At ${MULT.pe.bear}x Sep-28E it is worth ~₹${n0(Math.round(MULT.pe.bear * epsSep28 / 10) * 10)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a SELL above ~₹${n0(sellAbove)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a BUY below ~₹${n0(buyBelow)}; it closed at ₹${n0(price)} on 30-Sep-2026.`,
      `**Biggest swing factor: repeat large orders.** We assume ₹${n0(REV[1].large)}-${n0(REV[2].large)} cr a year in FY28-29E against ₹1,625 cr in FY27E. The multiple matters too (each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share), but no multiple in our sensitivity set gets the stock out of SELL.`,
      '**What would change our mind:** a second ₹1,000 cr+ strategic order for FY28, or two quarters of 35%+ organic growth with net cash restored, would lift our FY28-29E enough to revisit; a slip in the remaining IndiaAI deliveries or another equity raise would harden the SELL.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: `+${n0(Q1.yoyPct)}%`, d: `AI systems ${Q1.aiSharePct}% of revenue` },
      { k: 'Strategic orders still to bill', v: '~₹1,195 cr', d: 'at Jun-26; "do not annualise"' },
      { k: 'Top-5 customers, Q1FY27', v: `${CUS.top5Pct.Q1FY27}%`, d: `${CUS.top5Pct.FY24}% in FY24` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(peNow)}x`, d: `rule ${peMult}x; own median ${n1(HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['HPC (high-performance computing) / supercomputer', 'Clusters of servers linked by fast networks to run large scientific or engineering calculations (weather, space, chemistry).'],
      ['Private cloud / HCI (hyper-converged infrastructure)', 'Computing, storage and networking sold as one managed system that a company runs in its own data centre instead of renting public cloud.'],
      ['AI systems / GPU server', 'Servers built around graphics processors (here mostly NVIDIA) used to train and run AI models.'],
      ['Strategic orders', 'Netweb\'s term for the two Sep-2025 orders (₹1,734 cr IndiaAI Mission; ₹450 cr distributor) that management asks investors not to annualise.'],
      ['IndiaAI Mission', 'Government programme (₹10,372 cr over five years, approved Mar-2024) that funds shared GPU compute and AI models for India.'],
      ['PLI (production-linked incentive)', 'Government cash incentive on incremental sales of products made in India; Netweb qualifies for servers and for telecom/networking products.'],
      ['L1', 'Lowest bidder in a tender: likely, but not yet, an order.'],
      ['Pass-through', 'Revenue from reselling components (GPUs) on which the company earns little margin.'],
      ['Cash conversion cycle', 'Inventory days + receivable days − payable days: how long cash is tied up in operations.'],
      ['QIP (qualified institutional placement)', 'Sale of new shares to institutional investors only; Netweb raised ₹1,200 cr this way in Aug-2026.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of a peer set\'s trailing P/E from its own median over the same window to the as-of date; applied to the company\'s own median (PLAYBOOK 7c).'],
      ['DCF / cost of equity', 'Discounted cash-flow valuation; the cost of equity (13.7% here) is the return investors require.'],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'sales@FY22': '+73%: supercomputers for research and government (National Supercomputing Mission) and private-cloud systems scale up.',
  'sales@FY23': '+80%: HPC and private cloud; gross margin ~27%, EBITDA margin 15.7% (peak).',
  'sales@FY24': '+63%: listing year; AI systems Rs80 cr (11%).',
  'sales@FY25': '+59%: HPC +55%, private cloud +52%, AI systems x2.1 to Rs169 cr.',
  'sales@FY26': `+90%: AI systems x5.6 to Rs948 cr incl. Rs559 cr of the Sep-2025 strategic orders; organic +41%.`,
  'ebitdaMargin@FY26': '13.0% (13.8% FY25): GPU pass-through in the strategic orders (Q3-Q4 at 12.2-12.5%); 13.3% after adding back Rs5.2 cr of hedging gains booked in other income.',
  'pat@FY24': '+62%; other income up to Rs12 cr on IPO cash.',
  'ebitdaMargin@FY21': '+466bp: materials fell from 82% to 74% of revenue (Screener) as revenue dipped 8% in the COVID year; small base.',
  'ebitdaMargin@FY22': '+438bp: staff cost fell from 9% to 6% of revenue on +73% growth (operating leverage).',
  'ebitdaMargin@FY23': '15.7%, the peak: materials 73% of revenue, the lowest on record (HPC and private-cloud mix).',
  'ebitdaMargin@FY24': '-150bp: materials back to 75% of revenue as AI systems (11%) and data-centre servers grew.',
  'pat@FY20': '+33% on a tiny base (Rs3 cr to Rs4 cr).',
  'pat@FY21': 'Doubled to Rs8 cr on the margin gain despite revenue -8%.',
  'pat@FY22': '+175%: revenue +73% and EBITDA margin +4.4 pts.',
  'pat@FY23': '+114%: revenue +80% at the peak 15.7% margin.',
  'pat@FY25': '+50%: revenue +59%, margin -0.4 pt, less interest on IPO cash as it went into working capital.',
  'sales@Q2FY25': '+73% YoY on a low base (Rs145 cr in Q2FY24); project deliveries are lumpy.',
  'sales@Q4FY25': '+56% YoY: the March quarter is the seasonal peak (government year-end deliveries).',
  'sales@Q1FY26': '+102% YoY: AI systems Rs87 cr; HPC and private-cloud deliveries.',
  'sales@Q4FY26': '+87% YoY: IndiaAI strategic deliveries continue; EBITDA margin 12.5%.',
  'pat@FY26': '+81% to Rs206 cr.',
  'eps@FY26': `Pro forma Rs${n1(EPS26)} on 5.945 cr post-QIP shares (reported Rs${n1(EPS26REP)}, diluted Rs36.30).`,
  'cfo@FY25': 'Negative: inventory and receivables grew ahead of revenue.',
  'cfo@FY26': 'Rs171 cr, helped by Rs413 cr of customer advances against the IndiaAI order.',
  'otherIncome@FY26': 'Rs18.8 cr: deposit interest Rs8.8 cr and Rs9.5 cr of forward-contract gains that offset FX losses in expenses.',
  'sales@Q3FY26': '+141% YoY: first large IndiaAI deliveries; margin 12.2%.',
  'sales@Q1FY27': `+172% YoY: AI systems Rs511 cr (62%), incl. ~Rs430 cr of strategic orders; margin ${Q1.ebitdaPct}%.`,
  'interest@Q1FY27': 'Rs11.5 cr (Rs1 cr a year earlier): short-term loans and LC charges for GPU imports.',
  'sales@FY27E': 'GAM: organic +35% (Rs2,194 cr) + Rs1,625 cr of contracted strategic orders.',
  'sales@FY28E': 'GAM: organic +30% (Rs2,852 cr) + Rs1,045 cr of new large orders (not yet announced).',
  'sales@FY29E': 'GAM: organic +30% (Rs3,707 cr) + Rs1,200 cr of large orders.',
  'otherIncome@FY27E': 'GAM: Q1 actual Rs8.5 cr + deposit interest Rs12 cr + interest on unspent QIP cash Rs33 cr; FX nil.',
  'pat@FY28E': 'GAM: flat year as strategic orders roll off and costs keep growing.',
};
module.exports = { risks, glossary, statementNotes };
