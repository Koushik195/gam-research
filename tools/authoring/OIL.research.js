// Oil India report, part B: cover, risks & honest summary, glossary, statement notes, and the merge of OIL.part2-6.js
// (built on OIL.ctx.js). Written as of 30-Sep-2026 (Q1FY27 basis). Forecast and valuation figures are live tokens.
const X = require('./OIL.ctx');
const P2 = require('./OIL.part2'), P3 = require('./OIL.part3'), P4 = require('./OIL.part4'), P5 = require('./OIL.part5'), P6 = require('./OIL.part6');
const { n0, n1, price, sh, ps, mcap, rating, buyBelow, sellAbove, ruleText, listedMv, CM, DISC, NRLV, NRLPB, MOZPS, FM, sectorDr, coreSep, coreSepEps, medTp, CP, C, AS, SOTP, UNL } = X;
const B = AS.build, Q1 = C.q1fy27;
const perHalfTurn = 0.5 * coreSep('base') / sh;
const hold = ps(NRLV.base + listedMv * (1 - DISC.base / 100) + SOTP.base.moz + UNL);
const usd1 = X.build[1].crude * (1 - B.cessPct[1] / 100 - B.royaltyPct[1] / 100 * 1.18) / B.realUsd[1] * (1 - X.T) / sh;

