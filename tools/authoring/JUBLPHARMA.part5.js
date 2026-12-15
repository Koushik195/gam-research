// Jubilant Pharmova report, part 5: street view and critiques; risks & honest summary (valuation is in part5b).
const X = require('./JUBLPHARMA.val');
const { D, F, V, AS, n0, n1, price, SM, SENS, sotpPs, SMX, medTp, medPost, postQ4, maxTp, minTp, ST, shortDate, rating, ruleText, buyBelow, sellAbove, epsCagr, peFy27, peFy28, peSep28, peTtm, HEV, HB, SHARES, segPs, metricSep, Q1 } = X;
const r10 = v => n0(Math.round(v / 10) * 10);
const fy28Ps = (Object.keys(X.ICICI).reduce((t, k) => t + F.seg[k][X.FIELD[k]][1] * SM[k].base, 0) + (F.seg.corp.adjEbitda[1] + F.unalloc[1]) * X.BLM.base + X.PND.base - X.ndSep27) / SHARES;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: five Buy ratings, targets ₹${n0(minTp)}-${n0(maxTp)} (median ₹${n0(medTp)}); only two were set after the Montreal warning letter`,
  blocks: [
    { p: `${D.street.standingNote} The two notes after the Q4FY26 results (Nuvama, 24-May-2026, ₹1,140; Systematix, 17-Aug-2026, ₹1,327) have a median of ₹${n0(medPost)}. Nuvama cut its estimates for the Montreal problems; Systematix, after Q1FY27, called the weakness temporary (SPECT supply back from Q2 and fully in Q3FY27; Montreal cost ~₹80-100 cr of EBITDA). Nirmal Bang had cut its target 13% to ₹1,175 earlier in 2026 for Montreal risk, SPECT shortages and higher depreciation.` },
    { exhibit: { type: 'table', title: 'The street as of 30-Sep-2026 (latest public target from each broker)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Price at note (₹)', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [s.broker, shortDate(s.date), s.rating, n0(s.tp), s.method === 'SoTP' ? `SoTP: ${s.multiple}` : s.method, s.priceAtNote ? n0(s.priceAtNote) : 'n.d.', s.thesis || '–']),
      { hl: true, cells: ['**GAM Research**', '30-Sep-26', `**${rating}**`, '**{{dcf.tp|num}}**', `**SOTP, ICICI's multiples x 1.075; Sep-28E**`, n0(price), 'Supply, not demand, is the problem; the parts are worth more than the group multiple suggests'] },
    ], source: `${ST.map(s => `${s.broker}: ${s.src.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]} (${shortDate(s.published)})`).join('; ')}. n.d. = not disclosed in the summary` } },
    { p: `**Why we are above the street (₹{{dcf.tp|num}} vs a ₹${n0(medTp)} median).** Three reasons, in order of size. (1) **Timing:** we value Sep-28E metrics (half FY28E, half FY29E) because our target is for Sep-2027; ICICI used FY28E. Radiopharma and CDMO EBITDA grow ~15-25% a year in our model, so six months more is worth ~₹${r10(sotpPs(SM) - fy28Ps)} a share (FY28E metrics give ₹${r10(fy28Ps)}). (2) **The sector move:** ICICI's multiples as published give ₹${n0(SENS.noMove)} on our numbers; the pharma re-rating since (+7.5%) adds the rest. (3) **Estimates:** our radiopharma EBITDA (₹${n0(metricSep('rpharm'))} cr Sep-28E) is above ICICI's FY28E ₹638 cr. On the other side we deduct corporate costs and the other income in segment EBITDA (−₹${n0(-(X.corpSep + X.oiSep) * X.BLM.base / SHARES)} a share), which ICICI does not. **Our caveat:** valued as one company on its own EV/EBITDA history, Jubilant is worth ~₹${n0(SENS.groupEv)}, close to today's price. The sum of the parts is worth more only if the market pays radiopharma and Spokane like the specialist businesses they are.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Where we address it'], wide: [0], rows: D.critiques.map((c, i) => [c, ['Montreal losses ₹220 / 130 / 90 cr in FY27-29E; bear case keeps them high (CDMO chapter)', 'Capex falls only from FY28E; net debt peaks at Mar-27 (Debt chapter)', 'Radiopharmacy margin 1.5% → 3.5%, half the FY30 target (Radiopharma)', 'Our FY29E margin ~19%, below the 23-25% Vision 2030 target', 'Governance scorecard: AMBER'][i] || '–']), source: 'Company filings and calls, broker summaries to 30-Sep-2026; GAM' } },
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: good niche businesses held back by one plant, at a price that values the group, not the parts',
  blocks: [
    { callout: `**What you are buying:** a US-focused group with three good niches (radiopharmaceuticals, allergy extracts, Spokane injectables: ~₹1,220 cr of FY26 EBITDA at 27-41% margins), a large low-margin radiopharmacy network, and Indian research and generics businesses. Earnings fell in FY27 because Montreal could not make SPECT kits; we expect EPS to grow from ₹${n1(F.eps[0])} (FY27E) to ₹${n1(F.eps[2])} (FY29E) as supply returns and Spokane's new lines fill.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS, ${n1(peFy27)}x our FY27E, ${n1(peFy28)}x FY28E and ${n1(peSep28)}x Sep-28E; ${n1(X.P.JUBLPHARMA.evEbitda)}x trailing EV/EBITDA against a ${n1(HEV.med)}x median since Apr-2021. On group multiples it is not cheap today; the value case rests on FY28-29E earnings and on the parts.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Montreal: warning letter not closed, SPECT supply patchy into FY28, launches slip', 'Medium', 'Our bear case: radiopharma growth and margin −4pp, CDMO growth −6pp and margin −4pp; target {{scen.bear.tp|inr}}'],
      ['Spokane Line 3 commercial approvals delayed or Line 4 fills slowly', 'Medium', `Each 10% off FY28-29E CDMO EBITDA ≈ ₹${n0(metricSep('cdmo') * 0.1 * SM.cdmo.base / SHARES)} a share`],
      ['FDA issue at Spokane (the group\'s other key site)', 'Low', 'Would hit allergy and CDMO together (~₹740 cr of FY26 EBITDA)'],
      ['Radiopharmacy pricing (SPECT) and PET-site delays', 'Medium', `1pp of radiopharmacy margin ≈ ₹${n0(metricSep('rphcy') * 0.01)} cr EBITDA; valued on sales`],
      ['Isotope supply (Mo-99 from a few ageing reactors)', 'Low-medium', 'Industry-wide disruption to SPECT volumes'],
      ['Rupee appreciation', 'Medium', '~95% of revenue in US dollars; most debt too'],
      ['Capex overrun or new projects before Lines 4-5 finish', 'Medium', 'Net debt stays above ₹2,500 cr; interest rises'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**BUY below ~₹${n0(buyBelow)}**; HOLD between that and ~₹${n0(sellAbove)}; SELL above it, on today's numbers.`,
      `**What would change our mind:** Montreal still unable to supply SPECT kits in H2FY27, or no commercial approval for Line 3 products by end-FY27. Either would move us toward the bear case ({{scen.bear.tp|inr}}).`,
      `**Biggest swing factor:** the radiopharmaceuticals multiple and margin: ${SM.rpharm.base}x on ₹${n0(metricSep('rpharm'))} cr of Sep-28E EBITDA is ₹${n0(segPs.rpharm)} a share, ${Math.round(segPs.rpharm / V.tp * 100)}% of the target. Each 1x is ₹${n0(metricSep('rpharm') / SHARES)}.`,
      `**Honest caveat:** our target is above every street target we found (highest ₹${n0(maxTp)}), and three of the five predate the Montreal warning letter. Valued as one company on its own EV/EBITDA history it is worth ~₹${n0(SENS.groupEv)} (HOLD). The BUY depends on the parts being valued like specialist peers, which the market has not done so far.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Radiopharma margin', v: '34%', d: 'Q1FY27; 47-50% in FY24-25' },
      { k: 'Spokane revenue growth', v: '+48%', d: 'FY26; Lines 3-4 peak US$160-180 m' },
      { k: 'Montreal EBITDA loss', v: '~₹150 cr', d: 'FY26; ~₹72 cr in Q1FY27' },
      { k: 'EPS FY27E → FY29E', v: `₹${n1(F.eps[0])} → ₹${n1(F.eps[2])}`, d: 'GAM' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'Company; GAM Research' } },
  ],
};

module.exports = { street, risks };
