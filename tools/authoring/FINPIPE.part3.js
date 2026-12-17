// Finolex Industries report, part 3: pipes (volume, price, mix), the resin plant and the PVC-EDC spread, the Finolex Cables stake, moat.
const X = require('./FINPIPE.ctx');
const { C, D, SA, SQ, QL, n0, n1, n2, price, shares, mcap, stakeMkt, stakeVal, stakePs, stakeMktPs, CS, FCL, fclAt, divPs } = X;
const nT = v => Math.round(v).toLocaleString('en-US'), p2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const seg = SA.filter(r => r.resinEbit != null);
const fvPx = CS.fvMar26 * 1e7 / CS.shares;
const pxAt = d => { let v = null; for (const [dd, p] of X.S.charts.price.Price) { if (dd <= d) v = p; else break; } return v; };
const marPx = pxAt('2026-03-31'), marPs = fvPx * CS.shares / 1e7 * 0.8 / shares;

const pipes = {
  id: 'pipes', nav: 'Pipes & fittings', kicker: 'Pipes & fittings', title: 'Pipes: volume +4.5% a year since FY20, and falling for four quarters',
  blocks: [
    { p: `Pipes and fittings volume rose from 254,958 tonnes in FY20 to a peak of 347,982 in FY25, then fell 4.4% in FY26 and 26.5% in Q1FY27 (67,699 t). The Q1 fall had three parts, on management's account: April was the weakest month as PVC fell from ₹96 to ₹82/kg and dealers stopped buying; agri volume fell 27% and non-agri 24%; and Finolex chose not to chase volume with price. May and June grew, July was "the best month of these 4 months", and channel stock was "near normal" by August. Revenue per kg was ₹${n1(SQ.at(-1).real)} in Q1FY27 (₹${n1(SQ.at(-5).real)} a year earlier) and should stay higher in Q2 after the mid-July rise in PVC (₹12-13/kg, mostly passed on).` },
    { pair: [
      { type: 'column', title: 'Pipes & fittings sold by year (thousand tonnes)', unit: 'Thousand tonnes', x: SA.map(r => r.fy), series: [{ name: 'Volume', values: SA.map(r => Math.round(r.vol / 1000)), fmt: 'num' }], labels: 'all', source: 'Board\'s reports FY21-FY26' },
      { type: 'line', title: 'Revenue per kg: ₹113 (Q1FY26) to ₹131 (Q1FY27)', unit: '₹ per kg (revenue ÷ tonnes)', x: QL, series: [{ name: 'Revenue per kg', values: SQ.map(q => q.real), fmt: 'n1' }], labels: 'all', source: 'Screener.in; investor presentations; GAM Research' },
    ] },
    { callout: '**Our forecast:** volume flat in FY27 (Q2-Q4 need ~+10% on a weak base to get there), then +9% and +8%. Management\'s "high-single to low-double digit" FY27 growth would need ~+20% in Q2-Q4; BOBCAPS models +0.9%, PL ~+3% a year. Revenue per kg +5% in FY27, −1% in FY28 as the PVC floor lapses.' },
  ],
};

const resin = {
  id: 'resin', nav: 'Resin & the spread', kicker: 'The resin plant', title: 'The resin plant makes the swings: ₹92-723 cr of profit on the same tonnes',
  blocks: [
    { p: 'Finolex buys ethylene dichloride (EDC) and vinyl chloride monomer (VCM) on world markets and turns them into PVC at Ratnagiri. Its resin profit depends on the gap between the PVC price and the raw-material price (the PVC-EDC "delta", in US$ a tonne), which management reads out each quarter: US$522 in Q1FY26, US$521 in Q4FY26, US$501 in Q1FY27, ~US$490 in early August 2026. Until FY25 the company reported the resin plant as a segment. Its profit ranged from ₹92 cr (FY23) to ₹723 cr (FY22) on 196,000-240,000 tonnes, while the pipe segment earned ₹154-401 cr. Since FY26 there is no split, so the spread has to be read from the quarterly EBITDA per kg.' },
    { exhibit: { type: 'table', title: 'Two segments until FY25 (₹ crore; segment profit before interest, other income and tax)', head: ['Year', 'Resin volume (t)', 'Resin revenue incl. internal', 'Resin profit', 'Pipes revenue', 'Pipes profit', 'Pipes margin'], rows: seg.map(r => [r.fy, nT(r.resinVol), n0(r.resinExtRev + r.resinInterRev), n0(r.resinEbit), n0(r.pfRev), n0(r.pfEbit), n1(r.pfEbit / r.pfRev * 100) + '%']), source: 'AR FY21 note 34, AR FY23 note 34, AR FY25 note 35 (standalone segment information)' } },
    { pair: [
      { type: 'column', title: 'Resin vs pipes segment profit', unit: '₹ crore', x: seg.map(r => r.fy), series: [{ name: 'Resin', values: seg.map(r => Math.round(r.resinEbit)), fmt: 'num' }, { name: 'Pipes & fittings', values: seg.map(r => Math.round(r.pfEbit)), fmt: 'num' }], labels: 'none', source: 'Annual reports (segment notes)' },
      { type: 'column', title: 'EBITDA per kg by quarter: ₹1.6 (Q2FY25) to ₹32.6 (Q4FY26)', unit: '₹ per kg of pipe sold', x: QL, series: [{ name: 'EBITDA/kg', values: SQ.map(q => q.ebitdaPerKg), fmt: 'n1' }], labels: 'all', source: 'Screener.in; investor presentations; GAM Research' },
    ] },
    { callout: '**Why this matters for valuation:** a margin of 13-13.5% (our forecast) is ~₹17-18 of EBITDA per kg, in line with FY24-FY26 excluding Q4FY26\'s inventory gain. Each US$50/t on the PVC-EDC delta on ~200,000 t of internal resin is roughly ₹85 cr of EBITDA at ₹85/US$ (our arithmetic), about 2 points of margin and ~₹1 of EPS. That is the range of one ordinary year\'s move in the spread; FY21-23 showed it can move far more.' },
  ],
};

