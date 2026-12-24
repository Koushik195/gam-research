// LIC report, part B-3: life insurance and P/EV, tailwind test, the insurer's numbers, the government's sell-down.
const X = require('./LICI.ctx');
const { C, n0, n1, n2, price, H, PS, ALL, NM, SELF, peerMed, peerMove, factor, ownMed, ownNow, K, Q1, F6, W, G, evMar26, evMar27, tpAt, chg, EVS } = X;
const last = H.at(-1), evOn = d => EVS.find(r => r.date === d).ev;
const growth = ['2023', '2024', '2025', '2026'].map(y => [`FY${y.slice(2)}`, (evOn(`${y}-03-31`) / evOn(`${+y - 1}-03-31`) - 1) * 100]);
const sens = C.evSensitivity.rows, row = re => sens.find(r => re.test(r[0]));

const industry = {
  id: 'industry', nav: 'Life insurance and P/EV', kicker: 'Industry', title: 'Life insurers are valued on embedded value; the private ones have de-rated hard, LIC has not',
  blocks: [
    { p: '**How a life insurer is valued.** Embedded value (EV) is the insurer\'s net worth plus the present value of future profit on policies already sold. Each year EV grows by the value of new business written (VNB), the unwinding of the discount on existing business, and gains or losses when experience differs from assumptions; equity markets and interest rates add or subtract on top. The market prices insurers as a multiple of EV (P/EV): above 1x when it expects new business to keep adding value, below 1x when it doubts that the value will reach minority shareholders.' },
    { p: `**Where LIC sits.** LIC has never traded above 0.9x EV since listing; the private insurers trade at 1.2-2.0x after falling from 2.5-3.5x. The usual explanations for LIC\'s discount (our summary): a mostly participating book with thin shareholder margins, slow growth, state ownership and a known overhang (the government must sell down to 75% by May-2032). On ${X.ASOF_TXT}: ${ALL.map(k => `${NM[k]} ${n2(last[k].pev)}x against a ${n2(peerMed[k])}x median since June 2022`).join(', ')}.` },
    { exhibit: { type: 'table', title: 'The listed life insurers on 30-Sep-2026 (price ÷ last published EV, 18 points since LIC listed)', head: ['Insurer', 'Close (₹)', 'P/EV now', 'Median, 18 points', 'Move'], rows: [
      ...ALL.map(k => [k === SELF ? `**${NM[k]}**` : NM[k], n1(last[k].px), `${n2(last[k].pev)}x`, `${n2(peerMed[k])}x`, chg(peerMove[k] * 100)]),
      { hl: true, cells: ['**Peers\' median move (excluding LIC)**', '', '', '', `**${chg(factor * 100)}**`] },
      ['MFSL (sensitivity only; holding company, 22-point window)', '', '', '', chg(X.MF * 100)],
    ], source: 'NSE closes 30-Sep-2026; BSE/NSE quarter-end closes Jun-2022 to Jun-2026; EV from company disclosures (LIC and ICICI Pru only March and September); GAM Research (life-set note, HDFCLIFE.ctx.js)' } },
    { callout: `**What this means here:** over the same 18 points the three private insurers fell ${PS.map(k => chg(peerMove[k] * 100)).join(', ')} against their own medians; LIC only ${chg(peerMove[SELF] * 100)}. Brokers read that as LIC\'s discount closing as its margin rises. Our rule reads it the other way: the sector has de-rated and LIC has not followed, so it applies the sector\'s fall to LIC\'s own median.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the insurance tailwind reach shareholders? Through the non-par shift, increasingly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Channel', 'Does it reach shareholders?', 'Evidence'], wide: [2], rows: [
      ['Growth in new business', 'Slowly', `APE ₹${n0(K[0].ape)} cr (FY23) → ₹${n0(F6.ape)} cr (FY26): flat for two years, then +${F6.apeYoY}%; Q1FY27 ${chg(Q1.apeYoY)}`],
      ['Shift to non-par', '**Yes, through margin**', `Non-par ${n1(F6.nonParShareInd)}% of individual APE in FY26 (${n1(F6.nonParShareIndPrev)}% FY25); VNB margin ${K[0].vnbMargin}% (FY23) → ${F6.vnbMargin}% (FY26) → ${Q1.vnbMargin}% (Q1FY27); management guides to the mid-20s (Emkay, 7-Aug-2026)`],
      ['EV growth', 'Partly', `EV ₹${n0(evOn('2022-03-31'))} cr (Mar-22) → ₹${n0(evMar26)} cr (Mar-26), ${n1((Math.pow(evMar26 / evOn('2022-03-31'), 1 / 4) - 1) * 100)}% a year after dividends; FY26 only +${F6.evYoY}% after a ₹${n0(-W.economic)} cr economic variance`],
      ['Cash to shareholders', 'Yes, rising', 'Dividend ₹12 a pre-bonus share for FY25, ₹10 a share for FY26; solvency 242%'],
      ['Regulation (GST credit, expense limits)', 'Against', `GST input-tax credit lost from FY26; expense ratio ${Q1.expenseRatio}% in Q1FY27 (${Q1.expenseRatioPrev}%); a ₹12,914 cr charge to shareholders for past expense overruns, spread over FY25-FY27 (FY24 deck p. 32)`],
      ['Equity markets and rates', 'Both ways, strongly', `A 10% fall in equities cuts EV ${-row(/Equity/)[1]}%; FY24 economic variance +₹95,464 cr, FY26 −₹${n0(-W.economic)} cr`],
    ], source: 'LIC results decks FY24 and FY26 (EV walk p. 18, sensitivity p. 19); Q1FY27 press release (6-Aug-2026); Emkay (7-Aug-2026)' } },
    { callout: '**Verdict:** the non-par shift is real and is lifting the margin; VNB grew 42% in FY26 and 61% in Q1FY27. But VNB is still small against EV (₹14,179 cr against ₹7.9 lakh cr: 1.8%), so EV growth is dominated by the unwinding of the existing book and by markets. The tailwind reaches shareholders, slowly.' },
  ],
};

const insurer = {
  id: 'insurer', nav: 'Products, margins, EV', kicker: 'The numbers that matter', title: `VNB up 42%, margin ${n1(Q1.vnbMargin)}%, EV ₹${n0(evMar26)} cr; markets, not new business, move EV`,
  blocks: [
    { exhibit: { type: 'table', title: 'LIC, key numbers (₹ crore)', head: ['', ...K.map(k => k.fy), 'Q1FY27'], rows: [
      ['APE (new business, annualised)', ...K.map(k => n0(k.ape)), n0(Q1.ape)], ['VNB (net)', ...K.map(k => n0(k.vnb)), n0(Q1.vnb)], ['VNB margin', ...K.map(k => `${n1(k.vnbMargin)}%`), `${n1(Q1.vnbMargin)}%`],
      ['Operating return on EV', ...K.map(k => k.opRoev == null ? 'n/a' : `${n1(k.opRoev)}%`), 'n/a'], ['EV at 31 March', ...K.map(k => n0(k.ev)), 'not disclosed'],
      ['Solvency ratio', ...K.map(k => `${n0(k.solvency)}%`), `${n0(Q1.solvency)}%`], ['13-month persistency (premium)', ...K.map(k => k.persist13 == null ? 'n/a' : `${n1(k.persist13)}%`), `${n1(Q1.persist13)}%`],
    ], source: `LIC results decks FY24 and FY26; Q1FY27 press release. ${C.kpiNote}` } },
    { exhibit: { type: 'table', title: 'EV growth by year (after dividends)', head: ['', ...growth.map(g => g[0])], rows: [['EV growth', ...growth.map(g => `${n1(g[1])}%`)]], source: 'LIC EV at 31 March; FY24 includes +₹95,464 cr of economic variance, FY26 −₹72,740 cr' } },
    { p: `We do not build an insurer model. For the 12-month target we roll EV forward one year at **${n1(G * 100)}%** (₹${n0(evMar26)} cr at March 2026 to ₹${n0(evMar27)} cr at March 2027, the EV the market will know at our target date, since LIC publishes EV only for March and September). That is an operating RoEV of about 12% (11.5%, 11.4% and 11.9% in FY24-FY26; Emkay 12.2% for FY27E) less about 1.6 points for dividends, with no economic variance; Emkay expects ₹8,72,500 cr.` },
    { callout: `**What we like and what worries us.** The margin is rising on product mix, solvency is ${Q1.solvency}%, and persistency is steady (13-month ${Q1.persist13}%). But 61-month persistency slipped to ${Q1.persist61}% (${Q1.persist61Prev}%), the expense ratio rose without GST input credit, and EV swings with the equity market far more than at the private insurers (${-row(/Equity/)[1]}% for a 10% fall).` },
  ],
};

const structure = {
  id: 'structure', nav: 'The government\'s sell-down', kicker: 'Ownership overhang', title: 'The government has started selling: 6.5% in August 2026, about 15% more to go by May 2032',
  blocks: [
    { p: `The government held 96.5% from listing until August 2026. On 4-5 August 2026 it offered up to 6.5% (2.5% plus a 4% green shoe) at a floor of ₹${C.ofs.floor}, about 10% below the market; the non-retail book cleared at about ₹${C.ofs.nonRetailClearing}. The CEO: "${C.ofs.quote}" (press release, 6-Aug-2026). That takes the public float to about 10%, the level SEBI required by 16-May-2027. The next rule, 25% public float by May-2032, means about 15% more of the company has to be sold (our inference from the two deadlines).` },
    { exhibit: { type: 'table', title: 'What has to happen, and what is known on 30-Sep-2026', head: ['Step', 'Status on 30-Sep-2026'], wide: [1], rows: [
      ['10% public float (SEBI, by 16-May-2027)', 'Met by the Aug-2026 OFS (government about 90%)'], ['25% public float (exemption to May-2032)', `About 15% still to be sold: ≈₹${n0(price * C.shares.crore * 0.15)} cr at ₹${n1(price)}`],
      ['Institutional ownership', 'FIIs 0.44% and DIIs 0.99% at Jun-2026: very little of the stock is in institutional hands'], ['Macquarie\'s read (30-Sep-2026)', '"removal of the government stake-sale overhang" is a reason it prefers LIC'],
    ], source: 'LIC press release (6-Aug-2026); Business Today (4-Aug and 30-Sep-2026); Business Standard (21-Dec-2023, 15-May-2024); Screener.in shareholding' } },
    { callout: `**How we treat it.** An overhang, not a change in value: the sale moves shares, not EV. The OFS was priced about 10% below the market and the stock fell to ₹${n1(price)} by 30-Sep. Further sales will need discounts; that is one reason we do not assume LIC escapes the sector\'s de-rating. The bear case (${n2(X.AS.multBear)}x and EV +8%, {{scen.bear.tp|inr}}) covers it.` },
  ],
};
module.exports = { industry, tailwind, insurer, structure };
