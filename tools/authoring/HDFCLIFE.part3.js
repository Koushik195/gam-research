// HDFC Life report, part B-3: life insurance and its valuation, tailwind test, growth and margins, the HDFC Bank channel.
const X = require('./HDFCLIFE.ctx');
const { C, D, n0, n1, n2, lifeSet, LIFE, PEERS, sectorMove, chg, G, evJun26, evJun27, liciMove, lici } = X;
const K = C.annualKpis, SN = C.snapshot, Q1 = C.q1fy27, ES = C.evSensitivity;
const NM = { HDFCLIFE: 'HDFC Life', SBILIFE: 'SBI Life', ICICIPRULI: 'ICICI Pru Life' };
const PX = D.peers.prices, pc = k => PX.asOf[PX.columns.indexOf(k)];

const industry = {
  id: 'industry', nav: 'Life insurance and P/EV', kicker: 'Industry', title: 'Life insurers are valued on embedded value, and the listed ones now trade 27-45% below their own history',
  blocks: [
    { p: '**How a life insurer is valued.** Embedded value (EV) is the insurer\'s net worth plus the present value of future profit on policies already sold, less the cost of the capital tied up to back them. Each year EV grows by the value of new business written (VNB), the unwinding of the discount on existing business, and gains or losses when experience differs from assumptions; dividends take it down. The market prices insurers as a multiple of EV (P/EV): above 1x when it expects new business to keep adding value. The "appraisal value" some brokers use is EV plus a multiple of next year\'s VNB, which works out to the same thing.' },
    { p: `**What happened.** Since 2023 three rule changes each cut margins: tax on high-premium traditional policies (April 2023), new surrender-value rules (October 2024) and the GST exemption on individual premiums, which removed input-tax credit (September 2025). More is coming: RBI rules on how banks sell third-party products (from 1-Jan-2027), an IRDAI paper on distribution pay, Ind AS 117 accounting and risk-based capital. Bank channels also slowed. On ${X.ASOF_TXT} the three listed private insurers traded at ${LIFE.map(k => `${NM[k]} ${n2(lifeSet[k].now)}x`).join(', ')} their latest EV, against medians since 2021 of ${LIFE.map(k => `${n2(lifeSet[k].med)}x`).join(', ')}.` },
    { exhibit: { type: 'table', title: 'The listed private life insurers on 30-Sep-2026 (price ÷ last published EV)', head: ['Insurer', 'Close (₹)', 'EV used', 'P/EV now', 'Median, 22 points since Jun-2021', 'Move', 'Role here'], rows: [
      ...LIFE.map(k => [NM[k], n1(pc(k)), k === 'ICICIPRULI' ? 'Mar-26' : 'Jun-26', `${n2(lifeSet[k].now)}x`, `${n2(lifeSet[k].med)}x`, chg(lifeSet[k].move * 100), k === 'HDFCLIFE' ? 'The company valued' : 'Peer']),
      { hl: true, cells: ['**Peers\' median move (excluding HDFC Life)**', '', '', '', '', `**${chg(sectorMove * 100)}**`, 'Sector factor'] },
      ['LIC (since listing, from Jun-2022)', n1(pc('LICI')), 'Mar-26', `${n2(lici.at(-1))}x`, `${n2(X.med(lici))}x`, chg(liciMove * 100), 'Sensitivity only'],
    ], source: 'NSE closes 30-Sep-2026; BSE quarter-end closes; EV from company disclosures (ICICI Pru Life and LIC disclose only March and September); GAM Research. LIC: listed May-2022, state-owned; share count doubled by a 1:1 bonus in 2026 (record date not verified)' } },
    { callout: '**What this means here:** the market pays about 1.7-2.0x EV for a large private insurer today, against 2.75-3.15x on its own history. Brokers still use 1.8-2.0x on EV 18 months out. Our rule takes HDFC Life\'s own history and cuts it by the peers\' de-rating, so it lands close to the street.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the insurance tailwind reach HDFC Life? In volume yes; in value, less than it used to',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach HDFC Life?', 'Evidence'], wide: [2], rows: [
      ['Under-insured households, rising incomes', '**Yes, in volume**', `Policies sold +${Q1.policiesGrowth}% in Q1FY27; retail sum assured +${Q1.sumAssuredGrowth}%; 70-75% of policies from Tier-2/3 towns (management)`],
      ['Industry growth', '**Partly**', `Individual APE +${Q1.indApeGrowth}% in Q1FY27 against ~15% for the private industry; market share ${Q1.industryShare}% vs 12.1% a year earlier`],
      ['Protection and annuity demand', 'Yes, through margin', `Retail protection +${Q1.retailProtectionGrowth}%; annuity 11% of APE from 5%; margin held at 25%`],
      ['Regulation (tax, surrender rules, GST, distribution pay)', 'Against', 'Each change took 90-300 bp off the margin; margin 27.6% (FY23) to 24.2% (FY26)'],
      ['HDFC Bank\'s reach', 'Stalled', `${Q1.hdfcBankShareOfRetailApe}% of retail APE, about flat in Q1FY27`],
    ], source: 'HDFC Life Q1FY27 investor presentation and call transcript (15-Jul-2026)' } },
    { callout: '**Verdict:** the growth reaches HDFC Life as more policies and a rising EV, but less of it turns into value: VNB was ₹3,670 cr in FY23 and ₹4,030 cr in FY26, three years later, and operating return on EV fell from 19.7% to 15.0%.' },
  ],
};

