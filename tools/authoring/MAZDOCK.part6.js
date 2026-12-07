// Mazagon Dock report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./MAZDOCK.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, A, n0, n1, price, OWN, OWNB, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, mv } = X;
const peMult = MULT.base, obEnd = C.orderBook.history.at(-1)[1];
const netCashPs = Math.round((A.cash[b] + A.investments[b] - A.borrowings[b]) / X.shares);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a strategic yard whose earnings are about to fall, priced as if they will keep rising',
  blocks: [
    { callout: `**What you are buying:** India's only proven builder of conventional submarines and its main destroyer yard; ₹${n0(A.cash[b])} cr of cash (~₹${n0(netCashPs)} a share net, much of it customer advances); a ${Math.round(A.roe[b])}% ROE; a ~30% payout; first claim on P-75(I) and a strong position for the next destroyers.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, for EPS that we expect to fall ~${Math.abs(Math.round(epsCagr))}% a year to FY29E as a ₹${n0(obEnd)} cr book runs off. The price needs the bulls' FY28E EPS of ₹81-88 (P-75(I) signed fast and booked fast) and a 35-40x multiple. On the house method the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}; on the post-2024 multiple it is ₹${n0(altTp.postBreak)}, still a SELL.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low', `Share price (₹${n0(price)} on 30-Sep-2026; 52-week high ₹${n0(X.M.price.high52)})`],
      ['P-75(I) signed with a large advance and fast early revenue; extra Scorpenes revived', 'Medium (P-75(I)); Low (Scorpenes)', 'CCS approval; contract terms; Q3-Q4FY27 revenue'],
      ['MDL wins most of P-17B or the next destroyers early', 'Low-Medium', 'P-17B bids (due early 2027); P-18 acceptance of necessity'],
      ['Margins hold near 16-17% on new work', 'Low', 'Quarterly margin after the last P-17A guarantee release'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['P-75(I) slips beyond FY28 (CCS, TKMS terms, budget)', 'Medium', 'Revenue keeps falling with the book; our bear case'],
      ['Defence stocks de-rate toward pre-2024 multiples', 'Medium', `At ${ALT.since23}x (median since Apr-2023 × peer move) our EPS gives ~₹${n0(altTp.since23)}`],
      ['New contracts carry smaller advances', 'Medium', `Cash and interest income fall; DCF ₹${n0(X.DCFALT.owc0)} with no advances on new revenue`],
      ['Government offer for sale (~5% reported planned for FY27)', 'Medium-High', 'Supply of ~2 crore shares at a discount'],
      ['Onerous fixed-price contracts (Coast Guard, MPVs, commercial ships, greenfield yards)', 'Medium', '₹1,000 cr of provisions already taken in FY25-26'],
      ['Colombo Dockyard losses or capital calls', 'Low-Medium', 'Small relative to MDL (₹237 cr invested)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and stay sellers above ~₹${n0(sellAbove)} on today's numbers. A signed P-75(I) would lift FY29E+ revenue but not FY27-28E earnings much; the bigger swing is the multiple: ${ALT.postBreak}x (post-2024) gives ₹${n0(altTp.postBreak)}.`,
      `**Biggest swing factor:** earnings. Every ₹10 of Sep-28E EPS is ~₹${n0(peMult * 10)} a share at ${peMult}x (~₹${n0(OWNB.med * 10)} at the post-2024 median of ${n1(OWNB.med)}x); our Sep-28E EPS (₹${n1(epsSep.base)}) is about half the bulls'.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, 30-Jun-2026', v: `₹${n0(obEnd)} cr`, d: `1.4x revenue; ₹${n0(C.orderBook.history[0][1])} cr in Mar-2022` },
      { k: 'EBITDA margin, FY26', v: `${n1(A.ebitdaMargin[b])}%`, d: 'completion releases; new work 12-15%' },
      { k: 'Other income ÷ pre-tax profit, FY26', v: `${Math.round(A.otherIncomeShare[b])}%`, d: 'interest on customer money' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median since 2021: ${n1(OWN.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PSU / Navratna', 'Public-sector (government-owned) company; Navratna is a status that gives larger PSUs more financial autonomy.'],
      ['MoD, CCS, DAC, AoN', 'Ministry of Defence; Cabinet Committee on Security (final approval for large contracts); Defence Acquisition Council; acceptance of necessity (the DAC\'s approval to start buying).'],
      ['P-75 / Scorpene / Kalvari', 'Project 75: six French-designed Scorpene submarines (Kalvari class) built by MDL with Naval Group, delivered 2017-2025.'],
      ['P-75(I)', 'Project 75 (India): six larger submarines with air-independent propulsion, to be built by MDL with Germany\'s TKMS.'],
      ['AIP', 'Air-independent propulsion: lets a conventional submarine stay submerged for weeks; MDL is retrofitting DRDO\'s AIP plug into Kalvari-class boats.'],
      ['P-15B, P-17A, P-17B, P-18', 'Navy projects: Visakhapatnam-class destroyers; Nilgiri-class stealth frigates; the next frigates; the next-generation destroyers.'],
      ['RFP, L1/L2', 'Request for proposal (tender); lowest and second-lowest bidder.'],
      ['Order book / contract liabilities', 'Value of signed contracts not yet recognised as revenue; cash received from customers ahead of the work (advances, milestones).'],
      ['Onerous contract', 'A fixed-price contract expected to cost more than it earns; the whole expected loss is provided for at once.'],
      ['Liquidated damages (LD)', 'Contractual penalties for late delivery; provided for as costs and sometimes written back when waived.'],
      ['OFS', 'Offer for sale: the government selling part of its stake through the exchanges.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the 2023-24 re-ratings); the house method keeps the full window and shows the post-break window separately.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value less net cash) ÷ EBITDA.'],
      ['DCF', `Discounted cash flow valuation: future free cash flows discounted at the cost of equity (here ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+42%: P-15B first destroyer delivered (Oct-2021), Scorpene deliveries.',
  'ebitdaMargin@FY23': '+250bp to 10.2%: second P-15B destroyer and Scorpenes delivered.',
  'pat@FY23': '+83%: margin and other income up to ₹687 cr.',
  'ebitdaMargin@FY24': '+480bp to 15%: third destroyer; programme completions release provisions.',
  'pat@FY24': '+73%: margin; other income ₹1,101 cr on ₹14,210 cr of cash.',
  'ebitdaMargin@FY25': '18.3% despite Q4FY25 onerous-contract provisions (margin 3.8% that quarter).',
  'cfo@FY25': '₹2,102 cr: Navy money received in Mar-2025 (CFO), used in FY26.',
  'sales@FY26': '+14%: last P-17A frigates; Colombo Dockyard from 19-Jan-2026 (~₹166 cr).',
  'pat@FY26': '+7%: margin 17.4% after Q1FY26 provisions; associate (Goa Shipyard) ₹156 cr.',
  'cfo@FY26': '−₹2,654 cr: contract liabilities fell ₹5,191 cr as programmes ended.',
  'opm@Q4FY25': '3.8%: onerous-contract provisions (Coast Guard, MPVs).',
  'opm@Q1FY26': '11%: rest of the ₹1,000 cr onerous-contract provisions.',
  'sales@Q1FY27': '+12% (standalone +5.5%); Colombo Dockyard ~₹172 cr.',
  'sales@FY27E': 'GAM: −8%; book run-off without large new orders.',
  'ebitdaMargin@FY28E': 'GAM: 14%; new projects at 12-15% (CFO).',
  'sales@FY29E': 'GAM: +6%; P-75(I) ₹4,500 cr.',
};

module.exports = { risks, glossary, statementNotes };
if (Math.abs(mv('pe').value - V.tp) > 20) console.warn('MAZDOCK pe value vs tp', mv('pe').value, V.tp);