const divRows = Object.entries(CS.dividends).map(([fy, v]) => [fy, n2(v), n2(v * 1e7 / CS.shares)]);
const stake = {
  id: 'stake', nav: 'The Finolex Cables stake', kicker: 'Sum of the parts', title: `The Finolex Cables stake: ₹${n0(stakeMkt)} cr at market, ₹${n1(stakeMktPs)} a share`,
  blocks: [
    { p: `Finolex Industries owns 2,21,87,075 shares (14.51%) of Finolex Cables, which in turn owns 32.39% of Finolex Industries. The stake is carried at fair value through other comprehensive income: ₹${n0(CS.fvMar26)} cr at Mar-2026 (₹${n0(fvPx)} a Finolex Cables share). Finolex Cables then rose to ₹${p2(FCL.close30Sep)} on 30-Sep-2026, so the stake was worth ₹${n0(stakeMkt)} cr, ${n0(stakeMkt / mcap * 100)}% of Finolex Industries' market value (₹${n0(mcap)} cr). The only cash it pays is the dividend: ₹17.75 cr in FY25 and FY26, ₹${n2(FCL.dps[0] * CS.shares / 1e7)} cr on the ₹9 declared for FY26 (₹${n2(divPs(2027))} a Finolex Industries share).` },
    { exhibit: { type: 'table', title: 'Dividends received from Finolex Cables', head: ['Year', '₹ crore', '₹ per FIL share'], rows: divRows, source: 'Annual reports FY21-FY26 (other income: dividend from FVOCI investments); 62.07 crore FIL shares' } },
    { p: `How we value it: at the 30-Sep-2026 market value less 20% (₹${n0(stakeVal)} cr, ₹${n2(stakePs)} a share), the house rule for a listed stake inside an operating company (PLAYBOOK §7c) and the same treatment our Finolex Cables report gives its 32.39% holding in Finolex Industries. The stake cannot be sold without changing the balance of the Chhabria family dispute (see Governance), so it is worth less than market to a minority shareholder; PL's 50% discount (to its consensus-target value of the stake) is a sensitivity row in the valuation. The stake's dividend comes out of EPS for the core multiple, so it is not counted twice.` },
    { exhibit: { type: 'table', title: 'The stake on three bases', head: ['Basis', '₹ crore', '₹ per FIL share', 'Comment'], wide: [3], rows: [
      ['Market value, 30-Sep-2026', n0(stakeMkt), n2(stakeMktPs), `2,21,87,075 × ₹${p2(FCL.close30Sep)}`],
      { hl: true, cells: ['**Market less 20% (our base)**', `**${n0(stakeVal)}**`, `**${n2(stakePs)}**`, 'PLAYBOOK §7c; matches our Finolex Cables report'] },
      ['Market less 50%', n0(stakeMkt / 2), n2(stakeMktPs / 2), 'Close to PL\'s basis (50% off its consensus-target value)'],
      ['Book (fair value, Mar-2026)', n0(CS.fvMar26), n2(CS.fvMar26 / shares), 'What the engine\'s treasury, EV/EBITDA and DCF carry'],
    ], source: 'NSE closes; AR FY26 note 4; GAM Research' } },
    { callout: `**The stake moved, the shares did not.** Finolex Cables rose from ₹${n0(fvPx)} (31-Mar, the value in the accounts) to ₹${n0(FCL.close30Sep)} (30-Sep); Finolex Industries fell to ₹${n0(price)}. At our discount the stake is now ${n0(stakePs / price * 100)}% of the share price, against ${n0(marPs / marPx * 100)}% at end-March (₹${n2(marPs)} of ₹${n0(marPx)}). That is part of why the core forward P/E (price less the stake, over EPS less its dividend) is at the bottom of its range.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: a brand and a resin plant, not pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat assessment', head: ['Source', 'Assessment', 'Evidence'], wide: [2], rows: [
      ['Brand and dealers', 'Real, farm-led', D.moat.brand],
      ['Backward integration', 'Cost edge, adds risk', D.moat.integration],
      ['Product range', 'Behind peers', 'CPVC ~7% and fittings 11% of volume; aim 50:50 agri/non-agri "over 4-5 years"'],
      ['Share', 'Losing', D.moat.weakness],
    ], source: 'Company filings and calls; broker notes; GAM Research' } },
    { callout: `**Verdict:** ${D.moat.verdict}` },
  ],
};

module.exports = { pipes, resin, stake, moat };
