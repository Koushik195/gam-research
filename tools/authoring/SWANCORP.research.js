// Swan Corp report, part B: merges SWANCORP.part2-6.js (built on SWANCORP.ctx.js) and adds the cover, verdict,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis). Forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json.
const X = require('./SWANCORP.ctx');
const P2 = require('./SWANCORP.part2'), P3 = require('./SWANCORP.part3'), P4 = require('./SWANCORP.part4'), P5 = require('./SWANCORP.part5'), P6 = require('./SWANCORP.part6');
const { n0, n1, price, ps, rating, buyBelow, sellAbove, ruleText, now, derived, medAll, ltvBase, lngHaircut, sdhiAtPeers, shipEvSalesMed, sdhiEvSales, mcap, shReal, ASOF_TXT } = X;
const r10 = v => Math.round(v / 10) * 10;
const per10 = now.sdhiV * 0.1 * (1 - derived.base / 100) / shReal;
const tpPeers = r10((ltvBase - now.sdhiV + sdhiAtPeers) * (1 - derived.base / 100) / shReal);

const cover = {
  headline: `A rescued shipyard worth more than the whole company, if you believe its price: ${rating}, with a warning`,
  lead: `Swan Corp (Swan Energy until 2025) is a Merchant-family holding company: 89% of the listed Pipavav shipyard Swan Defence (SDHI), 55% of the petrochemical trader Veritas, 63% of an unfinished LNG terminal at Jafrabad, and small real-estate and textile businesses. On ${ASOF_TXT} its SDHI stake alone was worth ₹${n0(now.sdhiV)} cr at market, more than Swan's own ₹${n0(mcap)} cr. No broker covers the stock. We value it as the house values holding companies: stakes at market, everything else at book, less a discount from Swan's own history. That discount was ${n1(now.disc)}% on ${ASOF_TXT}; we use **${derived.base}%**, its median since SDHI's March-2026 share sale, which gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Two warnings: the window is a judgement (read literally, the rule gives a ${n1(-medAll)}% premium, which we reject), and the whole case rests on SDHI's thin-float price (~${Math.round(sdhiEvSales)}x EV/sales vs ~${n1(shipEvSalesMed)}x for listed yards): at peer multiples the target would be ~₹${n0(tpPeers)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'You are buying SDHI at a big discount', p: `Swan's 89% of SDHI is ₹${n0(ps(now.sdhiV))} a share at SDHI's price; Swan trades at ₹${n0(price)}. Add Hazel's ₹1,711 cr loan to SDHI, 55% of Veritas and ~₹${n0(now.rest)} cr of other businesses at book and look-through value is ₹${n0(ps(ltvBase))} a share.` },
    { h: 'But the market does not believe SDHI\'s price', p: `SDHI rose from ~₹${n0(X.hist[0].sdhi)} (Mar-2025) to ₹${n0(now.sdhi)} on ~5-10% free float; Swan fell from ₹430 to ₹${n0(price)} over the same period. SDHI's FY26 revenue was ₹282 cr and EBITDA −₹309 cr; Hazel must still sell ~15% of SDHI to meet the public-float rule.` },
    { h: 'Nothing else earns much', p: 'Operating EBITDA was −₹141 cr (FY25) and −₹204 cr (FY26); reported profits were the FSRU sale and investment gains. The LNG terminal has no FSRU and no revenue; trading earns 2-3% margins. We forecast losses to FY29E.' },
    { h: 'A deal-making family, a thin-information stock', p: 'Promoters own 54% and have pledged ~40% of it; the group funds itself with interest-free loans, 0.001% debentures and preference shares; there are no investor calls and no standing broker coverage.' },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA (₹ cr)', 'ebitda', 'num'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit after minorities (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['Book value / share (₹)', 'bvps', 'num']],
  flags: [
    { k: 'Accounting', v: 'RED' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): SDHI new-build revenue; the first accounts after the Triumph Offshore merger.',
    'An FSRU charter for Jafrabad: the event that would turn ~₹3,500 cr of idle terminal into revenue.',
    'Further SDHI stake sales by Hazel to reach 25% public float: a test of SDHI\'s price with real supply.',
    `SDHI's share price: ~₹${n0(per10)} a Swan share for every 10% move.`,
    'New shipbuilding orders (Indian Navy, PSU fleet programmes) and SBFAS subsidy approvals.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: cheap against SDHI\'s price, not against its earnings',
  blocks: [
    { callout: `**What you are buying:** ₹${n0(ps(now.sdhiV))} a share of SDHI at its ${ASOF_TXT} price, a ₹1,711 cr loan to the same yard, a 55% stake in a low-margin trader, an LNG terminal that earns nothing, and small real-estate and textile businesses, all controlled by a family that has pledged ~40% of its shares.` },
    { callout: `**What you are paying:** ₹${n0(price)}, a ${n1(now.disc)}% discount to look-through value that has widened every quarter since SDHI's March-2026 OFS. Our ${derived.base}% base-case discount gives {{dcf.tp|inr}} ({{dcf.upside|chg}}).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['An FSRU charter and first LNG revenue', 'Low-medium', 'Turns the terminal from a cost into a fee business; supports book value'],
      ['SDHI delivers its first new ships on time and at a profit', 'Medium (FY28-29)', 'Gives SDHI\'s price an earnings anchor'],
      ['A simpler structure or cash returned to Swan shareholders', 'Low', 'Any dividend from SDHI or Veritas; redemption of SDHI preference shares'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['SDHI\'s price falls towards listed-yard multiples', 'Medium-high', `Target ~₹${n0(tpPeers)} at ${n1(shipEvSalesMed)}x EV/sales on FY28E revenue`],
      ['Discount stays at the 30-Sep-2026 level; LNG written down', 'Medium', `Bear case {{scen.bear.tp|inr}} (discount ${derived.bear}%, −₹${n0(lngHaircut)} cr LNG)`],
      ['Pledged promoter shares sold in a falling market', 'Low-medium', 'Forced supply; NaBFID-backed group facility'],
      ['Shipbuilding cost overruns on first-of-class vessels', 'Medium', 'More losses and funding needs at SDHI (FY26 EBITDA −₹309 cr)'],
      ['More inter-company funding of Swan LNG or SDHI', 'High', 'Cash leaves Swan for subsidiaries with minorities and partners'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is a holding-company arithmetic call, not a business call.** It holds only if SDHI's price holds and the discount narrows from ${n1(now.disc)}% to ~${derived.base}%. Above ~₹${n0(sellAbove)} the stock would be a SELL on our target; below ~₹${n0(buyBelow)} it stays a BUY.`,
      '**Position size accordingly:** a thin-information, pledged-promoter, single-asset story; we would not own it as a core holding.',
      `**Biggest swing factors:** SDHI's price (~₹${n0(per10)} a share per 10%) and the discount (each 5 points ~₹${n0(ltvBase * 0.05 / shReal)} a share).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'SDHI stake per Swan share', v: `₹${n0(ps(now.sdhiV))}`, d: `at ₹${n0(now.sdhi)}, 30-Sep-2026` },
      { k: 'Discount to look-through value', v: `${n1(now.disc)}%`, d: `${derived.base}% median since the SDHI OFS` },
      { k: 'FY26 EBITDA', v: '−₹204 cr', d: 'profit came from one-offs' },
      { k: 'SDHI EV/sales', v: `${Math.round(sdhiEvSales)}x`, d: `listed yards ${n1(shipEvSalesMed)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Holding company (holdco)', 'A company whose value is mainly its stakes in other companies; Swan\'s largest is 89% of SDHI.'],
      ['Look-through value', 'What the holding company\'s stakes and businesses are worth, after their debt.'],
      ['Holding-company discount', 'How far below its look-through value the holding company trades: 1 − market value ÷ look-through value.'],
      ['Sum of the parts (SOTP)', 'Valuing each stake and business separately and adding them up.'],
      ['FSRU', 'Floating storage and regasification unit: a ship that stores LNG and turns it back into gas at a port.'],
      ['LNG, MMTPA, regasification', 'Liquefied natural gas; million tonnes a year; turning LNG back into gas for pipelines.'],
      ['IBC / CIRP', 'Insolvency and Bankruptcy Code / corporate insolvency resolution process, under which Swan\'s consortium bought Reliance Naval.'],
      ['OFS', 'Offer for sale: a promoter selling shares through the stock exchange.'],
      ['Minimum public shareholding', 'Listed companies must have at least 25% of shares held by the public; SDHI has a deadline to get there.'],
      ['Free float', 'Shares not held by promoters, which can actually trade.'],
      ['Redeemable preference shares', 'Shares with a fixed claim that the company must buy back later; Swan gets these from SDHI for Triumph Offshore.'],
      ['NaBFID', 'National Bank for Financing Infrastructure and Development, a state-owned lender.'],
      ['EV/sales, P/B', 'Enterprise value (market value + debt) ÷ revenue; price ÷ book value per share.'],
      ['Minority (non-controlling) interest', 'The part of a subsidiary\'s profit or equity that belongs to its other shareholders.'],
      ['SBFAS', 'Shipbuilding Financial Assistance Scheme: government payments of 15-25% of a vessel\'s value to Indian yards.'],
    ], source: 'GAM Research' } },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.shipyard, P3.lng, P3.trading, P4.moat, p.financials, p.capital, P4.quality, P4.related, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY23': 'Veritas consolidated from Jan-2023: revenue x3.',
    'sales@FY24': 'Full year of Veritas trading plus the FSRU charter.',
    'ebitda@FY24': 'FSRU Vasant-1 on charter: the last year of positive EBITDA.',
    'otherIncome@FY25': '₹1,808 cr gain on the sale of FSRU Vasant-1 (Oct-2024).',
    'pat@FY25': 'Attributable ₹755 cr, almost all from the FSRU sale; EBITDA −₹141 cr.',
    'otherIncome@FY26': '₹513 cr investment gains and ₹124 cr loan-prepayment discount (one-offs).',
    'interest@FY26': 'Down as SDHI prepaid its insolvency-plan creditors.',
    'ebitda@FY26': 'SDHI EBITDA −₹309 cr as the yard restarted.',
    'pat@FY27E': 'No one-offs; shipyard losses during the new-build ramp-up; minorities\' share of losses not credited.',
  },
};
