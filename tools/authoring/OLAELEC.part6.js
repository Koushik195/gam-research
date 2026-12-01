// Ola Electric report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./OLAELEC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, shares, EVS, MULT, rating, buyBelow, sellAbove, medTp, salesSep, evSep, impliedMult, atMult, mv, sep, D } = X;
const OM = D.competition.olaMonthly;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a cheaper Ola, but not yet a better business; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** a vertically integrated EV maker with a factory for 1 mn vehicles a year, a 6 GWh cell plant, a 30%+ gross margin, a cost base cut in half and an installed base of over 1 mn customers whose service needs are now a revenue stream. If dealers restore reach and trust, operating leverage is large: 85-90% of opex is fixed.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(evSep)}x Sep-28E revenue for a company that will still lose money at the EBITDA level in FY29E on our numbers, has net debt and will issue more shares. On the house multiple (${MULT.base}x, from the stock's own 12-month history) the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}, though only just. On any other yardstick (Ather's multiple, Emkay's, a DCF) the value is far lower.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n1(buyBelow)} (BUY on our rule)`, 'Low-Medium', `The stock would have to fall ~${Math.round((1 - buyBelow / price) * 100)}%; it traded there in Feb-Apr 2026`],
      ['Market share back above 10% for three months', 'Low-Medium', 'Monthly Vahan registrations (7.7% in August)'],
      ['Opex at ₹300 cr a quarter with gross margin above 30% and no one-offs', 'Medium', 'Q2-Q3FY27 letters'],
      ['Cell yields above 90% and contracted storage revenue', 'Low-Medium', 'Mahashakti orders; cell-subsidiary equity raise and its valuation'],
      ['Regulatory overhangs closed without penalties', 'Medium', 'SEBI show-cause, CCPA, ACC-PLI milestones'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Share keeps slipping as TVS, Bajaj, Hero and Ather expand capacity and dealers', 'Medium-High', 'Volumes below ours; breakeven pushed beyond FY30'],
      ['Dilution: rights issue and further equity at low prices', 'High', 'More shares; value per share falls if the issue price is below fair value'],
      ['Liquidity: ~₹1,000 cr a year of free cash outflow on our numbers vs ~₹2,300 cr of gross cash after the QIP', 'Medium-High', 'Needs equity or more debt within 12-18 months'],
      ['Regulatory penalties (SEBI, CCPA, ACC-PLI) or loss of PLI-Auto incentives', 'Medium', 'Cash and reputation; PLI was ₹96 cr of FY26 revenue'],
      ['Dealer channel conflict or dealer margins higher than expected', 'Medium', 'Lower revenue per vehicle; little opex saving'],
      ['Commodities (lithium, copper, aluminium) keep rising', 'Medium', `Each 1pp of gross margin ≈ ₹${n0(F.sales[1] * 0.01)} cr of FY28E EBITDA`],
      ['Short-term: the multiple falls to its 25th percentile', 'Medium', `At ${MULT.bear}x Sep-28E revenue the stock is worth ~₹${n1(atMult(MULT.bear))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating sits on the edge.** On today's target we would move to HOLD below ~₹${n1(sellAbove)} and to BUY below ~₹${n1(buyBelow)}. The ${rating} is not a call that the business is collapsing; it is that the price already pays the stock's own history for a recovery that has not yet shown up in share or cash flow.`,
      `**This is a funding and volume call more than a multiple call.** The street's median target (₹${n0(medTp)}) implies ~${n1(impliedMult(medTp))}x our Sep-28E revenue. Each 0.5x on EV/Sales is ~₹${n1(0.5 * salesSep.base / shares)} a share; each 10% on Sep-28E revenue is ~₹${n1(0.1 * salesSep.base * MULT.base / shares)}; each ₹500 cr of extra net debt is ~₹${n1(500 / shares)}.`,
      '**What would change our mind:** three months above a 10% share with opex at target, or a cell-subsidiary raise at a valuation that shows outside investors will pay for the plant.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Deliveries, Q1FY27', v: '39,192', d: '~13,000 a month vs 20-25k for breakeven' },
      { k: 'E-2W market share, Aug-2026', v: `${OM.at(-1)[2]}%`, d: '29% in FY25 (Vahan)' },
      { k: 'Gross margin, Q1FY27', v: '30.5%', d: '17.9% in FY25' },
      { k: 'EV ÷ Sep-28E revenue', v: `${n1(evSep)}x`, d: `12-month forward median ${n1(EVS.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['E-2W, ICE', 'Electric two-wheeler (scooter or motorcycle); internal-combustion-engine (petrol) vehicle.'],
      ['Penetration', 'Electric two-wheelers as a share of all two-wheelers sold.'],
      ['Deliveries vs registrations', 'Deliveries = vehicles handed to customers (Ola books revenue then); registrations = vehicles registered on the government Vahan portal, the usual source for market shares.'],
      ['Vahan', 'The government\'s national vehicle-registration database.'],
      ['PM E-DRIVE', 'Central-government EV subsidy scheme (from Oct-2024); e-2W subsidy ₹2,500/kWh capped at ₹5,000 a vehicle, extended to Mar-2028.'],
      ['PLI-Auto, PLI-ACC', 'Production-linked incentives: PLI-Auto pays 13-18% of sales value on certified locally made EVs; PLI-ACC supports advanced-chemistry cell plants (Ola holds 20 GWh) with penalties for missed milestones.'],
      ['4680, 46100, NMC, LFP', 'Cylindrical cell sizes (46 mm wide, 80 or 100 mm tall); nickel-manganese-cobalt (more energy, costlier) and lithium-iron-phosphate (cheaper, safer) chemistries.'],
      ['GWh', 'Gigawatt-hour: a measure of battery capacity; 1 GWh ≈ the packs of ~250,000-300,000 scooters.'],
      ['Yield', 'Share of cells produced that pass quality tests; ~90%+ is needed for a cell plant to be commercially viable.'],
      ['Shakti, Mahashakti', 'Ola\'s battery-storage products for homes and shops (Shakti) and utilities and data centres (Mahashakti).'],
      ['Gross margin', 'Revenue less materials, as % of revenue (company definition).'],
      ['EBITDA, operating EBITDA, adjusted operating EBITDA', 'Ours (Screener) and the company\'s "operating EBITDA": before other income and before lease rent (leases are depreciation and interest under Ind AS). "Adjusted" (company): after lease rent.'],
      ['QIP, rights issue, enabling resolution', 'QIP: share sale to institutions. Rights issue: new shares offered to all existing holders in proportion. Enabling resolution: shareholder approval allowing a future raise.'],
      ['Internal financial controls (IFC)', 'Processes that make accounts reliable; the auditor reports on them separately from the accounts.'],
      ['CCPA', 'Central Consumer Protection Authority, the consumer regulator.'],
      ['EV/Sales', 'Enterprise value (market value plus net debt) ÷ revenue. Used for loss-making companies.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward figure the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median P/E over the same window, on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the required annual return (here the cost of capital, 14.9%).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+605%: S1 scooters scale up; Futurefactory.',
  'sales@FY24': '+90%: e-scooter market leader; FAME-II subsidy cut mid-year.',
  'sales@FY25': '−10%: deliveries +9% but prices cut; service crisis from Q3.',
  'pat@FY25': 'Loss ₹2,276 cr; warranty costs ₹500+ cr.',
  'sales@FY26': '−50%: deliveries −52% to 1.74 lakh; PLI ₹96 cr (₹390 cr in FY25).',
  'ebitdaMargin@FY26': '−43%: gross margin up to 31% but volume halved.',
  'eps@FY26': 'Pro forma: −₹1,833 cr on 46.28 cr post-QIP shares. Reported −₹4.16 (AR) / −₹4.08 (Screener).',
  'cfo@FY26': '−₹775 cr; inventory release of ₹515 cr.',
  'capex@FY26': 'Cell plant and capitalised development (₹191 cr).',
  'sales@Q4FY26': 'Trough: 20,256 deliveries; share 5.1%.',
  'opm@Q1FY27': 'Includes ~₹55 cr one-off ACC-PLI reversal (qualified review).',
  'sales@Q1FY27': '+72% QoQ, −45% YoY: deliveries 39,192.',
  'dep@Q1FY27': 'Lower: some asset lives lengthened.',
  'sales@FY27E': 'GAM: 1.8 lakh deliveries; dealers from Sep-2026.',
  'ebitdaMargin@FY27E': 'GAM: opex ~₹1,215 cr excl. lease rent.',
  'sales@FY28E': 'GAM: 2.2 lakh deliveries (~8% share).',
  'pat@FY29E': 'GAM: still a loss; EBITDA −4.4%.',
};

module.exports = { risks, glossary, statementNotes };
