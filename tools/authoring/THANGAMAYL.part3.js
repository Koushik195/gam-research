// Thangamayil Jewellery report, part 3: grams vs the gold price (and hedging), stores and how they are funded, the moat.
const X = require('./THANGAMAYL.ctx');
const { C, D, F, SA, SQ, n0, n1, sa, FY26, BS, Q1 } = X;
const G = C.guidance;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const KY = SA.filter(r => r.goldKg), QK = SQ.filter(q => q.goldKg);
const yoy = (a, c) => (a / c - 1) * 100;
const prevQ = q => SQ.find(r => r.q === `${q.q.slice(0, 2)}FY${+q.q.slice(4) - 1}`);

const grams = {
  id: 'grams', nav: 'Grams, gold price and hedging', kicker: 'What drives the numbers', title: 'Grams grow ~10% a year; the gold price decides the rest, and the hedge decides how much of it sticks',
  blocks: [
    { exhibit: { type: 'table', title: 'Annual operating KPIs', head: ['', ...KY.map(r => r.fy)], rows: [
      ['Gold jewellery sold (kg)', ...KY.map(r => n0(r.goldKg))],
      ['growth', '–', ...KY.slice(1).map((r, i) => `${n1(yoy(r.goldKg, KY[i].goldKg))}%`)],
      ['Revenue (₹ cr)', ...KY.map(r => n0(r.revenue))],
      ['Revenue per gram sold (₹)', ...KY.map(r => n0(r.revenue * 1e7 / (r.goldKg * 1000)))],
      ['Same-store sales growth (value)', ...KY.map(r => `${r.sssPct}%`)],
      ['Showrooms (year-end)', ...KY.map(r => r.stores)],
      ['Inventory turns (x)', ...KY.map(r => r.inventoryTurns)],
      ['Gold inventory hedged', ...KY.map(r => `${r.hedgedPct}%`)],
      ['EBITDA margin (Screener)', ...KY.map(r => `${n1(r.marginPct)}%`)],
    ], source: 'AR FY26 KPI pages (grams, SSS, stores, turns, hedging); Screener.in standalone (revenue, EBITDA). Revenue per gram includes non-gold sales.' } },
    { exhibit: { type: 'table', title: 'Quarterly: grams, price per gram and margin', head: ['Quarter', 'Gold (kg)', 'growth', 'Realisation (₹/g)', 'growth', 'SSSG', 'Revenue (₹ cr)', 'EBITDA margin'], rows: QK.map(q => { const p = prevQ(q); return [q.q, n0(q.goldKg), p?.goldKg ? `${n1(yoy(q.goldKg, p.goldKg))}%` : '–', n0(q.realisation), p?.realisation ? `${n1(yoy(q.realisation, p.realisation))}%` : '–', q.sssgPct != null ? `${q.sssgPct}%` : '–', n0(q.revenue), `${n1(q.ebitda / q.revenue * 100)}%`]; }), source: 'BOBCAPS 21-Sep-2026 (grams, realisation, SSSG; Q1FY27 SSSG from the company via Business Today); Screener.in quarterly results' } },
    { p: `**How the gold price reaches profit.** A jeweller buys or borrows gold, holds it ~3-4 months (turns of ${FY26.inventoryTurns}x) and sells it at the day's price plus making charges. If gold rises while the stock is held, the unhedged part is sold at a gain. Thangamayil hedged ~${FY26.hedgedPct}% of its gold inventory in FY26 (FY22: 72%), including through gold metal loans (borrowed gold repaid in gold), so the gain should be modest; yet FY26 gross margin rose to ${FY26.grossMarginPct}% from ${FY26.grossMarginFY25Pct}%. BOBCAPS puts inventory gains at ₹${Q1.inventoryGainQ4FY26Cr} cr in Q4FY26 and ₹${Q1.inventoryGainCr} cr in Q1FY27; without them Q1FY27 EBITDA margin was ${Q1.adjEbitdaMarginPct}%. The FY26 total is not disclosed (gap).` },
    { callout: `**So what:** we model EBITDA margins of ${F.ebitdaMargin.map(n1).join(' / ')}% for FY27-29E: below FY26 (${n1(sa('FY26').marginPct)}%, with gains) and above FY23-25 (${['FY23', 'FY24', 'FY25'].map(y => n1(sa(y).marginPct)).join(' / ')}%), close to management's ~6% target, because the bigger stores, cheaper funding and higher studded mix are real. If gold falls 10-15%, the hedge limits the stock loss, but revenue falls with the price and the fixed costs of new stores stay.` },
  ],
};

