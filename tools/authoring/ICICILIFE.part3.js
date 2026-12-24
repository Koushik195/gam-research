// ICICI Prudential Life report, part B-3: life insurance and P/EV, tailwind test, the insurer's numbers, the ownership change.
const X = require('./ICICILIFE.ctx');
const { C, n0, n1, n2, price, H, PS, ALL, NM, SELF, peerMed, peerMove, factor, ownMed, ownNow, K, Q1, F6, W, G, evMar26, evMar27, tpAt, chg, up, EVS } = X;
const last = H.at(-1), evOn = d => EVS.find(r => r.date === d).ev;
const growth = ['2022', '2023', '2024', '2025', '2026'].map(y => [`FY${y.slice(2)}`, (evOn(`${y}-03-31`) / evOn(`${+y - 1}-03-31`) - 1) * 100]);

const industry = {
  id: 'industry', nav: 'Life insurance and P/EV', kicker: 'Industry', title: 'Life insurers are valued on embedded value, and the listed ones have de-rated hard',
  blocks: [
    { p: '**How a life insurer is valued.** Embedded value (EV) is the insurer\'s net worth plus the present value of future profit on policies already sold, after the cost of the capital locked in to back them. Each year EV grows by the value of new business written (VNB), the unwinding of the discount on existing business, and gains or losses when experience differs from assumptions. The market prices insurers as a multiple of EV (P/EV): above 1x when it expects new business to keep adding value. The "appraisal value" some brokers use is EV plus a multiple of next year\'s VNB, which comes to the same thing.' },
    { p: `**What changed in 2025-26.** Individual life premiums became exempt from GST, which made protection cheaper for customers but cost insurers the input-tax credit on commissions and costs ("third quarter without input-tax credit", ICICI Pru, Q1FY27 call). IRDAI has linked key-management pay to customer outcomes and issued an exposure draft on intermediary disclosures (same call); brokers flag first-year commission cuts as a risk (Elara, 16-Jul-2026). Prices fell far below history: on ${X.ASOF_TXT}, ${ALL.map(k => `${NM[k]} ${n2(last[k].pev)}x against a ${n2(peerMed[k])}x median since June 2021`).join(', ')}.` },
    { exhibit: { type: 'table', title: 'The listed private life insurers on 30-Sep-2026 (price ÷ last published EV)', head: ['Insurer', 'Close (₹)', 'EV used', 'P/EV now', 'Median, 22 points', 'Move'], rows: [
      ...ALL.map(k => [k === SELF ? `**${NM[k]}**` : NM[k], n1(last[k].px), X.qlab(last[k].evDate), `${n2(last[k].pev)}x`, `${n2(peerMed[k])}x`, chg(peerMove[k] * 100)]),
      ['Peers\' median move (excluding ICICI Pru)', '', '', '', '', `**${chg(factor * 100)}**`],
      ['LIC (sensitivity only; listed May-2022, state-owned)', '', '', '', '', chg(X.WD.LICI.move * 100)], ['MFSL (sensitivity only; holding company)', '', '', '', '', chg(X.WD.MFSL.move * 100)],
    ], source: 'NSE closes 30-Sep-2026; EV from company disclosures (ICICI Pru discloses only March and September); 22 points, Jun-2021 to Jun-2026 quarter-ends plus 30-Sep-2026; GAM Research (life-set note, HDFCLIFE.ctx.js)' } },
    { callout: `**What this means here:** ICICI Pru has always traded below HDFC Life and SBI Life on P/EV (median ${n2(ownMed)}x against ${n2(peerMed.HDFCLIFE)}x and ${n2(peerMed.SBILIFE)}x), and it now sits at ${n2(ownNow)}x, the lowest of the three. Brokers value it at 1.3-1.5x EV for March 2028. Our rule asks how far the peers have fallen and applies that to ICICI Pru\'s own history.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the insurance tailwind reach shareholders? Through EV, yes; through dividends, a little',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach shareholders?', 'Evidence'], wide: [2], rows: [
      ['Growth in new business', 'Slowly', `APE ₹${n0(K[0].ape)} cr (FY21) → ₹${n0(F6.ape)} cr (FY26), ${n1((Math.pow(F6.ape / K[0].ape, 1 / 5) - 1) * 100)}% a year; Q1FY27 ${chg(Q1.apeYoY)}`],
      ['Protection (GST exemption)', '**Yes, through margin**', `Retail protection ${chg(Q1.retailProtectionYoY)} in Q1FY27; protection ${n1(Q1.apeMix.protection)}% of APE (${n1(Q1.apeMixPrev.protection)}%); VNB margin ${n1(Q1.vnbMargin)}% (${n1(Q1.vnbMarginPrev)}%). "Only about 13% of the addressable population" has retail cover (CFO)`],
      ['EV growth', '**Yes**', `EV ₹${n0(evOn('2021-03-31'))} cr (Mar-21) → ₹${n0(evMar26)} cr (Mar-26), ${n1((Math.pow(evMar26 / evOn('2021-03-31'), 1 / 5) - 1) * 100)}% a year including dividends paid out`],
      ['Cash to shareholders', 'A little', 'Dividend about 10-15% of profit (Screener payout FY25 10%, FY26 15%); solvency 225%'],
      ['Regulation (GST credit, commissions, disclosure)', 'Against', `Input-tax credit lost; cost ratio ${n1(Q1.costRatio)}% of premium (${n1(Q1.costRatioPrev)}%); commission draft not yet final`],
      ['Interest rates and equity markets', 'Both ways', `FY26 economic variance ₹${n0(W.economic)} cr; a 10% fall in equities cuts EV 1.5%, rates +100 bp cut it 1.8% (FY26 sensitivity)`],
    ], source: 'ICICI Pru Life results decks FY21-Q1FY27; FY26 EV walk and sensitivity (deck pp. 17-18); Q1FY27 call transcript (filed 22-Jul-2026)' } },
    { callout: '**Verdict:** the protection tailwind is real and is lifting margins. It reaches shareholders through EV, which has grown about 13% a year; little of it comes out as cash. Whether shareholders capture it depends on the multiple the market pays, which is what has fallen.' },
  ],
};

const insurer = {
  id: 'insurer', nav: 'Products, margins, EV', kicker: 'The numbers that matter', title: `VNB back to growth, margin up to ${n1(Q1.vnbMargin)}%, EV ₹${n0(evMar26)} cr; persistency is the soft spot`,
  blocks: [
    { exhibit: { type: 'table', title: 'ICICI Pru Life, key numbers (₹ crore)', head: ['', ...K.map(k => k.fy), 'Q1FY27'], rows: [
      ['APE (new business, annualised)', ...K.map(k => n0(k.ape)), n0(Q1.ape)], ['VNB', ...K.map(k => n0(k.vnb)), n0(Q1.vnb)], ['VNB margin', ...K.map(k => `${n1(k.vnbMargin)}%`), `${n1(Q1.vnbMargin)}%`],
      ['Operating return on EV', ...K.map(k => k.opRoev == null ? 'n/a' : `${n1(k.opRoev)}%`), 'n/a'], ['EV at 31 March', ...K.map(k => n0(k.ev)), 'not disclosed'],
      ['Solvency ratio', ...K.map(k => k.solvency == null ? 'n/a' : `${n1(k.solvency)}%`), `${n1(Q1.solvency)}%`], ['13-month persistency', ...K.map(k => k.persist13 == null ? 'n/a' : `${n1(k.persist13)}%`), `${n1(Q1.persist13)}%`],
    ], source: `ICICI Pru Life annual report FY22 and results decks FY24-Q1FY27; n/a = not on file. ${C.kpiNote}` } },
    { exhibit: { type: 'table', title: 'EV growth by year (including dividends paid out)', head: ['', ...growth.map(g => g[0])], rows: [['EV growth', ...growth.map(g => `${n1(g[1])}%`)]], source: 'Company EV at 31 March; FY26 after a ₹778 cr economic variance and ₹264 cr persistency variance' } },
    { exhibit: { type: 'table', title: 'How EV grew in FY26 (₹ crore)', head: ['Item', '₹ crore'], rows: [
      ['Opening EV (Mar-25)', n0(W.opening)], ['Unwinding of discount', n0(W.unwind)], ['Value of new business', n0(W.vnb)], ['Operating assumption changes', n0(W.operatingAssumptions)], ['Persistency variance', n0(W.persistencyVariance)], ['Mortality and expense/other variances', n0(W.mortalityVariance + W.expenseOtherVariance)],
      ['**EV operating profit** (RoEV ' + n1(W.opRoev) + '%)', `**${n0(W.evop)}**`], ['Economic assumption changes and investment variance', n0(W.economic)], ['Net capital flows', n0(W.netCapital)], ['**Closing EV (Mar-26)**', `**${n0(W.closing)}**`],
    ], source: 'ICICI Pru Life FY26 deck p. 17 (14-Apr-2026)' } },
    { p: `We do not build an insurer model. For the 12-month target we roll EV forward one year at **${n1(G * 100)}%** (₹${n0(evMar26)} cr at March 2026 to ₹${n0(evMar27)} cr at March 2027, the EV the market will know at our target date, since ICICI Pru publishes EV only for March and September). That is the FY24-26 average operating RoEV (14.1%, 13.1%, 11.9%) less about 0.4 points for dividends; the two broker notes we read expect FY27E EV 11.6-14.4% above March 2026.` },
    { callout: `**What we like and what worries us.** Protection-led growth is lifting the margin ("largely being explained by the product mix", CFO), and solvency is ${n1(Q1.solvency)}%. But 13-month persistency fell to ${n1(Q1.persist13)}% (${n1(Q1.persist13Prev)}% a year earlier), agency is not growing, unit-linked sales follow the equity market, and management gives "no guidance".` },
  ],
};

const structure = {
  id: 'structure', nav: 'Prudential\'s exit', kicker: 'The ownership change', title: 'Prudential is leaving: about 12% of the company to be sold, and a new name',
  blocks: [
    { p: `Prudential plc\'s agreement to buy 75% of Bharti Life (17-May-2026) means it is expected to cut its ${n1(C.ownershipJun26.prudential)}% stake here to below 10% and stop being a promoter; it has said it will seek an appropriate timeframe. On 6-Jul-2026 the board approved reclassifying Prudential as an investor and renaming the company ICICI Life Insurance; shareholders approved the name (reported 21-Sep-2026). ICICI Bank (${n1(C.ownershipJun26.icicibank)}%) has RBI approval to buy up to 2% more, so it can stay above 50%.` },
    { exhibit: { type: 'table', title: 'What has to happen, and what is known on 30-Sep-2026', head: ['Step', 'Status on 30-Sep-2026'], wide: [1], rows: [
      ['Prudential sells down to below 10%', 'Timing not disclosed; about 12% of the shares (≈₹' + n0(price * C.shares.crore * 0.12) + ' cr at ₹' + n1(price) + ')'], ['Reclassification of Prudential as investor', 'Board approved 6-Jul-2026; regulatory approval pending'], ['Name change to ICICI Life Insurance', 'Shareholders approved (reported 21-Sep-2026); NSE symbol still ICICIPRULI'], ['ICICI Bank stake', `${n1(C.ownershipJun26.icicibank)}% at June 2026; RBI approval (24-Jun-2026) to buy up to 2% more`],
      ['Distribution', 'Management: "over 52 banks and 1,500 partnerships"; Standard Chartered has an Asia deal with Prudential (raised on the Q1FY27 call)'],
    ], source: 'Board outcome and Q1FY27 call transcript (filed 22-Jul-2026); Business Today (18-May and 25-Jun-2026); Angel One (21-Sep-2026)' } },
    { callout: `**How we treat it.** An overhang, not a change in value: the sale moves shares, not EV. It caps the multiple until it is done, which is one reason we do not assume a re-rating. The bear case (${n2(X.AS.multBear)}x and EV +10%, {{scen.bear.tp|inr}}) covers a sale at a discount.` },
  ],
};
module.exports = { industry, tailwind, insurer, structure };
