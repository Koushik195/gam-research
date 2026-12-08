// EID Parry report, part B-4: consumer products & nutraceuticals, the refinery, the Coromandel stake, moat.
const X = require('./EIDPARRY.ctx');
const { CO, F, n0, n1, ps, sh, price, pStake, pCpd, pNutra, DISC, per10, SENS, MU, divs } = X;
const cv = { base: MU.cpdValue(0), bull: MU.cpdValue(3), bear: MU.cpdValue(-3) };
const cilTp = SENS[1];

const consumer = {
  id: 'consumer', nav: 'Consumer products & nutra', kicker: 'Segments', title: 'Consumer products: shrinking to profitability; nutraceuticals: small and finally earning',
  blocks: [
    { p: 'The Parry\'s brand sells sweeteners (white, brown and raw sugar, jaggery, sugar-free) and, since FY24, rice, dals and millets in south India through 2 lakh+ outlets. Revenue reached ₹884 cr in FY25 on commodity-like sugar and staples, but the segment lost ₹58 cr; in FY26 it lost ₹109 cr on ₹607 cr. Management has since cut low-margin lines: Q1FY27 revenue halved to ₹94 cr (₹188 cr), consumer-pack saliency rose from 77% to 93%, value-added products from 16% to 32%, and the loss narrowed to ₹12 cr (₹17 cr). It targets quarterly breakeven in 4-5 quarters.' },
    { pair: [
      { type: 'column', title: 'Consumer products: smaller, losing less', unit: '₹ crore', x: ['Q1FY26', 'Q1FY27'], series: [{ name: 'Revenue', values: [188, 94], fmt: 'num' }, { name: 'Segment result', values: [-17, -12], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation' },
      { type: 'column', title: 'Nutraceuticals (consolidated): back to a profit', unit: '₹ crore', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Revenue', values: [277, 259, 254, 219, 198, 200], fmt: 'num' }, { name: 'Segment result', values: [16, -8, -76, 24, 3, 19], fmt: 'num' }], labels: 'none', source: 'FY25 investor presentation (FY21-24 read from a chart), AR FY26 note 41' },
    ] },
    { p: `Our forecasts: consumer products revenue ₹${F.seg.cpd.revenue.map(n0).join(' / ')} cr and EBITDA ₹${F.seg.cpd.adjEbitda.map(n0).join(' / ')} cr in FY27-29E, i.e. breakeven during FY28E, a quarter or two later than guided. We value it at its segment net assets (~₹96 cr) less the present value of the losses still to come: ₹${cv.base.value} cr (bull ₹${cv.bull.value} cr, bear ₹${cv.bear.value} cr). **Nutraceuticals** (Parry Nutraceuticals' spirulina and microalgae in India, Valensa in Florida) had ₹200 cr of revenue and a ₹19 cr result in FY26 after years of losses (₹76 cr loss in FY23 incl. the Alimtec write-off); Q1FY27 consolidated revenue was ₹61 cr (₹27 cr). Management guides to 12-15% EBITDA margins at steady state. We carry it at book (₹${n0(pNutra.value)} cr, segment net assets), ~7x FY26 EBITDA: small enough that a multiple would add false precision.` },
    { callout: `**Verdict:** together ₹${n0(ps(pCpd.value + pNutra.value))} a share, ~2% of our look-through value. The value of the consumer turnaround is that it stops the losses (₹109 cr in FY26 is ~₹${n0(109 * 11.5 * (1 - DISC.base / 100) / sh)} a share at the sugar multiple), not what the brand is worth.` },
  ],
};

const refinery = {
  id: 'refinery', nav: 'The refinery', kicker: 'Segment', title: 'The Kakinada refinery: closed, settled, written off',
  blocks: [
    { p: `PSRIPL refined imported raw sugar (Brazil, India) for export from a 2,000-tonnes-a-day plant in the Kakinada SEZ, built in 2006. It earned the refining spread ($32-66/t in FY15-25, peaking in FY24) on ~8-9 lakh t a year: FY25 revenue ₹4,285 cr (8.30 lakh t), FY26 ₹3,814 cr on record sales of 8.44 lakh t, but a ₹266 cr loss. The AR FY26 lists the reasons: refining margins compressed as white-sugar premiums fell and Thai and Brazilian surplus exports competed, power exports (the plant was designed around natural gas and surplus power) fell far short of plan, and shutdowns, demurrage, inventory write-offs, hedge losses and high finance costs piled up ~₹1,406 cr of accumulated losses by March 2025. The board closed it on 31-Mar-2026 and its FY26 accounts are on a realisable (non-going-concern) basis.` },
    { exhibit: { type: 'table', title: 'What the refinery cost EID (₹ crore)', head: ['Item', 'When', '₹ crore'], rows: [
      ['Impairment of EID\'s investment', 'Q4FY25', '427'], ['Further impairment (investment fully written off; cost ₹934 cr incl. ₹350 cr put in during FY26)', 'FY26', '401'],
      ['Provision for guarantees / comfort letters to PSRIPL\'s banks', 'FY26', '591'], ['Equity (₹610 cr) and loan (₹55 cr) to settle PSRIPL\'s bank dues; provision reversed', 'Q1FY27', '665 paid'],
      ['Still committed for closure costs and creditors ("as needed")', 'FY27', '65'],
    ], source: 'AR FY26 (notes 4, 33, 40), Q1FY27 call' } },
    { p: 'What is left: the SEZ land and plant, which EID expects to sell once the SEZ debonding is completed (expected by 30-Sep-2026, Q1FY27 call). No value has been disclosed, so we carry it at nil and treat any proceeds as upside. The refinery\'s debt is already inside our net debt (consolidated, March 2026).' },
    { callout: '**Verdict:** the refinery stops costing money from FY27. In our numbers it removes ~₹40 cr of finance cost and the losses; it adds no value.' },
  ],
};

const stake = {
  id: 'stake', nav: 'The Coromandel stake', kicker: 'The stake', title: `The Coromandel stake is ${Math.round(ps(pStake.value) / price * 100)}% of EID's share price on its own; we rate Coromandel SELL`,
  blocks: [
    { p: `EID owns 16,39,55,580 Coromandel shares (55.58%) after selling 15 lakh on 10-Mar-2026 at ₹1,991. At the ${X.ASOF_TXT} close of ₹1,758.20 they are worth ₹${n0(pStake.value)} cr, ₹${n0(ps(pStake.value))} per EID share, against EID's price of ₹${n0(price)}. Our published Coromandel report (30-Sep-2026) rates it **SELL with a ₹1,310 target**: we value Coromandel at 15x Sep-28E EPS of ₹87.5, well below the 45.5% premium to its five-year median P/E at which it traded on 30-Sep-2026, because a subsidy squeeze (Middle East-driven raw-material costs ahead of subsidy rates, a weak monsoon) is not yet in the price. We do not change that view here.` },
    { exhibit: { type: 'table', title: 'EID\'s Coromandel stake under different Coromandel prices', head: ['Coromandel price', 'Stake value (₹ cr)', '₹ / EID share', 'EID target at our 50.9% discount', 'Rating'], rows: [
      ['₹1,758.20 (30-Sep-2026 close, our base)', n0(pStake.value), n0(ps(pStake.value)), `₹${n0(X.tp)}`, X.rating],
      ['₹1,310 (our Coromandel target)', n0(X.stakeAt(1310)), n0(ps(X.stakeAt(1310))), `₹${n0(cilTp.tp)}`, cilTp.rating],
      ['₹2,020 (our Coromandel bull)', n0(X.stakeAt(2020)), n0(ps(X.stakeAt(2020))), `₹${n0(X.tpOf(X.ltvBase - pStake.value + X.stakeAt(2020), DISC.base))}`, X.ratingFor((X.tpOf(X.ltvBase - pStake.value + X.stakeAt(2020), DISC.base) / price - 1) * 100)],
      ['₹790 (our Coromandel bear)', n0(X.stakeAt(790)), n0(ps(X.stakeAt(790))), `₹${n0(X.tpOf(X.ltvBase - pStake.value + X.stakeAt(790), DISC.base))}`, X.ratingFor((X.tpOf(X.ltvBase - pStake.value + X.stakeAt(790), DISC.base) / price - 1) * 100)],
    ], source: 'GAM Coromandel initiation (30-Sep-2026), GAM Research' } },
    { p: `Why we still hold the stake at market in the base case: our holding-company method values listed stakes at what the market pays for them today and applies the discount EID has historically traded at; putting our own Coromandel target into the EID base case would turn the EID rating into a second Coromandel call, so we show it as a sensitivity. But the two calls are linked: **every 10% move in Coromandel is ~₹${n0(per10)} on our EID target**, and at our own Coromandel target EID is worth ₹${n0(cilTp.tp)} (${X.pc(cilTp.up)}, ${cilTp.rating}). The stake also pays EID cash: our Coromandel model implies dividends to EID of ₹${divs.map(d => n0(d.cr)).join(' / ')} cr in FY27-29E.` },
    { callout: '**So what:** owning EID is a geared, discounted way of owning Coromandel. If you agree with our SELL on Coromandel, EID is not a BUY: the discount narrowing back to its median would be offset by the stake falling.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive advantage: none in sugar; the moat is Coromandel\'s',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard (EID\'s own businesses)', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: [
      ['Scale', 'Weak', '40,800 TCD across 6 mills vs Balrampur ~80,000 TCD in one cane-rich state'],
      ['Cost / cane access', 'Weak (TN/AP), fair (Karnataka)', 'TN/AP recovery 8.5-9.0% vs 12.1% in Karnataka; two mills and a distillery impaired in FY26'],
      ['Integration', 'Fair', '582 KLPD distilleries and 140 MW cogen use every by-product; grain distillery diversifies feedstock'],
      ['Brand', 'Fair, loss-making', 'Parry\'s is a known south Indian brand, but consumer products lost ₹109 cr in FY26'],
      ['Balance sheet', 'Strong (via the stake)', 'AA- rating rests on the ₹28,800 cr Coromandel stake'],
    ], source: 'GAM Research' } },
    { callout: '**Verdict: no moat in EID\'s own businesses.** Sugar is a regulated commodity; EID\'s best mills are average and its Tamil Nadu mills below average. The only durable advantage in the group is Coromandel\'s phosphatic fertiliser franchise, which EID shareholders own at a discount.' },
  ],
};
module.exports = { consumer, refinery, stake, moat };