const stores = {
  id: 'stores', nav: 'Stores and funding', kicker: 'Growth and its funding', title: 'Ten stores a year, ₹100 cr each: growth is paid for by customers, gold lenders and banks',
  blocks: [
    { p: rs(`${G.stores} ${G.storeEconomics}`) },
    { exhibit: { type: 'table', title: 'How the stock is funded (₹ crore, March year-ends)', head: ['', 'Mar-25', 'Mar-26', 'Note'], wide: [3], rows: [
      ['Inventories', n0(BS.inventoriesMar25), n0(BS.inventories), `${n1(BS.inventories / BS.netWorth)}x net worth at Mar-26`],
      ['Customer advances (schemes and orders)', n0(BS.customerAdvancesMar25), n0(BS.customerAdvances), `Scheme gold ${BS.schemeGoldKgMar25} kg to ${BS.schemeGoldKg} kg`],
      ['Gold metal loans', n0(BS.goldMetalLoanMar25), n0(BS.goldMetalLoan), `At ${BS.gmlRatePct}%; repaid in gold; facilities raised to ₹${n0(BS.gmlFacilityCr)} cr (BOBCAPS)`],
      ['Cash credit, deposits and other loans', '–', n0(BS.cashCredit + BS.publicDeposits + BS.directorsLoans + BS.termAndVehicle), `Cash credit ${n0(BS.cashCredit)}, public deposits ${n0(BS.publicDeposits)}, directors ${n1(BS.directorsLoans)}, term and vehicle ${n1(BS.termAndVehicle)}`],
      ['Net worth', n0(BS.netWorthMar25), n0(BS.netWorth), 'Includes the ₹507.8 cr rights issue (Feb-Mar 2025)'],
      ['Cash and bank (incl. lien deposits)', '–', n0(BS.cash + BS.otherBank), `₹${n0(BS.otherBank)} cr is held as margin for gold loans`],
    ], source: 'AR FY26 balance sheet and notes 17-19; BOBCAPS 21-Sep-2026' } },
    { p: `ICRA reaffirmed A+ (Stable) on 29-Jun-2026 and raised rated limits to ₹${n0(BS.sanctionedLimitsCr)} cr; drawing-power surplus was ₹${n1(BS.drawingPowerSurplusCr)} cr at Mar-26. ${rs(G.icra)}` },
    { callout: `**So what:** customers' advances grew faster than stock in FY26 (+${Math.round(yoy(BS.customerAdvances, BS.customerAdvancesMar25))}% vs +${Math.round(yoy(BS.inventories, BS.inventoriesMar25))}%), which is why FY26 cash flow from operations was positive (₹${n0(C.cashflow.FY26.cfo)} cr) after −₹${n0(-C.cashflow.FY25.cfo)} cr in FY25. Advances are tied to the gold price and to scheme rules; if they stop growing, the next ten stores need bank debt or equity. We carry gold metal loans as working-capital funding (as for TITAN and KALYANKJIL) and keep working capital at FY26's share of sales.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'A low-cost regional franchise: real in southern Tamil Nadu, unproven in Chennai',
  blocks: [
    { exhibit: { type: 'table', title: 'Where the edge comes from', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: D.moat.map(m => [m.source, rs(m.evidence), m.verdict]), source: 'AR FY26; ICRA 29-Jun-2026; BOBCAPS 21-Sep-2026' } },
    { p: rs(`**What the critics say.** ${D.critiques.join(' ')}`) },
    { callout: '**So what:** the moat is cost and trust in its home markets, which shows in turns above 3x and a 5.7% cost of funds. It is not a brand that travels: in Chennai it competes with Tanishq, Kalyan and the large local chains, and the T. Nagar flagship needs ~2 years to mature (BOBCAPS). We rate competitive position AMBER.' },
  ],
};

module.exports = { grams, stores, moat };
