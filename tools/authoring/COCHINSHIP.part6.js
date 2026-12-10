// Cochin Shipyard report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./COCHINSHIP.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, A, n0, n1, price, OWN, OWNB, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, mv, SA } = X;
const peMult = MULT.base, obEnd = C.orderBook.history.at(-1)[1];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a strategic yard fairly priced on the rule, but only if you accept 56x flat earnings',
  blocks: [
    { callout: `**What you are buying:** India's carrier builder and largest ship repairer; the country's biggest dry dock; a ₹${n0(obEnd)} cr order book (4.4x revenue) that supports 12-15% revenue growth; a European export franchise in green and specialised ships; a ${Math.round(A.roe[b])}% ROE and a 33% payout.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, for EPS we expect to stay near ₹25 to FY29E (${n1(epsCagr)}% a year) as margins normalise to 15%, other income falls and a debt-funded expansion adds depreciation and interest. On the house method the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}; the street's FY28E EPS (₹35-45) would need margins near FY25's and other income that management says is gone.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `Share price (₹${n0(price)} on 30-Sep-2026; 52-week range ₹${n0(X.M.price.low52)}-${n0(X.M.price.high52)})`],
      ['A large naval order (LPD or MCMV) or IAC-2 moving to AoN', 'Low-Medium (12 months)', 'RFP issue and DAC approvals'],
      ['Margins hold at 17-18% (Q1FY27 level) with repair at 30%+', 'Medium', 'Quarterly segment margins'],
      ['Positive operating cash flow in FY27 and the ISRF JV closing (₹900 cr cash)', 'Medium', 'H1FY27 balance sheet; approvals'],
      ['Capex subsidy (25%) sanctioned', 'Medium', 'Shipbuilding Development Scheme decisions'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Defence stocks de-rate further, or the market values CSL like the other shipyards', 'Medium', `On the shipyard peers' move (${ALT.shipyards}x) our EPS gives ₹${n0(altTp.shipyards)}`],
      ['Margins at management\'s ~14% (or lower on fixed-price export ships)', 'Medium', 'Every 1 point of margin is ~₹2 of FY28E EPS (~₹100 a share at 56x)'],
      ['Export ships late: liquidated damages, cash stuck in inventory', 'Medium', 'Short-term debt and interest rise further'],
      ['Navy orders slip (NGSV L1 for a year already; LPD/MCMV RFPs pending)', 'Medium-High', 'Shipbuilding growth slows after FY28'],
      ['Government OFS (two in 21 months)', 'High', 'Supply at a 7-8% discount'],
      ['A&N passenger vessels (suspended, ₹819 cr contract)', 'Low-Medium', 'Possible write-down; ₹1,124 cr of bank guarantees outstanding'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers. The two sensitivities that flip the call are the trough rule (₹${n0(altTp.withTrough)} with the FY23 dates kept) and the shipyard-only peer move (₹${n0(altTp.shipyards)}); the post-2024 window changes nothing (₹${n0(altTp.postBreak)}).`,
      `**Biggest swing factor:** earnings. Every ₹5 of Sep-28E EPS is ~₹${n0(peMult * 5)} a share at ${peMult}x; our ₹${n1(epsSep.base)} is ~30% below the ₹35 that ICICI Direct and Kotak imply.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Sep-2026', v: `₹${n0(obEnd)} cr`, d: '4.4x FY26 revenue; NGSV ~₹5,000 cr pending' },
      { k: 'Ship-repair margin, FY25 → FY26', v: `${n1(SA.at(-2).srMargin)}% → ${n1(SA.at(-1).srMargin)}%`, d: 'carrier refits ended' },
      { k: 'Other income ÷ pre-tax profit, FY26', v: `${Math.round(A.otherIncomeShare[b])}%`, d: 'half of it provision write-backs' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `forward median since 2021 (trough out): ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PSU / CPSE / Miniratna', 'Public-sector (government-owned) company; Miniratna and Navratna are statuses that give PSUs more financial autonomy.'],
      ['IAC-1 / INS Vikrant, IAC-2', 'Indigenous Aircraft Carrier 1, built by CSL and commissioned in Sep-2022; a possible second indigenous carrier, not yet approved.'],
      ['ASW SWC, NGMV, NGSV', 'Anti-submarine-warfare shallow-water craft; next-generation missile vessels; next-generation survey vessels (Navy programmes).'],
      ['LPD, MCMV, P-17B', 'Landing Platform Dock (amphibious ship); mine countermeasure vessel; the Navy\'s next frigate programme.'],
      ['ISRF', 'International Ship Repair Facility at Willingdon Island, Kochi: a 6,000-tonne shiplift with six workstations, opened 2024, to move into a 50:50 JV with Drydocks World.'],
      ['AoN, DAC, RFP, L1', 'Acceptance of necessity (the Defence Acquisition Council\'s approval to start buying); request for proposal (tender); lowest bidder.'],
      ['Order book / contract liabilities / contract assets', 'Signed contracts not yet recognised as revenue; cash received ahead of the work; work done but not yet billable.'],
      ['Segment result (PBIT)', 'A segment\'s profit before interest and tax, after allocated other income; the unallocated line and finance cost reconcile to group pre-tax profit.'],
      ['SBFA / SDS', 'Ship Building Financial Assistance (a subsidy on eligible ship contracts); Shipbuilding Development Scheme (capex support sought by CSL).'],
      ['WCDL / PCFC', 'Working-capital demand loan; packing credit in foreign currency (export pre-shipment finance).'],
      ['OFS', 'Offer for sale: the government selling part of its stake through the exchanges.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Trough year', 'House rule: a year whose EPS is below half the highest of the previous three years (CSL\'s FY23); P/E dates priced on it are left out of the median.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the 2024 re-rating); the house method keeps the full window and shows the post-break window separately.'],
      ['P/E, EV/EBITDA, DCF', `Share price ÷ EPS; enterprise value ÷ EBITDA; discounted cash flow (here at a ${n1(V.ke)}% cost of equity).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−18% (Covid year): shipbuilding −16%, repair −28%.',
  'sales@FY23': '−26%: Vikrant delivered (Jul-2022), new programmes not yet ramped.',
  'pat@FY23': '−46%: EPS ₹11.6, the trough year in the P/E history.',
  'sales@FY24': '+62%: shipbuilding +58%, repair +76% (carrier refit).',
  'ebitdaMargin@FY24': '23%: carrier refits in repair (segment margin 36%).',
  'pat@FY25': 'Record ₹827 cr: repair revenue ₹1,865 cr at a 39% segment margin.',
  'pat@FY26': '−13%: repair revenue −11%, margin 26%; tax 28%.',
  'cfo@FY26': '−₹1,234 cr: export-ship inventory and contract assets; ₹1,076 cr of short-term loans.',
  'otherIncome@FY26': '₹410 cr: deposits ₹164 cr, write-backs ₹208 cr.',
  'opm@Q2FY26': '7%: repair margin 19% (44% in Q1).',
  'opm@Q4FY26': '21%: shipbuilding deliveries (segment margin 24%).',
  'sales@Q1FY27': '+2%: shipbuilding +59%, repair −37%.',
  'sales@FY27E': 'GAM: +12.5%; management guides ~12%.',
  'ebitdaMargin@FY28E': 'GAM: 15%; management ~14% "conservative".',
  'pat@FY29E': 'GAM: flat EPS; interest and depreciation from the expansion.',
};

module.exports = { risks, glossary, statementNotes };
if (Math.abs(mv('pe').value - V.tp) > 20) console.warn('COCHINSHIP pe value vs tp', mv('pe').value, V.tp);
