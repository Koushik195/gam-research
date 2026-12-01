// ITC report, part 5c: risks and honest summary.
const X = require('./ITC.ctx');
const { F, V, n0, n1, pc, price, mv, PE, rating, buyBelow, sellAbove, ruleText, perTurnCig, tpAtCig, impliedCigPe, OWN, divYield, epsCagr, SEG, part } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a great franchise at a fair price after a policy shock; not cheap enough to buy on our derivation',
  blocks: [
    { callout: `**What you are buying:** India's dominant cigarette franchise (~70% EBIT margins before the tax change, ~65% in FY27E), a ₹24,000 cr FMCG business growing double digits, sourcing and paper businesses that support it, ~₹30,700 cr of net treasury, 39.85% of ITC Hotels, and a ~${n1(divYield)}% dividend yield. What you are not buying: growth. EPS grows ~${n1(epsCagr)}% a year over FY26-29E in our model, and the government can reprice the core business at any Budget or GST Council meeting.` },
    { callout: `**What you are paying:** ${n1(X.fwdPe)}x our FY28E EPS against an own forward median of ${n1(OWN.base.median)}x since Apr-2021. In our SOTP the price implies ~${n1(impliedCigPe)}x for cigarettes against ${PE.cig.base}x derived from Godfrey Phillips and VST. On the street's method and the house rule the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. The stock is not expensive; it is priced for the recovery we already forecast.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Cigarette EBIT per stick back to pre-hike levels by Q4FY27 with volumes flat or better', 'Medium', 'Quarterly cigarette EBIT ≥ ₹5,300 cr; volume commentary'],
      ['Evidence that illicit trade is not gaining (enforcement, TII data)', 'Low-medium', 'Industry and government statements; legal volume trends'],
      ['FMCG-Others EBIT margin above 9% while growing double digits', 'Medium', 'Segment EBIT; input costs after West Asia'],
      ['Paper prices recover with anti-dumping duty; Century Pulp earns its cost', 'Medium', 'Finance Ministry decision; paper EBIT margin'],
      ['A price below ~₹' + n0(buyBelow), '–', 'BUY under the rating rule on today\'s target'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another tax increase (Budget FY28 in Feb-2027, GST Council)', 'Medium', 'Resets the recovery; each year of lost EBIT ~₹4,000 cr'],
      ['Illicit trade gains share as after FY13-FY17', 'Medium', `Bear case {{scen.bear.tp|inr}}; each 1% of volume ~₹${n0(SEG.cig.adjEbitda[1] / 100)} cr EBIT`],
      ['Regulation beyond tax (packaging, sales restrictions, COTPA amendments)', 'Low-medium', 'Volume and pricing'],
      ['FMCG input inflation and quick-commerce competition', 'Medium', 'FMCG-Others margins stuck at ~7%'],
      ['Paper import pressure persists; Century Pulp loses money', 'Medium', 'Paper EBIT below ₹1,000 cr'],
      ['BAT sells more shares', 'Medium', 'Price overhang, not value'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factor:** the cigarette multiple. Each 1x is ~₹${n1(perTurnCig)} a share; at the whole-company cross-check multiple (${mv('pe').mult}x) cigarettes alone would lift the target to ~₹${n0(tpAtCig(mv('pe').mult))}.`,
      '**Below every street target:** our SOTP is lower than the street mainly because our cigarette P/E comes from listed peers and we deduct capitalised corporate costs; the sensitivity table in the valuation chapter shows each choice.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Cigarette EBIT, Q1FY27', v: '−35%', d: 'standalone; volumes ~−5%' },
      { k: 'Tax incidence increase', v: '~35%', d: 'from 1-Feb-2026 (ICICI Direct)' },
      { k: 'Forward P/E now', v: `${n1(X.fwdPe)}x`, d: `own median ${n1(OWN.base.median)}x since Apr-21` },
      { k: 'Dividend yield', v: `${n1(divYield)}%`, d: 'FY27E DPS {{F.dps.0|n2}}' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { risks };
