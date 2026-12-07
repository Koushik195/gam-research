// CCL Products report, part 4: Q1FY27 and guidance, earnings quality, ownership.
const X = require('./CCL.ctx2');
const { n0, n1, C, D, F, M, SQ, Q1, AS, SEGF, PL6, PL5, fx26, ttmOi, ndJun } = X;
const MQ = M.quarterly, mq = (key, lab) => MQ[key][MQ.labels.indexOf(lab)];
const yoy = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;
const OH = D.ownership, G = C.guidance, GV = C.governance;

const guidance = {
  id: 'q1fy27', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: volume ~+20%, revenue +14% (cheaper coffee), EBITDA +22% and profit +61% on lower interest and tax; guidance left at 15% volume and EBITDA growth',
  blocks: [
    { p: `Q1FY27 (results and call on 28-Jul-2026) was a clean volume quarter. Volume grew ~20%, but revenue only ${yoy(mq('sales', 'Q1FY27'), mq('sales', 'Q1FY26'))} to ₹${n0(mq('sales', 'Q1FY27'))} cr because net realisation fell ~6% with green coffee (IDBI Capital). The gross margin rose to ${Q1.gmPct}% from ${Q1.gmPctQ1fy26}% for the same reason, and EBITDA before other income rose ${yoy(mq('ebitda', 'Q1FY27'), mq('ebitda', 'Q1FY26'))} to ₹${n0(mq('ebitda', 'Q1FY27'))} cr (company EBITDA ₹${Q1.companyEbitda} cr, +22%), ~₹140 a kilo. Below EBITDA everything helped: finance cost fell to ₹${n0(mq('interest', 'Q1FY27'))} cr from ₹${n0(mq('interest', 'Q1FY26'))} cr as net debt fell from ~₹1,670 cr in Jun-25 (LKP, Aug-2025) to ₹963 cr, and tax fell to ~9.5% of profit. Net profit rose 61% to ₹${n0(mq('pat', 'Q1FY27'))} cr (EPS ₹${Q1.eps}). The weak spot was the standalone (India) company, whose margins fell on freight and packing costs from the West Asia war; management said the quarter was in line with Q4FY26 and that India's capacity has not grown in a decade, so growth comes from Vietnam. Net debt fell further to ₹${n0(ndJun.net)} cr. Management did not raise its 15% volume guidance despite the 20% quarter, citing volatile coffee prices and clients in "wait and watch" mode.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Q4FY26', 'Comment'], wide: [5], rows: [
      ['Revenue', n0(mq('sales', 'Q1FY27')), n0(mq('sales', 'Q1FY26')), yoy(mq('sales', 'Q1FY27'), mq('sales', 'Q1FY26')), n0(mq('sales', 'Q4FY26')), 'Volume ~+20%, realisation ~−6%'],
      ['  of which B2C (Continental)', '~125', '~99', '+26%', '~110', 'Domestic total ₹180 cr'],
      ['EBITDA (before other income)', n0(mq('ebitda', 'Q1FY27')), n0(mq('ebitda', 'Q1FY26')), yoy(mq('ebitda', 'Q1FY27'), mq('ebitda', 'Q1FY26')), n0(mq('ebitda', 'Q4FY26')), `~₹140/kg; company EBITDA ₹${Q1.companyEbitda} cr`],
      ['EBITDA margin', `${mq('opm', 'Q1FY27')}%`, `${mq('opm', 'Q1FY26')}%`, '', `${mq('opm', 'Q4FY26')}%`, 'Higher because revenue per kilo fell'],
      ['Depreciation', n0(mq('dep', 'Q1FY27')), n0(mq('dep', 'Q1FY26')), yoy(mq('dep', 'Q1FY27'), mq('dep', 'Q1FY26')), n0(mq('dep', 'Q4FY26')), 'Vietnam expansion now in the base'],
      ['Finance cost', n0(mq('interest', 'Q1FY27')), n0(mq('interest', 'Q1FY26')), yoy(mq('interest', 'Q1FY27'), mq('interest', 'Q1FY26')), n0(mq('interest', 'Q4FY26')), 'Debt down; gross ₹1,268 cr at Jun-26'],
      { hl: true, cells: ['**Net profit**', `**${n0(mq('pat', 'Q1FY27'))}**`, `**${n0(mq('pat', 'Q1FY26'))}**`, `**${yoy(mq('pat', 'Q1FY27'), mq('pat', 'Q1FY26'))}**`, n0(mq('pat', 'Q4FY26')), 'Tax ~9.5% vs ~23% a year ago'] },
    ], source: 'Q1FY27 call (28-Jul-2026); IDBI Capital Q1FY27 review (28-Jul-2026); Screener.in quarterly results' } },
    { exhibit: { type: 'table', title: 'Guidance vs our FY27E', head: ['Item', 'Company / ICRA (May-Jul 2026)', 'GAM FY27E'], wide: [1, 2], rows: [
      ['Volume', G.volume, `+${AS.volumeBuild.volumeGrowth[0]}% (B2B)`],
      ['EBITDA', G.ebitda, '+{{F.ebitdaGrowth.0|pct}} to ₹{{F.ebitda.0|num}} cr'],
      ['B2C', G.b2c, `+${AS.segments[1].growth[0]}% to ₹${n0(SEGF.b2c.revenue[0])} cr at ${AS.segments[1].marginPct[0]}%`],
      ['Capex', G.capex, `₹${AS.capex[0]} cr`],
      ['Debt', G.debt, 'Net debt incl. leases ₹{{F.treasury.0|num}} cr (shown negative)'],
      ['ICRA', G.icra, 'We sit at management\'s volume, above ICRA\'s'],
    ], source: 'Q4FY26 call (8-May-2026); Q1FY27 call (28-Jul-2026); ICRA (30-Jul-2026); GAM' } },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: AMBER. Clean audit, no minorities and no one-offs; but an ₹78 cr FX gain sits inside EBITDA, FY25 interest was capitalised, the tax rate rests on Vietnam, and cash flow swings with coffee',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting flags', head: ['Item', 'What we found', 'Flag'], wide: [1], rows: [
      ['Foreign-exchange gains inside EBITDA', `₹${n1(fx26)} cr in FY26 and ₹${n1(PL5.fxGain)} cr in FY25, booked as a negative in other expenses (AR note 2.24): ~${Math.round(fx26 / PL6.ebitda * 100)}% of FY26 EBITDA. ICRA's OPBDITA (₹${PL6.icraOpbdita} cr, 14.7%) excludes it`, 'Amber-red: we keep it in the base like the street; bear case removes most of it'],
      ['Revenue and margin % inflated or deflated by coffee', 'FY26 +43.5% revenue was ~half coffee price; EBITDA margin % meaningless across cycles', 'Amber: presentation'],
      ['Interest capitalised', '~₹25-30 cr capitalised in FY25 while Vietnam was built (CFO): FY25 profit flattered, FY26 interest looked flat despite lower debt', 'Amber'],
      ['Tax rate', 'Group 7-16% since FY23: Ngon is exempt from Vietnamese corporate tax for the project\'s 50-year life from 2015 (2018 tax guidance); India taxes repatriated dividends', 'Amber: depends on Vietnam\'s incentive holding'],
      ['Working capital and cash conversion', 'Operating cash flow was 19% (FY24), 57% (FY25) and 123% (FY26) of EBITDA (Screener); FY26 released working capital the CFO says will not repeat', 'Amber'],
      ['Other income', `₹${PL6.otherIncome} cr in FY26 (interest ₹3.3 cr, miscellaneous ₹5.1 cr); ₹${ttmOi} cr in the twelve months to Jun-26`, 'Green: small; built, not plugged'],
      ['Exceptional items and minorities', 'Exceptional ₹1 cr in FY26, nil before; all subsidiaries 100% owned', 'Green'],
      ['Standalone vs consolidated', 'Standalone profit ₹287 cr includes a ₹163 cr dividend from Ngon, eliminated on consolidation', 'Green: read the consolidated numbers'],
      ['Contingent liabilities', `Income-tax claims ₹38.8 cr (₹28.8 cr paid under protest); bank guarantees ₹48.2 cr`, 'Green'],
      ['Auditor', `${GV.auditor.split(';')[0]}: a small firm for a ₹4,500 cr multinational group; unmodified opinion`, 'Amber'],
    ], source: 'AR FY26 notes 2.19-2.28, board report; ICRA (30-Jul-2026); Q4FY26 call; baophapluat.vn (9-Sep-2026); Screener.in' } },
    { callout: `**What we do about it:** we forecast EBITDA per kilo flat in FY27E on the FY26 base (which includes the FX gain), as management and the street do, and show the cost of being wrong: without most of the FX gain (−1.5pp of B2B margin) FY28E EPS is ~₹5 lower and the bear case uses exactly that. Tax is held at 14%. Other income carries only interest on cash and recurring miscellaneous income (₹{{F.otherIncome.0|num}} cr a year).` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Challa family owns ${OH.promoters}% with nothing pledged: Challa Shantha Prasad 24.04% (non-executive director), Challa Srishant 10.57% (Managing Director) and Challa Rajendra Prasad 10.02% (Executive Chairman), with smaller stakes for Challa Ajitha and B. Mohan Krishna (Executive Director). Mutual funds own ${OH.mutualFunds}% (Axis Small Cap 5.39%, HSBC Aggressive Hybrid 3.55%, SBI MNC 2.38%), foreign portfolio investors ${OH.fiis}% and ${n0(OH.shareholders)} shareholders the rest. Free float is ~54%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Who owns CCL (Jun-2026)', head: ['Holder', 'Stake', 'Comment'], wide: [2], rows: [
    ...OH.named.map(([nm, pct], i) => (i === 0 ? { hl: true, cells: [`**${nm}**`, `**${pct}%**`, 'Largest single holder; non-executive director'] } : [nm, `${pct}%`, i < 5 ? 'Promoter group' : /Index/.test(nm) ? 'Passive index fund' : 'Mutual fund'])),
    ['Total promoter group', `${OH.promoters}%`, 'Unpledged'],
    ['Foreign portfolio investors', `${OH.fiis}%`, '7.8% (Dec-2023) → 12.1%'],
    ['Domestic institutions', `${OH.diis}%`, `Mutual funds ${OH.mutualFunds}%`],
  ], source: 'BSE shareholding pattern (Jun-2026) via Trendlyne; Screener.in; AR FY26' } },
  { callout: '**Overhangs:** none obvious. The family has held ~46% for years without pledging. Small-cap funds own a large slice, so the stock moves with small-cap flows.' },
] });

module.exports = { guidance, quality, ownership };
