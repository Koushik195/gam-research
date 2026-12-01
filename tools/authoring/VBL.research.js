// Varun Beverages report, part B: cover and the merger of part2-7 (story in charts, business, history, industry, tailwind
// test, India, International, costs and margins, moat, Q2CY26 and guidance, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in VBL.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026; results basis Q2CY26 (Apr-Jun 2026).
const X = require('./VBL.ctx');
const { F, V, A, b, n0, n1, n2, pc, price, mv, X: MX, epsSep28, peMult, rating, medTp, ST, Q2, H1, Y25, H2E, H2A, fwdNow, mosl, emkay } = X;
const P2 = require('./VBL.part2'), P3 = require('./VBL.part3'), P4 = require('./VBL.part4'), P5 = require('./VBL.part5'), P6 = require('./VBL.part6'), P7 = require('./VBL.part7');

const cover = {
  headline: 'PepsiCo\'s best bottler is back in growth, but the street still prices it as if consumer stocks had not de-rated',
  lead: `Varun Beverages (VBL) bottles 90%+ of PepsiCo's beverage volume in India and runs the Pepsi franchise in nine other countries, mostly in Africa. After a rain-ruined CY25 (India volumes +2.2%), CY26 has started well: H1 volumes +18% (India +14.4%), revenue +19%, and PepsiCo extended VBL's India licence to 2049. But Indian realisation per case is falling as Campa's ₹10 packs force upsizing, depreciation is up a third, Twizza adds debt and lower margins, and CY25 profit leaned on a ₹228 cr currency gain. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for CY26-28E (calendar years), ${Math.round((1 - F.eps[1] / mosl.eps.CY27E) * 100)}% below Motilal Oswal and ${Math.round((1 - F.eps[1] / emkay.eps.CY27E) * 100)}% below Emkay for CY27. Most brokers that disclose a method use **P/E**; the house rule (VBL's own ${n1(MX.HPE.med)}x median one-year-forward P/E since Apr-2021, times the FMCG sector's −28.3% move) gives **${peMult}x Sep-28E EPS of ₹${n2(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. The street's median target is ₹${n0(medTp)}. VBL's year ends in December: the Dec24 and Dec25 columns below are calendar years.`,
  arguments: [
    { h: 'A superb franchise, now locked in to 2049', p: `VBL is PepsiCo's system in India: 38 Indian plants, ~4 mn outlets, 1 mn+ coolers, and a licence extended in May-2026 from 2039 to 2049 with the "PepsiCo-only" restriction removed. Volumes compounded ~23% a year in CY20-25 (India ~20%, off a Covid-hit CY20 base). Q2CY26 volumes rose ${Q2.volumeGrowth}% (India ${Q2.indiaVolumeGrowth}%, International ${Q2.intlVolumeGrowth}% incl. Twizza).` },
    { h: 'But each case earns less, and growth costs more capital', p: `Campa and B-brands took the non-Pepsi/Coke share from ~7% to ~15% in Jan-Sep 2025 (NielsenIQ). VBL answered with bigger packs at ₹20: India realisation fell ~4% in Q4CY25 and ${Math.abs(Q2.indiaRealisationGrowth)}% in Q2CY26. ROCE fell from 29% (CY23) to 20% (CY25) after capital employed tripled in CY21-25 (QIP, plants, BevCo); Twizza (₹1,131 cr) and an African brewery are next.` },
    { h: 'H2CY26 earnings look weaker than H1', p: `H1 EPS was ₹${n2(H1.patOwners / X.shares)}. For H2 we expect ~₹${n2(H2E.eps)} vs ₹${n2(H2A.epsOwners)} a year ago: depreciation runs ~33% higher (new plants, Twizza), Twizza's debt lifts interest, and we do not forecast currency gains, which were ₹${n0(Y25.otherIncomeNote.forexGain)} cr (65%) of CY25 other income. EBITDA still grows ~${Math.round((H2E.ebitda / H2A.ebitda - 1) * 100)}% in H2.` },
    { h: 'Valuation: the street\'s multiples assume no de-rating', p: `At ₹${n0(price)} VBL trades at ${n1(price / F.eps[0])}x CY26E and ${n1(fwdNow)}x CY27E EPS. Brokers apply 40-45x (Emkay 40x Jun-28E, MOSL 45x CY27E). FMCG stocks trade a median 28% below their five-year medians; applied to VBL's own history that is ${peMult}x. Even the alcobev set's smaller move (−14.4%) gives only ~₹${n0(MX.ALT.alcoPe * epsSep28)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q3CY26 results (Jul-Sep 2026, due by mid-November 2026): the post-season quarter, with the higher-cost raw-material stock and a full quarter of Twizza; Q3CY25 India volume was flat, so the base is easy.',
    'Pricing in India: whether Campa\'s cut of its ₹10 pack to 150 ml (Kotak, Sep-2026) lets the industry stop upsizing and discounting.',
    'Energy drinks: relabelling Sting without the word "energy" within 90 days of the FSSAI direction (June-July dip already seen).',
    'Africa: Twizza margins and capacity in South Africa, completion of Crickley Dairy and the Devyani Food Industries (Kenya) purchase, the first Carlsberg brewery (end-2027).',
    'Use of cash and the new PepsiCo freedom: non-Pepsi categories (CALPIS), alcobev, a higher dividend.',
  ],
};

module.exports = {
  rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.india, P3.intl, P4.costs, P4.moat, p.financials, P4.guidance, p.capital, P5.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P6.street, P6.valuation, P7.risks, p.statements, P7.glossary],
  statementNotes: P7.statementNotes,
};
