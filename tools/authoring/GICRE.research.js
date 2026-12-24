// GIC Re report, part B: merges GICRE.part2-6.js (built on GICRE.ctx.js) and adds the cover, summary,
// glossary and statement notes. Written as of 30-Sep-2026 (Q1FY27 basis).
const X = require('./GICRE.ctx');
const P2 = require('./GICRE.part2'), P3 = require('./GICRE.part3'), P4 = require('./GICRE.part4'), P5 = require('./GICRE.part5'), P6 = require('./GICRE.part6');
const { n0, n1, n2, chg, price, rating, buyBelow, sellAbove, ruleText, HPB, PB, mult, bookT, nowPb, multPost, tpPost, POSTROW, HPOST, PBPOST, ST, K, Q1, pbJun, adjJun, beMult, streetVal, fvJun, sh, sens } = X;
const k26 = K.at(-1), exRow = sens.find(s => /excluding unrealised/.test(s.t)), nlRow = sens.find(s => /Non-life peers only/.test(s.t));

const cover = {
  headline: 'A cheaper reinsurer than it was, but not cheap enough for a business that still loses money underwriting: SELL on our rule; ₹325 (HOLD) on the post-re-rating window',
  lead: `GIC Re trades at ${n2(nowPb)}x our September-2028 book including unrealised gains (${n2(pbJun)}x June-2026 book of ₹${n1(adjJun)} a share), close to its ${n2(HPB.med)}x median since April 2021. Insurers have de-rated against their own history (the five-insurer median ${chg(PB.f)}), and our house rule moves GIC Re\'s median by that: **${mult}x on Sep-28E book of ₹${n0(bookT)} gives {{dcf.tp|inr}} ({{dcf.upside|chg}}), so we initiate with ${rating}.** The window matters: GIC Re re-rated from 0.27x in FY23 to 0.81x in FY25 as the combined ratio fell from 112% toward 106%. On the window since that re-rating (own ${n2(HPOST.med)}x × the same-window move ${chg(PBPOST.f)}) the multiple is ${multPost}x and the value ₹${n0(tpPost)}, a HOLD; **that is the value we would underwrite**, and we flag the SELL as a product of the rule\'s longer window. Both brokers with dated views are higher (median ₹${n1(ST.median)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The underwriting turn is real, but unfinished', p: `Combined ratio 112% (FY21) → ${k26.combinedRatio}% (FY26) → ${Q1.combinedRatio}% (Q1FY27); foreign book cut back and repriced. Underwriting is still a loss (₹${n0(-k26.uwResult)} cr in FY26).` },
    { h: 'Profit is investment income', p: `₹${n0(k26.investmentIncome)} cr of investment income against ₹${n0(k26.pbt)} cr of PBT in FY26; ₹${n0(fvJun)} cr of unrealised gains (June) sit in book but not in profit, so the return on the book we value is only 8-10%.` },
    { h: 'A protected domestic franchise, under pressure', p: `The 4% obligatory cession and right of first refusal give it about half the domestic market; domestic fire rates have collapsed (combined ratio ${Q1.domesticCR}% in Q1) and the cession itself may be phased out.` },
    { h: 'The Government is a seller', p: 'Offers for sale in Sep-2024 (85.78% → 82.40%) and Jun-2026 (→ 77.40%, floor ₹352, 9% below market). Another 2.4% is needed to reach 25% public float (our arithmetic).' },
  ],
  keyRows: [['GWP (₹ cr)', 'kpi.gwp', 'num'], ['GWP growth', 'kpi.gwpGrowth', 'chg'], ['Combined ratio', 'kpi.combinedRatio', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['Book incl. FVCA / share (₹)', 'bvps', 'n1']],
  flags: [{ k: 'Governance', v: 'AMBER' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'RED' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): domestic combined ratio after the Q1 flood provision, and whether foreign premium returns to growth.',
    'The obligatory cession for FY28: confirmed at 4% for FY27; management said there "could be a glide path" (HSIE: 15-20% of domestic premium at stake).',
    'IRDAI action on domestic fire pricing (advisories of 22-Jul-2026 and 17-Aug-2026).',
    'A further Government offer for sale (77.40% now; 75% is the minimum-public-shareholding ceiling).',
    'Risk-based capital and Ind AS/IFRS 17 for insurers: they decide how much of the 4.3x solvency is really surplus.',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a much better reinsurer than in FY21, priced near its own history, in a sector the market has marked down',
  blocks: [
    { callout: `**What you are buying:** ₹${n1(adjJun)} a share of book including unrealised gains (June 2026), mostly bonds and listed equities, earning 8-10% a year on that book, plus a reinsurance business that has narrowed its underwriting loss but not closed it.` },
    { callout: `**What you are paying:** ₹${n1(price)}, ${n2(pbJun)}x that book and ${n1(X.peNow)}x our FY27E EPS, with a ${n1(X.dy)}% dividend yield. Below book, as it should be for a return below the cost of equity; but near its own median while the insurance set trades ${n1(-PB.f)}% below its own.` },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'What it does'], wide: [2], rows: [
      ['A large catastrophe year (Indian floods, a global event in the foreign book)', 'Medium every year', 'Combined ratio +2 points and lower investment yield: bear {{scen.bear.tp|inr}} ({{scen.bear.upside|chg}})'],
      ['The obligatory cession phased out', 'Medium (FY28 onward)', 'HSIE: 15-20% of domestic premium; the most profitable flow of business'],
      ['Domestic fire pricing stays at deep discounts', 'Medium to high', 'Domestic combined ratio stays above 105%'],
      ['Equity market fall', 'Medium', 'FVCA (₹37,665 cr in June) falls straight off book; each 10% on the equity book (about ₹59,000 cr at market value in June, our estimate) is about ₹34 a share'],
      ['Reserve shortfall on old business', 'Low to medium', 'Claims reserves are estimates, and long-tail foreign business can surprise; not testable from public data'],
    ], source: 'GAM Research; HSIE (18-Aug-2026); Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'What would prove us wrong', head: ['Trigger', 'Likelihood', 'Why it matters'], wide: [2], rows: [
      ['The market keeps paying the post-2023 multiple', 'Medium to high', `${multPost}x: ₹${n0(tpPost)}, HOLD (the value we would underwrite)`],
      ['Combined ratio reaches the 103%/95% targets', 'Medium', 'Bull {{scen.bull.tp|inr}}; ROE on adjusted book near 10%'],
      ['Street method on our book (0.8x Mar-28E)', 'n/a (a method choice)', `₹${n0(streetVal)}: BUY`],
      ['Insurers re-rate back to their medians', 'Low to medium', `No sector move: ${HPB.med.toFixed(2)}x → ₹${n0(sens.find(s => /No sector move/.test(s.t)).tp)}, HOLD`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The SELL is the rule\'s; the value we would underwrite is ₹${n0(tpPost)} (HOLD).** The rule\'s window starts in April 2021 and includes FY22-FY23, when GIC Re traded at 0.25-0.4x book because it was losing money on underwriting and the market doubted its reserves. That business has changed. On the window since April 2023, ${multPost}x gives ₹${n0(tpPost)}. Non-life peers alone (${nlRow.m}x) give the same. We publish the rule and flag the gap.`,
      '**Either way, not a BUY:** at its own post-2023 median with the sector\'s move, GIC Re is fairly priced. The upside case needs the combined ratio below 104% and no loss of the obligatory cession.',
      `**What would change the rating:** on our target, HOLD if the price falls to ₹${n0(sellAbove)} or below, BUY below ₹${n0(buyBelow)}. At today\'s price, HOLD at ${n2(beMult)}x Sep-28E book or more.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'P/B, Sep-28E book', v: `${n2(nowPb)}x`, d: `own median ${n2(HPB.med)}x` }, { k: 'Insurers\' P/B move', v: chg(PB.f), d: 'five-insurer median' }, { k: 'Combined ratio', v: `${k26.combinedRatio}%`, d: `FY26; ${Q1.combinedRatio}% Q1FY27` }, { k: 'ROE on adjusted book', v: '~9%', d: 'FY27-29E; cost of equity ~12%' }, { k: 'Target', v: '{{dcf.tp|inr}}', d: `post-2023 window ₹${n0(tpPost)}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = { id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary', blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
  ['Reinsurance', 'Insurance for insurers: GIC Re takes on part of the risks written by Indian and foreign insurers for a share of the premium.'], ['Obligatory cession', 'The share of every Indian general-insurance policy (4% in FY27) that insurers must reinsure with GIC Re.'],
  ['Right of first refusal', 'Indian insurers must offer their reinsurance to Indian reinsurers (GIC Re first) before foreign ones.'], ['GWP, NWP, NEP', 'Gross written, net written (after GIC Re\'s own retrocession) and net earned premium.'],
  ['Loss ratio, combined ratio', 'Net claims ÷ NEP; plus commission and expenses ÷ NWP. Below 100% is an underwriting profit.'], ['Fair value change account (FVCA)', 'Unrealised gains on equity investments, held in the balance sheet and not in profit until sold.'],
  ['Adjusted book (ABV)', 'Net worth plus the FVCA: the book the street values GIC Re on, and so do we.'], ['Catastrophe reserve', 'A reserve built from profit for future catastrophe losses; the C&AG disputes the deferred tax booked on it.'],
  ['Solvency ratio', 'Available capital ÷ required capital; IRDAI minimum 1.5x.'], ['Offer for sale (OFS)', 'A sale of existing shares by an owner (here the Government) through the exchanges.'],
  ['Sector move', 'The median change in the peers\' P/B, now against their own median since April 2021; we apply it to GIC Re\'s own median.'], ['Regime break', 'A lasting change in how the market prices a stock, which makes old history a poor guide.'],
  ['Sep-28E book', 'Book per share at our 12-month target date, one year forward: half FY28E and half FY29E.'],
], source: 'GAM Research' } }] };

module.exports = { rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.underwriting, P4.investments, P4.moat, p.financials, p.capital, P4.quality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'pat@FY23': '₹6,313 cr (+215%): underwriting loss ₹2,341 cr (₹4,266 cr in FY22) and no repeat of FY22\'s ₹1,736 cr of other charges.', 'combinedRatio@FY25': '108.8%: foreign book repriced (international 138% in FY23 to 120% by FY26).',
    'combinedRatio@FY26': '106.0%: lower loss ratio (85.4%), domestic under 102%.', 'pat@FY26': '₹8,392 cr (+25%): smaller underwriting loss, exchange gains ₹909 cr.', 'gwp@FY23': 'Planned shrink: foreign motor, aviation and crop cut.',
    'gwp@FY25': '+10.7%: health and domestic growth.', 'pat@Q2FY26': '₹2,867 cr, the best quarter of FY26 with a 109.2% combined ratio: investment income (our reading).', 'combinedRatio@Q1FY27': '104.9%: domestic 107.5% (₹440 cr flood provision), foreign ~95%.', 'pat@Q1FY27': '₹1,922 cr (+9.7%).',
    'solvency@FY26': '4.21x; 4.32x in June 2026.',
  } };