const growth = {
  id: 'growth', nav: 'Growth and margins', kicker: 'New business', title: `New business: VNB ₹${n0(K.at(-1).vnb)} cr in FY26, margin 24.2%; we roll EV forward ${n0(G * 100)}% a year`,
  blocks: [
    { exhibit: { type: 'table', title: 'HDFC Life, key numbers (₹ crore)', head: ['', ...SN.cols], rows: [
      ['Individual APE', ...SN.indApe.map(n0)], ['Total APE', ...SN.totApe.map(n0)], ['VNB margin', ...SN.vnbMargin.map(v => `${n1(v)}%`)],
      ['Operating return on EV', ...SN.opRoev.map(v => `${n1(v)}%`)], ['Total expenses ÷ premium', ...SN.expRatio.map(v => `${n1(v)}%`)], ['Solvency', ...SN.solvency.map(v => `${v}%`)], ['Persistency 13M / 61M', ...SN.pers13.map((v, i) => `${v}% / ${SN.pers61[i]}%`)],
    ], source: 'HDFC Life investor presentations: Q4FY25 (17-Apr-2025) p.45-46 for FY23; Q1FY27 (15-Jul-2026) p.36-37. Q1 ratios on rolling or quarter basis as reported' } },
    { exhibit: { type: 'table', title: 'Embedded value: how it grew (₹ crore)', head: ['', ...K.map(k => k.fy)], rows: [['VNB', ...K.map(k => n0(k.vnb))], ['EV operating profit', ...K.map(k => n0(k.evop))], ['Operating variance', ...K.map(k => n0(k.opVar))], ['EV at year-end', ...K.map(k => n0(k.ev))], ['Operating return on EV', ...K.map(k => `${n1(k.opRoev)}%`)]], source: 'HDFC Life Q1FY27 investor presentation p.12 (₹ bn × 100, rounded). FY22 variance includes Covid excess mortality' } },
    { p: `We do not build a full insurer model. For the 12-month target we roll EV forward one year at **${n0(G * 100)}%**: the latest operating return on EV (${n1(Q1.rollingOpRoev)}%, rolling 12 months) less dividends of about 0.7% of EV, with no market gains or losses and no new capital. That takes EV from ₹${n0(evJun26)} cr (June 2026) to ₹${n0(evJun27)} cr (June 2027), the EV the market will know at our target date. Management guides to APE growth in line with or above the industry (~15%) and VNB growing with APE, i.e. a flat ~25% margin.` },
    { exhibit: { type: 'table', title: `What moves EV and VNB (company sensitivities, ${ES.asAt})`, head: ES.head, rows: ES.rows.map(([s, e, v]) => [s, e == null ? 'n.a.' : chg(e), v == null ? 'n.a.' : chg(v)]), source: 'HDFC Life Q1FY27 investor presentation p.33 (FY26 sensitivities). The tax case raises the rate from 14.56% to 25%' } },
    { callout: '**What we like and what worries us.** The mix is improving (protection, annuity and non-par up; par down) and costs are being absorbed. But growth lags the industry, the margin is three points below FY23, 13-month persistency slipped to 84%, the expense ratio rose to 22.6%, and the biggest open risks (distribution pay, tax) would hit VNB first.' },
  ],
};

const channel = {
  id: 'channel', nav: 'The HDFC Bank channel', kicker: 'Distribution', title: 'The HDFC Bank channel: an advantage that has become the swing factor',
  blocks: [
    { p: `HDFC Bank sold ${Q1.hdfcBankShareOfRetailApe}% of HDFC Life\'s retail new business in Q1FY27 and earned ₹${n0(C.hdfcBankCommission.fy26Cr)} cr of commission in FY26, ${n1(C.hdfcBankCommission.fy26Cr / C.hdfcBankCommission.totalCommissionCr * 100)}% of the total. Banks are open-architecture corporate agents: HDFC Bank also sells other insurers\' policies. In FY26 HDFC Life chose to give up some share at the bank rather than match what it called irrational pricing; in Q1FY27 its share at the bank recovered to year-earlier levels, but the channel was flat because the bank\'s own volumes were soft. Management expects the channel to grow 10-12%.` },
    { exhibit: { type: 'table', title: 'Channel growth in Q1FY27', head: ['Channel', 'Growth / share', 'Comment'], wide: [2], rows: [
      ['HDFC Bank', 'Flat (share of retail APE 47%)', 'Counter share back to year-earlier levels'], ['Other banks', '+15%', 'Competitive intensity "mellowed"'], ['Agency', `+${Q1.agencyGrowth}%`, 'Branches opened in the last 24 months = 16% of agency APE'], ['All channels except HDFC Bank', `+${Q1.nonHdfcBankGrowth}%`, 'Proprietary channels above 20%'],
    ], source: 'Q1FY27 call transcript (15-Jul-2026)' } },
    { callout: '**Our read:** the bank relationship is a real advantage, and HDFC Bank\'s ₹1,000 cr of new capital in June 2026 shows it still backs the insurer. But RBI\'s new third-party distribution rules (from January 2027) and IRDAI\'s coming paper on distribution pay act directly on this channel.' },
  ],
};
module.exports = { industry, tailwind, growth, channel };
