// HBL Engineering report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./HBLENGINE.ctx');
const { F, V, A, n0, n1, b, price, OWN, MULT, ALT, altTp, epsSep, rating, ruleText, buyBelow, sellAbove, epsCagr, KV, mv } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a clever engineering company at a price that assumes the Kavach peak is the new floor',
  blocks: [
    { callout: `**What you are buying:** a debt-free, founder-run engineering company with real niche franchises (industrial Ni-Cd, PLT, defence batteries), a strong position in Kavach for FY27-28 (₹${n0(KV.fy27OrdersToSep)} cr of orders in Apr-Aug 2026), options in electronic fuzes and electric drive trains, ~₹820 cr of cash and liquid investments and a ${Math.round(A.roe[b])}% FY26 ROE.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for earnings we expect to fall ~${Math.round(-epsCagr)}% a year to FY29E, in a business where management itself expects Kavach to decline from FY29. HBL's forward P/E has had a median of ${n1(OWN.med)}x since 2021 and ~${n1(X.OWNB.med)}x since 2024. Our target {{dcf.tp|inr}} ({{dcf.upside|chg}}) uses ${peMult}x; the DCF says less (₹${n0(Math.round(mv('dcf').value / 10) * 10)}).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low', 'Share price (₹794.5 on 30-Sep-2026)'],
      ['HBL wins a large share of the ~7,000 re-tendered loco units and new station tenders at margins near 35%', 'Medium', 'Railway tender results; HBL order disclosures'],
      ['Army approval of 155mm and grenade fuzes in 2027, with volume orders', 'Medium', 'Approvals and first orders'],
      ['E-truck homologation by Mar-2027 and paying fleet customers', 'Low-Medium', 'Homologation; pilot sales from Jul-2027'],
      ['Regular disclosure: order book, segment outlook, earnings calls', 'Low', 'Investor communication'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Kavach prices keep falling as more vendors qualify; HBL loses more tenders', 'Medium-High', `Electronics margin toward battery levels; at the bear multiple (${MULT.bear}x) the stock is worth {{scen.bear.tp|inr}}`],
      ['Execution slips on the 12-month 2026 orders (penalties, cancellation of undelivered units, as in Dec-2025)', 'Medium', 'FY27E revenue and margin below our forecast'],
      ['Warranty costs on installed Kavach above the ₹93 cr provision', 'Low-Medium', 'One-off charges in FY27-29'],
      ['Surplus cash invested in funds, start-ups or listed shares with poor returns', 'Medium', 'Lower other income; capital outside the core'],
      ['Key-person and succession risk (founder-CMD is 80)', 'Medium', 'Strategy and R&D direction'],
      ['Upside risk: Kavach and fuzes both run hot (Chairman\'s ">₹5,000 cr in FY2030")', 'Low-Medium', 'Bull case {{scen.bull.tp|inr}}'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and stay sellers above ~₹${n0(sellAbove)} on today's numbers. Even the post-2024 window (${ALT.postBreak}x) gives ₹${n0(altTp.postBreak)}; what would change our view is evidence that FY28-29 earnings hold near FY26, not a different multiple.`,
      `**Biggest swing factor:** Kavach margins. Each 5pp of electronics margin in FY28E is ~₹95 cr of EBITDA, ~₹2.6 of EPS and ~₹${n0(Math.round(2.6 * peMult / 5) * 5)} a share at ${peMult}x.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Kavach share of FY26 sales', v: '~50%', d: 'electronics ₹1,626 cr of ₹3,303 cr' },
      { k: 'Electronics margin, Q1FY27', v: '31%', d: '58% in Q2FY26' },
      { k: 'EPS, FY26 → FY29E', v: `₹${n1(A.eps[b])} → ₹${n1(F.eps[2])}`, d: 'management expects Kavach to decline from FY29' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median since 2021: ${n1(OWN.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Kavach / TCAS', 'India\'s indigenous automatic train-protection system (earlier called Train Collision Avoidance System): on-board loco units and station/trackside equipment that brake a train automatically to prevent collisions and signal violations.'],
      ['RDSO', 'Research Designs and Standards Organisation, the Railways\' standards body; it approves Kavach versions and vendors.'],
      ['CLW, BLW, PLW, ICF', 'Indian Railways production units: Chittaranjan, Banaras and Patiala locomotive works, and Integral Coach Factory (Chennai). They buy on-board Kavach.'],
      ['TMS / CTC', 'Train management system / centralised traffic control: software that supervises train movements over a section.'],
      ['Ni-Cd, VRLA, PLT, Li-ion', 'Nickel-cadmium batteries (long life, used in oil & gas, power, rail); valve-regulated lead-acid; pure-lead thin-plate (high-rate lead batteries for data centres and gensets); lithium-ion.'],
      ['Electronic fuze', 'The device that triggers an explosive warhead at the intended moment (not an electrical "fuse").'],
      ['Homologation', 'Regulatory type-approval a vehicle needs before it can be sold.'],
      ['Segment result', 'Segment revenue less the costs and depreciation allocated to it, before unallocated costs, interest and other income.'],
      ['Order book', 'Value of signed orders not yet billed.'],
      ['Exceptional items', 'One-off gains or losses shown separately (here write-offs).'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Regime break / turnaround', 'A lasting change in how the market values a stock (regime break) vs earnings jumping from a loss or near-zero to a much higher level (turnaround); house rules of 1-Dec and 24-Nov respectively.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['DCF', `Discounted cash flow valuation: future free cash flows discounted at the cost of equity (here ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY24': '+63%: Kavach/TCAS supply and installation (electronics ₹541 cr vs ₹136 cr).',
  'ebitdaMargin@FY24': '~+800bp: electronics value added; material cost from 61% to 51% of revenue.',
  'pat@FY24': '+186%: Kavach; ₹28 cr exceptional charge.',
  'sales@FY25': '−12%: Kavach 4.0 approval delayed; telecom VRLA down.',
  'sales@FY26': '+68%: 2024 CLW loco order executed (1,659 of 2,200 units) plus station work.',
  'ebitdaMargin@FY26': '~+1,370bp to 34%: electronics segment margin ~52% (AR basis).',
  'pat@FY26': '+195%; after a ₹31 cr exceptional write-off (torpedo-battery WIP) and a ₹93 cr Kavach warranty provision in costs.',
  'opm@Q2FY26': '44%: peak CLW deliveries; electronics margin 58%.',
  'opm@Q4FY26': '12%: electronics revenue ₹179 cr at a 14% segment margin.',
  'sales@Q1FY27': '+6%: electronics +26%, batteries +7%, defence batteries −49%.',
  'pat@Q1FY27': '−24%: electronics margin 31% vs 49% a year earlier.',
  'sales@FY27E': 'GAM: +19%; 2026 Kavach orders (₹1,714 cr CLW, ₹487 cr ICF, 12-month terms).',
  'ebitdaMargin@FY27E': 'GAM: 25.5%; tender-priced Kavach.',
  'sales@FY29E': 'GAM: Kavach declines from FY29 (management).',
};

module.exports = { risks, glossary, statementNotes };
