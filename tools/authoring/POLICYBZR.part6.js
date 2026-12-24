// PB Fintech report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./POLICYBZR.ctx');
const { ruleText, ratingFor } = require('../../src/ratings');
const { F, n0, n1, pc1, price, peMULT, ALT, PES, rating, buyBelow, sellAbove, medTp, medPost, epsSep, secPe, tpPe, sa, sq, Q1, FY26, BS, mv, impliedMargin } = X;
const r5 = v => Math.round(v / 5) * 5;
const rt = m => ratingFor((tpPe(m) / price - 1) * 100);
const perTurn = epsSep; // ₹ a share for each 1x of P/E
const perEps = peMULT.base * (F.sales[1] + F.sales[2]) / 2 * 0.01 * 0.78 / F.shares; // 1 point of Sep-28E EBITDA margin, after ~22% tax

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the best franchise in Indian insurance distribution, with its price now set by a regulator. ${rating} on the rule, with two warnings`,
  blocks: [
    { callout: `**What you are buying:** India's largest online insurance marketplace (premium ₹${n0(FY26.premium)} cr in FY26), growing revenue ~${Math.round((sa('FY26').revenue / sa('FY25').revenue - 1) * 100)}% a year before the draft, with ₹${n0(BS.treasuryTotal)} cr of cash and investments and no bank debt. Reported EBITDA margin ${n1(sa('FY26').marginPct)}% in FY26; half of pre-tax profit is still interest income.` },
    { callout: `**What you are paying:** ${n1(X.peSepNow)}x our Sep-28E EPS, against a median of ${n1(PES.med)}x since Apr-2024. The house rule (own median moved ${pc1(secPe)} with the peers over the same window) gives ${peMULT.base}x and {{dcf.tp|inr}}. The post-draft multiple gives ~₹${n0(tpPe(ALT.postDraft))}, and our DCF (₹${n0(mv('dcf').value)}) says the price already needs a long-run EBITDA margin of ~${Math.round(impliedMargin)}%.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['IRDAI raises the caps for distribution entities, or exempts renewals of policies already sold', 'Medium', 'The final regulations after comments close on 25-Oct-2026'],
      ['Volume growth offsets more than the 15-20% management expects', 'Medium', 'New premium growth in H2FY27 and FY28'],
      ['New revenue lines (MGA, service fees, reinsurance broking) are allowed and scale', 'Low-Medium', 'Final rules; management updates'],
      ['Cost cuts of 10-15% of revenue without losing growth', 'Medium', 'Employee and advertising cost; hiring'],
    ], source: '24-Sep-2026 call; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Caps apply to renewals of the existing book from day one', 'Medium', `Renewal revenue (₹${n0(Q1.renewalLtm)} cr LTM, ~80% contribution) falls sharply; each point of Sep-28E EBITDA margin ≈ ₹${n0(r5(perEps))} a share at ${peMULT.base}x`],
      ['PB Partners cannot operate under the IDE rules', 'Medium-High', '31% of FY26 revenue (low margin) at risk'],
      ['Insurers cut marketing support or shift to their own agents (higher caps)', 'Medium', 'Lower volume and take rates'],
      ['The market keeps paying the post-draft multiple', 'High', `At ${ALT.postDraft}x the value is ~₹${n0(tpPe(ALT.postDraft))} (${rt(ALT.postDraft)}); each 1x of P/E ≈ ₹${n0(r5(perTurn))} a share`],
      ['PB Health or a move into insurance manufacturing absorbs more cash', 'Low-Medium', 'Lower treasury income; a different, capital-heavy business'],
      ['Further regulatory action on past practices', 'Low', 'Penalties; reputational damage'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating rests on the multiple, and it is close to the line.** On today's numbers the stock is a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}. The post-draft street median is ₹${n0(medPost)} (₹${n0(medTp)} including older targets).`,
      '**What we would underwrite:** the franchise and the FY27 earnings. We would not pay for a quick return to the pre-draft path; the post-draft multiple (no upside) is the more cautious guide until the final rules are known.',
      `**What would change our mind:** final rules as harsh as the draft, with renewals of existing policies capped and PB Partners closed, would take FY28-29E EPS below our bear case.`,
      `**Biggest swing factor:** the final caps. Each 1x of P/E is ~₹${n0(r5(perTurn))} a share; each point of Sep-28E EBITDA margin ~₹${n0(r5(perEps))}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Insurance premium FY26', v: `₹${n0(FY26.premium)} cr`, d: `Q1FY27 ₹${n0(Q1.premium)} cr (+${Q1.premiumGrowth}%)` },
      { k: 'EBITDA margin FY23 → FY26', v: `${n1(sa('FY23').marginPct)}% → ${n1(sa('FY26').marginPct)}%`, d: `Q1FY27 ${n1(sq('Q1FY27').marginPct)}%` },
      { k: 'Cash and investments (Mar-26)', v: `₹${n0(BS.treasuryTotal)} cr`, d: 'no bank debt' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.peSepNow)}x`, d: `own median since Apr-2024: ${n1(PES.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['IRDAI', 'Insurance Regulatory and Development Authority of India, the insurance regulator.'],
      ['Composite broker', 'An insurance broker licensed for both direct broking (to customers) and reinsurance broking.'],
      ['Web aggregator', 'An online platform that compares insurance products; Policybazaar now operates as a broker.'],
      ['IDE (Insurance Distribution Entity)', 'The single licence the draft would create for brokers, corporate agents, web aggregators and similar intermediaries.'],
      ['POSP', 'Point-of-sale person: an individual agent licensed to sell simple products; PB Partners serves them.'],
      ['EoM (expense of management)', 'The cap IRDAI sets on an insurer\'s total expenses, including commission, as a share of premium.'],
      ['Protection', 'Health and term-life cover, as opposed to savings or investment-linked policies.'],
      ['Renewal (trail) revenue', 'Commission paid when a customer renews a policy sold earlier.'],
      ['MGA (managing general agent)', 'A distributor that also underwrites or prices on an insurer\'s behalf; PB has said it is exploring this.'],
      ['Adjusted EBITDA', 'Company measure: EBITDA before the ESOP charge and excluding other income.'],
      ['ESOP charge', 'The non-cash cost of employee stock options, spread over their vesting period.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median multiple over the same window, on the valuation date.'],
      ['Turnaround rule', 'House rule: when earnings break up from losses, the own multiple window starts on 1 April after the first full year of recovery.'],
      ['Regime break', 'An event that may change the multiple the market will pay for good; we show the post-break multiple as a sensitivity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY22': 'Loss of ₹833 cr in the year of the IPO (Nov-2021).',
  'pat@FY24': 'First full year of profit (₹64 cr), helped by ₹381 cr of other income.',
  'ebitda@FY25': 'First positive EBITDA after the ESOP charge (₹93 cr).',
  'otherIncome@FY26': 'Mostly interest on ₹5,100 cr+ of cash, deposits and investments.',
  'pat@FY26': `₹${n0(FY26.pat)} cr; tax rate ~5% on accumulated losses.`,
  'cfo@FY26': 'Operating cash ₹41 cr against ₹670 cr of profit: interest income is an investing cash flow, and receivables grew.',
  'sales@FY28E': 'Proposed IRDAI commission caps from 1-Apr-2027 (our assumption); PB Partners revenue −40%.',
  'pat@FY28E': 'Lower commission partly offset by volume and cost cuts; tax rate rises as losses are used.',
};

module.exports = { risks, glossary, statementNotes };
