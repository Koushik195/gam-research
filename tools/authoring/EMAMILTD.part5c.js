// Emami report, part 5c: risks and the honest summary (what you buy, what you pay, triggers, how we would act).
const X = require('./EMAMILTD.ctx');
const { C, F, V, AS, n0, n1, pc, price, mv, HX, peFY27, peFY28, peSep28, peTtm, fwdNowVsMed, SET_FACTOR, MULT, epsSep, val, valAdj, SENS, rating, ruleText, buyBelow, sellAbove, divYield, Q1, SHARES, medTp, PATCH, BL, build } = X;
const r10 = v => Math.round(v / 10) * 10;
const { buyBelow: buyAt, sellAbove: sellAt } = require('../../src/ratings'); // exact rule levels (ctx rounds them to ₹10)
const PRM = C.promoters, TR = C.treasury.mar26;
const pp = F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES; // EPS per 1pp of FY28E margin

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a cash-generating niche franchise at a fair price, with the cash now going into ventures that have yet to prove themselves',
  blocks: [
    { callout: `**What you are buying:** leaders in small, profitable categories (Navratna, BoroPlus, Zandu, Kesh King, Dermicool) with a 66-70% gross margin, ~₹${n0(TR.net)} cr of net treasury before the 2026 deals, a ₹${n0(PATCH.MAT_FACE)} cr tax credit, ~100% cash conversion and a ~${n1(divYield)}% dividend yield. **What you are not buying:** growth from the old brands (EBITDA +1.8% a year over FY21-26), weather-proof earnings (half the domestic portfolio is seasonal), profits from the new brands (nil so far), a low tax rate (gone), or a promoter group without leverage (${PRM.pledgePctOfPromoter}% of its holding is pledged).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS (three of the four quarters taxed at 13% or less), ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E at a full tax rate. The forward P/E (FY28E) is ${Math.abs(Math.round(fwdNowVsMed))}% below Emami's ${n1(HX.med)}x forward median; the FMCG sector trades ${Math.abs(SET_FACTOR)}% below its own. Our rule applies the sector's move to Emami's history: ${MULT.base}x, {{dcf.tp|inr}}, {{dcf.upside|chg}}: a ${rating}${rating === 'HOLD' && V.upside > 10 ? ', just short of the BUY line' : ''}. Two honest caveats pull in opposite directions. If the market always looked through the tax holiday, the same rule gives ~₹${n0(val(SENS.norm))} and the DCF (₹${n0(mv('dcf').value)}) agrees: the stock would be a BUY. If the market prices Emami on what the last year of trading and cash-adjusted earnings imply, fair value is ~₹${n0(val(SENS.w12))}-${n0(valAdj)}, about today's price. The street's post-Q1 median is ₹${n0(medTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A normal summer and winter: talc back to ~₹400 cr, BoroPlus growing', 'Medium', 'Q2 and Q3FY27 domestic growth and volume; talc sales'],
      ['Start-ups reach profit while growing 25-30%', 'Low-medium', 'Aggregate EBITDA of strategic investments (disclosed only on calls); gross margin mix'],
      ['Gross margin back to 68-70% as crude eases and prices hold', 'Medium', 'Quarterly gross margin from 65.8%; price increases taken'],
      ['Cash returned instead of spent: a buyback at these prices', 'Low', 'Board decisions; further acquisitions and their price'],
      ['Promoter pledge falls back below 10% of their holding', 'Medium', 'Quarterly shareholding pattern'],
      ['FMCG sector re-rates towards its five-year medians', 'Low-medium', 'Peer P/E vs medians'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another weak season (rain in summer, a warm El Nino winter)', 'Medium', 'FY26 showed it: domestic −1%, EBITDA −5%; bear case growth −3pp a year'],
      ['Margins do not recover: crude stays high, start-ups stay at break-even', 'Medium', `Each 1pp of FY28E margin ≈ ₹${n1(pp)} of EPS (~${n1(pp / F.eps[1] * 100)}%)`],
      ['More acquisitions at low returns; IncNut or The Man Company need write-downs', 'Medium-high', `Each ₹500 cr spent costs ~₹${n1(500 * 0.075 * 0.74 / SHARES)} of EPS in lost treasury income before any profit from the target`],
      ['Gulf conflict drags on; currency swings', 'Medium', `International is ${n1(build.intl[0] / F.sales[0] * 100)}% of FY27E revenue, ~41% of it MENA`],
      ['Promoter pledge rises further or group stress forces share sales', 'Low-medium', `${PRM.pledgePctOfEquity}% of the equity is pledged; an overhang on the stock`],
      ['Tax: MAT credit rules change again or part of the ₹618 cr lapses', 'Low', `The credit is ₹${n1(PATCH.MAT_PV / SHARES)} a share at present value; the auditor flags it as a key audit matter`],
      ['FMCG de-rating deepens (multiple to the 25th percentile × factor)', 'Medium', `${MULT.bear}x Sep-28E ≈ ₹${n0(val(MULT.bear))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyAt(V.tp))}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAt(V.tp))} and SELL above, on today's numbers. At ₹${n0(price)} the stock is ${n1((price / buyAt(V.tp) - 1) * 100)}% above the BUY line.`,
      `**Biggest swing factor: which earnings the market capitalises.** Each 1x on the P/E is ~₹${n1(epsSep.base)} a share. The rule as written says ${MULT.base}x; a tax-normalised history says ${SENS.norm}x (~₹${n0(val(SENS.norm))}); the last 12 months say ${SENS.w12}x (~₹${n0(val(SENS.w12))}); the street uses 20-25x (₹${n0(r10(20 * epsSep.base))}-${n0(r10(25 * epsSep.base))} on our EPS).`,
      '**Position:** a value idea with a cash floor (dividend, MAT credit, amortisation ending in 2029), not a growth story. We would turn more positive on evidence that the start-ups can earn a margin, or on a buyback; and more negative if the next deal is larger than the last or the pledge keeps rising.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Like-for-like domestic volume, Q1FY27', v: `${Q1.domesticLflVolPct}%`, d: 'down in three of four FY26 quarters' },
      { k: 'Tax rate', v: `${C.fy26.tax && n1(C.fy26.tax / C.fy26.pbt * 100)}% → ~26%`, d: `FY27E EPS ₹${n1(F.eps[0])} vs ₹17.8 in FY26` },
      { k: 'Strategic investments, FY27E', v: `₹${n0(build.strategic[0])} cr`, d: `${BL.margin.strategic[0]}% EBITDA margin; ₹521 cr paid in 2026` },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HX.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { risks };