const cover = {
  headline: `Oil volumes are finally growing, but the price that made FY27 is already fading: ${rating}`,
  lead: `Oil India produces 12% of India's crude from Assam and Arunachal, and owns 69.63% of Numaligarh Refinery (NRL, tripling to 9 MMTPA), 5.16% of Indian Oil and 4% of Mozambique LNG. The Strait of Hormuz crisis and an 11% jump in oil output gave it a record Q1FY27 (standalone profit ₹${n0(Q1.patCr)} cr, 3.5x a year earlier). But on the EIA's path Brent falls to ~US$70 by FY28E and our core profit (before dividends from the holdings) drops ~${Math.round((1 - CP.base[1].core / CP.base[0].core) * 100)}%. We value Oil India the way the street does, as a **sum of the parts**, with **derived** multiples: ${CM.base}x Sep-28E core profit (its own forward P/E median since 2021, ${n1(FM.median)}x, times the ${n1(sectorDr)}% sector move), NRL at ${NRLPB.base}x book (the listed refiners' P/B), Indian Oil at the 30-Sep-2026 price, both less a ${DISC.base}% holding discount, and Mozambique at ₹${MOZPS.base} a share. **Target {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. The street (median ₹${n0(medTp)}) is higher because it assumes US$75-85 Brent.`,
  arguments: [
    { h: 'FY27 is a price windfall', p: `Q1FY27 crude realisation was US$${Q1.crudeRealUsd} vs US$${Q1.crudeRealPyUsd} a year earlier. We assume a US$${B.realUsd[0]} realisation for FY27E and US$${B.realUsd[1]} for FY28E (Brent on the EIA path): EPS ₹{{F.eps.0|n1}} then ₹{{F.eps.1|n1}}. Every US$1/bbl is ~₹${n1(usd1)} of FY28E EPS; the street's extra US$5-10 is most of the gap to its targets.` },
    { h: 'The volume story is real, and slow', p: 'Oil output rose 11% in Q1FY27 to a ~4 MMT run-rate (Mission 4+ reached) and management sees ~4.2 MMT by FY29. Gas is the bigger prize (towards 5 BCM from ~3.2) but depends on pipelines to the national grid due between late 2026 and Dec-2027; until then wells stay shut for lack of buyers.' },
    { h: `The holdings are now ~${Math.round(hold / price * 100)}% of the price`, p: `After our ${DISC.base}% discount, NRL, Indian Oil, Mozambique and the unlisted holdings are worth ~₹${n0(hold)} a share. NRL is the swing factor: a peak GRM (US$${Q1.nrl.grmUsd} in Q1FY27) today, then a tripled refinery that carries ~₹19,000 cr of debt before it earns. We value it on the listed refiners' P/B (₹${n0(ps(NRLV.base))} a share); street values range from ₹61 to ₹169.` },
    { h: 'What could prove us wrong', p: 'Brent staying at US$80+ (the street\'s deck), a fast gas ramp-up once the feeder line is built, NRL earning double-digit margins on 9 MMTPA, or Mozambique LNG on time. Against that: a windfall tax, more dry wells offshore, and pipeline or refinery delays. Dividend yield at our 35% payout: ~4% on FY27E.' },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter with crude falling from the Q1 peak, the Andaman (Vijayapuram-1) test outcome and NRL\'s GRM after the OMC discounts returned.',
    'NRL: SRU and DHDT start-up (Oct-Nov 2026), the Paradip-Numaligarh crude pipeline (commissioning targeted by Dec-2026) and the rest of the 9 MMTPA units by Mar-2027.',
    'Gas evacuation: the 200-metre DNPL-IGGL link (~2-3 months from Aug-2026) and progress on the Duliajan feeder line (~Dec-2027).',
    'Any windfall-tax or OMC loss-sharing decision while crude stays high; the APM gas ceiling for FY28.',
    'Offshore: the fourth Andaman well (by Dec-2026) and the first deepwater rig (Jun-Jul 2027).',
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: real volume growth and valuable holdings, at a price that already reflects them',
  blocks: [
    { callout: `**What you are buying:** an Assam oil and gas producer earning ~₹${n1(coreSepEps('base'))} a share of core profit at ~US$70 Brent (Sep-28E), growing oil ~5% a year and gas faster if the pipelines arrive, plus NRL, Indian Oil shares and Mozambique worth ~₹${n0(hold)} a share after our discount. A peak FY27E (EPS ₹{{F.eps.0|n1}}) lifts the dividend.` },
    { callout: `**What you are paying:** ₹${n1(price)}, about ${n1(X.implSepNow)}x our Sep-28E core profit after the holdings, near the ${CM.base}x we derive. Our target {{dcf.tp|inr}} ({{dcf.upside|chg}}). The street's ₹${n0(medTp)} median needs US$75-85 Brent and richer NRL values.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Brent holds US$80+ into FY28', 'Medium', `Hormuz flows; EIA and futures; each US$1/bbl ≈ ₹${n1(usd1)} of FY28E EPS`],
      ['Gas reaches 5 BCM on time', 'Medium', 'DNPL-IGGL link; Duliajan feeder line; NRL\'s gas offtake; shut-in wells reopened'],
      ['NRL\'s expansion earns', 'Medium', 'Commissioning by Mar-2027; ~75% use by Q4FY28; GRM above US$12 after the spike'],
      ['Offshore discovery', 'Low', 'Andaman appraisal (Vijayapuram-2 and 3); first deepwater wells from mid-2027'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Windfall tax re-imposed', 'Low-medium while Brent stays high', 'FY23-25 cost Oil India ₹4,074 cr; bear case'],
      ['Brent below US$60 (EIA sees a 2H2027 surplus)', 'Medium', 'Bear target {{scen.bear.tp|inr}}'],
      ['NRL delays or weak margins on imported crude', 'Medium', '₹19,000+ cr of NRL debt; CDU/VDU already slipped from Jul to Oct-2026'],
      ['Dry wells and write-offs (Andaman ~₹1,000 cr per well)', 'Medium', `FY26 write-offs ₹2,400 cr; we assume ₹${AS.build.explorationWo.map(n0).join(' / ')} cr`],
      ['Rupee and the US$1.4 bn Mozambique loan; Russian sanctions', 'Medium', 'FY26 exchange loss ₹1,088 cr; Russian dividends at risk'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**BUY below ~₹${n0(buyBelow)}; SELL above ~₹${n0(sellAbove)}** on our target.`,
      '**For income investors:** the FY27E dividend (~4% yield at a 35% payout) is lower than ONGC\'s; Oil India is a volume-and-holdings story more than a yield story.',
      `**Biggest swing factors:** Brent in FY28-29, the core multiple (each half-turn ~₹${n1(perHalfTurn)} a share) and NRL's value.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Core multiple', v: `${CM.base}x`, d: `own forward median ${n1(FM.median)}x` },
      { k: 'Holdings per share (after discount)', v: `₹${n0(hold)}`, d: `price ₹${n1(price)}` },
      { k: 'Q1FY27 crude realisation', v: `US$${Q1.crudeRealUsd}`, d: `FY28E US$${B.realUsd[1]}` },
      { k: 'Q1FY27 crude output', v: `${Q1.crudeProdMmt} MMT`, d: '+11% YoY' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Standalone / consolidated', 'Oil India\'s own business only / Oil India plus NRL and the other subsidiaries added line by line.'],
      ['Core profit', 'Standalone profit before exceptional items and before dividends from the holdings, taxed at 25.17%.'],
      ['Look-through core P/E', '(Oil India market value − the holdings as we value them) ÷ next full year\'s core profit.'],
      ['Sum of the parts (SOTP)', 'Valuing each business and holding separately and adding them up.'],
      ['Holding discount', 'How far below market (or our) value we count a holding inside Oil India\'s value.'],
      ['NRL; GRM', 'Numaligarh Refinery Ltd; gross refining margin, the value of products less the cost of crude, per barrel.'],
      ['P/B', 'Price-to-book: market value ÷ shareholders\' equity.'],
      ['Nomination fields', 'Fields given to Oil India by the government before competitive bidding; their gas is priced under APM.'],
      ['APM gas; new-well gas', 'Administered price: 10% of the Indian crude basket with a floor and a ceiling; gas from new wells gets 1.2x the formula, uncapped.'],
      ['SAED (windfall tax)', 'Special additional excise duty on domestic crude, Jul-2022 to Dec-2024.'],
      ['Royalty / OIDB cess / GST on royalty', 'Government levies on production value; GST charged on royalty payments since Jul-2017.'],
      ['Exploration write-off', 'Exploration well costs written off when no commercial oil or gas is found.'],
      ['2P reserves; MMTOE; RRR', 'Proved plus probable reserves; million tonnes of oil equivalent; reserve replacement ratio (reserves added ÷ produced).'],
      ['mmscmd; BCM; mmBtu', 'Million standard cubic metres a day; billion cubic metres; million British thermal units.'],
      ['IGGL; DNPL; DFL', 'Indradhanush Gas Grid (North-East grid); Duliajan-Numaligarh pipeline; Duliajan feeder line to the grid.'],
      ['BREML', 'Beas Rovuma Energy Mozambique: holds 10% of Mozambique Area 1; Oil India owns 40% of it (4% of the project).'],
    ], source: 'GAM Research' } },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [P2.narrative, P2.business, P2.history, P3.industry, P3.tailwind, P3.crude, P3.gas, P3.stakes, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, P6.valuation, risks, p.statements, glossary],
  statementNotes: {
    'sales@FY21': 'Covid and the oil crash: realisation US$43.98; EPS ₹10.71 (bonus-adjusted).',
    'sales@FY23': 'Net of ₹1,888 cr of windfall tax (SAED); realisation US$95.47; new gas formula from Apr-2023 lifts gas revenue.',
    'sales@FY24': 'Net of ₹1,405 cr of windfall tax and ₹717 cr of GST on royalty.',
    'pat@FY24': 'After a ₹2,363 cr exceptional charge (back-period GST on royalty).',
    'sales@FY26': 'Net of ₹865 cr of GST on royalty; realisation US$69.04.',
    'pat@FY26': 'Exploration write-offs ₹2,400 cr (₹971 cr in FY25) and an exchange loss of ₹915 cr.',
    'pat@FY27E': 'Q1FY27 profit ₹2,870 cr at US$98.73; rest of the year on the EIA path.',
    'pat@FY28E': 'Realisation US$68.1: profit falls back despite ~3% more oil and ~22% more gas.',
  },
};
